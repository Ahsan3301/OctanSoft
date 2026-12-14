"use client";

import { useEffect } from "react";

/**
 * Writes scroll progress (0 → 1) as --p on every element matching the
 * selector: 0 when its top sits at the top of the viewport, 1 once it has
 * scrolled one viewport-height past. Drives CSS-only scroll motion.
 */
export function ScrollVar({ selector }: { selector: string }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = [...document.querySelectorAll<HTMLElement>(selector)];
    if (!els.length) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (const el of els) {
        const r = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, -r.top / vh + 0.15));
        el.style.setProperty("--p", p.toFixed(3));
      }
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [selector]);
  return null;
}
