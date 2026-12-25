"use client";

import { useState } from "react";
import { caseStudies, projects } from "@/content/work";
import { SiteFrame } from "@/components/v4/SiteFrame";

// Custom builds and case studies have their own sections above, so this grid holds the rest.
const caseSlugs = new Set(caseStudies.map((c) => c.project));
const rest = projects.filter((p) => !p.custom && !caseSlugs.has(p.slug));

const groups: Record<string, string[]> = {
  "Home services": ["eaglesight-foundations", "atlas-fireplace"],
  "Business services": ["one-click-bookkeeping", "callvix", "lpb-chauffeurs", "osobniasistent"],
  "Health and care": ["camille-cares", "allexir-365-health"],
  Media: ["odeeo"],
};
const filters = ["All", ...Object.keys(groups)];

/** Sector filter over the projects without a case study. */
export function WorkFilter() {
  const [active, setActive] = useState("All");
  const shown = active === "All" ? rest : rest.filter((p) => groups[active].includes(p.slug));

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by sector">
        {filters.map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={active === s}
            onClick={() => setActive(s)}
            style={{ ["--cut" as string]: "9px" }}
            className={`cut px-5 py-3 text-sm font-semibold transition-colors ${
              active === s ? "bg-navy text-white" : "bg-white text-graphite hover:bg-pale-2"
            }`}
          >
            {s}
          </button>
        ))}
      </div>
      <p className="mt-5 text-sm text-body" aria-live="polite">
        Showing {shown.length} of {rest.length} projects
      </p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => {
          const href = p.liveUrl;
          const body = (
            <>
              <SiteFrame slug={p.slug} tone="light" />
              <span className="mt-5 block px-1">
                <span className="block text-sm font-semibold text-body">{p.sector}</span>
                <span className="mt-1.5 block text-[23px] font-medium text-graphite">{p.name}</span>
                <span className="mt-2 block max-w-xl leading-relaxed text-body">{p.summary}</span>
                <span className="tlink mt-4">
                  {href ? "Visit live site" : "Archived project"}
                  {href && <span aria-hidden="true"> →</span>}
                </span>
              </span>
            </>
          );
          return (
            <article
              key={p.slug}
              style={{ ["--cut" as string]: "26px" }}
              className="group cut bg-white p-4 transition-transform duration-300 hover:-translate-y-1 sm:p-5"
            >
              {href ? (
                <a href={href} target="_blank" rel="noopener noreferrer" className="block">
                  {body}
                </a>
              ) : (
                <div>{body}</div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
