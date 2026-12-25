"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { onScrollFrame, setVar } from "@/lib/scroll-frame";

/** Process stages on a line that fills as you scroll; each stage lights when the line reaches it. */
export function StageTrack({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const ol = ref.current;
    if (!ol) return;
    return onScrollFrame(() => {
      const mark = window.innerHeight * 0.6;
      const r = ol.getBoundingClientRect();
      const fill = Math.min(1, Math.max(0, (mark - r.top) / r.height)).toFixed(3);
      const items = [...ol.children];
      const lit = items.map((li) => li.getBoundingClientRect().top + 60 < mark);
      return () => {
        setVar(ol, "--fill", fill);
        items.forEach((li, i) => li.classList.toggle("is-lit", lit[i]));
      };
    });
  }, []);
  return <ol ref={ref} className="ip-track-line">{children}</ol>;
}
