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

  const scrubbing = useRef(false);
  const seekTo = (el: HTMLElement, clientX: number) => {
    const v = videoRef.current;
    const d = duration || v?.duration || 0;
    if (!v || !d) return;
    const rect = el.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    v.currentTime = ratio * d;
    setTime(v.currentTime);
  };
  const onBarDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    scrubbing.current = true;
    seekTo(e.currentTarget, e.clientX);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* capture unavailable: move events still arrive while over the bar */
    }
  };
  const onBarMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (scrubbing.current) seekTo(e.currentTarget, e.clientX);
  };
  const onBarUp = () => {
    scrubbing.current = false;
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
      className="rounded-[14px] relative mx-auto aspect-[9/16] h-[min(72vh,600px)] w-auto max-w-full overflow-hidden bg-black border border-line"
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
          <span className="flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full bg-primary text-base transition-colors duration-200 hover:bg-[#6cb4ff]">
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
          onPointerDown={onBarDown}
          onPointerMove={onBarMove}
          onPointerUp={onBarUp}
          onPointerCancel={onBarUp}
          onClick={(e) => e.stopPropagation()}
          onKeyDown={(e) => {
            const v = videoRef.current;
            if (!v) return;
            if (e.key === "ArrowRight") v.currentTime = Math.min(duration, v.currentTime + 5);
            if (e.key === "ArrowLeft") v.currentTime = Math.max(0, v.currentTime - 5);
            setTime(v.currentTime);
          }}
          className="group/bar relative h-6 cursor-pointer touch-none select-none"
        >
          <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-cream/25" />
          <span
            className="absolute left-0 top-1/2 h-[3px] -translate-y-1/2 bg-primary"
            style={{ width: `${progress}%` }}
          />
          <span
            className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cream shadow transition-transform group-hover/bar:scale-125"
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
      className="border border-line bg-card m-auto max-h-[92vh] w-[min(94vw,880px)] overflow-y-auto p-0 text-cream backdrop:bg-ink/85 backdrop:backdrop-blur-sm"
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
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-text hover:bg-panel"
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
                className="rounded-[14px] mx-auto aspect-[9/16] h-[min(68vh,560px)] w-auto max-w-full bg-black"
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
                <summary className="cursor-pointer text-sm font-medium text-cream underline decoration-primary decoration-2 underline-offset-4">
                  Read the transcript
                </summary>
                <p className="mt-2 text-[15px] leading-relaxed text-cream/80">{story.video.transcript}</p>
              </details>
            </div>
          </div>
        ) : (
          <div className="mt-7">
            <p className="client-voice text-[1.5rem] leading-snug text-cream">“{story.quote}”</p>
            <p className="data-mono mt-6 inline-block border border-line rounded-lg px-3 py-1.5 text-cream/75">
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
 * Client-film facade. Stories with a real recording show the film's poster
 * frame with a play button; written reviews show a quote card. Caption row
 * (name, role) sits below. Click opens the story dialog, where the film plays.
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
        className="film-card group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        aria-haspopup="dialog"
        aria-label={
          hasFilm
            ? `Watch client story: ${story.name}`
            : `Read the full review from ${story.name}`
        }
      >
        <span className="cut relative block aspect-[9/16] overflow-hidden bg-card transition-transform duration-300 group-hover:-translate-y-1" style={{ ["--cut" as string]: "26px" }}>
          {hasFilm ? (
            <>
              <Image
                src={story.video!.poster}
                alt=""
                fill
                priority={size === "feature"}
                sizes="(max-width: 768px) 80vw, 400px"
                className="object-cover object-center"
              />
              <span className="absolute inset-0 flex items-center justify-center">
                <span
                  aria-hidden="true"
                  className="cut flex h-16 w-16 items-center justify-center bg-white text-navy shadow-lg transition-transform duration-200 group-hover:scale-105"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" className="ml-0.5">
                    <path d="M7 4.5v15l13-7.5-13-7.5z" />
                  </svg>
                </span>
              </span>
            </>
          ) : (
            <span className="flex h-full flex-col p-5 sm:p-6">
              <Stars className="h-3.5 w-3.5" />
              <span
                className={`client-voice mt-4 block text-text ${
                  size === "feature"
                    ? "text-[1.45rem] leading-[1.2]"
                    : "line-clamp-[10] text-[1.1rem] leading-[1.3]"
                }`}
              >
                “{story.pullQuote}”
              </span>
              <span className="mt-auto pt-4 text-sm font-semibold text-primary">Read it in full →</span>
            </span>
          )}
        </span>
        <span className="mt-3 block">
          <span className="block text-[15px] font-semibold leading-snug text-white">{story.name}</span>
          <span className="mt-0.5 block text-sm leading-snug text-steel">
            {storyMeta(story) || "Google review"}
          </span>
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
        className="group flex h-full w-full flex-col rounded-[14px] border border-line bg-panel p-6 text-left transition-colors duration-200 hover:border-primary"
        aria-haspopup="dialog"
      >
        <span className="flex items-center justify-between gap-3">
          <Stars />
          <span className="inline-flex rounded-md border border-line-2 px-2.5 py-1 text-[11px] font-semibold text-muted">Google review</span>
        </span>
        <span className="client-voice mt-4 line-clamp-4 text-lg leading-relaxed text-text">
          “{story.quote}”
        </span>
        <span className="mt-auto pt-5">
          <span className="block text-lg font-semibold text-text">{story.name}</span>
          <span className="mt-1 block text-sm text-muted">
            {[story.role, story.country].filter(Boolean).join(" · ").toUpperCase()}
          </span>
          <span className="mt-3 inline-block text-sm font-semibold text-primary group-hover:text-cyan">
            Read the full review →
          </span>
        </span>
      </button>
      <StoryDialog story={story} open={open} onClose={() => setOpen(false)} />
    </>
  );
}
