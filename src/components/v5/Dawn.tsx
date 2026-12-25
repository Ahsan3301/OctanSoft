import Link from "next/link";
import type { ReactNode } from "react";
import { SiteFrame } from "@/components/v4/SiteFrame";
import { site } from "@/content/site";

type Props = {
  title: ReactNode;
  lead: string;
  guarantees?: boolean;
  id?: string;
  /**
   * How the page closes:
   *  dawn   the horizon sunrise (home, about)
   *  steps  heading left, the three things that happen next on the right
   *  sites  heading over a fan of live client sites
   *  card   a blue panel on paper
   */
  variant?: "dawn" | "steps" | "sites" | "card";
};

const next = [
  { t: "We reply within one working day", d: "A person reads it, not a filter." },
  { t: "A short scoping call", d: "Thirty minutes on goals, limits and deadline." },
  { t: "Written scope, fixed price", d: "Yours to keep whether you go ahead or not." },
];

const fan = ["casameza", "djhub-network", "plethora-farms"];

function Actions() {
  return (
    <div className="dawn-ctas">
      <Link className="btn btn-grad" href="/contact/">Book a free call <span className="arr">→</span></Link>
      <a className="btn btn-white" href={site.whatsapp} target="_blank" rel="noreferrer">WhatsApp us</a>
    </div>
  );
}

/** The closing band shared by the inner pages (see .dawn in v5.css, .end-* in v5-inner.css). */
export function Dawn({ title, lead, guarantees = false, id, variant = "dawn" }: Props) {
  const list = guarantees && (
    <ul className="dawn-guar">
      {site.guarantees.map((g) => <li key={g}>{g}</li>)}
    </ul>
  );

  if (variant === "steps") {
    return (
      <div className="v5">
        <section className="end-steps dark" id={id}>
          <div className="wrap end-steps-grid">
            <div>
              <h2>{title}</h2>
              <p className="end-lead">{lead}</p>
              <Actions />
              {list}
            </div>
            <ol>
              {next.map((s, i) => (
                <li key={s.t}>
                  <span className="end-n" aria-hidden="true">{i + 1}</span>
                  <div><h3>{s.t}</h3><p>{s.d}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>
    );
  }

  if (variant === "sites") {
    return (
      <div className="v5">
        <section className="end-sites dark" id={id} data-rise>
          <div className="wrap">
            <h2>{title}</h2>
            <p className="end-lead">{lead}</p>
            <Actions />
            {list}
          </div>
          <div className="end-fan" aria-hidden="true">
            {fan.map((s) => <div key={s}><SiteFrame slug={s} mode="view" /></div>)}
          </div>
        </section>
      </div>
    );
  }

  if (variant === "card") {
    return (
      <div className="v5">
        <section className="end-card" id={id}>
          <div className="wrap">
            <div className="end-panel dark">
              <div>
                <h2>{title}</h2>
                <p className="end-lead">{lead}</p>
              </div>
              <Actions />
              {list}
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="v5">
      <section className="dawn" id={id} data-rise>
        <div className="dawn-sky" aria-hidden="true" />
        <div className="dawn-planet" aria-hidden="true" />
        <div className="dawn-glow" aria-hidden="true" />
        <div className="wrap dawn-copy">
          <h2>{title}</h2>
          <p>{lead}</p>
          <Actions />
          {list}
        </div>
      </section>
    </div>
  );
}
