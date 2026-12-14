"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ClientStory } from "@/content/testimonials";

export function Stars({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <span className="inline-flex shrink-0 gap-0.5 text-cyan" role="img" aria-label="Rated 5 out of 5">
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

export function formatDuration(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60);
  const s = Math.round(totalSeconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

function storyMeta(story: ClientStory) {
  return [story.role, story.company, story.country].filter(Boolean).join(" · ");
}

/**
 * Themed 9:16 film player: OctanSoft chrome around a native <video>.
 * Custom transport (play/pause, seek, mute, fullscreen), cobalt progress,
 * poster-first so no video bytes load until the dialog opens.
 */
function FilmPlayer({ story, active }: { story: ClientStory; active: boolean }) {
  const video = story.video!;
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(video.durationSeconds);

  const play = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    v.play().catch(() => {
      /* autoplay refused: poster + play button remain */
    });
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (active) {
      play();
    } else {
      v.pause();
    }
  }, [active, play]);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) play();
    else v.pause();
  };

  const seek = (e: React.MouseEvent<HTMLDivElement>) => {
    const v = videoRef.current;
    if (!v || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    v.currentTime = ratio * duration;
    setTime(v.currentTime);
  };

  const toggleFullscreen = () => {
    const el = frameRef.current;
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else el.requestFullscreen?.().catch(() => {});
  };

  const progress = duration ? (time / duration) * 100 : 0;

  return (
    <div
      ref={frameRef}
      className="oct-cut-sm relative mx-auto aspect-[9/16] h-[min(72vh,600px)] w-auto max-w-full overflow-hidden bg-black ring-1 ring-ink-line"
    >
      <video
        ref={videoRef}
        src={video.src}
        poster={video.poster}
        preload="none"
        playsInline
        muted={muted}
        className="absolute inset-0 h-full w-full object-contain"
        onPlay={() => {
          setPlaying(true);
          setStarted(true);
        }}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || video.durationSeconds)}
        onEnded={() => setPlaying(false)}
        onClick={toggle}
        aria-label={`Client story: ${story.name}`}
      >
        {video.captions && (
          <track kind="captions" src={video.captions} srcLang="en" label="English" default />
        )}
      </video>

      {/* top chrome */}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-ink/70 to-transparent px-4 pb-6 pt-3">
        <span className="data-mono text-[10px] font-bold uppercase tracking-[0.18em] text-cream/85">
          OctanSoft · Client story
        </span>
        <span className="data-mono text-[10px] tracking-[0.14em] text-cream/70">
          {formatDuration(duration)}
        </span>
      </div>

      {/* centre play */}
      {!playing && (
        <button
          type="button"
          onClick={toggle}
          aria-label={started ? "Resume story" : `Watch client story: ${story.name}`}
          className="absolute inset-0 flex items-center justify-center bg-ink/25"
        >
          <span className="play-ring relative flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full bg-cream text-ink shadow-[0_18px_40px_-12px_rgba(0,15,51,0.7)] transition-transform duration-300 hover:scale-105">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M7 4.5v15l13-7.5-13-7.5z" />
            </svg>
          </span>
        </button>
      )}

      {/* transport */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 via-ink/50 to-transparent px-4 pb-3.5 pt-10">
        <div
          role="slider"
          aria-label="Seek"
          aria-valuemin={0}
          aria-valuemax={Math.round(duration)}
          aria-valuenow={Math.round(time)}
          tabIndex={0}
          onClick={seek}
          onKeyDown={(e) => {
            const v = videoRef.current;
            if (!v) return;
            if (e.key === "ArrowRight") v.currentTime = Math.min(duration, v.currentTime + 5);
            if (e.key === "ArrowLeft") v.currentTime = Math.max(0, v.currentTime - 5);
          }}
          className="group/bar relative h-5 cursor-pointer"
        >
          <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-cream/25" />
          <span
            className="absolute left-0 top-1/2 h-[3px] -translate-y-1/2 bg-gold"
            style={{ width: `${progress}%` }}
          />
          <span
            className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cream opacity-0 transition-opacity group-hover/bar:opacity-100"
            style={{ left: `${progress}%` }}
          />
        </div>
        <div className="mt-1 flex items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pause" : "Play"}
            className="flex h-9 w-9 items-center justify-center rounded-full text-cream transition hover:bg-cream/15"
          >
            {playing ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M7 4.5v15l13-7.5-13-7.5z" />
              </svg>
            )}
          </button>
          <span className="data-mono text-[11px] text-cream/85">
            {formatDuration(time)} / {formatDuration(duration)}
          </span>
          <span className="ml-auto flex items-center gap-1">
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? "Unmute" : "Mute"}
              className="flex h-9 w-9 items-center justify-center rounded-full text-cream transition hover:bg-cream/15"
            >
              {muted ? (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M11 5L6 9H3v6h3l5 4V5zM16 9l6 6M22 9l-6 6" />
                </svg>
              ) : (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M11 5L6 9H3v6h3l5 4V5zM15.5 8.5a5 5 0 010 7M18.5 5.5a9 9 0 010 13" />
                </svg>
              )}
            </button>
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label="Fullscreen"
              className="flex h-9 w-9 items-center justify-center rounded-full text-cream transition hover:bg-cream/15"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
              </svg>
            </button>
          </span>
        </div>
      </div>
    </div>
  );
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

  // Dialog content (player, transcript) mounts on first open only,
  // so closed dialogs cost nothing at page load. Latch during render
  // so the first open mounts content in the same commit.
  const [mounted, setMounted] = useState(false);
  if (open && !mounted) setMounted(true);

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
      className="oct-cut bg-base-2 ring-1 ring-line-2 m-auto max-h-[92vh] w-[min(94vw,880px)] overflow-y-auto p-0 text-cream backdrop:bg-ink/85 backdrop:backdrop-blur-sm"
      aria-label={`Client story: ${story.name}`}
    >
      {mounted && (
      <div className="relative p-6 sm:p-9">
        <div className="flex items-start justify-between gap-4">
          <div>
            <Stars />
            <h3 className="font-display mt-3 text-3xl">{story.name}</h3>
            <p className="data-mono mt-1.5 text-cream/75">
              {[storyMeta(story), story.source].filter(Boolean).join(" · ")}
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
          <div className="mt-7 grid items-start gap-7 md:grid-cols-[auto_1fr]">
            {story.video.kind === "file" ? (
              <FilmPlayer story={story} active={open} />
            ) : (
              <iframe
                title={`Client story: ${story.name}`}
                src={
                  story.video.kind === "youtube"
                    ? `https://www.youtube-nocookie.com/embed/${story.video.src}?autoplay=1&rel=0`
                    : `https://player.vimeo.com/video/${story.video.src}?autoplay=1`
                }
                className="oct-cut-sm mx-auto aspect-[9/16] h-[min(68vh,560px)] w-auto max-w-full bg-black"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            )}
            <div>
              <p className="client-voice text-[1.35rem] leading-snug text-cream">“{story.pullQuote}”</p>
              <p className="mt-4 text-[15px] leading-relaxed text-cream/80">{story.quote}</p>
              <p className="data-mono mt-5 text-cream/60">
                CAPTIONS ARE BURNED INTO THE RECORDING · {formatDuration(story.video.durationSeconds)}
              </p>
              <details className="mt-4">
                <summary className="cursor-pointer text-sm font-medium text-cream underline decoration-gold decoration-2 underline-offset-4">
                  Read the transcript
                </summary>
                <p className="mt-2 text-[15px] leading-relaxed text-cream/80">{story.video.transcript}</p>
              </details>
            </div>
          </div>
        ) : (
          <div className="mt-7">
            <p className="client-voice text-[1.5rem] leading-snug text-cream">“{story.quote}”</p>
            <p className="data-mono mt-6 inline-block border border-ink-line px-3 py-1.5 text-cream/75">
              WRITTEN GOOGLE REVIEW — SHOWN IN FULL, UNEDITED
            </p>
          </div>
        )}
      </div>
      )}
    </dialog>
  );
}

