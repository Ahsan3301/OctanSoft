"use client";

import * as m from "motion/react-m";
import {
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

/**
 * True once the element has entered the viewport (or already sits above
 * it, e.g. the user scrolled past before hydration). Plain IO with an
 * already-passed check, so an entrance can never stay stuck hidden.
 */
// One passive scroll listener serves every useShowOnce subscriber;
// checks run in a single rAF batch instead of one listener per element.
const scrollSubscribers = new Set<() => boolean>();
let scrollRaf = 0;
function runScrollChecks() {
  scrollRaf = 0;
  for (const check of [...scrollSubscribers]) {
    if (check()) scrollSubscribers.delete(check);
  }
  if (scrollSubscribers.size === 0) {
    window.removeEventListener("scroll", onSharedScroll);
  }
}
function onSharedScroll() {
  if (!scrollRaf) scrollRaf = requestAnimationFrame(runScrollChecks);
}
function subscribeScrollCheck(check: () => boolean) {
  if (scrollSubscribers.size === 0) {
    window.addEventListener("scroll", onSharedScroll, { passive: true });
  }
  scrollSubscribers.add(check);
  return () => {
    scrollSubscribers.delete(check);
    if (scrollSubscribers.size === 0) {
      window.removeEventListener("scroll", onSharedScroll);
    }
  };
}

function useShowOnce<T extends HTMLElement>(ref: React.RefObject<T | null>) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let unsubscribe = () => {};
    const cleanup = () => {
      io.disconnect();
      unsubscribe();
    };
    const check = () => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || (r.top < window.innerHeight && r.bottom > 0)) {
        setShow(true);
        cleanup();
        return true;
      }
      return false;
    };
    // IO alone can miss an element that crosses the viewport between
    // sampling frames during a fast glide; the shared scroll check is
    // the safety net so an entrance can never stay stuck hidden.
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShow(true);
          cleanup();
        } else {
          check();
        }
      },
      { rootMargin: "-60px" },
    );
    if (check()) return;
    io.observe(el);
    unsubscribe = subscribeScrollCheck(check);
    return cleanup;
  }, [ref]);
  return show;
}
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

export const revealParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};
export const revealChild = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE },
  },
};
export const revealClip = {
  hidden: { clipPath: "inset(0 0 100% 0)" },
  show: {
    clipPath: "inset(0 0 0% 0)",
    transition: { duration: 0.9, ease: EASE },
  },
};

export function Reveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
  amount?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const show = useShowOnce(ref);
  return (
    <m.div
      ref={ref}
      className={className}
      variants={revealParent}
      initial="hidden"
      animate={show ? "show" : "hidden"}
    >
      {children}
    </m.div>
  );
}

export function RevealItem({
  children,
  className,
  clip = false,
}: {
  children: ReactNode;
  className?: string;
  clip?: boolean;
}) {
  return (
    <m.div className={className} variants={clip ? revealClip : revealChild}>
      {children}
    </m.div>
  );
}

/** Scroll-linked parallax. Inner content should be scaled ~1.12 so edges never show. */
/** Coarse pointers get gentler parallax: small screens, thumb scrolling. */
const COARSE_QUERY = "(pointer: coarse)";
function subscribeCoarse(onStoreChange: () => void) {
  const mq = window.matchMedia(COARSE_QUERY);
  mq.addEventListener("change", onStoreChange);
  return () => mq.removeEventListener("change", onStoreChange);
}
function getCoarseSnapshot() {
  return window.matchMedia(COARSE_QUERY).matches;
}
function getCoarseServerSnapshot() {
  return false;
}
function useCoarsePointer() {
  return useSyncExternalStore(
    subscribeCoarse,
    getCoarseSnapshot,
    getCoarseServerSnapshot,
  );
}

/**
 * Scroll-linked parallax. Positive distance = foreground (moves up
 * faster than the page); negative = background (lags behind).
 * Transform-only, direct scroll-linked (no spring lag), off under reduced motion,
 * halved on coarse pointers.
 */
