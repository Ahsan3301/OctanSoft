import { midSentence } from "@/lib/text";
import Link from "next/link";
import type { ReactNode } from "react";
import { services } from "@/content/services";

/* One drawn line icon per service, on a shared 64-unit grid. Stroke uses currentColor,
   the accent parts use the glow class so the icon lights on hover. */
const S = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const icons: Record<string, ReactNode> = {
  "website-development": (
    <svg viewBox="0 0 64 64" {...S}>
      <rect x="6" y="10" width="52" height="40" rx="5" />
      <path d="M6 19h52" />
      <circle cx="12" cy="14.5" r="1" /><circle cx="16" cy="14.5" r="1" /><circle cx="20" cy="14.5" r="1" />
      <path className="gl" d="M13 27h22M13 33h16" />
      <rect className="gl" x="13" y="39" width="12" height="5" rx="2.5" />
      <rect x="39" y="26" width="13" height="18" rx="2" />
      <path className="gl" d="M44 54l4-10 3 6 5 1z" />
    </svg>
  ),
  "custom-web-apps": (
    <svg viewBox="0 0 64 64" {...S}>
      <rect x="6" y="8" width="52" height="48" rx="5" />
      <path d="M20 8v48M6 18h52" />
      <path d="M10 24h6M10 30h6M10 36h6" />
      <path className="gl" d="M26 46l7-9 6 5 9-13 5 4" />
      <rect x="26" y="23" width="10" height="7" rx="1.5" /><rect x="39" y="23" width="14" height="7" rx="1.5" />
    </svg>
  ),
  "saas-mvp-development": (
    <svg viewBox="0 0 64 64" {...S}>
      <path d="M32 6c8 6 12 15 12 26l-5 9H25l-5-9c0-11 4-20 12-26z" />
      <circle className="gl" cx="32" cy="25" r="5" />
      <path d="M20 32l-8 8 4 6 8-5M44 32l8 8-4 6-8-5" />
      <path className="gl" d="M27 46c0 5 2 9 5 12 3-3 5-7 5-12" />
    </svg>
  ),
  "branding-identity": (
    <svg viewBox="0 0 64 64" {...S}>
      <path d="M32 6l12 22-12 30L20 28z" />
      <path d="M20 28h24" />
      <circle className="gl" cx="32" cy="34" r="3.5" />
      <path className="gl" d="M32 37.5V50" />
      <circle cx="12" cy="52" r="4" /><circle cx="52" cy="52" r="4" />
    </svg>
  ),
  "white-label-development": (
    <svg viewBox="0 0 64 64" {...S}>
      <path d="M32 8l24 12-24 12L8 20z" />
      <path d="M8 32l24 12 24-12" />
      <path className="gl" d="M8 44l24 12 24-12" />
      <path className="gl" d="M44 4h12v8" />
    </svg>
  ),
  "seo-performance": (
    <svg viewBox="0 0 64 64" {...S}>
      <circle cx="27" cy="27" r="17" />
      <path d="M40 40l16 16" strokeWidth="3" />
      <path className="gl" d="M18 33l6-7 5 4 8-10" />
      <path className="gl" d="M33 20h4v4" />
    </svg>
  ),
};

/** Services index: a bento of drawn icons, outcomes and what is included. No prices here. */
export function ServiceIndex() {
  return (
    <div className="svc-bento">
      {services.map((s) => (
        <Link key={s.slug} href={`/services/${s.slug}/`} className={`svc-tile rv t-${s.slug}`}>
          <span className="svc-ic" aria-hidden="true">{icons[s.slug]}</span>
          <div className="svc-bd">
            <h3>{s.name}</h3>
            <p className="svc-out">{s.outcome}</p>
            <ul>
              {s.includes.slice(0, 3).map((inc) => (
                <li key={inc}>{inc}</li>
              ))}
            </ul>
            <p className="svc-foot">
              <span>{s.timeline}</span>
              <span className="svc-go">Explore {midSentence(s.name)} <span aria-hidden="true">→</span></span>
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}
