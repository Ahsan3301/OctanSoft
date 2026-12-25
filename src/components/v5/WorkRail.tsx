"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { onScrollFrame } from "@/lib/scroll-frame";
import { Devices } from "@/components/v5/Devices";
import { caseStudies, projects, showcase } from "@/content/work";

/**
 * Selected work as a rail: the section pins while vertical scroll moves the
 * row of client sites (desktop + phone mockups) sideways. On touch screens and under
 * reduced motion it is a plain swipeable row.
 */
const picks = showcase.slice(0, 8);
/** Page scroll per pixel the row moves: below 1 the pinned stretch is shorter, so the page never feels stuck. */
const PACE = 0.6;

export function WorkRail() {
  const outer = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const meter = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLElement>(null);
  const items = picks.map((s) => projects.find((p) => p.slug === s)!).filter(Boolean);

  useEffect(() => {
    const o = outer.current, t = track.current;
    if (!o || !t) return;
    const mq = window.matchMedia("(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)");
    // With scroll timelines the browser moves the row itself (v5.css); otherwise it is moved here.
    const native = CSS.supports("animation-timeline: view()");
    let dist = 0, shown = 0;
    // Progress line and "n of 8", driven by the pinned scroll or by swiping
    const show = (p: number) => {
      if (!native || !mq.matches) meter.current?.style.setProperty("--rail", p.toFixed(3));
      const n = Math.round(p * (t.children.length - 1)) + 1;
      if (count.current && n !== shown) count.current.textContent = String((shown = n));
    };
    const swipe = () => { if (!mq.matches) show(t.scrollLeft / Math.max(1, t.scrollWidth - t.clientWidth)); };
    const size = () => {
      if (!mq.matches) { o.style.height = ""; t.style.transform = ""; return; }
      dist = Math.max(0, t.scrollWidth - window.innerWidth + 80);
      t.style.setProperty("--rail-dist", `${-dist}px`);
      o.style.height = `${window.innerHeight + dist * PACE}px`;
    };
    const move = () => {
      if (!mq.matches) return;
      const r = o.getBoundingClientRect(), vh = window.innerHeight;
      if (r.bottom < -vh || r.top > 2 * vh) return;
      const p = Math.min(1, Math.max(0, -r.top / (r.height - vh)));
      return () => {
        if (!native) t.style.transform = `translate3d(${-p * dist}px,0,0)`;
        show(p);
      };
    };
    size();
    const stop = onScrollFrame(move);
    t.addEventListener("scroll", swipe, { passive: true });
    window.addEventListener("resize", size);
    mq.addEventListener("change", size);
    return () => {
      t.removeEventListener("scroll", swipe);
      stop();
      window.removeEventListener("resize", size);
      mq.removeEventListener("change", size);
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
        <div className="wrap">
          <div ref={meter} className="rail-meter" aria-hidden="true">
            <span className="rail-line"><i /></span>
            <span className="rail-count"><b ref={count}>1</b> of {items.length}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
