"use client";

import * as m from "motion/react-m";
import { Parallax } from "./motion/primitives";
import { AnimatePresence } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Stars, StoryDialog, formatDuration, initials } from "./FilmFacade";
import { services } from "@/content/services";
import type { ClientStory } from "@/content/testimonials";

const ADVANCE_MS = 6500;
const RESUME_MS = 18000;

/**
 * Client-film theatre: an index of films on the left, the stage in the
 * middle with an ambient halo, and an editorial column on the right.
 * The stage cycles through the films on its own; any interaction holds
 * it. Arrow keys move between films.
 */
export function FilmPortal({ stories }: { stories: ClientStory[] }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const [held, setHeld] = useState(false);
  const [cycle, setCycle] = useState(0);
  const intentTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const story = stories[active];
  const serviceName = services.find((s) => s.slug === story.service)?.name ?? story.service;

  function hold() {
    setHeld(true);
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => setHeld(false), RESUME_MS);
  }

  function select(i: number, manual = true) {
    setActive(i);
    setCycle((c) => c + 1);
    if (manual) hold();
  }

  // Auto-advance through the films until the visitor takes over.
  useEffect(() => {
    if (held || open) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => select((active + 1) % stories.length, false), ADVANCE_MS);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, held, open, cycle, stories.length]);

  // Hover intent: a diagonal pointer path across rows must not swap the
  // stage mid-journey. Swap only after the pointer rests ~140ms.
  function hoverIntent(i: number) {
    if (intentTimer.current) clearTimeout(intentTimer.current);
    intentTimer.current = setTimeout(() => select(i), 140);
  }
  function cancelIntent() {
    if (intentTimer.current) clearTimeout(intentTimer.current);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      select((active + 1) % stories.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      select((active - 1 + stories.length) % stories.length);
    }
  }

  return (
    <div
      className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12"
      onKeyDown={onKeyDown}
      onMouseEnter={hold}
      onFocus={hold}
    >
      {/* Film index */}
      <div className="order-3 lg:order-1 lg:col-span-4">
        <p className="data-mono text-cream/55">THE STORIES — {stories.length} CLIENTS ON CAMERA</p>
        <ul className="mt-4 divide-y divide-ink-line border-y border-ink-line">
          {stories.map((s, i) => {
            const isActive = i === active;
            return (
              <li key={s.slug} className="relative">
                <span
                  className={`absolute inset-y-0 left-0 w-[3px] bg-gold transition-opacity duration-300 ${isActive ? "opacity-100" : "opacity-0"}`}
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onMouseEnter={() => hoverIntent(i)}
                  onMouseLeave={cancelIntent}
                  onFocus={() => select(i)}
                  onClick={() => {
                    cancelIntent();
                    select(i);
                    setOpen(true);
                  }}
                  aria-current={isActive ? "true" : undefined}
                  className={`group block w-full py-4 pl-4 pr-2 text-left transition-colors duration-300 ${isActive ? "bg-cream/[0.045]" : ""}`}
                >
                  <span className="flex items-baseline gap-3">
                    <span
                      className={`data-mono oct-cut-sm shrink-0 px-2 py-1 font-bold transition-colors ${isActive ? "chip-signal" : "text-cream/40"}`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`font-condensed text-lg uppercase leading-none tracking-wide transition-all duration-300 sm:text-[1.3rem] ${isActive ? "translate-x-1 text-cream" : "text-cream/60 group-hover:text-cream/85"}`}
                    >
                      {s.name}
                    </span>
                    <span className={`data-mono ml-auto shrink-0 ${isActive ? "text-gold-pale" : "text-cream/40"}`}>
                      {s.video ? formatDuration(s.video.durationSeconds) : ""}
                    </span>
                  </span>
                  <span className="mt-1.5 block pl-12 text-sm text-cream/55">
                    {[s.company, services.find((x) => x.slug === s.service)?.name].filter(Boolean).join(" · ")}
                  </span>
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <m.span
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="block overflow-hidden"
                      >
                        <span className="client-voice mt-3 block pl-12 text-base italic leading-snug text-cream/85">
                          “{s.pullQuote}”
                        </span>
                        <span className="data-mono mt-2 block pl-12 text-gold-pale">NOW SHOWING — CLICK TO WATCH</span>
                      </m.span>
                    )}
                  </AnimatePresence>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="data-mono mt-4 text-cream/50">
          <span className="fine-only">THE STAGE CYCLES ON ITS OWN — HOVER TO HOLD · ← → TO MOVE</span>
          <span className="coarse-only">TAP A NAME TO WATCH</span>
        </p>
      </div>

      {/* Stage */}
      <div className="order-1 flex flex-col items-center lg:order-2 lg:col-span-4">
        <Parallax clip={false} distance={12} className="w-full max-w-[340px]">
        <div className="relative w-full">
          <m.span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-10 rounded-full opacity-70 blur-3xl"
            style={{ background: "radial-gradient(circle, rgba(108,99,245,0.4) 0%, rgba(227,179,65,0.14) 55%, transparent 72%)" }}
            animate={{ x: active % 2 === 0 ? -14 : 14, y: active % 2 === 0 ? 8 : -8 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          />
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="film-card group relative block w-full text-left"
            aria-haspopup="dialog"
            aria-label={`Watch client story: ${story.name}`}
          >
            <span className="film-stage oct-cut relative block aspect-[9/16] w-full max-h-[min(68vh,600px)] overflow-hidden ring-1 ring-lavender/30 shadow-[0_50px_90px_-40px_rgba(0,0,0,0.85)]">
              <AnimatePresence mode="popLayout">
                <m.span
                  key={story.slug}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0"
                >
                  <m.span
                    className="absolute inset-0"
                    initial={{ scale: 1.02 }}
                    animate={{ scale: 1.1 }}
                    transition={{ duration: ADVANCE_MS / 1000 + 1, ease: "linear" }}
                  >
                    <Image
                      src={story.video!.poster}
                      alt=""
                      fill
                      sizes="400px"
                      className="object-cover object-center"
                    />
                  </m.span>
                </m.span>
              </AnimatePresence>
              <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-ink/35" aria-hidden="true" />
              <span className="absolute inset-0 flex flex-col p-6 sm:p-7">
                <span className="flex items-start justify-between gap-3">
                  <span className="oct-cut-sm flex h-12 w-12 items-center justify-center bg-cream font-display text-base text-ink">
                    {initials(story.name)}
                  </span>
                  <span className="data-mono flex items-center gap-2 border border-gold/50 bg-ink/40 px-2.5 py-1 text-[10px] tracking-[0.14em] text-gold-pale backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" aria-hidden="true" />
                    NOW SHOWING
                  </span>
                </span>
                <span className="mt-auto">
                  <span className="font-condensed block text-xl uppercase leading-snug tracking-wide text-cream">
                    {story.name}
                  </span>
                  <span className="mt-0.5 block text-sm leading-snug text-cream/75">
                    {[story.role, story.company, story.country].filter(Boolean).join(" · ")}
                  </span>
                  <span className="mt-3.5 flex items-center justify-between">
                    <Stars className="h-3.5 w-3.5" />
                    <span className="data-mono text-cream/60">
                      {formatDuration(story.video!.durationSeconds)} · 9:16
                    </span>
                    <span className="play-ring relative flex h-12 w-12 items-center justify-center rounded-full bg-gold text-ink transition-transform duration-300 group-hover:scale-110">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M7 4.5v15l13-7.5-13-7.5z" />
                      </svg>
                    </span>
                  </span>
                </span>
              </span>
            </span>
          </button>
        </div>
        </Parallax>

        <div className="mt-6 flex w-[min(78vw,340px)] items-center justify-between gap-3">
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Previous film"
              onClick={() => select((active - 1 + stories.length) % stories.length)}
              className="oct-cut-sm flex h-10 w-10 items-center justify-center border border-ink-line text-cream transition hover:bg-ink-2"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Next film"
              onClick={() => select((active + 1) % stories.length)}
              className="oct-cut-sm flex h-10 w-10 items-center justify-center border border-ink-line text-cream transition hover:bg-ink-2"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
          <div className="flex flex-1 items-center gap-1.5" role="tablist" aria-label="Choose a film">
            {stories.map((t, i) => (
              <button
                key={t.slug}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Film: ${t.name}`}
                onClick={() => select(i)}
                className="flex h-10 flex-1 items-center"
              >
                <span className="relative block h-1.5 w-full overflow-hidden bg-cream/20">
                  {i === active && (
                    <m.span
                      key={`${active}-${cycle}`}
                      className="absolute inset-y-0 left-0 bg-gold"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: held || open ? 0.3 : ADVANCE_MS / 1000, ease: "linear" }}
                    />
                  )}
                  {i < active && <span className="absolute inset-0 bg-cream/45" />}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Editorial column */}
      <div className="order-2 lg:order-3 lg:col-span-4">
        <AnimatePresence mode="wait">
          <m.div
            key={story.slug}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <p>
              <span className="index-word chip-signal oct-cut-sm inline-flex px-3 py-1.5 text-sm">
                Client story — {serviceName}
              </span>
            </p>
            <blockquote className="client-voice mt-5 text-[1.7rem] leading-[1.25] text-cream sm:text-[2rem]">
              “{story.pullQuote}”
            </blockquote>
            <p className="mt-4 flex items-center gap-3">
              <Stars className="h-4 w-4" />
              <span className="data-mono text-cream/60">FIVE STARS, ON CAMERA</span>
            </p>
            <dl className="mt-6 divide-y divide-ink-line border-y border-ink-line text-sm">
              <div className="flex justify-between gap-4 py-3">
                <dt className="data-mono text-cream/50">CLIENT</dt>
                <dd className="text-right font-medium text-cream">{story.name}</dd>
              </div>
              {story.company && (
                <div className="flex justify-between gap-4 py-3">
                  <dt className="data-mono text-cream/50">COMPANY</dt>
                  <dd className="text-right font-medium text-cream">{story.company}</dd>
                </div>
              )}
              <div className="flex justify-between gap-4 py-3">
                <dt className="data-mono text-cream/50">WORK</dt>
                <dd className="text-right">
                  <Link
                    href={`/services/${story.service}/`}
                    className="font-medium text-cream underline decoration-gold decoration-2 underline-offset-4 hover:text-gold-pale inline-block py-2"
                  >
                    {serviceName}
                  </Link>
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="data-mono text-cream/50">RUNTIME</dt>
                <dd className="text-right font-medium text-cream">{formatDuration(story.video!.durationSeconds)}</dd>
              </div>
            </dl>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="btn-gold oct-cut-sm inline-flex items-center gap-2 px-6 py-3 font-condensed text-base font-bold uppercase tracking-wide"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M7 4.5v15l13-7.5-13-7.5z" />
                </svg>
                Watch the story
              </button>
              <Link
                href={`/client-stories/#${story.slug}`}
                className="inline-block py-2 font-medium text-cream underline decoration-signal decoration-2 underline-offset-4 hover:text-gold-pale"
              >
                All client stories
              </Link>
            </div>
            <p className="data-mono mt-5 text-cream/50">CAPTIONS BURNED IN · FULL TRANSCRIPT IN THE PLAYER</p>
          </m.div>
        </AnimatePresence>
      </div>

      <StoryDialog story={story} open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
