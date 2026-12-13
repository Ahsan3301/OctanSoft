"use client";

import * as m from "motion/react-m";
import { useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

/**
 * Octagon cursor ring: a brand-geometry accent that trails the native
 * cursor on fine pointers. The native cursor stays visible; the ring
 * expands over interactive elements. CSS keeps it hidden for touch and
 * reduced-motion users (see .cursor-ring in globals.css).
 */
export function CursorRing() {
  const [active, setActive] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 260, damping: 24, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 260, damping: 24, mass: 0.4 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement | null;
      setActive(Boolean(t?.closest("a, button, summary, [data-cursor]")));
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  return (
    <m.div
      aria-hidden="true"
      className="cursor-ring pointer-events-none fixed left-0 top-0 z-[90]"
      style={{ x: sx, y: sy }}
    >
      <m.div
        animate={{
          scale: active ? 1.9 : 1,
          opacity: active ? 0.95 : 0.55,
          rotate: active ? 22.5 : 0,
        }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="oct-ring -ml-[11px] -mt-[11px] h-[22px] w-[22px]"
      />
    </m.div>
  );
}
