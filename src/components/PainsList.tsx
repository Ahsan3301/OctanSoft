"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Reveal, RevealItem } from "./motion/primitives";

export type Pain = {
  n: string;
  title: string;
  body: string;
  fix: string;
  fixHref: string;
  fixLabel: string;
};

/** Numbered problem rows; each expands to show the fix. One open at a time. */
export function PainsList({ pains }: { pains: Pain[] }) {
  const [open, setOpen] = useState(0);

  return (
    <Reveal className="mt-14">
      {pains.map((p, i) => {
        const isOpen = open === i;
        return (
          <RevealItem key={p.n}>
            <div className={`border-t border-line ${i === pains.length - 1 ? "border-b" : ""}`}>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                className="grid w-full gap-3 py-7 text-left sm:grid-cols-12 sm:gap-6"
              >
                <span className="font-display text-4xl font-bold text-signal-deep sm:col-span-2">{p.n}</span>
                <span className="sm:col-span-5">
                  <span className="font-condensed block text-2xl font-bold uppercase leading-tight text-coal">
                    {p.title}
                  </span>
                </span>
                <span className="text-[17px] leading-relaxed text-slate sm:col-span-4">{p.body}</span>
                <span className="flex items-start justify-end sm:col-span-1" aria-hidden="true">
                  <span
                    className={`flex h-9 w-9 items-center justify-center border border-line text-ink transition-colors duration-300 ${isOpen ? "bg-ink text-cream" : ""}`}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>
                      <path d="M12 4v16M4 12h16" />
                    </svg>
                  </span>
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen ? (
                  <m.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="grid gap-3 pb-8 sm:grid-cols-12 sm:gap-6">
                      <div className="sm:col-span-2" />
                      <div className="sm:col-span-9">
                        <p className="data-mono text-signal-deep">HOW WE FIX IT</p>
                        <p className="mt-2 max-w-2xl text-[17px] leading-relaxed text-coal">{p.fix}</p>
                        <Link
                          href={p.fixHref}
                          className="mt-3 inline-block font-condensed text-base font-bold uppercase tracking-wide text-ink-2 underline-offset-4 hover:underline"
                        >
                          {p.fixLabel} →
                        </Link>
                      </div>
                    </div>
                  </m.div>
                ) : null}
              </AnimatePresence>
            </div>
          </RevealItem>
        );
      })}
    </Reveal>
  );
}
