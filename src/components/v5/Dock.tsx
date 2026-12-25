"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { onScrollFrame } from "@/lib/scroll-frame";

/**
 * v5 top navigation: "the horizon bar" (desktop).
 * - Over the hero it is a full-width transparent bar; once you scroll it
 *   condenses into a floating glass capsule.
 * - Its bottom edge is a thin horizon line that lights up with reading
 *   progress, with a glowing point travelling along it.
 * - The page you are on gets a lit marker on that line.
 * - A live clock shows the time in Lahore and whether the studio is online.
 */
const items = [
  { id: "home", label: "Home", page: "/" },
  { id: "reach", label: "About", page: "/about/" },
  { id: "services", label: "Services", page: "/services/" },
  { id: "work", label: "Work", page: "/work/" },
  { id: "process", label: "Process", page: "/process/" },
  { id: "stories", label: "Stories", page: "/client-stories/" },
  { id: "pricing", label: "Pricing", page: "/pricing/" },
  { id: "insights", label: "Insights", page: "/insights/" },
];

function lahore(d: Date) {
  const t = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit" }).format(d);
  const h = +new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Karachi", hour: "numeric", hourCycle: "h23" }).format(d);
  return { t, on: h >= 10 && h < 23 };
}

export function Dock() {
  const path = usePathname() || "/";
  const [solid, setSolid] = useState(false);
  const [clock, setClock] = useState<{ t: string; on: boolean } | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const [mark, setMark] = useState<number | null>(null);

  // Scroll: condense and reading progress. With scroll timelines the browser moves the progress itself (v5.css).
  useEffect(() => {
    const native = CSS.supports("animation-timeline: scroll()");
    return onScrollFrame(() => {
      const y = window.scrollY;
      if (native) return () => setSolid(y > 80);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, y / max) : 0;
      return () => {
        setSolid(y > 80);
        // Written straight to the two moving parts, so the rest of the bar is left alone.
        if (fillRef.current) fillRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
        if (dotRef.current) dotRef.current.style.transform = `translateX(${(p * 100).toFixed(2)}%)`;
      };
    });
  }, []);

  useEffect(() => {
    const t = () => setClock(lahore(new Date()));
    t();
    const id = setInterval(t, 30000);
    return () => clearInterval(id);
  }, []);

  const current = items.find((i) => (i.page === "/" ? path === "/" : path.startsWith(i.page)))?.id ?? null;

  // Marker under the current item, measured against the horizon line.
  useEffect(() => {
    const measure = () => {
      const el = navRef.current?.querySelector<HTMLElement>(`[data-id="${current}"]`);
      const line = barRef.current?.querySelector<HTMLElement>(".hbar-line");
      if (!el || !line) return setMark(null);
      const lb = line.getBoundingClientRect(), eb = el.getBoundingClientRect();
      setMark(eb.left - lb.left + eb.width / 2);
    };
    measure();
    // Follows window resizes and the web font arriving.
    const ro = new ResizeObserver(measure);
    // The logo, menu and clock widths decide where the menu sits.
    barRef.current?.querySelectorAll(".hbar-logo, .hbar-nav, .hbar-right").forEach((el) => ro.observe(el));
    if (lineRef.current) ro.observe(lineRef.current);
    return () => ro.disconnect();
  }, [current]);

  return (
    <header ref={barRef} className={`hbar${solid ? " is-solid" : ""}`}>
      <div className="hbar-in">
        <Link href="/" className="hbar-logo" aria-label="OctanSoft home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/brand/logo-mark-transparent.webp" alt="" width={28} height={28} />
          <span>octansoft</span>
        </Link>
        <nav ref={navRef} className="hbar-nav" aria-label="Primary">
          {items.map((i) => (
            <Link
              key={i.id}
              data-id={i.id}
              href={i.page}
              className={current === i.id ? "is-on" : undefined}
              aria-current={current === i.id ? "page" : undefined}
            >
              {i.label}
            </Link>
          ))}
        </nav>
        <div className="hbar-right">
          <span className={`hbar-clock${clock?.on ? " on" : ""}`} suppressHydrationWarning>
            <i aria-hidden="true" />
            Lahore {clock?.t ?? "--:--"}
            <em>{clock ? (clock.on ? "Studio online" : "Building overnight") : ""}</em>
          </span>
          <Link className="hbar-cta" href="/contact/">Book a call</Link>
        </div>
        <span ref={lineRef} className="hbar-line" aria-hidden="true">
          <span ref={fillRef} className="hbar-fill" />
          <span ref={dotRef} className="hbar-dot" />
          {mark !== null && <span className="hbar-mark" style={{ transform: `translateX(${mark}px)` }} />}
        </span>
      </div>
    </header>
  );
}
