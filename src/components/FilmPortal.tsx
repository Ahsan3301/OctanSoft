"use client";

import * as m from "motion/react-m";
import { AnimatePresence } from "motion/react";
import { useRef, useState } from "react";
import { Stars, StoryDialog, formatDuration, initials } from "./FilmFacade";
import Image from "next/image";
import type { ClientStory } from "@/content/testimonials";

/**
 * Portal filmstrip: story names on the left, the stage preview swaps as
 * you move across them. Click the stage to open the full story.
 */
export function FilmPortal({ stories }: { stories: ClientStory[] }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const select = (i: number) => setActive(i);
  const story = stories[active];
  const intentTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Hover intent: a diagonal pointer path across rows must not swap the
  // stage mid-journey. Swap only after the pointer rests ~140ms.
  function hoverIntent(i: number) {
    if (intentTimer.current) clearTimeout(intentTimer.current);
    intentTimer.current = setTimeout(() => setActive(i), 140);
  }
  function cancelIntent() {
    if (intentTimer.current) clearTimeout(intentTimer.current);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="order-2 lg:order-1 lg:col-span-5">
        <ul className="divide-y divide-ink-line border-y border-ink-line">
          {stories.map((s, i) => (
            <li key={s.slug}>
              <button
                type="button"
                onMouseEnter={() => hoverIntent(i)}
                onMouseLeave={cancelIntent}
                onFocus={() => setActive(i)}
                onClick={() => {
                  cancelIntent();
                  setActive(i);
                  setOpen(true);
                }}
                aria-current={i === active ? "true" : undefined}
                className="group flex w-full items-baseline gap-4 py-4 text-left"
              >
                <span
                  className={`data-mono oct-cut-sm shrink-0 px-2 py-1 font-bold transition-colors ${
                    i === active ? "chip-signal" : "text-cream/40"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`font-condensed text-lg uppercase leading-none tracking-wide transition-all duration-300 sm:text-[1.35rem] ${
                    i === active
                      ? "translate-x-1.5 text-cream"
                      : "text-cream/60 group-hover:text-cream/80"
                  }`}
                >
                  {s.name}
                </span>
                <span
                  className={`ml-auto shrink-0 text-[13px] transition-opacity ${
                    i === active ? "text-cream/75 opacity-100" : "opacity-0"
                  }`}
                >
                  {s.video
                    ? `Film · ${formatDuration(s.video.durationSeconds)}`
                    : [s.country, "Google review"].filter(Boolean).join(" · ")}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <p className="data-mono mt-4 text-cream/60">
          <span className="fine-only">HOVER TO PREVIEW — CLICK TO WATCH</span>
          <span className="coarse-only">TAP A NAME TO WATCH</span>
        </p>
      </div>

      <div className="order-1 flex flex-col items-center lg:order-2 lg:col-span-7">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="film-card group block text-left"
          aria-haspopup="dialog"
          aria-label={story.video ? `Play client film: ${story.name}` : `Read the full review from ${story.name}`}
        >
          <span className="film-stage oct-cut relative block aspect-[9/16] h-[min(68vh,600px)] overflow-hidden">
            {story.video ? (
              <>
                <Image
                  src={story.video.poster}
                  alt=""
                  fill
                  sizes="400px"
                  className="object-cover object-center"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-ink/30" aria-hidden="true" />
              </>
            ) : (
              <>
                <span className="contour-field absolute inset-0" aria-hidden="true" />
                <span
                  className="font-display pointer-events-none absolute -right-3 bottom-24 select-none text-[8.5rem] leading-none text-cream/[0.055]"
                  aria-hidden="true"
                >
                  {initials(story.name)}
                </span>
              </>
            )}
            <AnimatePresence mode="wait">
              <m.span
                key={story.slug}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 flex flex-col p-6 sm:p-7"
              >
                <span className="flex items-start justify-between gap-3">
                  <span className="oct-cut-sm flex h-12 w-12 items-center justify-center bg-cream font-display text-base text-ink">
                    {initials(story.name)}
                  </span>
                  <span className="data-mono border border-cream/25 px-2.5 py-1 text-[10px] tracking-[0.14em] text-cream/82">
                    {story.video ? `CLIENT FILM · ${formatDuration(story.video.durationSeconds)}` : "WRITTEN REVIEW"}
                  </span>
                </span>
                <span className="relative mt-auto">
                  <span className="pointer-events-none absolute -inset-x-7 -bottom-7 -top-16 bg-gradient-to-t from-ink/85 via-ink/55 to-transparent" aria-hidden="true" />
                  <span className="client-voice relative block text-[1.4rem] leading-[1.2] text-cream sm:text-[1.65rem]">
                    “{story.pullQuote}”
                  </span>
                  <span className="relative mt-4 block border-t border-cream/15 pt-4">
                    <span className="font-condensed block text-lg uppercase leading-snug tracking-wide text-cream">
                      {story.name}
                    </span>
                    <span className="mt-0.5 block text-sm leading-snug text-cream/75">
                      {[story.role, story.company, story.country].filter(Boolean).join(" · ") || "Google review"}
                    </span>
                    <span className="mt-3.5 flex items-center justify-between">
                      <Stars className="h-3.5 w-3.5" />
                      <span className="data-mono text-cream/60">9:16</span>
                      <span className="play-ring relative flex h-12 w-12 items-center justify-center rounded-full bg-cream text-ink transition-transform duration-300 group-hover:scale-110">
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M7 4.5v15l13-7.5-13-7.5z" />
                        </svg>
                      </span>
                    </span>
                    <span className="mt-4 block h-[3px] w-full bg-cream/15" aria-hidden="true">
                      <span className="block h-full w-[16%] bg-gold" />
                    </span>
                  </span>
                </span>
              </m.span>
            </AnimatePresence>
          </span>
        </button>
        <p className="data-mono mt-4 w-[min(78vw,340px)] text-cream/60">
          {story.video ? "CLIENT FILM — CLICK TO WATCH" : `${story.source.toUpperCase()} · VERIFIED REVIEW, SHOWN IN FULL`}
        </p>
        <div className="mt-4 flex w-[min(78vw,340px)] items-center justify-between">
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Previous story"
              onClick={() => select((active - 1 + stories.length) % stories.length)}
              className="oct-cut-sm flex h-10 w-10 items-center justify-center border border-ink-line text-cream transition hover:bg-ink-2"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Next story"
              onClick={() => select((active + 1) % stories.length)}
              className="oct-cut-sm flex h-10 w-10 items-center justify-center border border-ink-line text-cream transition hover:bg-ink-2"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
          <div className="flex gap-1.5" role="tablist" aria-label="Choose a story">
            {stories.map((t, i) => (
              <button
                key={t.name}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Story: ${t.name}`}
                onClick={() => select(i)}
                className="flex h-10 items-center px-0.5"
              >
                <span className={`block h-1.5 transition-all duration-300 ${i === active ? "w-7 bg-gold" : "w-3 bg-cream/30"}`} />
              </button>
            ))}
          </div>
        </div>
      </div>

      <StoryDialog story={story} open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
