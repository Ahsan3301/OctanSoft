"use client";

import { useEffect, useRef } from "react";
import { projects } from "@/content/work";
import posters from "@/content/posters.json";

const isPhone = (full: string) => full.endsWith("-m.webp");
const slice = (full: string) => (posters as unknown as Record<string, [number, number]>)[full];

/** Phone-sized copy written by scripts/make-posters.mjs: 960px for desktop captures, 210px for phone captures. */
const small = (src: string, full: string) => src.replace(/\.webp$/, isPhone(full) ? "-210.webp" : "-960.webp");

/**
 * Image attributes for the top slice of a full-length capture (scripts/make-posters.mjs), or for the
 * capture itself if it has none. The browser takes the smaller copy where that is all the screen can show.
 */
export function poster(full: string): { src: string; srcSet?: string; sizes?: string; width?: number; height?: number } {
  const size = slice(full);
  if (!size) return { src: full };
  const src = full.replace(/\.webp$/, "-top.webp");
  return {
    src,
    srcSet: `${small(src, full)} ${isPhone(full) ? 210 : 960}w, ${src} ${size[0]}w`,
    sizes: isPhone(full) ? "(max-width: 640px) 17vw, (max-width: 1023px) 18vw, 205px" : "(max-width: 640px) 82vw, (max-width: 1023px) 88vw, 1012px",
    width: size[0],
    height: size[1],
  };
}

/** True once the image on screen is the whole capture, not just its top slice. */
export function isFull(img: HTMLImageElement, full: string) {
  const size = slice(full);
  return !size || img.naturalHeight / img.naturalWidth > (size[1] / size[0]) * 1.05;
}

/** Runs `load` once the pointer has rested on `host`, so cards that merely scroll past under it load nothing. */
export function onRest(host: Element, load: () => void) {
  let t = 0;
  const enter = () => {
    const y = window.scrollY;
    window.clearTimeout(t);
    // Still scrolling: look again shortly.
    t = window.setTimeout(() => (window.scrollY === y ? load() : enter()), 160);
  };
  const leave = () => window.clearTimeout(t);
  host.addEventListener("pointerenter", enter);
  host.addEventListener("pointerleave", leave);
  if (host.matches(":hover")) enter();
  return () => {
    leave();
    host.removeEventListener("pointerenter", enter);
    host.removeEventListener("pointerleave", leave);
  };
}

/** Swaps an <img> between its top slice and the full capture; the full is decoded before it is shown. */
export function scrollImage(img: HTMLImageElement, full: string) {
  const { src: top, srcSet = "", sizes = "" } = poster(full);
  let loader: HTMLImageElement | null = null;
  return {
    load() {
      if (loader || top === full || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const next = (loader = new Image());
      // The small copy only where it covers every pixel the screen can show.
      const need = img.offsetWidth * window.devicePixelRatio;
      const pick = isPhone(full) && need > 0 && need <= 210 ? small(full, full) : full;
      next.src = pick;
      next.decode().then(
        () => {
          if (loader !== next) return;
          img.removeAttribute("srcset");
          img.src = pick;
        },
        () => {
          if (loader === next) loader = null;
        },
      );
    },
    unload() {
      loader = null;
      if (img.getAttribute("src") === top) return;
      // Off screen: jump back to the top without animating, so the short slice is never scrolled past.
      img.style.transition = "none";
      img.sizes = sizes;
      img.srcset = srcSet;
      img.src = top;
      void img.offsetHeight;
      requestAnimationFrame(() => (img.style.transition = ""));
    },
    cancel() {
      loader = null;
    },
  };
}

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
    const imgs = [...root.querySelectorAll("img")];
    const shots = projects.find((x) => x.slug === slug)?.shots;
    const fulls = [shots?.d, shots?.m].filter((s): s is string => !!s);
    const swaps = imgs.map((img, i) => scrollImage(img, fulls[i]));
    const measure = () => {
      views.forEach((v, i) => {
        const img = v.querySelector("img");
        if (!img) return;
        const dist = isFull(img, fulls[i]) ? img.offsetHeight - v.offsetHeight : 0;
        v.style.setProperty("--dist", `${-Math.max(0, dist)}px`);
        v.style.setProperty("--dur", `${Math.min(18, Math.max(5, dist / 360)).toFixed(2)}s`);
      });
    };
    imgs.forEach((i) => i.addEventListener("load", measure));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    const touch = !window.matchMedia("(hover: hover)").matches;
    const load = () => swaps.forEach((s) => s.load());
    const io = new IntersectionObserver(
      ([e]) => {
        root.classList.toggle("dv-auto", touch && e.isIntersecting);
        if (touch && e.isIntersecting) load();
      },
      { threshold: 0.5 },
    );
    io.observe(root);
    // Touch: drop back to the top slices once the card is completely off screen.
    const gone = new IntersectionObserver(([e]) => {
      if (touch && !e.isIntersecting) {
        swaps.forEach((s) => s.unload());
        measure();
      }
    });
    gone.observe(root);
    // Hover: the CSS scrolls on hovering the card or the link around it.
    const host: Element = root.closest("a") ?? root;
    const stopRest = touch ? undefined : onRest(host, load);
    return () => {
      imgs.forEach((i) => i.removeEventListener("load", measure));
      ro.disconnect();
      io.disconnect();
      gone.disconnect();
      stopRest?.();
      swaps.forEach((s) => s.cancel());
    };
  }, [slug]);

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
          <img {...poster(p.shots.d)} alt={`${p.name} website on desktop`} loading={priority ? "eager" : "lazy"} decoding="async" />
        </div>
      </div>
      {p.shots.m && (
      <div className="dv-phone">
        <div className="dv-view">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img {...poster(p.shots.m)} alt={`${p.name} website on mobile`} loading={priority ? "eager" : "lazy"} decoding="async" />
        </div>
      </div>
      )}
    </div>
  );
}
