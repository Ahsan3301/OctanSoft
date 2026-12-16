"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * One scroll loop for the whole site's depth effects.
 * - [data-speed="0.2"]: moves vertically by speed x distance from viewport centre.
 * - [data-stack]: stacked cards get --cover (0 to 1) as the next card slides over.
 * - [data-rise]: gets --rise (0 to 1) as it travels from the bottom to the middle of the viewport.
 * - .h5 hero: pointer tilt sets --mx / --my (-1 to 1) for layered depth.
 * Off under reduced motion and on touch screens for pointer tilt.
 */
export function Parallax() {
  const path = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const speedEls = [...document.querySelectorAll<HTMLElement>("[data-speed]")];
    const stackEls = [...document.querySelectorAll<HTMLElement>("[data-stack]")];
    const riseEls = [...document.querySelectorAll<HTMLElement>("[data-rise]")];
    const frame = () => {
      raf = 0;
      const vh = window.innerHeight;
      const narrow = window.innerWidth < 900;
      for (const el of speedEls) {
        if (narrow) { if (el.style.translate) el.style.translate = ""; continue; }
        const r = el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > 2 * vh) continue;
        const d = r.top + r.height / 2 - vh / 2;
        el.style.translate = `0 ${(-d * Number(el.dataset.speed)).toFixed(1)}px`;
      }
      stackEls.forEach((el, i) => {
        const next = stackEls[i + 1];
        if (!next) return el.style.setProperty("--cover", "0");
        const nt = next.getBoundingClientRect().top;
        const top = el.getBoundingClientRect().top;
        const cover = Math.min(1, Math.max(0, 1 - (nt - top) / el.offsetHeight));
        el.style.setProperty("--cover", cover.toFixed(3));
      });
      for (const el of riseEls) {
        const r = el.getBoundingClientRect();
        const k = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.6)));
        el.style.setProperty("--rise", k.toFixed(3));
      }
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(frame); };
    frame();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);

    // Pointer depth on the hero
    const hero = document.querySelector<HTMLElement>(".h5");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let praf = 0, tx = 0, ty = 0, cx = 0, cy = 0;
    const ease = () => {
      cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
      hero?.style.setProperty("--mx", cx.toFixed(3));
      hero?.style.setProperty("--my", cy.toFixed(3));
      praf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.001 ? requestAnimationFrame(ease) : 0;
    };
    const move = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
      if (!praf) praf = requestAnimationFrame(ease);
    };
    if (hero && fine) hero.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      hero?.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
      cancelAnimationFrame(praf);
    };
  }, [path]);
  return null;
}
