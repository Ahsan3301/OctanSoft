"use client";

import Image from "next/image";
import { Parallax, ParallaxLayer } from "./motion/primitives";
import Link from "next/link";
import { services, type Service } from "@/content/services";
import { projects } from "@/content/work";
import { ScrollingShot } from "./ScrollingShot";

/**
 * Services bento: the flagship build leads as a dark aurora card with a
 * live scrolling preview; the rest sit as elegant white cards with
 * deliverables, starting price and timeline. A closing card routes
 * undecided visitors to a call.
 */
export function ServiceIndex() {
  const [featured, ...rest] = services;
  const featuredProject = projects.find((p) => p.slug === featured.caseStudy);

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {/* Flagship service */}
      <article className="grain aurora-dark group relative flex flex-col overflow-hidden text-cream ring-1 ring-ink-line transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_40px_70px_-36px_rgba(0,15,51,0.8)] md:col-span-2">
        <ParallaxLayer className="absolute inset-0" distance={-20}><div className="aurora-blob aurora-blob-dark-a" /></ParallaxLayer>
        <div className="relative grid grid-cols-1 gap-6 p-7 sm:p-8 lg:grid-cols-2 lg:gap-8">
          <div className="flex flex-col">
            <p className="flex items-center gap-3">
              <span className="index-word chip-gold oct-cut-sm inline-flex px-3 py-1.5 text-sm">Flagship</span>
              <span className="data-mono text-cream/55">01 / {String(services.length).padStart(2, "0")}</span>
            </p>
            <h3 className="font-display mt-5 text-3xl font-bold leading-tight">{featured.name}</h3>
            <p className="mt-3 leading-relaxed text-cream/80">{featured.outcome}</p>
            <ul className="mt-5 space-y-2.5">
              {featured.includes.slice(0, 3).map((inc) => (
                <li key={inc} className="flex gap-2.5 text-[15px] leading-snug text-cream/85">
                  <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                  {inc}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-7">
              <p className="data-mono text-cream/55">
                FROM <span className="text-gold-pale">{featured.priceFrom}</span> · {featured.timeline.toUpperCase()}
              </p>
              <Link
                href={`/services/${featured.slug}/`}
                className="btn-gold oct-cut-sm mt-4 inline-flex items-center gap-2 px-6 py-3 font-condensed text-base font-bold uppercase tracking-wide"
              >
                Explore the service
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <div className="relative self-center">
            {featuredProject?.imageFull && featuredProject.liveUrl ? (
              <Parallax clip={false} distance={14}>
              <ScrollingShot
                src={featuredProject.imageFull}
                alt={`Scrolling preview of ${featuredProject.name}, a live client site`}
                domain={featuredProject.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
              />
              </Parallax>
            ) : (
              <span className="oct-cut relative block aspect-[16/10] overflow-hidden bg-ink-2">
                <Image src={featured.image} alt="" fill sizes="600px" className="object-contain object-center" />
              </span>
            )}
            <p className="data-mono mt-3 text-cream/55">
              LIVE WORK — {featuredProject?.name.toUpperCase() ?? "CLIENT SITE"}, SCROLLING AS IT SHIPS
            </p>
          </div>
        </div>
      </article>

      {rest.map((s, i) => (
        <ServiceCard key={s.slug} service={s} index={i + 2} />
      ))}

      {/* Closing card */}
      <article className="group relative flex flex-col overflow-hidden bg-paper-2 p-7 ring-1 ring-lavender-mid transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_36px_60px_-32px_rgba(0,23,77,0.4)] sm:p-8 md:col-span-2 lg:col-span-1">
        <p>
          <span className="index-word chip-signal oct-cut-sm inline-flex px-3 py-1.5 text-sm">Not sure?</span>
        </p>
        <h3 className="font-display mt-5 text-2xl font-bold leading-tight text-coal">
          Bring the problem. We will name the build.
        </h3>
        <p className="mt-3 leading-relaxed text-slate">
          A free scoping call, a fixed price in writing, and an honest no if we are not the right fit.
        </p>
        <div className="mt-auto pt-7">
          <Link
            href="/contact/"
            className="btn-gold oct-cut-sm inline-flex items-center gap-2 px-6 py-3 font-condensed text-base font-bold uppercase tracking-wide"
          >
            Book a free call
            <span aria-hidden="true">→</span>
          </Link>
          <p className="data-mono mt-4 text-slate">REPLY WITHIN ONE WORKING DAY</p>
        </div>
      </article>
    </div>
  );
}

function ServiceCard({ service: s, index }: { service: Service; index: number }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden bg-panel p-7 ring-1 ring-lavender-mid transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_36px_60px_-32px_rgba(0,23,77,0.45)] sm:p-8">
      <span className="oct-cut-sm relative block h-[3px] w-full overflow-hidden bg-lavender-pale" aria-hidden="true">
        <span className="block h-full w-full origin-left scale-x-0 bg-gold transition-transform duration-500 ease-out group-hover:scale-x-100" />
      </span>
      <p className="relative mt-6 flex items-center justify-between gap-3">
        <span className="index-word chip-signal oct-cut-sm inline-flex px-3 py-1.5 text-sm">
          {String(index).padStart(2, "0")}
        </span>
        <span className="data-mono text-slate">{s.timeline.toUpperCase()}</span>
      </p>
      <h3 className="font-display relative mt-5 text-[1.55rem] font-bold leading-[1.15] text-coal">{s.name}</h3>
      <p className="relative mt-3 leading-relaxed text-slate">{s.outcome}</p>
      <ul className="relative mt-5 space-y-2.5">
        {s.includes.slice(0, 3).map((inc) => (
          <li key={inc} className="flex gap-2.5 text-[15px] leading-snug text-coal">
            <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
            {inc}
          </li>
        ))}
      </ul>
      <div className="relative mt-auto flex items-end justify-between gap-4 border-t border-lavender-mid pt-5">
        <p className="data-mono text-slate">
          FROM <span className="font-display text-lg font-bold text-coal">{s.priceFrom}</span>
        </p>
        <Link
          href={`/services/${s.slug}/`}
          aria-label={`Explore ${s.name}`}
          className="oct-cut-sm flex h-11 w-11 shrink-0 items-center justify-center bg-ink-2 text-cream transition-all duration-300 group-hover:bg-gold group-hover:text-white"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
      </div>
    </article>
  );
}
