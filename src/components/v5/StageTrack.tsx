"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Process stages on a line that fills as you scroll; each stage lights when the line reaches it. */
export function StageTrack({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const ol = ref.current;
    if (!ol) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const mark = window.innerHeight * 0.6;
      const r = ol.getBoundingClientRect();
      ol.style.setProperty("--fill", Math.min(1, Math.max(0, (mark - r.top) / r.height)).toFixed(3));
      for (const li of ol.children) li.classList.toggle("is-lit", li.getBoundingClientRect().top + 60 < mark);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <ol ref={ref} className="ip-track-line">{children}</ol>;
}
