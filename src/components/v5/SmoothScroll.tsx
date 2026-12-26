"use client";

import { useEffect } from "react";
import type Lenis from "lenis";

/** Areas with their own scrolling keep the browser's behaviour. */
const OWN_SCROLL = "dialog, textarea, select, [data-own-scroll]";

/**
 * Glides the page for wheel mice, whose notches otherwise arrive as hard steps.
 * Trackpads, touch, keyboard and scrollbar are left to the browser: they are
 * already smooth, and easing them again would feel like lag. Loaded after the
 * page, runs no frames while the page is still, and is off for reduced motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (!matchMedia("(any-pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let lenis: Lenis | undefined;
    let gone = false;
    let lastWheel = 0;
    let notched = false;

    // Someone who clicks, types a scroll key or goes back takes over from the glide.
    const settle = () => {
      if (lenis?.isScrolling === "smooth") lenis.reset();
    };

    import("lenis").then(({ default: Lenis }) => {
      if (gone) return;
      lenis = new Lenis({
        lerp: 0.11,
        autoRaf: true,
        stopInertiaOnNavigate: true,
        prevent: (node) => node.matches(OWN_SCROLL),
        virtualScroll: ({ event }) => {
          if (!(event instanceof WheelEvent)) return true;
          // Wheel notches come in steps of 120; trackpads send small uneven ones. Decided once per gesture.
          const step = (event as WheelEvent & { wheelDeltaY?: number }).wheelDeltaY ?? 0;
          if (event.timeStamp - lastWheel > 250) notched = step !== 0 && step % 120 === 0;
          lastWheel = event.timeStamp;
          if (notched && document.body.style.overflow !== "hidden") return true;
          settle();
          return false;
        },
      });
    });

    addEventListener("pointerdown", settle);
    addEventListener("keydown", settle);
    addEventListener("popstate", settle);
    return () => {
      gone = true;
      lenis?.destroy();
      removeEventListener("pointerdown", settle);
      removeEventListener("keydown", settle);
      removeEventListener("popstate", settle);
    };
  }, []);
  return null;
}
