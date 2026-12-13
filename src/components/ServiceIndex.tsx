"use client";

import * as m from "motion/react-m";
import { AnimatePresence, useMotionValue, useSpring } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { services } from "@/content/services";

/**
 * Service index with a cursor-following work preview (desktop pointers).
 * Rows are numbered editorial bands; the floating frame shows a real
 * client site from that service line.
 */
export function ServiceIndex() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [hasMoved, setHasMoved] = useState(false);
  const x = useMotionValue(-9999);
  const y = useMotionValue(-9999);
  const sx = useSpring(x, { stiffness: 160, damping: 20, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 160, damping: 20, mass: 0.4 });

  function track(e: React.MouseEvent) {
    const r = wrapRef.current?.getBoundingClientRect();
    if (!r) return;
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
    if (!hasMoved) setHasMoved(true);
  }
  function onMove(e: React.MouseEvent) {
    track(e);
  }
  const previewVisible = hovered !== null && hasMoved;

  return (
    <div ref={wrapRef} onMouseMove={onMove} className="relative">
      <m.div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-20 hidden pointer-coarse:hidden lg:block"
        style={{ x: sx, y: sy }}
      >
        <m.div
          animate={{
            opacity: previewVisible ? 1 : 0,
            scale: previewVisible ? 1 : 0.86,
            rotate: previewVisible ? -2 : 0,
          }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="oct-cut relative -ml-[170px] -mt-[110px] aspect-[16/10] w-[340px] overflow-hidden bg-ink-2 shadow-[0_30px_60px_-20px_rgba(0,15,51,0.5)] ring-1 ring-gold/60"
        >
          {services.map((s, i) => (
            <Image
              key={s.slug}
              src={s.image}
              alt=""
              fill
              sizes="340px"
              className={`object-contain object-center transition-opacity duration-300 ${
                hovered === i ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </m.div>
      </m.div>

      <div className="border-t border-line">
        {services.map((s, i) => {
          const isOpen = open === i;
          return (
            <div key={s.slug} className="border-b border-line">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
                onMouseEnter={(e) => {
                  track(e);
                  setHovered(i);
                }}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(i)}
                onBlur={() => setHovered(null)}
                className="service-row group grid w-full grid-cols-[auto_1fr_auto] items-baseline gap-x-5 gap-y-2 px-2 py-6 text-left sm:px-4 lg:grid-cols-[70px_1fr_auto_auto] lg:py-7"
              >
                <span className="data-mono font-bold text-signal-deep">{String(i + 1).padStart(2, "0")}</span>
                <span className="min-w-0">
                  <span className="service-name font-condensed block text-2xl uppercase leading-none tracking-wide text-coal sm:text-3xl lg:text-4xl">
                    {s.name}
                  </span>
                  <span className="mt-2 block max-w-xl text-[15px] leading-relaxed text-slate">
                    {s.outcome}
                  </span>
                </span>
                <span className="data-mono hidden text-right text-slate lg:block">
                  FROM {s.priceFrom.toUpperCase()}
                  <span className="block">{s.timeline.toUpperCase()}</span>
                </span>
                <span
                  className={`flex h-9 w-9 items-center justify-center justify-self-end border border-line text-ink transition-colors duration-300 ${isOpen ? "bg-ink text-cream" : ""}`}
                  aria-hidden="true"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>
                    <path d="M12 4v16M4 12h16" />
                  </svg>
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
                    <div className="grid gap-6 px-2 pb-8 sm:px-4 lg:grid-cols-[70px_1fr_auto] lg:gap-x-5">
                      <span className="hidden lg:block" />
                      <div>
                        <p className="data-mono text-signal-deep">WHAT IS INCLUDED</p>
                        <ul className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                          {s.includes.map((inc) => (
                            <li key={inc} className="flex gap-2.5 text-[15px] leading-relaxed text-slate">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-signal" aria-hidden="true" />
                              {inc}
                            </li>
                          ))}
                        </ul>
                        <Link
                          href={`/services/${s.slug}/`}
                          className="mt-5 inline-block font-condensed text-base font-bold uppercase tracking-wide text-ink-2 underline-offset-4 hover:underline"
                        >
                          Open the {s.name} page →
                        </Link>
                      </div>
                      <p className="data-mono text-slate lg:text-right">
                        FROM {s.priceFrom.toUpperCase()}
                        <span className="block">{s.timeline.toUpperCase()}</span>
                      </p>
                    </div>
                  </m.div>
                ) : null}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
