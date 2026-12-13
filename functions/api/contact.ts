/**
 * Cloudflare Pages Function: POST /api/contact
 *
 * Dependency-free. Layers, in order:
 * 1. JSON parse + field validation.
 * 2. Honeypot (`website` must be empty) + time-trap (form filled in
 *    under 2.5s is treated as a bot). Bots get a bland 200 so they
 *    learn nothing, but nothing is stored or sent.
 * 3. Turnstile siteverify when TURNSTILE_SECRET is configured.
 *    Skipped gracefully when absent (preview deploys).
 * 4. Store to KV when the CONTACT_KV binding exists.
 * 5. Send via Resend when RESEND_API_KEY exists.
 *
 * The response always states what actually happened via `delivery`:
 * "emailed+stored" | "emailed" | "stored" | "received" (accepted but
 * no delivery channel configured — visible in logs, never silent).
 */

interface Env {
  TURNSTILE_SECRET?: string;
  RESEND_API_KEY?: string;
  CONTACT_TO?: string;
  CONTACT_FROM?: string;
  CONTACT_KV?: {
    put(key: string, value: string, opts?: { expirationTtl?: number }): Promise<void>;
  };
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export const onRequestPost = async ({
  request,
  env,
}: {
  request: Request;
  env: Env;
}): Promise<Response> => {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const company = clean(body.company, 160);
  const projectType = clean(body.projectType, 60);
  const budget = clean(body.budget, 60);
  const message = clean(body.message, 5000);
  const honeypot = clean(body.website, 200);
  const elapsedMs = typeof body.elapsedMs === "number" ? body.elapsedMs : 0;

  // Bot traps: pretend success, do nothing.
  if (honeypot || elapsedMs < 2500) {
    return json({ ok: true, delivery: "received" });
  }

  if (!name || !message || !projectType || !budget) {
    return json({ ok: false, error: "Please complete the required fields." }, 400);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ ok: false, error: "That email address does not look valid." }, 400);
  }

  // Turnstile (only when configured).
  if (env.TURNSTILE_SECRET) {
    const token = clean(body.turnstileToken, 4000);
    if (!token) {
      return json({ ok: false, error: "Please complete the verification check." }, 400);
    }
    const verify = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        secret: env.TURNSTILE_SECRET,
        response: token,
        remoteip: request.headers.get("CF-Connecting-IP") ?? undefined,
      }),
    }).catch(() => null);
    const result = verify ? ((await verify.json().catch(() => ({}))) as { success?: boolean }) : {};
    if (!result.success) {
      return json({ ok: false, error: "Verification failed. Please try again." }, 400);
    }
  }

  const submission = {
    name,
    email,
    company,
    projectType,
    budget,
    message,
    receivedAt: new Date().toISOString(),
    country: request.headers.get("CF-IPCountry") ?? "",
  };

  let stored = false;
  if (env.CONTACT_KV) {
    try {
      await env.CONTACT_KV.put(
        `contact:${Date.now()}:${crypto.randomUUID()}`,
        JSON.stringify(submission),
        { expirationTtl: 60 * 60 * 24 * 180 },
      );
      stored = true;
    } catch {
      stored = false;
    }
  }

  let emailed = false;
  if (env.RESEND_API_KEY) {
    const to = env.CONTACT_TO || "contact@octansoft.com";
    const from = env.CONTACT_FROM || "OctanSoft Website <website@octansoft.com>";
    const text = [
      `Name: ${name}`,
      `Email: ${email}`,
      company ? `Company: ${company}` : "",
      `Project type: ${projectType}`,
      `Budget: ${budget}`,
      "",
      message,
      "",
      `Received: ${submission.receivedAt}${submission.country ? ` (${submission.country})` : ""}`,
    ]
      .filter(Boolean)
      .join("\n");
    const send = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `New enquiry: ${projectType} — ${name}`,
        text,
      }),
    }).catch(() => null);
    emailed = Boolean(send && send.ok);
  }

  const delivery = emailed && stored ? "emailed+stored" : emailed ? "emailed" : stored ? "stored" : "received";
  if (delivery === "received") {
    // Accepted but no delivery channel configured. Loud in logs so the
    // gap is found in preview, not after launch.
    console.warn("contact: no delivery channel configured (set RESEND_API_KEY or CONTACT_KV)", submission.receivedAt);
  }
  return json({ ok: true, delivery });
};

export const onRequestGet = async (): Promise<Response> =>
  json({ ok: false, error: "Use POST." }, 405);
