"use client";

import { useEffect, useState } from "react";

const zones = [
  { tz: "Asia/Karachi", city: "Lahore", home: true },
  { tz: "Europe/London", city: "London", home: false },
  { tz: "America/New_York", city: "New York", home: false },
  { tz: "Asia/Dubai", city: "Dubai", home: false },
];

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

  return (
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
  );
}
