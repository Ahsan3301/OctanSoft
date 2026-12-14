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
      className={`shot-frame relative flex ${aspect} w-full max-w-full flex-col overflow-hidden rounded-[14px] border border-line bg-panel transition-colors duration-200 group-hover:border-primary`}
    >
      <span className="flex h-8 shrink-0 items-center gap-3 border-b border-line bg-base-2 px-3.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-dim/60" />
          <span className="h-2 w-2 rounded-full bg-dim/60" />
          <span className="h-2 w-2 rounded-full bg-dim/60" />
        </span>
        <span className="min-w-0 truncate text-[11px] text-muted">{domain}</span>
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
      </span>
    </span>
  );
}
