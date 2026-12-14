"use client";

import { useMemo, useState } from "react";
import { Parallax } from "./motion/primitives";
import { AnimatePresence, m } from "motion/react";
import { projects } from "@/content/work";
import { WorkCard } from "./ui";

/** Sector filter over the full project grid, with animated reflow. */
export function WorkFilter() {
  const sectors = useMemo(
    () => ["All work", ...Array.from(new Set(projects.map((p) => p.category)))],
    []
  );
  const [active, setActive] = useState("All work");
  const shown = active === "All work" ? projects : projects.filter((p) => p.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by type">
        {sectors.map((s) => (
          <button
            key={s}
            type="button"
            role="tab"
            aria-selected={active === s}
            onClick={() => setActive(s)}
            className={`oct-cut-sm px-4 py-2.5 font-condensed text-sm font-bold uppercase tracking-wide transition ${
              active === s ? "btn-gold" : "border border-line text-ink hover:bg-paper-2"
            }`}
          >
            {s}
          </button>
        ))}
      </div>
      <p className="data-mono mt-5 text-slate">
        {active === "All" ? "ALL PROJECTS" : active.toUpperCase()}
      </p>
      <m.div layout className="work-grid grid-cols-1 mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <m.div
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <Parallax clip={false} distance={10}><WorkCard project={p} /></Parallax>
            </m.div>
          ))}
        </AnimatePresence>
      </m.div>
    </div>
  );
}
