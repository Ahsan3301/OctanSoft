"use client";

import { useEffect, useRef, useState } from "react";

const weeks = [
  ["Week 1", "Wireframes and content map signed off"],
  ["Week 2", "Homepage and product pages on staging"],
  ["Week 3", "Checkout, shipping rules, analytics"],
  ["Week 4", "Speed pass, SEO, handover call"],
] as const;

/**
 * The Build Room log plays like a real project: each week moves from
 * NEXT to IN BUILD to DONE in turn while the card is on screen, then the
 * project ships and the cycle restarts. Static (week 3 in build) for
 * reduced-motion visitors.
 */
export function BuildLog() {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(2); // index of the week in build; 4 = shipped
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval> | null = null;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !timer) {
          setStep(0);
          timer = setInterval(() => setStep((s) => (s >= 5 ? 0 : s + 1)), 1700);
        } else if (!e.isIntersecting && timer) {
          clearInterval(timer);
          timer = null;
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (timer) clearInterval(timer);
    };
  }, []);

  const shipped = step >= 4;
  const pct = Math.min(100, Math.round((Math.min(step, 4) / 4) * 100));

  return (
    <div ref={ref}>
      <div className="log">
        {weeks.map(([wk, tx], i) => {
          const state = i < step ? "done" : i === step ? "now" : "next";
          return (
            <div key={wk} className={`log-row is-${state}`}>
              <span className="wk">{wk}</span>
              <span className="tx">{tx}</span>
              <span className={`s ${state}`}>{state === "done" ? "DONE" : state === "now" ? "IN BUILD" : "NEXT"}</span>
            </div>
          );
        })}
      </div>
      <div className="ui-prog" aria-hidden="true">
        <span>{shipped ? "Shipped. Handover call booked." : "Build progress"}</span>
        <b>{pct}%</b>
        <i><em style={{ width: `${pct}%` }} /></i>
      </div>
    </div>
  );
}
