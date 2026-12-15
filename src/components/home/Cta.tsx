import Link from "next/link";
import { site } from "@/content/site";

/**
 * Closing band: the horizon again, now as a sunrise. The planet rises and the
 * light line brightens as the section comes up the screen (--rise).
 */
export function Cta() {
  return (
    <section className="dawn" id="contact" data-rise>
      <div className="dawn-sky" aria-hidden="true" />
      <div className="dawn-planet" aria-hidden="true" />
      <div className="dawn-glow" aria-hidden="true" />
      <div className="wrap dawn-copy">
        <h2>Tell us what you are building.</h2>
        <p>A fixed price and a timeline in writing, within one working day.</p>
        <div className="dawn-ctas">
          <Link className="btn btn-grad" href="/contact/">Book a free call <span className="arr">→</span></Link>
          <a className="btn btn-white" href={site.whatsapp} target="_blank" rel="noreferrer">WhatsApp us</a>
        </div>
      </div>
    </section>
  );
}
