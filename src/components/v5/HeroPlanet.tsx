"use client";

import { useEffect, useRef } from "react";

/** Mounts the three.js planet into the hero on capable desktops; the image planet stays as fallback. */
export function HeroPlanet() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const hero = canvas?.closest<HTMLElement>(".h5");
    if (!canvas || !hero) return;
    const ok =
      window.matchMedia("(min-width: 900px) and (hover: hover)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      !!document.createElement("canvas").getContext("webgl2");
    if (!ok) return;
    let dead = false;
    let h: { setScroll: (p: number) => void; setPointer: (x: number, y: number) => void; dispose: () => void } | null = null;
    const onScroll = () => h?.setScroll(Math.min(1, Math.max(0, window.scrollY / hero.offsetHeight)));
    const onMove = (e: PointerEvent) => h?.setPointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    const start = () =>
      import("./hero-planet").then(({ createHeroPlanet }) => {
        if (dead) return;
        h = createHeroPlanet({ canvas, host: canvas, texture: "/images/v5/earth-night.webp", onReady: () => !dead && hero.classList.add("has-3d") });
        onScroll();
      });
    // Let the hero's first paint and entrance finish before pulling in three.js.
    const idle = typeof window.requestIdleCallback === "function";
    const id = idle ? window.requestIdleCallback(() => void start(), { timeout: 1500 }) : window.setTimeout(() => void start(), 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    hero.addEventListener("pointermove", onMove);
    return () => {
      dead = true;
      if (idle) window.cancelIdleCallback(id); else window.clearTimeout(id);
      window.removeEventListener("scroll", onScroll);
      hero.removeEventListener("pointermove", onMove);
      h?.dispose();
    };
  }, []);
  return <canvas ref={ref} className="h5-gl" aria-hidden="true" />;
}
