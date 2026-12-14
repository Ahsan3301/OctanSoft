"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { ClientStory } from "@/content/testimonials";
import type { Project } from "@/content/work";

/**
 * Heavy below-fold islands, code-split and gated by proximity.
 * The server renders a pixel-matched static first frame (the
 * fallback); the island's chunk preloads 1600px out and swaps in
 * 700px out, so its code never blocks the initial load and the
 * swap happens offscreen.
 */
const loadFilmPortal = () => import("./FilmPortal").then((m) => m.FilmPortal);
const loadProcessDeck = () => import("./ProcessDeck").then((m) => m.ProcessDeck);
const loadWorkSlider = () => import("./WorkSlider").then((m) => m.WorkSlider);
const loadPricingCards = () => import("./PricingCards").then((m) => m.PricingCards);

const FilmPortalImpl = dynamic(loadFilmPortal);
const ProcessDeckImpl = dynamic(loadProcessDeck);
const WorkSliderImpl = dynamic(loadWorkSlider);
const PricingCardsImpl = dynamic(loadPricingCards);

function IslandGate({
  load,
  fallback,
  children,
}: {
  load: () => Promise<unknown>;
  fallback: ReactNode;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const preload = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          // Swap only once the chunk is in hand; until then the
          // static first frame stays, so a fast fling on a slow
          // connection never meets a blank island.
          load()
            .then(() => setReady(true))
            .catch(() => {});
          preload.disconnect();
        }
      },
      { rootMargin: "1600px" },
    );
    const show = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          show.disconnect();
        }
      },
      { rootMargin: "700px" },
    );
    preload.observe(el);
    show.observe(el);
    return () => {
      preload.disconnect();
      show.disconnect();
    };
  }, [load]);

  return <div ref={ref}>{near && ready ? children : fallback}</div>;
}

export function LazyFilmPortal({
  stories,
  fallback,
}: {
  stories: ClientStory[];
  fallback: ReactNode;
}) {
  return (
    <IslandGate load={loadFilmPortal} fallback={fallback}>
      <FilmPortalImpl stories={stories} />
    </IslandGate>
  );
}

export function LazyProcessDeck({
  steps,
  fallback,
}: {
  steps: readonly { title: string; body: string; detail: string }[];
  fallback: ReactNode;
}) {
  return (
    <IslandGate load={loadProcessDeck} fallback={fallback}>
      <ProcessDeckImpl steps={steps} />
    </IslandGate>
  );
}

export function LazyWorkSlider({
  projects,
  fallback,
}: {
  projects: Project[];
  fallback: ReactNode;
}) {
  return (
    <IslandGate load={loadWorkSlider} fallback={fallback}>
      <WorkSliderImpl projects={projects} />
    </IslandGate>
  );
}

export function LazyPricingCards({ fallback }: { fallback: ReactNode }) {
  return (
    <IslandGate load={loadPricingCards} fallback={fallback}>
      <PricingCardsImpl />
    </IslandGate>
  );
}
