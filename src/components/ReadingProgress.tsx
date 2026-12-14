"use client";

import * as m from "motion/react-m";
import { useScroll, useSpring } from "motion/react";

/** Slim primary reading-progress bar pinned to the top of article pages. */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  return (
    <m.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-primary"
      style={{ scaleX }}
    />
  );
}
