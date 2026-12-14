"use client";

import { useEffect, useState } from "react";

const zones = [
  { tz: "Asia/Karachi", city: "Lahore", home: true },
  { tz: "Europe/London", city: "London", home: false },
  { tz: "America/New_York", city: "New York", home: false },
  { tz: "Asia/Dubai", city: "Dubai", home: false },
];

function offsetHours(tz: string, now: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(now);
  const h = +(parts.find((p) => p.type === "hour")?.value ?? 0);
  const m = +(parts.find((p) => p.type === "minute")?.value ?? 0);
  let off = h + m / 60 - (now.getUTCHours() + now.getUTCMinutes() / 60);
  if (off > 14) off -= 24;
  if (off < -12) off += 24;
  return off;
}

/** Local [start, end) hours mapped onto a 24h UTC strip, split if they wrap. */
function band(start: number, end: number, off: number): [number, number][] {
  const a = (((start - off) % 24) + 24) % 24;
  const len = end - start;
  return a + len <= 24 ? [[a, a + len]] : [[a, 24], [0, a + len - 24]];
}

type Reading = { time: string; abbr: string; status: string };

function read(tz: string, home: boolean, now: Date): Reading {
  const time = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit" }).format(now);
  const h = +new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "numeric", hourCycle: "h23" }).format(now);
  const abbr = new Intl.DateTimeFormat("en-GB", { timeZone: tz, timeZoneName: "short" }).format(now).split(" ").pop() ?? "";
  const open = h >= 9 && h < 18;
  const status = home
    ? h >= 10 && h < 23 ? "Team online" : "Building overnight"
    : open ? "Your work day · we overlap" : "After hours · we're building";
  return { time, abbr, status };
}

/** Live clocks for the studio and three client timezones; ticks every 30s. */
export function Clocks() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  const utcNow = now ? now.getUTCHours() + now.getUTCMinutes() / 60 : 12;
  const studio = now ? band(10, 23, offsetHours("Asia/Karachi", now)) : [];
  const pct = (h: number) => `${(h / 24) * 100}%`;

  return (
    <>
    <div className="clocks cut rv" id="clocks">
      {zones.map((z) => {
        const r = now ? read(z.tz, z.home, now) : null;
        return (
          <div key={z.tz} className={`clock${z.home ? " home" : ""}`}>
            <div className="city">{z.city}<em>{r?.abbr}</em></div>
            <div className="time" suppressHydrationWarning>{r?.time ?? "--:--"}</div>
            <div className="bar"><i style={{ left: `${(9 / 24) * 100}%`, width: `${(9 / 24) * 100}%` }} /></div>
            <div className="st">{r?.status ?? " "}</div>
          </div>
        );
      })}
    </div>
    <div className="daylight rv" aria-label="Working hours across timezones, with the hours the studio overlaps highlighted">
      <div className="dl-head"><span>Working hours, side by side</span><span className="dl-key"><i className="k-you" />Your work day<i className="k-us" />Studio online<i className="k-both" />Overlap</span></div>
      {zones.map((z) => {
        const off = now ? offsetHours(z.tz, now) : 0;
        const mine = now ? (z.home ? studio : band(9, 18, off)) : [];
        return (
          <div key={z.tz} className={`dl-row${z.home ? " is-home" : ""}`}>
            <span className="dl-city">{z.city}</span>
            <span className="dl-track">
              {!z.home &&
                studio.map(([a, b], i) => <span key={`s${i}`} className="dl-us" style={{ left: pct(a), width: pct(b - a) }} />)}
              {mine.map(([a, b], i) => (
                <span key={i} className={z.home ? "dl-us dl-solid" : "dl-you"} style={{ left: pct(a), width: pct(b - a) }} />
              ))}
              {!z.home &&
                mine.flatMap(([a, b], i) =>
                  studio.map(([c, d], j) => {
                    const lo = Math.max(a, c), hi = Math.min(b, d);
                    return hi > lo ? <span key={`o${i}${j}`} className="dl-both" style={{ left: pct(lo), width: pct(hi - lo) }} /> : null;
                  }),
                )}
            </span>
          </div>
        );
      })}
      <span className="dl-now" style={{ left: `calc(var(--dl-pad) + var(--dl-city) + (100% - var(--dl-city) - 2 * var(--dl-pad)) * ${utcNow / 24})` }} suppressHydrationWarning>
        <em>Now</em>
      </span>
    </div>
    </>
  );
}
