"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The globe returns: Lahore and the markets we ship to, with arcs drawn out
 * from the studio as the section scrolls into view. Local time for each place
 * updates live. Positions are percentages over the globe image.
 */
const hub = { name: "Lahore", tz: "Asia/Karachi", x: 57.5, y: 66 };
const places = [
  { name: "Gulf", city: "Dubai", tz: "Asia/Dubai", x: 51, y: 76 },
  { name: "Europe", city: "Prague", tz: "Europe/Prague", x: 46.5, y: 54 },
  { name: "UK", city: "London", tz: "Europe/London", x: 42.5, y: 51, flip: true },
  { name: "US", city: "New York", tz: "America/New_York", x: 30, y: 16, edge: true, flip: true },
];

const facts = [
  { v: "12", l: "Products shipped and live" },
  { v: "4", l: "Markets, from Texas to Dubai" },
  { v: "5.0", l: "Google rating, every review public" },
];

function time(tz: string, d: Date) {
  return new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit" }).format(d);
}

export function Reach() {
  const ref = useRef<HTMLElement>(null);
  const [now, setNow] = useState<Date | null>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30000);
    const el = ref.current;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setOn(true), { threshold: 0.3 });
    if (el) io.observe(el);
    return () => {
      clearInterval(id);
      io.disconnect();
    };
  }, []);

  return (
    <section ref={ref} className={`reach dark${on ? " is-on" : ""}`} id="reach">
      <div className="reach-globe">
        <svg viewBox="0 0 100 56.25" preserveAspectRatio="none" aria-hidden="true">
          {places.map((p, i) => {
            const mx = (hub.x + p.x) / 2;
            const my = Math.min(hub.y, p.y) - (p.edge ? 22 : 9);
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
          <h2>Built in Lahore. Live in four markets.</h2>
          <p>
            Lahore overlaps a full working day with the Gulf and Europe and the start of the US day. Calls happen in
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
