"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { SiteFrame } from "@/components/v4/SiteFrame";
import { projects } from "@/content/work";

/**
 * Selected work as a rail: the section pins while vertical scroll moves the
 * row of full, uncropped client sites sideways. On touch screens and under
 * reduced motion it is a plain swipeable row.
 */
const picks = ["arlington-auto-care", "ironclad-cases", "gobi-overland", "summerland-pools", "odeeo", "callvix", "camille-cares", "osobniasistent"];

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
          <h2>Twelve products, all still live.</h2>
          <Link className="tlink" href="/work/">All projects</Link>
        </div>
        <div ref={track} className="rail-track">
          {items.map((p) => (
            <Link key={p.slug} href={`/work/${p.slug}/`} className="rail-item">
              <SiteFrame slug={p.slug} />
              <span className="rail-cap">
                <b>{p.name}</b>
                <span>{p.sector}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
