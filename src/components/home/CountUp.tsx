"use client";

import { useEffect, useRef, useState } from "react";

/** Counts a figure like "$250K+", "12" or "5.0" up from zero once, when it scrolls into view. */
export function CountUp({ value }: { value: string }) {
  const m = value.match(/^([^\d]*)([\d.]+)(.*)$/);
  const prefix = m?.[1] ?? "";
  const target = m ? parseFloat(m[2]) : 0;
  const decimals = m?.[2].includes(".") ? m[2].split(".")[1].length : 0;
  const suffix = m?.[3] ?? "";
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(target);

  useEffect(() => {
    const el = ref.current;
    if (!el || !m || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const dur = 1400;
        const tick = (t: number) => {
          const k = Math.min(1, (t - t0) / dur);
          setN(target * (1 - Math.pow(1 - k, 3)));
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  if (!m) return <>{value}</>;
  return (
    <span ref={ref} aria-label={value}>
      {prefix}
      {n.toFixed(decimals)}
      {suffix}
    </span>
  );
}
