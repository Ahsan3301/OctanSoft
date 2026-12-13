"use client";

import * as m from "motion/react-m";
import { useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

type Step = { title: string; body: string; detail: string };

function DeckCard({
  step,
  index,
  total,
  progress,
}: {
  step: Step;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  const scale = useTransform(progress, [index / total, 1], [1, 0.93]);
  const dim = useTransform(progress, [index / total, 1], [0, 0.35]);
  return (
    <div className="sticky" style={{ top: `${104 + index * 16}px` }}>
      <m.article
        style={{ scale: reduce ? 1 : scale }}
        className="oct-cut aurora-dark relative overflow-hidden p-6 text-cream ring-1 ring-ink-line sm:p-8"
      >
        <m.span
          aria-hidden="true"
          style={{ opacity: reduce ? 0 : dim }}
          className="pointer-events-none absolute inset-0 bg-ink"
        />
        <span
          className="font-display pointer-events-none absolute -right-2 -top-6 select-none text-[7rem] leading-none text-cream/[0.05]"
          aria-hidden="true"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-12">
          <p className="font-display text-5xl text-cream lg:col-span-2">
            {String(index + 1).padStart(2, "0")}
          </p>
          <div className="lg:col-span-6">
            <h3 className="font-display text-2xl sm:text-3xl">{step.title}</h3>
            <p className="mt-3 max-w-xl leading-relaxed text-cream/82">{step.body}</p>
          </div>
          <p className="data-mono leading-relaxed text-cream/65 lg:col-span-4">{step.detail.toUpperCase()}</p>
        </div>
      </m.article>
    </div>
  );
}

/** Sticky stacking deck: each step sticks, the next slides over it.
 *  A slim progress rail tracks which stage is on top. */
export function ProcessDeck({ steps }: { steps: readonly Step[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const barScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <div className="relative">
      <div className="absolute -left-1 top-0 hidden h-full lg:block" aria-hidden="true">
        <div className="sticky top-32 flex flex-col items-center gap-3">
          {steps.map((step, i) => (
            <DeckDot key={step.title} index={i} total={steps.length} progress={scrollYProgress} />
          ))}
          <div className="relative mt-1 h-24 w-[3px] bg-ink-line">
            <m.div className="absolute inset-x-0 top-0 h-full origin-top bg-gold" style={{ scaleY: barScale }} />
          </div>
        </div>
      </div>
      <div ref={ref} className="space-y-6 lg:pl-14">
        {steps.map((step, i) => (
          <DeckCard key={step.title} step={step} index={i} total={steps.length} progress={scrollYProgress} />
        ))}
      </div>
    </div>
  );
}

function DeckDot({ index, total, progress }: { index: number; total: number; progress: MotionValue<number> }) {
  const bg = useTransform(
    progress,
    [index / total, (index + 0.5) / total, (index + 1) / total],
    ["rgba(242,245,251,0.25)", "#3D7BFF", "rgba(242,245,251,0.25)"]
  );
  return <m.span className="block h-2 w-2 rotate-45" style={{ backgroundColor: bg }} />;
}
