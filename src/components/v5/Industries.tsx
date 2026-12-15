"use client";

import { useState } from "react";
import { SiteFrame } from "@/components/v4/SiteFrame";
import { industries } from "@/content/work";

/**
 * Industries as an index: hover or focus a sector and the site we built for
 * it appears beside the list. One frame, swapped in place.
 */
const proof: Record<string, string> = {
  Automotive: "arlington-auto-care",
  "Healthcare & care": "allexir-365-health",
  "E-commerce & industrial": "ironclad-cases",
  "Platforms & SaaS": "djhub-network",
  "Home services": "eaglesight-foundations",
};

export function Industries() {
  const [cur, setCur] = useState(0);
  return (
    <section className="ind">
      <div className="wrap ind-grid">
        <div>
          <h2>Sectors we have already shipped in.</h2>
          <ul className="ind-list">
            {industries.map((x, i) => (
              <li key={x.name}>
                <button
                  type="button"
                  className={i === cur ? "is-on" : ""}
                  onMouseEnter={() => setCur(i)}
                  onFocus={() => setCur(i)}
                  onClick={() => setCur(i)}
                  aria-pressed={i === cur}
                >
                  <span className="ind-name">{x.name}</span>
                  <span className="ind-detail"><span>{x.detail}</span></span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="ind-show" aria-live="polite">
          {industries.map((x, i) => (
            <div key={x.name} className={`ind-frame${i === cur ? " is-on" : ""}`} aria-hidden={i !== cur}>
              {proof[x.name] ? (
                <SiteFrame slug={proof[x.name]} mode="view" tone="light" />
              ) : (
                <div className="ind-wl">
                  <b>Your name on the front. Our team behind it.</b>
                  <span>NDA first, your tools and your Slack, no OctanSoft branding anywhere.</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
