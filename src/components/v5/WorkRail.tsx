"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Devices } from "@/components/v5/Devices";
import { caseStudies, projects, showcase } from "@/content/work";

/**
 * Selected work as a rail: the section pins while vertical scroll moves the
 * row of client sites (desktop + phone mockups) sideways. On touch screens and under
 * reduced motion it is a plain swipeable row.
 */
const picks = showcase.slice(0, 8);

export function WorkRail() {
  const outer = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const items = picks.map((s) => projects.find((p) => p.slug === s)!).filter(Boolean);

  useEffect(() => {
    const o = outer.current, t = track.current;
    if (!o || !t) return;
    const mq = window.matchMedia("(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)");
    let raf = 0;
    const size = () => {
      if (!mq.matches) { o.style.height = ""; t.style.transform = ""; return; }
      const dist = t.scrollWidth - window.innerWidth + 80;
      o.style.height = `${window.innerHeight + Math.max(0, dist)}px`;
      o.dataset.dist = String(dist);
      move();
    };
    const move = () => {
      raf = 0;
      if (!mq.matches) return;
      const dist = Number(o.dataset.dist || 0);
      const p = Math.min(1, Math.max(0, -o.getBoundingClientRect().top / (o.offsetHeight - window.innerHeight)));
      t.style.transform = `translate3d(${-p * dist}px,0,0)`;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(move); };
    size();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", size);
    mq.addEventListener("change", size);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", size);
      mq.removeEventListener("change", size);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={outer} className="rail" id="work">
      <div className="rail-pin">
        <div className="wrap rail-head">
          <h2>Custom platforms first. All of it live.</h2>
          <Link className="tlink" href="/work/">All projects</Link>
        </div>
        <div ref={track} className="rail-track">
          {items.map((p, i) => (
            <Link
              key={p.slug}
              href={caseStudies.some((c) => c.project === p.slug) ? `/work/${p.slug}/` : p.liveUrl ?? "/work/"}
              {...(caseStudies.some((c) => c.project === p.slug) ? {} : { target: "_blank", rel: "noopener noreferrer" })}
              className={`rail-item${p.custom ? " is-custom" : ""}`}
            >
              <Devices slug={p.slug} priority={i === 0} />
              <span className="rail-cap">
                <span className="rail-name">
                  {p.custom && <i className="rail-tag">Custom build</i>}
                  <b>{p.name}</b>
                </span>
                <span>{p.custom ? p.category : p.sector}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
