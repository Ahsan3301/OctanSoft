"use client";

import { useEffect, useRef, useState } from "react";
import { onScrollFrame, whenStill } from "@/lib/scroll-frame";

/**
 * The globe returns: Lahore and the markets we ship to, with arcs drawn out
 * from the studio as the section scrolls into view. Local time for each place
 * updates live. Positions are percentages over the globe image, computed from
 * real latitude/longitude with an orthographic projection fitted to the image
 * (landmark error about 10px). New York sits behind the horizon, so its pin
 * marks the western limb in the direction of the US.
 */
const hub = { name: "Lahore", tz: "Asia/Karachi", x: 61.03, y: 71.14, lat: 31.55, lon: 74.34 };
const places = [
  { name: "UAE", city: "Dubai", tz: "Asia/Dubai", lat: 25.2, lon: 55.27, x: 51.24, y: 77.79 },
  { name: "Canada", city: "Toronto", tz: "America/Toronto", lat: 43.65, lon: -79.38, x: 25, y: 57, edge: true, flip: true },
  { name: "UK", city: "London", tz: "Europe/London", lat: 51.5, lon: -0.13, x: 34.27, y: 53.83, flip: true },
  { name: "USA", city: "New York", tz: "America/New_York", lat: 40.7, lon: -74.0, x: 26, y: 62, edge: true, flip: true },
];

const facts = [
  { v: "1500+", l: "Websites delivered" },
  { v: "4", l: "Markets: USA, UK, Canada, UAE" },
  { v: "24h", l: "Reply promise, any time zone" },
];

function time(tz: string, d: Date) {
  return new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit" }).format(d);
}

export function Reach() {
  const ref = useRef<HTMLElement>(null);
  const [now, setNow] = useState<Date | null>(null);
  const [on, setOn] = useState(false);
  const [is3d, setIs3d] = useState(false);
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelRefs = useRef(new Map<string, HTMLElement>());

  // Real 3D globe (three.js), loaded only when the section is near, on capable
  // desktop browsers with motion allowed. The image version stays as fallback.
  useEffect(() => {
    const host = hostRef.current, canvas = canvasRef.current, section = ref.current;
    if (!host || !canvas || !section) return;
    const ok =
      window.matchMedia("(min-width: 900px)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      !!document.createElement("canvas").getContext("webgl2");
    if (!ok) return;
    let handle: { setScroll: (p: number) => void; dispose: () => void } | null = null;
    let dead = false;
    const onScroll = () => {
      if (!handle) return;
      const r = section.getBoundingClientRect();
      handle.setScroll((window.innerHeight - r.top) / (window.innerHeight + r.height) - 0.5);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || handle) return;
        io.disconnect();
        whenStill(8000).then(() => import("./globe-scene")).then(({ createGlobe }) => {
          if (dead) return;
          handle = createGlobe({
            canvas,
            host,
            texture: "/images/v5/earth-night.webp",
            labels: labelRefs.current,
            cities: [{ key: "hub", lat: hub.lat, lon: hub.lon, hub: true }, ...places.map((p) => ({ key: p.name, lat: p.lat, lon: p.lon }))],
            onReady: () => !dead && setIs3d(true),
          });
          onScroll();
        });
      },
      { rootMargin: "1400px 0px" },
    );
    io.observe(section);
    const stop = onScrollFrame(onScroll);
    return () => {
      dead = true;
      io.disconnect();
      stop();
      handle?.dispose();
    };
  }, []);

  useEffect(() => {
    // First tick after paint, so the server markup and first client render match
    const first = requestAnimationFrame(() => setNow(new Date()));
    const id = setInterval(() => setNow(new Date()), 30000);
    const el = ref.current;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setOn(true), { threshold: 0.3 });
    if (el) io.observe(el);
    return () => {
      cancelAnimationFrame(first);
      clearInterval(id);
      io.disconnect();
    };
  }, []);

  return (
    <section ref={ref} className={`reach dark${on ? " is-on" : ""}`} id="reach">
      <div className={`reach-globe${is3d ? " is-3d" : ""}`} data-speed="0.12" ref={hostRef}>
        <canvas ref={canvasRef} className="reach-canvas" aria-hidden="true" />
        <ul className="reach-labels" aria-hidden="true">
          {[{ key: "hub", city: "Lahore studio", tz: hub.tz }, ...places.map((p) => ({ key: p.name, city: p.city, tz: p.tz }))].map((l) => (
            <li key={l.key} ref={(el) => { if (el) labelRefs.current.set(l.key, el); }} className={l.key === "hub" ? "hub" : ""} data-k={l.key}>
              <span>
                <b>{l.city}</b>
                <em suppressHydrationWarning>{now ? time(l.tz, now) : "--:--"}</em>
              </span>
            </li>
          ))}
        </ul>
        <svg viewBox="0 0 100 56.25" preserveAspectRatio="none" aria-hidden="true">
          {places.map((p, i) => {
            const mx = (hub.x + p.x) / 2;
            const my = Math.min(hub.y, p.y) - (p.edge ? 30 : 12);
            return (
              <path
                key={p.name}
                d={`M${hub.x} ${hub.y * 0.5625} Q${mx} ${my * 0.5625} ${p.x} ${p.y * 0.5625}`}
                pathLength={1}
                style={{ transitionDelay: `${0.4 + i * 0.25}s` }}
              />
            );
          })}
        </svg>
          <ul className="reach-pins">
            <li className="pin hub" style={{ left: `${hub.x}%`, top: `${hub.y}%` }}>
              <i />
              <span>
                <b>Lahore studio</b>
                <em suppressHydrationWarning>{now ? time(hub.tz, now) : "--:--"}</em>
              </span>
            </li>
            {places.map((p, i) => (
              <li
                key={p.name}
                className={`pin${p.edge ? " edge" : ""}${"flip" in p && p.flip ? " flip" : ""}`}
                style={{ left: `${p.x}%`, top: `${p.y}%`, transitionDelay: `${0.9 + i * 0.25}s` }}
              >
                <i />
                <span>
                  <b>{p.city}</b>
                  <em suppressHydrationWarning>{now ? time(p.tz, now) : "--:--"}</em>
                </span>
              </li>
            ))}
          </ul>
      </div>

      <div className="wrap reach-grid">
        <div className="reach-copy">
          <h2>One team. Clients in four markets.</h2>
          <p>
            Our day overlaps fully with the UK and the UAE, and with the start of the day in the USA and Canada. Calls happen in
            your hours; the build carries on in ours.
          </p>
          <dl className="reach-facts">
            {facts.map((f) => (
              <div key={f.l}>
                <dt>{f.l}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>

      </div>
    </section>
  );
}
