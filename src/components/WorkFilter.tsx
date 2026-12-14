"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { caseStudies, projects } from "@/content/work";

const caseSlugs = new Set(caseStudies.map((c) => c.slug));

/** Category filter over the full project grid. */
export function WorkFilter() {
  const sectors = useMemo(
    () => ["All work", ...Array.from(new Set(projects.map((p) => p.category)))],
    []
  );
  const [active, setActive] = useState("All work");
  const shown = active === "All work" ? projects : projects.filter((p) => p.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by type">
        {sectors.map((s) => (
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
        Showing {shown.length} of {projects.length} projects
      </p>
      <div className="mt-8 grid gap-8 sm:grid-cols-2">
        {shown.map((p) => {
          const hasCase = caseSlugs.has(p.slug);
          const href = hasCase ? `/work/${p.slug}/` : p.liveUrl;
          const body = (
            <>
              <span className="cut block overflow-hidden" style={{ ["--cut" as string]: "16px" }}>
                <Image
                  src={p.image}
                  alt={`${p.name} website homepage`}
                  width={1280}
                  height={610}
                  sizes="(max-width: 640px) 100vw, 680px"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </span>
              <span className="mt-5 block px-1">
                <span className="block text-sm font-semibold text-body">{p.sector}</span>
                <span className="mt-1.5 block text-[26px] font-medium text-graphite">{p.name}</span>
                <span className="mt-2 block max-w-xl leading-relaxed text-body">{p.summary}</span>
                <span className="tlink mt-4">
                  {href ? (hasCase ? "Read the case study" : "Visit live site") : "Archived project"}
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
                <Link href={href} {...(hasCase ? {} : { target: "_blank", rel: "noopener noreferrer" })} className="block">
                  {body}
                </Link>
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
