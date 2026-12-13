"use client";

import { useEffect, useRef, useState } from "react";
import type { ClientStory } from "@/content/testimonials";

export function Stars({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <span className="inline-flex shrink-0 gap-0.5 text-signal" role="img" aria-label="Rated 5 out of 5">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 20 20" fill="currentColor" className={className} aria-hidden="true">
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}

export function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function StoryDialog({
  story,
  open,
  onClose,
}: {
  story: ClientStory;
  open: boolean;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="oct-cut contour-field m-auto max-h-[90vh] w-[min(92vw,760px)] overflow-y-auto bg-ink-2 p-0 text-cream backdrop:bg-ink/85 backdrop:backdrop-blur-sm"
      aria-label={`Client story: ${story.name}`}
    >
      <div className="relative p-6 sm:p-9">
        <div className="flex items-start justify-between gap-4">
          <div>
            <Stars />
            <h3 className="font-display mt-3 text-3xl">{story.name}</h3>
            <p className="data-mono mt-1.5 text-cream/75">
              {[story.role, story.country, story.source].filter(Boolean).join(" · ")}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink-line text-cream hover:bg-ink-3"
            aria-label="Close"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {story.video ? (
          <div className="mt-7">
            {story.video.kind === "file" ? (
              <video
                controls
                preload="none"
                poster={story.video.poster}
                className="oct-cut-sm mx-auto aspect-[9/16] h-[min(68vh,560px)] w-auto bg-black"
                src={story.video.src}
              >
                {story.video.captions && (
                  <track kind="captions" src={story.video.captions} srcLang="en" label="English" default />
                )}
              </video>
            ) : (
              <iframe
                title={`Client film: ${story.name}`}
                src={
                  story.video.kind === "youtube"
                    ? `https://www.youtube-nocookie.com/embed/${story.video.src}?autoplay=1&rel=0`
                    : `https://player.vimeo.com/video/${story.video.src}?autoplay=1`
                }
                className="oct-cut-sm mx-auto aspect-[9/16] h-[min(68vh,560px)] w-auto bg-black"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            )}
            <details className="mt-4">
              <summary className="cursor-pointer text-sm font-medium text-ink-2 underline decoration-signal decoration-2 underline-offset-4">Read the transcript</summary>
              <p className="mt-2 text-[15px] leading-relaxed text-cream/80">{story.video.transcript}</p>
            </details>
          </div>
        ) : (
          <div className="mt-7">
            <p className="client-voice text-[1.5rem] leading-snug text-cream">“{story.quote}”</p>
            <p className="data-mono mt-6 inline-block border border-ink-line px-3 py-1.5 text-cream/75">
              CLIENT FILM IN PRODUCTION — WRITTEN REVIEW SHOWN IN FULL
            </p>
          </div>
        )}
      </div>
    </dialog>
  );
}

/**
 * Cinematic client-film facade. Server-renders a designed poster only:
 * zero video bytes, zero third-party JS. Click opens the story dialog;
 * when a real recording exists it plays there.
 */
export function FilmFacade({
  story,
  size = "card",
}: {
  story: ClientStory;
  size?: "card" | "feature" | "portrait";
}) {
  const [open, setOpen] = useState(false);
  const hasFilm = Boolean(story.video);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="film-card group block w-full text-left"
        aria-haspopup="dialog"
        aria-label={
          hasFilm
            ? `Play client film: ${story.name}`
            : `Read the full review from ${story.name}`
        }
      >
        <span className="film-stage oct-cut relative block aspect-[9/16] overflow-hidden">
          <span className="film-zoom contour-field absolute inset-0" aria-hidden="true" />
          <span
            className="font-display pointer-events-none absolute -right-3 bottom-24 select-none text-[8.5rem] leading-none text-cream/[0.055]"
            aria-hidden="true"
          >
            {initials(story.name)}
          </span>
          <span className="absolute inset-0 flex flex-col p-5 sm:p-7">
            <span className="flex items-start justify-between gap-3">
              <span className="oct-cut-sm flex h-11 w-11 items-center justify-center bg-cream font-display text-sm text-ink">
                {initials(story.name)}
              </span>
              <span className="data-mono border border-cream/25 px-2.5 py-1 text-[10px] tracking-[0.14em] text-cream/82">
                {hasFilm ? "CLIENT FILM" : "FILM IN PRODUCTION"}
              </span>
            </span>
            <span className="mt-[24%]">
              <span
                className={`client-voice block text-cream ${
                  size === "feature"
                    ? "text-[1.45rem] leading-[1.2] sm:text-[1.7rem]"
                    : "line-clamp-6 text-[1.1rem] leading-[1.22]"
                }`}
              >
                “{story.pullQuote}”
              </span>
              <span className="mt-auto block border-t border-cream/15 pt-3.5">
                <span className="font-condensed block text-[15px] uppercase leading-snug tracking-wide text-cream">
                  {story.name}
                </span>
                <span className="mt-0.5 block text-[13px] leading-snug text-cream/75">
                  {[story.role, story.country].filter(Boolean).join(" · ") || "Google review"}
                </span>
                <span className="mt-3 flex items-center justify-between">
                  <Stars className="h-3 w-3" />
                  <span className="data-mono text-cream/60">9:16</span>
                  <span className="play-ring relative flex h-11 w-11 items-center justify-center rounded-full bg-cream text-ink transition-transform duration-300 group-hover:scale-110">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M7 4.5v15l13-7.5-13-7.5z" />
                    </svg>
                  </span>
                </span>
                <span className="mt-4 block h-[3px] w-full bg-cream/15" aria-hidden="true">
                  <span className="block h-full w-[16%] bg-signal" />
                </span>
              </span>
            </span>
          </span>
          <span className="film-sheen pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-cream/10 to-transparent" aria-hidden="true" />
        </span>
      </button>
      <StoryDialog story={story} open={open} onClose={() => setOpen(false)} />
    </>
  );
}
