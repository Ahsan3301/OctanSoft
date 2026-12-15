"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/**
 * Floating dock at the bottom of the screen (desktop). On the homepage it
 * tracks the section in view and slides a highlight to it; elsewhere it marks
 * the current page. It tucks into a slim bar while you scroll down and opens
 * again when you scroll up or stop.
 */
const items = [
  { id: "work", label: "Work", page: "/work/" },
  { id: "services", label: "Services", page: "/services/" },
  { id: "process", label: "Process", page: "/process/" },
  { id: "reach", label: "Reach", page: "/about/" },
  { id: "stories", label: "Stories", page: "/client-stories/" },
  { id: "pricing", label: "Pricing", page: "/pricing/" },
];

export function Dock() {
  const path = usePathname() || "/";
  const home = path === "/";
  const [active, setActive] = useState<string | null>(null);
  const [tucked, setTucked] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null);

  // Which section is in view (homepage only).
  useEffect(() => {
    if (!home) return;
    let raf = 0;
    const pick = () => {
      raf = 0;
      const line = window.innerHeight * 0.45;
      let cur: string | null = null;
      const ids = new Set(items.map((i) => i.id));
      for (const el of document.querySelectorAll<HTMLElement>("main section")) {
        const r = el.getBoundingClientRect();
        if (r.top <= line && r.bottom > line) cur = ids.has(el.id) ? el.id : null;
      }
      setActive(cur);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(pick); };
    pick();
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      cancelAnimationFrame(raf);
    };
  }, [home]);

  // Tuck while scrolling down, open on scroll up or when scrolling stops.
  useEffect(() => {
    let last = window.scrollY;
    let t: ReturnType<typeof setTimeout>;
    const on = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) > 6) setTucked(y > last && y > 400);
      last = y;
      clearTimeout(t);
      t = setTimeout(() => setTucked(false), 900);
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      clearTimeout(t);
    };
  }, []);

  const current = home ? active : items.find((i) => path.startsWith(i.page))?.id ?? null;

  // Slide the highlight under the current item.
  useEffect(() => {
    const nav = navRef.current;
    const el = nav?.querySelector<HTMLElement>(`[data-id="${current}"]`);
    if (!nav || !el) return setPill(null);
    setPill({ x: el.offsetLeft, w: el.offsetWidth });
  }, [current, tucked]);

  return (
    <nav ref={navRef} className={`dock${tucked ? " is-tucked" : ""}`} aria-label="Sections">
      {pill && <span className="dock-pill" style={{ transform: `translateX(${pill.x}px)`, width: pill.w }} aria-hidden="true" />}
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
      <Link className="dock-cta" href="/contact/">Book a call</Link>
    </nav>
  );
}
