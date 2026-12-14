import Image from "next/image";
import Link from "next/link";
import { BuildLog } from "./BuildLog";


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
            <BuildLog />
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
