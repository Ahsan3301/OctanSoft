"use client";

import { useEffect, useRef } from "react";
import { projects } from "@/content/work";
import { Devices } from "@/components/v5/Devices";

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
    const measure = () => {
      const dist = img.offsetHeight - view.offsetHeight;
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
      (es) => es.forEach((e) => frame.classList.toggle("sf-live", e.isIntersecting)),
      { threshold: 0.15 },
    );
    io.observe(frame);
    return () => {
      img.removeEventListener("load", measure);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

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
          src={src}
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
