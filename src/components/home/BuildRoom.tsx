import Image from "next/image";
import Link from "next/link";

const log = [
  ["Week 1", "Wireframes and content map signed off", "DONE", "done"],
  ["Week 2", "Homepage and product pages on staging", "DONE", "done"],
  ["Week 3", "Checkout, shipping rules, analytics", "IN BUILD", "now"],
  ["Week 4", "Speed pass, SEO, handover call", "NEXT", "next"],
] as const;

export function BuildRoom() {
  return (
    <section className="room">
      <div className="wrap">
        <div className="room-card cut rv">
          <div className="ui cut" aria-hidden="true">
            <div className="ui-top">
              <Image src="/images/brand/logo-mark-transparent.webp" alt="" width={40} height={40} />
              <b>Build Room</b>
              <span>· Your project</span>
              <span className="live">Staging live</span>
            </div>
            <div className="ui-url"><span>staging.yourbrand.com</span><b>Open ↗</b></div>
            <div className="log">
              {log.map(([wk, tx, s, cls]) => (
                <div key={wk}><span className="wk">{wk}</span><span className="tx">{tx}</span><span className={`s ${cls}`}>{s}</span></div>
              ))}
            </div>
            <div className="ui-foot"><span>Fixed price <b>Agreed</b></span><span>Change requests <b>$0.00</b></span></div>
          </div>
          <div>
            <span className="kicker">How a build runs</span>
            <h2 style={{ marginTop: 16 }}>The <b>Build Room</b>.<br />No surprises, by design.</h2>
            <p>Every project gets a live staging link and a written changelog every Friday. You see exactly what shipped, what&apos;s in build and what&apos;s next, against the price you already agreed.</p>
            <Link className="btn btn-navy cut" href="/process/">See the process <span className="arr">→</span></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
