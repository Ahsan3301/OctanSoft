"use client";

import Link from "next/link";
import { ParallaxLayer } from "./motion/primitives";

export type Pain = {
  n: string;
  title: string;
  body: string;
  fix: string;
  fixHref: string;
  fixLabel: string;
};

/**
 * Diagnosis cards: each symptom gets an elegant card — navy chip,
 * ghost numeral, the cost in plain words, then the fix under a gold
 * rule. Hover lifts the card and sweeps the rule across.
 */
export function PainsList({ pains }: { pains: Pain[] }) {
  return (
    <div className="mt-14">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {pains.map((p, i) => (
          <div
            key={p.n}
            className="reveal h-full"
            style={{ animationRange: `entry ${i * 6}% entry ${55 + i * 6}%` }}
          >
            <article className="group relative flex h-full flex-col overflow-hidden bg-white p-7 ring-1 ring-lavender-mid transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_36px_60px_-32px_rgba(0,23,77,0.45)] sm:p-8">
              <ParallaxLayer className="pointer-events-none absolute -right-2 -top-5" distance={-8}>
                <span
                  className="font-display block select-none text-[7rem] font-bold leading-none text-lavender-pale transition-colors duration-500 group-hover:text-lavender"
                  aria-hidden="true"
                >
                  {p.n}
                </span>
              </ParallaxLayer>
              <span className="oct-cut-sm relative block h-[3px] w-full overflow-hidden bg-lavender-pale" aria-hidden="true">
                <span className="block h-full w-full origin-left scale-x-0 bg-gold transition-transform duration-500 ease-out group-hover:scale-x-100" />
              </span>
              <p className="relative mt-6">
                <span className="index-word chip-signal oct-cut-sm inline-flex px-3 py-1.5 text-sm">
                  Symptom {p.n}
                </span>
              </p>
              <h3 className="font-display relative mt-5 text-[1.55rem] font-bold leading-[1.15] text-coal">
                {p.title}
              </h3>
              <p className="relative mt-3 leading-relaxed text-slate">{p.body}</p>
              <div className="relative mt-6 border-t border-lavender-mid pt-5">
                <p className="data-mono flex items-center gap-2 text-gold-deep">
                  <span className="inline-block h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden="true" />
                  THE FIX
                </p>
                <p className="mt-2.5 leading-relaxed text-coal">{p.fix}</p>
              </div>
              <p className="relative mt-auto pt-6">
                <Link
                  href={p.fixHref}
                  className="group/link inline-flex items-center gap-2 py-2.5 font-condensed text-base font-bold uppercase tracking-wide text-ink-2 underline decoration-gold decoration-2 underline-offset-4 hover:text-ink"
                >
                  {p.fixLabel}
                  <span className="transition-transform duration-300 group-hover/link:translate-x-1" aria-hidden="true">→</span>
                </Link>
              </p>
            </article>
          </div>
        ))}
      </div>
    </div>
  );
}
