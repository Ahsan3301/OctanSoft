import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/content/site";

/** The v5 closing band: the horizon returns as a sunrise (see .dawn in v5.css). */
export function Dawn({ title, lead, guarantees = false, id }: { title: ReactNode; lead: string; guarantees?: boolean; id?: string }) {
  return (
    <div className="v5">
      <section className="dawn" id={id} data-rise>
        <div className="dawn-sky" aria-hidden="true" />
        <div className="dawn-planet" aria-hidden="true" />
        <div className="dawn-glow" aria-hidden="true" />
        <div className="wrap dawn-copy">
          <h2>{title}</h2>
          <p>{lead}</p>
          <div className="dawn-ctas">
            <Link className="btn btn-grad" href="/contact/">Book a free call <span className="arr">→</span></Link>
            <a className="btn btn-white" href={site.whatsapp} target="_blank" rel="noreferrer">WhatsApp us</a>
          </div>
          {guarantees && (
            <ul className="dawn-guar">
              {site.guarantees.map((g) => <li key={g}>{g}</li>)}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
