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
  "$500 – $2,500",
  "$2,500 – $7,500",
  "$7,500 – $20,000",
  "Over $20,000",
  "Monthly retainer",
  "Not sure yet",
];

const inputClass =
  "w-full border border-[#d3dae5] bg-pale px-4 py-3 text-[#27272b] placeholder:text-[#7c8799] focus:border-blue";
const labelClass = "block text-sm font-semibold text-[#27272b]";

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
      <div className="cut bg-white p-7 [--cut:28px] sm:p-9" role="status">
        <h3 className="font-display text-h3 font-semibold text-[#27272b]">Message received.</h3>
        <p className="mt-3 leading-relaxed text-[#5d5c68]">
          We reply within one working day with next steps, or an honest no if
          we are not the right fit. Need us sooner?{" "}
          <a href={site.whatsapp} target="_blank" rel="noreferrer" className="inline-block py-2 font-semibold text-[#1a4fb0] underline-offset-4 hover:text-navy hover:underline">
            WhatsApp us
          </a>{" "}
          or email{" "}
          <a href={`mailto:${site.email}`} className="inline-block py-2 font-semibold text-[#1a4fb0] underline-offset-4 hover:text-navy hover:underline">
            {site.email}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus({ kind: "idle" })}
          className="mt-5 py-2 font-semibold text-[#1a4fb0] underline-offset-4 hover:text-navy hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="cut relative bg-white p-6 [--cut:28px] sm:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={labelClass}>Your name</label>
          <input id="cf-name" name="name" required autoComplete="name" className={`${inputClass} mt-1.5`} placeholder="Jane Smith" />
        </div>
        <div>
          <label htmlFor="cf-email" className={labelClass}>Email</label>
          <input id="cf-email" name="email" type="email" required autoComplete="email" className={`${inputClass} mt-1.5`} placeholder="jane@company.com" />
        </div>
        <div className="sm:col-span-2">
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
                className={`cut px-3.5 py-2.5 text-sm font-semibold transition [--cut:8px] ${projectType === s.slug ? "bg-navy text-white" : "bg-pale text-[#27272b] hover:bg-pale-2"}`}
              >
                {s.name}
              </button>
            ))}
            <button
              type="button"
              role="radio"
              aria-checked={projectType === "other"}
              onClick={() => setProjectType("other")}
              className={`cut px-3.5 py-2.5 text-sm font-semibold transition [--cut:8px] ${projectType === "other" ? "bg-navy text-white" : "bg-pale text-[#27272b] hover:bg-pale-2"}`}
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
                className={`cut px-3.5 py-2.5 text-sm font-semibold transition [--cut:8px] ${budget === b ? "bg-navy text-white" : "bg-pale text-[#27272b] hover:bg-pale-2"}`}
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
        <p className="mt-5 border border-[#d3dae5] bg-pale px-4 py-3 text-[15px] leading-relaxed text-[#27272b]" role="alert">
          {status.message} Email us at{" "}
          <a href={`mailto:${site.email}`} className="inline-block py-2 font-semibold text-[#1a4fb0] underline-offset-4 hover:text-navy hover:underline">{site.email}</a>{" "}
          or{" "}
          <a href={site.whatsapp} target="_blank" rel="noreferrer" className="inline-block py-2 font-semibold text-[#1a4fb0] underline-offset-4 hover:text-navy hover:underline">
            WhatsApp us
          </a>{" "}
          and mention the form failed.
        </p>
      )}

      <button
        type="submit"
        disabled={status.kind === "sending"}
        className="btn btn-navy cut mt-6 w-full justify-center disabled:opacity-60 sm:w-auto"
      >
        {status.kind === "sending" ? "Sending…" : "Send and get next steps"}
      </button>
      <p className="mt-4 text-sm leading-relaxed text-[#5d5c68]">
        Prefer email? Write to{" "}
        <a href={`mailto:${site.email}`} className="inline-block py-2 font-semibold text-[#1a4fb0] underline-offset-4 hover:text-navy hover:underline">{site.email}</a>
        . We reply within one working day either way. Your details are used
        only to answer this enquiry. See the{" "}
        <a href="/privacy/" className="inline-block py-2 font-semibold text-[#1a4fb0] underline-offset-4 hover:text-navy hover:underline">privacy policy</a>.
      </p>
    </form>
  );
}