export function Parallax({
  children,
  distance = 24,
  className,
  clip = true,
}: {
  children: ReactNode;
  distance?: number;
  className?: string;
  /** Clip the moving layer to the wrapper (backgrounds) or let a
      foreground frame drift freely within its cell. */
  clip?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const coarse = useCoarsePointer();
  const effective = coarse ? distance * 0.45 : distance;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [effective, -effective]);
  return (
    <div ref={ref} className={`${clip ? "overflow-hidden" : ""} ${className ?? ""}`}>
      <m.div style={{ y: reduce ? 0 : y }} className="h-full w-full">
        {children}
      </m.div>
    </div>
  );
}

/**
 * Parallax for absolutely-positioned background layers (aurora blobs,
 * contours). The caller positions the layer (usually absolute inset-0);
 * the section's own overflow clips the drift.
 */
export function ParallaxLayer({
  children,
  distance = -20,
  className,
}: {
  children: ReactNode;
  distance?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const coarse = useCoarsePointer();
  const effective = coarse ? distance * 0.45 : distance;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [effective, -effective]);
  return (
    <div ref={ref} className={className} aria-hidden="true">
      <m.div style={{ y: reduce ? 0 : y }} className="relative h-full w-full">
        {children}
      </m.div>
    </div>
  );
}

/** Magnetic hover: element eases toward the cursor within a small clamp. Desktop pointers only. */
export function Magnetic({
  children,
  strength = 0.35,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 16, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 180, damping: 16, mass: 0.3 });

  function onMove(e: React.MouseEvent) {
    if (reduce || !ref.current) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  }
  function onLeave() {
    x.set(0);
    y.set(0);
  }
  return (
    <m.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: sx, y: sy }}
      className={className}
    >
      {children}
    </m.div>
  );
}

/** Count-up for real proof numbers. Renders final value immediately for no-JS/SSR. */
export function Counter({
  value,
  suffix = "",
  className,
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(value);
  const started = useRef(false);

  useEffect(() => {
    if (reduce || started.current) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || started.current) return;
        started.current = true;
        const t0 = performance.now();
        const dur = 1100;
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          setDisplay(Math.round(value * eased));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        io.disconnect();
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduce, value]);

  return (
    <span ref={ref} className={className}>
      {display}
      {suffix}
    </span>
  );
}

/** Line-mask headline lines (CSS animation; server-rendered lines, zero CLS). */
export function MaskedLines({
  lines,
  className,
  lineClassName,
}: {
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
}) {
  return (
    <span className={className}>
      {lines.map((line, i) => (
        <span key={i} className="line-mask">
          <span
            className={`line-mask-inner ${lineClassName ?? ""}`}
            style={{ animationDelay: `${0.05 + i * 0.09}s` }}
          >
            {line}
          </span>
        </span>
      ))}
    </span>
  );
}

/**
 * Heading animation: words rise out of a mask one after another.
 * `immediate` runs on mount (page heroes); otherwise it plays when the
 * heading scrolls into view. Reduced-motion users get plain text.
 */
export function AnimatedTitle({
  text,
  immediate = false,
  sheen,
  className,
}: {
  text: string;
  immediate?: boolean;
  /** Living light sweep per word: dark = coal/violet, light = cream/gold. */
  sheen?: "dark" | "light";
  className?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  // Observe the wrapper, not the words: a word translated below its
  // overflow-hidden mask has an empty intersection rect, so whileInView
  // on the word itself never fires and the title stays hidden.
  const inView = useShowOnce(ref);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const r = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(r);
  }, []);
  if (reduce) return <span className={className}>{text}</span>;
  const words = text.split(" ");
  const show = immediate ? mounted : inView;
  return (
    <span ref={ref} className={className} aria-label={text} role="text">
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom" aria-hidden="true">
          <span
            className={`title-word ${show ? "title-word-in" : ""} ${sheen ? `word-sheen word-sheen-${sheen}` : ""}`}
            style={{
              transitionDelay: `${0.06 + i * 0.055}s`,
              ...(sheen ? { animationDelay: `${i * 0.45}s` } : {}),
            }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
    </span>
  );
}

/** Gold tick that grows from the left when it enters view. */
export function GrowTick({ className = "h-[3px] w-12 bg-gold" }: { className?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const show = useShowOnce(ref);
  if (reduce) return <span className={`block ${className}`} aria-hidden="true" />;
  return (
    <span
      ref={ref}
      className={`grow-tick block ${show ? "grow-tick-in" : ""} ${className}`}
      aria-hidden="true"
    />
  );
}
