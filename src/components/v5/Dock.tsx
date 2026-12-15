"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/**
 * v5 top navigation: "the horizon bar" (desktop).
 * - Over the hero it is a full-width transparent bar; once you scroll it
 *   condenses into a floating glass capsule.
 * - Its bottom edge is a thin horizon line that lights up with reading
 *   progress, with a glowing point travelling along it.
 * - The section (homepage) or page you are on gets a lit marker on that line.
 * - A live clock shows the time in Lahore and whether the studio is online.
 */
const items = [
  { id: "work", label: "Work", page: "/work/" },
  { id: "services", label: "Services", page: "/services/" },
  { id: "process", label: "Process", page: "/process/" },
  { id: "reach", label: "About", page: "/about/" },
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
  const home = path === "/";
  const [active, setActive] = useState<string | null>(null);
  const [solid, setSolid] = useState(false);
  const [clock, setClock] = useState<{ t: string; on: boolean } | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLElement>(null);
  const [mark, setMark] = useState<number | null>(null);

  // Scroll: condense, progress, and (homepage) which section is in view.
  useEffect(() => {
    let raf = 0;
    const ids = new Set(items.map((i) => i.id));
    const tick = () => {
      raf = 0;
      const y = window.scrollY;
      setSolid(y > 80);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      barRef.current?.style.setProperty("--prog", String(max > 0 ? Math.min(1, y / max) : 0));
      if (home) {
        const line = window.innerHeight * 0.45;
        let cur: string | null = null;
        for (const el of document.querySelectorAll<HTMLElement>("main section")) {
          const r = el.getBoundingClientRect();
          if (r.top <= line && r.bottom > line) cur = ids.has(el.id) ? el.id : null;
        }
        setActive(cur);
      }
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, [home]);

  useEffect(() => {
    const t = () => setClock(lahore(new Date()));
    t();
    const id = setInterval(t, 30000);
    return () => clearInterval(id);
  }, []);

  const current = home ? active : items.find((i) => path.startsWith(i.page))?.id ?? null;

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
    const t = setTimeout(measure, 650); // after the condense transition
    return () => clearTimeout(t);
  }, [current, solid]);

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
              href={home ? `#${i.id}` : i.page}
              className={current === i.id ? "is-on" : undefined}
              aria-current={current === i.id ? (home ? "location" : "page") : undefined}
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
        <span className="hbar-line" aria-hidden="true">
          <span className="hbar-fill" />
          <span className="hbar-dot" />
          {mark !== null && <span className="hbar-mark" style={{ transform: `translateX(${mark}px)` }} />}
        </span>
      </div>
    </header>
  );
}
