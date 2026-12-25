"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { layersOf, onScrollFrame, setVar } from "@/lib/scroll-frame";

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
    const speedEls = [...document.querySelectorAll<HTMLElement>("[data-speed]")];
    const stackEls = [...document.querySelectorAll<HTMLElement>("[data-stack]")];
    const riseEls = [...document.querySelectorAll<HTMLElement>("[data-rise]")];
    const riseLayers = new Map(riseEls.map((el) => [el, layersOf(el)]));
    const near = new WeakSet<Element>();
    // Only measure what is within a screen of the viewport.
    const nearIo = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? near.add(e.target) : near.delete(e.target))), { rootMargin: "100% 0px" });
    speedEls.forEach((el) => nearIo.observe(el));
    const stop = onScrollFrame(() => {
      const vh = window.innerHeight;
      const narrow = window.innerWidth < 900;
      const writes: (() => void)[] = [];
      for (const el of speedEls) {
        if (narrow) { if (el.style.translate) writes.push(() => { el.style.translate = ""; }); continue; }
        if (!near.has(el)) continue;
        const r = el.getBoundingClientRect();
        const d = r.top + r.height / 2 - vh / 2;
        writes.push(() => { el.style.translate = `0 ${(-d * Number(el.dataset.speed)).toFixed(1)}px`; });
      }
      stackEls.forEach((el, i) => {
        const next = stackEls[i + 1];
        if (!next) return;
        const nt = next.getBoundingClientRect().top;
        const top = el.getBoundingClientRect().top;
        const cover = Math.min(1, Math.max(0, 1 - (nt - top) / el.offsetHeight));
        writes.push(() => setVar(el, "--cover", cover.toFixed(3)));
      });
      for (const el of riseEls) {
        const r = el.getBoundingClientRect();
        const k = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.6)));
        writes.push(() => riseLayers.get(el)!.forEach((l) => setVar(l, "--rise", k.toFixed(3))));
      }
      return () => writes.forEach((w) => w());
    });

    // The satellite is an SVG animation, which browsers keep running off screen: pause it there.
    const orbit = document.querySelector<SVGSVGElement>(".h5-orbit");
    const orbitIo = new IntersectionObserver(([e]) => (e.isIntersecting ? orbit?.unpauseAnimations() : orbit?.pauseAnimations()));
    if (orbit) orbitIo.observe(orbit);

    // Endless CSS animations rest while their section is off screen.
    const loops = [...document.querySelectorAll<HTMLElement>(".h5, .gg-row, .reach, .marquee-track, .hm-marquee")];
    const loopIo = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("is-away", !e.isIntersecting)), { rootMargin: "120px 0px" });
    loops.forEach((el) => loopIo.observe(el));

    // Pointer depth on the hero
    const hero = document.querySelector<HTMLElement>(".h5");
    const heroLayers = hero ? layersOf(hero) : [];
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let praf = 0, tx = 0, ty = 0, cx = 0, cy = 0;
    const ease = () => {
      cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
      for (const l of heroLayers) {
        setVar(l, "--mx", cx.toFixed(3));
        setVar(l, "--my", cy.toFixed(3));
      }
      praf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.001 ? requestAnimationFrame(ease) : 0;
    };
    const move = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
      if (!praf) praf = requestAnimationFrame(ease);
    };
    if (hero && fine) hero.addEventListener("pointermove", move);
    return () => {
      stop();
      nearIo.disconnect();
      orbitIo.disconnect();
      loopIo.disconnect();
      hero?.removeEventListener("pointermove", move);
      cancelAnimationFrame(praf);
    };
  }, [path]);
  return null;
}
