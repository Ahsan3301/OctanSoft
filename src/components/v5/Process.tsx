"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/**
 * Process with the Build Room pinned beside it: as each stage scrolls past,
 * the project log on the left moves forward to match. No scroll hijack; the
 * page scrolls normally and the panel follows.
 */
const stages = [
  { t: "Discover", w: "Week 1", p: "A scoping call, a sitemap or feature list, and a fixed price in writing. Nothing is built before you sign it." },
  { t: "Design", w: "Week 1 to 2", p: "Wireframes, then full design in your brand, reviewed with you live on a call rather than mailed as a PDF." },
  { t: "Build", w: "Weeks 2 to 4", p: "Built in the open on a staging link you can open any day. A demo every week and a written changelog after it." },
  { t: "Launch", w: "After go-live", p: "Speed pass, SEO and redirects, a walkthrough for your team, and a 30-day window for fixes." },
];

const log = [
  "Scope, sitemap and price signed",
  "Wireframes and design approved",
  "Pages and features on staging",
  "Live, handed over, fixes covered",
];

export function Process() {
  const [step, setStep] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setStep(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <section className="proc" id="process">
      <div className="wrap proc-grid">
        <div className="proc-sticky">
          <h2>Four stages. You always know which one you are in.</h2>
          <div className="room-ui" aria-hidden="true">
            <div className="room-top">
              <b>Build Room</b>
              <span className="room-live">Staging live</span>
            </div>
            <div className="room-url">staging.yourbrand.com</div>
            <ol className="room-log">
              {log.map((l, i) => (
                <li key={l} className={i < step ? "done" : i === step ? "now" : ""}>
                  <span>{stages[i].t}</span>
                  <span>{l}</span>
                  <em>{i < step ? "Done" : i === step ? "In progress" : "Next"}</em>
                </li>
              ))}
            </ol>
            <div className="room-bar"><i style={{ width: `${((step + 1) / 4) * 100}%` }} /></div>
            <div className="room-foot"><span>Fixed price agreed</span><span>Change requests $0</span></div>
          </div>
        </div>

        <ol className="proc-stages">
          {stages.map((s, i) => (
            <li key={s.t} data-i={i} ref={(el) => { refs.current[i] = el; }} className={i === step ? "is-on" : ""}>
              <span className="proc-n">{i + 1}</span>
              <div>
                <span className="proc-w">{s.w}</span>
                <h3>{s.t}</h3>
                <p>{s.p}</p>
              </div>
            </li>
          ))}
          <li className="proc-more">
            <Link className="btn btn-navy" href="/process/">How a build runs <span className="arr">→</span></Link>
          </li>
        </ol>
      </div>
    </section>
  );
}
