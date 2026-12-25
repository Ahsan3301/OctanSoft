"use client";

import { useEffect } from "react";
import { layersOf, onScrollFrame, setVar } from "@/lib/scroll-frame";

/**
 * Writes scroll progress (0 → 1) as --p on every element matching the
 * selector: 0 when its top sits at the top of the viewport, 1 once it has
 * scrolled one viewport-height past. Only for browsers without scroll timelines;
 * the others run the same motion from v5.css without any script.
 */
export function ScrollVar({ selector }: { selector: string }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || CSS.supports("animation-timeline: scroll()")) return;
    const els = [...document.querySelectorAll<HTMLElement>(selector)];
    if (!els.length) return;
    const layers = els.map(layersOf);
    return onScrollFrame(() => {
      const vh = window.innerHeight;
      const ps = els.map((el) => Math.min(1, Math.max(0, -el.getBoundingClientRect().top / vh + 0.15)).toFixed(3));
      return () => layers.forEach((ls, i) => ls.forEach((l) => setVar(l, "--p", ps[i])));
    });
  }, [selector]);
  return null;
}
