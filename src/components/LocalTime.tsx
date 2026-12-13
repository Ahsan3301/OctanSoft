"use client";

import { useEffect, useState } from "react";

/** Live Lahore clock for the footer — PKT overlaps Europe, the Gulf and US mornings. */
export function LocalTime() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Karachi",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="data-mono tabular-nums" aria-label="Current time in Lahore">
      LAHORE {time ? `${time} PKT` : "— PKT"}
    </span>
  );
}
