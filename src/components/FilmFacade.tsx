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
 * 9:16 film player. Native <video> with a quiet custom transport:
 * controls show while paused or when the pointer moves, then fade out.
 * Poster-first, so no video bytes load until the dialog opens.
 */
function FilmPlayer({ story, active }: { story: ClientStory; active: boolean }) {
  const video = story.video!;
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scrubbing = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(video.durationSeconds);
  const [chrome, setChrome] = useState(true);

  const play = useCallback(() => {
    videoRef.current?.play().catch(() => {
      /* autoplay refused: play button stays visible */
    });
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (active) play();
    else v.pause();
  }, [active, play]);

  useEffect(() => () => {
    if (hideTimer.current) clearTimeout(hideTimer.current);
  }, []);

  const wake = useCallback(() => {
    setChrome(true);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => {
      if (!scrubbing.current && videoRef.current && !videoRef.current.paused) setChrome(false);
    }, 2200);
  }, []);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) play();
    else v.pause();
    wake();
  };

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
    wake();
  };

  const toggleFullscreen = () => {
    const el = frameRef.current;
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else el.requestFullscreen?.().catch(() => {});
  };

  const progress = duration ? Math.min(100, (time / duration) * 100) : 0;
  const showChrome = chrome || !playing;
  const iconBtn =
    "flex h-9 w-9 items-center justify-center rounded-lg text-white/90 transition-colors hover:bg-white/15 hover:text-white";

  return (
    <div
      ref={frameRef}
      onPointerMove={wake}
      onPointerLeave={() => playing && setChrome(false)}
      className="film-player relative aspect-[9/16] h-full max-h-full w-auto max-w-full overflow-hidden rounded-xl bg-black"
      style={{ cursor: showChrome ? "default" : "none" }}
    >
      <video
        ref={videoRef}
        src={video.src}
        poster={video.poster}
        preload="none"
        playsInline
        muted={muted}
        className="absolute inset-0 h-full w-full object-cover"
        onPlay={() => {
          setPlaying(true);
          wake();
        }}
        onPause={() => {
          setPlaying(false);
          setChrome(true);
        }}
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

      {!playing && (
        <button
          type="button"
          onClick={toggle}
          aria-label={time > 0 ? "Resume" : `Play client story: ${story.name}`}
          className="absolute inset-0 flex items-center justify-center bg-black/20"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-[#00091f] shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-transform duration-150 hover:scale-105">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="ml-1">
              <path d="M7 4.5v15l13-7.5-13-7.5z" />
            </svg>
          </span>
        </button>
      )}

      <div
        className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-3 pb-2.5 pt-12 transition-opacity duration-300 ${
          showChrome ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div
          role="slider"
          aria-label="Seek"
          aria-valuemin={0}
          aria-valuemax={Math.round(duration)}
          aria-valuenow={Math.round(time)}
          aria-valuetext={`${formatDuration(time)} of ${formatDuration(duration)}`}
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
          className="group/bar relative mx-1 h-5 cursor-pointer touch-none select-none"
        >
          <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-white/25 transition-[height] group-hover/bar:h-1.5" />
          <span
            className="absolute left-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-white transition-[height] group-hover/bar:h-1.5"
            style={{ width: `${progress}%` }}
          />
          <span
            className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_1px_4px_rgba(0,0,0,0.4)]"
            style={{ left: `${progress}%` }}
          />
        </div>
        <div className="flex items-center gap-1">
          <button type="button" onClick={toggle} aria-label={playing ? "Pause" : "Play"} className={iconBtn}>
            {playing ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <rect x="6" y="4.5" width="4" height="15" rx="1" />
                <rect x="14" y="4.5" width="4" height="15" rx="1" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M7 4.5v15l13-7.5-13-7.5z" />
              </svg>
            )}
          </button>
          <span className="px-1 text-[12px] font-medium tabular-nums text-white/90">
            {formatDuration(time)} <span className="text-white/50">/ {formatDuration(duration)}</span>
          </span>
          <span className="ml-auto flex items-center">
            <button type="button" onClick={() => setMuted((m) => !m)} aria-label={muted ? "Unmute" : "Mute"} className={iconBtn}>
              {muted ? (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11 5L6 9H3v6h3l5 4V5zM16 9l6 6M22 9l-6 6" />
                </svg>
              ) : (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11 5L6 9H3v6h3l5 4V5zM15.5 8.5a5 5 0 010 7M18.5 5.5a9 9 0 010 13" />
                </svg>
              )}
            </button>
            <button type="button" onClick={toggleFullscreen} aria-label="Fullscreen" className={iconBtn}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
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
  const [showTranscript, setShowTranscript] = useState(false);

  // Content mounts on first open only, so closed dialogs cost nothing.
  const [mounted, setMounted] = useState(false);
  if (open && !mounted) setMounted(true);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const meta = storyMeta(story);
  const hasFile = story.video?.kind === "file";

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="story-dialog m-auto w-[min(94vw,980px)] max-w-none overflow-visible rounded-2xl border border-white/10 bg-[#00091f] p-0 text-left text-[#c6d2e6] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.8)] backdrop:bg-[#00091f]/80 backdrop:backdrop-blur-md max-md:max-h-[92vh] max-md:overflow-y-auto"
      aria-label={`Client story: ${story.name}`}
    >
      {mounted && (
        <div className="relative grid md:h-[min(86vh,720px)] md:grid-cols-[auto_1fr]">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 md:right-4 md:top-4"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>

          {story.video && (
            <div className="flex justify-center p-3 max-md:aspect-[9/16] max-md:max-h-[70vh] md:h-full md:p-4 md:pr-0">
              {hasFile ? (
                <FilmPlayer story={story} active={open} />
              ) : (
                <iframe
                  title={`Client story: ${story.name}`}
                  src={
                    story.video.kind === "youtube"
                      ? `https://www.youtube-nocookie.com/embed/${story.video.src}?autoplay=1&rel=0`
                      : `https://player.vimeo.com/video/${story.video.src}?autoplay=1`
                  }
                  className="aspect-[9/16] h-full w-auto max-w-full rounded-xl bg-black"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>
          )}

          <div className="flex min-h-0 flex-col p-6 pt-5 md:overflow-y-auto md:p-10 md:pr-14">
            <div className="flex items-center gap-3 text-[13px] font-medium text-[#86a5cf]">
              <Stars className="h-3.5 w-3.5" />
              <span>
                {story.video ? `Client story · ${formatDuration(story.video.durationSeconds)}` : "Google review"}
              </span>
            </div>
            <h3 className="mt-4 text-[28px] font-semibold leading-tight tracking-[-0.02em] text-white md:text-[34px]">
              {story.name}
            </h3>
            {meta && <p className="mt-1 text-[15px] text-[#86a5cf]">{meta}</p>}

            <blockquote className="mt-7 border-l-2 border-[#3d9bff] pl-5 text-[20px] font-medium leading-[1.4] tracking-[-0.01em] text-white md:text-[22px]">
              “{story.video ? story.pullQuote : story.quote}”
            </blockquote>

            {story.video && (
              <>
                <p className="mt-6 text-[15px] leading-relaxed text-[#b9c6dc]">{story.quote}</p>
                <div className="mt-6 border-t border-white/10 pt-5">
                  <button
                    type="button"
                    onClick={() => setShowTranscript((s) => !s)}
                    aria-expanded={showTranscript}
                    className="flex w-full items-center justify-between text-left text-[14px] font-semibold text-white"
                  >
                    Full transcript
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      aria-hidden="true"
                      className={`text-[#86a5cf] transition-transform duration-200 ${showTranscript ? "rotate-180" : ""}`}
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </button>
                  {showTranscript && (
                    <p className="mt-3 text-[14px] leading-relaxed text-[#9fb2d0]">{story.video.transcript}</p>
                  )}
                </div>
              </>
            )}

            <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
              <a href="/contact/" className="btn btn-grad">
                Start a project <span className="arr">→</span>
              </a>
              <span className="text-[13px] text-[#7c90b4]">
                {story.video ? "Recorded by the client. Unedited." : "Shown in full, unedited."}
              </span>
            </div>
          </div>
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
