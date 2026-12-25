"use client";

import { useEffect, useRef } from "react";
import { projects } from "@/content/work";

/**
 * A project shown on two devices: a desktop browser window with the phone
 * version standing in front of it. Both hold full-length captures of the live
 * site; hovering the card (or the card coming into view on touch screens)
 * scrolls both pages top to bottom at a reading pace.
 */
export function Devices({ slug, priority = false, size = "md" }: { slug: string; priority?: boolean; size?: "md" | "lg" }) {
  const p = projects.find((x) => x.slug === slug);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const views = [...root.querySelectorAll<HTMLElement>(".dv-view")];
    const measure = () => {
      views.forEach((v) => {
        const img = v.querySelector("img");
        if (!img) return;
        const dist = img.offsetHeight - v.offsetHeight;
        v.style.setProperty("--dist", `${-Math.max(0, dist)}px`);
        v.style.setProperty("--dur", `${Math.min(18, Math.max(5, dist / 360)).toFixed(2)}s`);
      });
    };
    const imgs = [...root.querySelectorAll("img")];
    imgs.forEach((i) => (i.complete ? measure() : i.addEventListener("load", measure)));
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    const touch = !window.matchMedia("(hover: hover)").matches;
    const io = new IntersectionObserver(([e]) => root.classList.toggle("dv-auto", touch && e.isIntersecting), { threshold: 0.5 });
    io.observe(root);
    return () => {
      imgs.forEach((i) => i.removeEventListener("load", measure));
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  if (!p?.shots) return null;
  const domain = p.liveUrl?.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") ?? `${slug}.com`;

  return (
    <div ref={ref} className={`dv dv-${size}${p.shots.m ? "" : " dv-solo"}`}>
      <div className="dv-desk">
        <div className="dv-bar" aria-hidden="true">
          <i /><i /><i />
          <span>{domain}</span>
        </div>
        <div className="dv-view">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.shots.d} alt={`${p.name} website on desktop`} loading={priority ? "eager" : "lazy"} decoding="async" />
        </div>
      </div>
      {p.shots.m && (
      <div className="dv-phone">
        <div className="dv-view">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.shots.m} alt={`${p.name} website on mobile`} loading={priority ? "eager" : "lazy"} decoding="async" />
        </div>
      </div>
      )}
    </div>
  );
}
