"use client";

import { useEffect, useRef } from "react";

/**
 * A live-site preview frame: the full-page capture of a client website
 * scrolls slowly inside a browser-style frame while it is in view,
 * pauses on hover, and rests under reduced-motion preferences.
 */
export function ScrollingShot({
  src,
  alt,
  domain,
  aspect = "aspect-[16/10]",
  priority = false,
}: {
  src: string;
  alt: string;
  domain: string;
  aspect?: string;
  priority?: boolean;
}) {
  const frameRef = useRef<HTMLSpanElement>(null);
  const viewRef = useRef<HTMLSpanElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const view = viewRef.current;
    const img = imgRef.current;
    if (!frame || !view || !img) return;

    const measure = () => {
      const dist = img.offsetHeight - view.offsetHeight;
      if (dist > 40) {
        img.style.setProperty("--shot-dist", `${-dist}px`);
        img.style.setProperty("--shot-dur", `${Math.min(16, Math.max(7, dist / 85))}s`);
        frame.classList.add("shot-ready");
      } else {
        frame.classList.remove("shot-ready");
      }
    };
    if (img.complete) measure();
    img.addEventListener("load", measure);
    const ro = new ResizeObserver(measure);
    ro.observe(view);

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) frame.classList.toggle("is-live", e.isIntersecting);
      },
      { threshold: 0.02, rootMargin: "0px 0px 12% 0px" },
    );
    io.observe(frame);

    return () => {
      img.removeEventListener("load", measure);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <span
      ref={frameRef}
      className={`shot-frame oct-cut relative flex ${aspect} w-full max-w-full flex-col overflow-hidden bg-ink-2 ring-1 ring-ink-line transition-shadow duration-300 group-hover:ring-gold/70`}
    >
      <span className="flex h-9 shrink-0 items-center gap-3 border-b border-ink-line bg-ink px-3.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-cream/25" />
          <span className="h-2 w-2 rounded-full bg-cream/25" />
          <span className="h-2 w-2 rounded-full bg-signal" />
        </span>
        <span className="flex min-w-0 items-center gap-1.5 font-mono text-[11px] tracking-wide text-cream/60">
          <svg width="9" height="11" viewBox="0 0 9 11" fill="none" aria-hidden="true">
            <path d="M1.5 4.5V3a3 3 0 0 1 6 0v1.5M1 4.5h7V10H1z" stroke="currentColor" strokeWidth="1.1" />
          </svg>
          <span className="truncate">{domain}</span>
        </span>
        <span className="ml-auto flex shrink-0 items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-cream/70">
          <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
          Live
        </span>
      </span>
      <span ref={viewRef} className="relative flex min-h-0 flex-1 items-start justify-center overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          width={1024}
          height={4608}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="shot-img h-auto w-[min(100%,1024px)] shrink-0"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-ink/30 to-transparent"
        />
      </span>
    </span>
  );
}
