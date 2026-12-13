"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { caseStudies, type Project } from "@/content/work";
import { ScrollingShot } from "./ScrollingShot";

const caseSlugs = new Set(caseStudies.map((c) => c.slug));

/**
 * Horizontal work rail: scroll-snap cards with arrow controls and a
 * progress track. Native scrolling keeps it fast and accessible.
 */
function SliderCardLink({ p, children }: { p: Project; children: React.ReactNode }) {
  const hasCase = caseSlugs.has(p.slug);
  const href = hasCase ? `/work/${p.slug}/` : p.liveUrl;
  if (!href) return <div>{children}</div>;
  return (
    <Link href={href} {...(hasCase ? {} : { target: "_blank", rel: "noreferrer" })} className="block">
      {children}
    </Link>
  );
}

export function WorkSlider({ projects }: { projects: Project[] }) {
  const railRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const sync = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < max - 8);
  }, []);

  useEffect(() => {
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [sync]);

  const step = (dir: 1 | -1) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.8, 640), behavior: "smooth" });
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-4">
        <p className="data-mono text-slate">
          {projects.length} LIVE PROJECTS — SCROLL OR USE THE ARROWS
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={!canPrev}
            aria-label="Previous projects"
            className="oct-cut-sm flex h-11 w-11 items-center justify-center border border-line text-ink transition hover:bg-ink hover:text-cream disabled:cursor-not-allowed disabled:opacity-30"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            disabled={!canNext}
            aria-label="Next projects"
            className="oct-cut-sm flex h-11 w-11 items-center justify-center border border-line text-ink transition hover:bg-ink hover:text-cream disabled:cursor-not-allowed disabled:opacity-30"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <div
        ref={railRef}
        onScroll={sync}
        className="work-rail -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 sm:-mx-10 sm:px-10"
        aria-label="Client projects"
      >
        {projects.map((p) => (
          <article key={p.slug} className="group w-[min(78vw,380px)] shrink-0 snap-start">
            <SliderCardLink p={p}>
              {p.imageFull ? (
                <ScrollingShot
                  src={p.imageFull}
                  alt={`${p.name} website — full-page scrolling preview`}
                  domain={p.liveUrl ? new URL(p.liveUrl).hostname.replace(/^www\./, "") : ""}
                  aspect="aspect-[16/10]"
                />
              ) : (
                <span className="oct-cut relative block aspect-[23/10] overflow-hidden bg-ink-2">
                  <Image
                    src={p.image}
                    alt={`${p.name} website`}
                    width={640}
                    height={305}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </span>
              )}
              <span className="mt-4 block">
                <span className="font-display block text-xl font-bold text-ink group-hover:text-ink-2">{p.name}</span>
                <span className="data-mono mt-1 block text-slate">{p.sector.toUpperCase()}</span>
              </span>
              <span className="mt-1.5 block text-[15px] leading-relaxed text-slate">{p.summary}</span>
              <span className="data-mono mt-3 block text-ink-2">
                {caseSlugs.has(p.slug) ? "READ THE CASE STUDY →" : p.liveUrl ? "VISIT LIVE SITE ↗" : "ARCHIVED PROJECT"}
              </span>
            </SliderCardLink>
          </article>
        ))}
      </div>

      <div className="mt-5 h-[3px] w-full bg-line" aria-hidden="true">
        <div
          className="h-full bg-ink-2 transition-[width] duration-150"
          style={{ width: `${Math.max(6, progress * 100)}%` }}
        />
      </div>
    </div>
  );
}