/**
 * Cinematic client-film facade. Stories with a real recording show the
 * film's poster frame; written reviews keep the designed poster treatment.
 * Click opens the story dialog, where the film plays.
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
        className="film-card group block w-full text-left transition-transform duration-300 hover:-translate-y-1"
        aria-haspopup="dialog"
        aria-label={
          hasFilm
            ? `Watch client story: ${story.name}`
            : `Read the full review from ${story.name}`
        }
      >
        <span className="film-stage oct-cut relative block aspect-[9/16] overflow-hidden">
          {hasFilm ? (
            <>
              <Image
                src={story.video!.poster}
                alt=""
                fill
                priority={size === "feature"}
                sizes="(max-width: 768px) 80vw, 400px"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-ink/30" aria-hidden="true" />
              <span className="absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-ink via-ink/70 to-transparent" aria-hidden="true" />
            </>
          ) : (
            <>
              <span className="film-zoom contour-field absolute inset-0" aria-hidden="true" />
              <span
                className="font-display pointer-events-none absolute -right-3 bottom-24 select-none text-[8.5rem] leading-none text-cream/[0.055]"
                aria-hidden="true"
              >
                {initials(story.name)}
              </span>
            </>
          )}
          <span className="absolute inset-0 flex flex-col p-5 sm:p-7">
            <span className="flex items-start justify-between gap-3">
              <span className="oct-cut-sm flex h-11 w-11 items-center justify-center bg-cream font-display text-sm text-ink">
                {initials(story.name)}
              </span>
              <span className="data-mono border border-gold/50 bg-ink/40 px-2.5 py-1 text-[10px] tracking-[0.14em] text-gold-pale backdrop-blur-sm">
                {hasFilm ? `CLIENT STORY · ${formatDuration(story.video!.durationSeconds)}` : "WRITTEN REVIEW"}
              </span>
            </span>
            <span className="mt-auto">
              {!hasFilm && (
                <span
                  className={`client-voice block text-cream ${
                    size === "feature"
                      ? "text-[1.45rem] leading-[1.2] sm:text-[1.7rem]"
                      : "line-clamp-4 text-[1.1rem] leading-[1.22]"
                  }`}
                >
                  “{story.pullQuote}”
                </span>
              )}
              <span className={`${hasFilm ? "" : "mt-4"} block border-t border-cream/15 pt-3.5`}>
                <span className="font-condensed block text-[15px] uppercase leading-snug tracking-wide text-cream">
                  {story.name}
                </span>
                <span className="mt-0.5 block text-[13px] leading-snug text-cream/75">
                  {storyMeta(story) || "Google review"}
                </span>
                <span className="mt-3 flex items-center justify-between">
                  <Stars className="h-3 w-3" />
                  {hasFilm ? (
                    <>
                      <span className="data-mono text-cream/60">9:16</span>
                      <span className="play-ring relative flex h-11 w-11 items-center justify-center rounded-full bg-cream text-ink transition-transform duration-300 group-hover:scale-110">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M7 4.5v15l13-7.5-13-7.5z" />
                        </svg>
                      </span>
                    </>
                  ) : (
                    <span className="flex items-center gap-2 font-condensed text-sm font-bold uppercase tracking-wide text-gold-pale">
                      Read it in full
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cream text-ink transition-transform duration-300 group-hover:translate-x-1">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                          <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                      </span>
                    </span>
                  )}
                </span>
                <span className="mt-4 block h-[3px] w-full bg-cream/15" aria-hidden="true">
                  <span className="block h-full w-[16%] bg-gold" />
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

/**
 * Google review card — written proof, kept visually distinct from the
 * client films: white card, source labelled, full text one click away.
 */
export function ReviewCard({ story }: { story: ClientStory }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="oct-cut group flex h-full w-full flex-col bg-panel p-6 text-left ring-1 ring-lavender-mid transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_44px_-26px_rgba(0,23,77,0.45)]"
        aria-haspopup="dialog"
      >
        <span className="flex items-center justify-between gap-3">
          <Stars />
          <span className="index-word chip-ink oct-cut-sm inline-flex px-2.5 py-1 text-[11px]">Google review</span>
        </span>
        <span className="client-voice mt-4 line-clamp-4 text-lg leading-relaxed text-coal">
          “{story.quote}”
        </span>
        <span className="mt-auto pt-5">
          <span className="font-display block text-lg font-bold text-coal">{story.name}</span>
          <span className="data-mono mt-1 block text-slate">
            {[story.role, story.country].filter(Boolean).join(" · ").toUpperCase()}
          </span>
          <span className="mt-3 inline-block font-condensed text-base font-bold uppercase tracking-wide text-signal-deep underline decoration-gold decoration-2 underline-offset-4 group-hover:text-cream">
            Read the full review →
          </span>
        </span>
      </button>
      <StoryDialog story={story} open={open} onClose={() => setOpen(false)} />
    </>
  );
}
