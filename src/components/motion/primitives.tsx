"use client";

import * as m from "motion/react-m";
import {
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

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
  amount = 0.25,
}: {
  children: ReactNode;
  className?: string;
  amount?: number;
}) {
  return (
    <m.div
      className={className}
      variants={revealParent}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount, margin: "-60px" }}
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
export function Parallax({
  children,
  distance = 56,
  className,
}: {
  children: ReactNode;
  distance?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const raw = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  const y = useSpring(raw, { stiffness: 110, damping: 30, mass: 0.4 });
  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ""}`}>
      <m.div style={{ y: reduce ? 0 : y }} className="h-full w-full">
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
  if (reduce) return <span className={className}>{text}</span>;
  const words = text.split(" ");
  return (
    <span className={className} aria-label={text} role="text">
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom" aria-hidden="true">
          <m.span
            className={`inline-block will-change-transform ${sheen ? `word-sheen word-sheen-${sheen}` : ""}`}
            style={sheen ? { animationDelay: `${i * 0.45}s` } : undefined}
            initial={{ y: "115%" }}
            {...(immediate
              ? { animate: { y: "0%" } }
              : { whileInView: { y: "0%" }, viewport: { once: true, margin: "-60px" } })}
            transition={{ duration: 0.75, ease: EASE, delay: 0.06 + i * 0.055 }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </m.span>
        </span>
      ))}
    </span>
  );
}

/** Gold tick that grows from the left when it enters view. */
export function GrowTick({ className = "h-[3px] w-12 bg-gold" }: { className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <span className={`block ${className}`} aria-hidden="true" />;
  return (
    <m.span
      className={`block origin-left ${className}`}
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: EASE }}
    />
  );
}
