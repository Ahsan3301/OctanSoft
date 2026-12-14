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
            className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
              active === s
                ? "bg-primary text-base"
                : "border border-line-2 text-text hover:border-primary"
            }`}
          >
            {s}
          </button>
        ))}
      </div>
      <p className="mt-5 text-sm text-muted" aria-live="polite">
        Showing {shown.length} of {projects.length} projects
      </p>
      <div className="mt-8 grid gap-8 sm:grid-cols-2">
        {shown.map((p) => {
          const hasCase = caseSlugs.has(p.slug);
          const href = hasCase ? `/work/${p.slug}/` : p.liveUrl;
          const body = (
            <>
              <span className="block overflow-hidden rounded-xl border border-line">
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
                <span className="block text-sm text-muted">{p.sector}</span>
                <span className="font-display mt-1.5 block text-h3 text-text">{p.name}</span>
                <span className="mt-2 block max-w-xl leading-relaxed text-muted">{p.summary}</span>
                <span className="mt-4 block font-semibold text-primary group-hover:text-cyan">
                  {href ? (hasCase ? "Read the case study" : "Visit live site") : "Archived project"}
                  {href && <span aria-hidden="true"> →</span>}
                </span>
              </span>
            </>
          );
          return (
            <article
              key={p.slug}
              className="group rounded-2xl border border-line bg-base-2 p-4 transition-colors hover:border-primary sm:p-5"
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
