"use client";

import { useEffect, useRef } from "react";
import { projects } from "@/content/work";
import { Devices, isFull, onRest, poster, scrollImage } from "@/components/v5/Devices";

/**
 * A client site shown as a live browser window: full width, never cropped
 * at the sides. The full-length capture scrolls top-to-bottom on hover
 * (mode "hover") or continuously while in view (mode "view"). On touch
 * screens hover mode falls back to in-view scrolling.
 */
function SiteFrameInner({
  slug,
  mode = "hover",
  aspect = "16 / 10",
  tone = "dark",
  priority = false,
  className = "",
}: {
  slug: string;
  mode?: "hover" | "view";
  aspect?: string;
  tone?: "dark" | "light";
  priority?: boolean;
  className?: string;
}) {
  const p = projects.find((x) => x.slug === slug);
  const src = p?.shots?.d ?? p?.imageFull ?? p?.image ?? `/images/work/${slug}.webp`;
  const domain = p?.liveUrl ? p.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "") : `${slug}.com`;

  const frameRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const view = viewRef.current;
    const img = imgRef.current;
    if (!frame || !view || !img) return;
    const swap = scrollImage(img, src);
    const touch = !window.matchMedia("(hover: hover)").matches;
    const measure = () => {
      const full = isFull(img, src);
      const dist = full ? img.offsetHeight - view.offsetHeight : 0;
      if (!full) delete frame.dataset.ready;
      if (dist > 24) {
        frame.style.setProperty("--sf-dist", `${-dist}px`);
        frame.style.setProperty("--sf-dur", `${Math.min(14, Math.max(4, dist / 420)).toFixed(2)}s`);
        frame.style.setProperty("--sf-loop", `${Math.min(22, Math.max(9, dist / 160)).toFixed(2)}s`);
        frame.dataset.ready = "1";
      }
    };
    if (img.complete) measure();
    img.addEventListener("load", measure);
    const ro = new ResizeObserver(measure);
    ro.observe(view);
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          frame.classList.toggle("sf-live", e.isIntersecting);
          // "view" mode and touch screens scroll on their own while in view.
          if (e.isIntersecting && (touch || mode === "view")) swap.load();
        }),
      { threshold: 0.15 },
    );
    io.observe(frame);
    // Touch: drop back to the top slice once the frame is completely off screen.
    const gone = new IntersectionObserver(([e]) => {
      if (touch && !e.isIntersecting) {
        swap.unload();
        measure();
      }
    });
    gone.observe(frame);
    // Hover: the CSS also scrolls when an enclosing .group or .vid-host is hovered.
    const host: Element = frame.closest(".group, .vid-host") ?? frame;
    const load = () => swap.load();
    const stopRest = touch ? undefined : onRest(host, load);
    return () => {
      img.removeEventListener("load", measure);
      ro.disconnect();
      io.disconnect();
      gone.disconnect();
      stopRest?.();
      swap.cancel();
    };
  }, [src, mode]);

  return (
    <div ref={frameRef} className={`sf sf-${tone} ${className}`} data-mode={mode}>
      <div className="sf-bar" aria-hidden="true">
        <span className="sf-dots"><i /><i /><i /></span>
        <span className="sf-url">{domain}</span>
      </div>
      <div ref={viewRef} className="sf-view" style={{ aspectRatio: aspect }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imgRef}
          {...poster(src)}
          alt={p ? `${p.name} website` : ""}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="sf-img"
        />
      </div>
    </div>
  );
}

type Props = Parameters<typeof SiteFrameInner>[0] & { devices?: boolean };

/** Projects with desktop + mobile captures render as device mockups unless `devices={false}`. */
export function SiteFrame({ devices = true, ...props }: Props) {
  const p = projects.find((x) => x.slug === props.slug);
  if (devices && p?.shots) return <Devices slug={props.slug} priority={props.priority} />;
  return <SiteFrameInner {...props} />;
}
