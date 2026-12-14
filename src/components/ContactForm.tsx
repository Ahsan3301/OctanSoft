"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { services } from "@/content/services";
import { site } from "@/content/site";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent"; delivery: string }
  | { kind: "error"; message: string };

const budgets = [
  "Under $2,400",
  "$2,400 – $7,500",
  "$7,500 – $20,000",
  "Over $20,000",
  "Monthly retainer",
  "Not sure yet",
];

const inputClass =
  "w-full border border-line bg-panel px-4 py-3 text-cream placeholder:text-slate/70 focus:border-primary";
const labelClass = "block text-sm font-semibold text-cream";

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [projectType, setProjectType] = useState("");
  const [budget, setBudget] = useState("");
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      company: String(data.get("company") ?? ""),
      projectType,
      budget,
      message: String(data.get("message") ?? ""),
      website: String(data.get("website") ?? ""),
      elapsedMs: Date.now() - startedAt.current,
    };
    if (!projectType || !budget) {
      setStatus({ kind: "error", message: "Pick a project type and a budget range so we can reply with something useful." });
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        delivery?: string;
        error?: string;
      };
      if (res.ok && json.ok) {
        setStatus({ kind: "sent", delivery: json.delivery ?? "received" });
        form.reset();
        setProjectType("");
        setBudget("");
        startedAt.current = Date.now();
      } else {
        setStatus({
          kind: "error",
          message: json.error ?? "Something went wrong sending the form.",
        });
      }
    } catch {
      setStatus({
        kind: "error",
        message: "The form could not reach our server. Your message is not lost if you email it instead.",
      });
    }
  }

  if (status.kind === "sent") {
    return (
      <div className="oct-cut-sm border border-line bg-panel p-7" role="status">
        <h3 className="font-display text-h3 font-bold">Message received.</h3>
        <p className="mt-3 leading-relaxed text-slate">
          We reply within one working day with next steps, or an honest no if
          we are not the right fit. Need us sooner?{" "}
          <a href={site.whatsapp} target="_blank" rel="noreferrer" className="inline-block py-2 font-medium text-cream underline decoration-signal decoration-2 underline-offset-4 hover:text-white">
            WhatsApp us
          </a>{" "}
          or email{" "}
          <a href={`mailto:${site.email}`} className="inline-block py-2 font-medium text-cream underline decoration-signal decoration-2 underline-offset-4 hover:text-white">
            {site.email}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus({ kind: "idle" })}
          className="mt-5 font-medium text-cream hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="oct-cut relative bg-panel p-6 shadow-[0_24px_50px_-30px_rgba(0,23,77,0.4)] ring-1 ring-lavender-mid sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={labelClass}>Your name</label>
          <input id="cf-name" name="name" required autoComplete="name" className={`${inputClass} mt-1.5`} placeholder="Jane Smith" />
        </div>
        <div>
          <label htmlFor="cf-email" className={labelClass}>Email</label>
          <input id="cf-email" name="email" type="email" required autoComplete="email" className={`${inputClass} mt-1.5`} placeholder="jane@company.com" />
        </div>
        <div>
          <label htmlFor="cf-company" className={labelClass}>Company (optional)</label>
          <input id="cf-company" name="company" autoComplete="organization" className={`${inputClass} mt-1.5`} placeholder="Company Ltd" />
        </div>
        <div className="sm:col-span-2">
          <span className={labelClass} id="cf-type-label">Project type</span>
          <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-labelledby="cf-type-label">
            {services.map((s) => (
              <button
                key={s.slug}
                type="button"
                role="radio"
                aria-checked={projectType === s.slug}
                onClick={() => setProjectType(s.slug)}
                className={`oct-cut-sm px-3.5 py-2 text-sm font-semibold transition ${projectType === s.slug ? "btn-gold" : "border border-line bg-panel text-ink hover:border-gold-deep"}`}
              >
                {s.name}
              </button>
            ))}
            <button
              type="button"
              role="radio"
              aria-checked={projectType === "other"}
              onClick={() => setProjectType("other")}
              className={`oct-cut-sm px-3.5 py-2 text-sm font-semibold transition ${projectType === "other" ? "btn-gold" : "border border-line bg-panel text-ink hover:border-gold-deep"}`}
            >
              Something else
            </button>
          </div>
        </div>
        <div className="sm:col-span-2">
          <span className={labelClass} id="cf-budget-label">Budget range</span>
          <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-labelledby="cf-budget-label">
            {budgets.map((b) => (
              <button
                key={b}
                type="button"
                role="radio"
                aria-checked={budget === b}
                onClick={() => setBudget(b)}
                className={`oct-cut-sm px-3.5 py-2 text-sm font-semibold transition ${budget === b ? "btn-gold" : "border border-line bg-panel text-ink hover:border-gold-deep"}`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-message" className={labelClass}>What are you building?</label>
          <textarea
            id="cf-message"
            name="message"
            required
            rows={6}
            className={`${inputClass} mt-1.5`}
            placeholder="A few lines is enough: what the business does, what the site or product must achieve, any deadline that matters."
          />
        </div>
      </div>

      {/* Honeypot: humans never see or fill this. */}
      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {status.kind === "error" && (
        <p className="mt-5 border border-ink-2/40 bg-signal/10 px-4 py-3 text-[15px] leading-relaxed" role="alert">
          {status.message} Email us at{" "}
          <a href={`mailto:${site.email}`} className="inline-block py-2 font-medium text-cream underline decoration-signal decoration-2 underline-offset-4 hover:text-white">{site.email}</a>{" "}
          or{" "}
          <a href={site.whatsapp} target="_blank" rel="noreferrer" className="inline-block py-2 font-medium text-cream underline decoration-signal decoration-2 underline-offset-4 hover:text-white">
            WhatsApp us
          </a>{" "}
          and mention the form failed.
        </p>
      )}

      <button
        type="submit"
        disabled={status.kind === "sending"}
        className="btn-gold oct-cut-sm mt-6 w-full px-6 py-4 font-semibold transition-transform hover:-translate-y-px disabled:opacity-60 sm:w-auto"
      >
        {status.kind === "sending" ? "Sending…" : "Send and get next steps"}
      </button>
      <p className="mt-4 text-sm leading-relaxed text-slate">
        Prefer email? Write to{" "}
        <a href={`mailto:${site.email}`} className="inline-block py-2 font-medium text-cream underline decoration-signal decoration-2 underline-offset-4 hover:text-white">{site.email}</a>
        . We reply within one working day either way. Your details are used
        only to answer this enquiry. See the{" "}
        <a href="/privacy/" className="inline-block py-2 font-medium text-cream underline decoration-signal decoration-2 underline-offset-4 hover:text-white">privacy policy</a>.
      </p>
    </form>
  );
}
