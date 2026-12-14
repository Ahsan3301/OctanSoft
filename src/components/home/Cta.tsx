import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

export function Cta() {
  return (
    <section className="cta-wrap" id="contact">
      <div className="wrap">
        <div className="cta cut rv">
          <div>
            <span className="badge"><span className="gl">G</span><span className="stars">★★★★★</span> 5.0 rating</span>
            <h2>Ready to raise<br />the benchmark?</h2>
            <p>Tell us what you&apos;re building. You&apos;ll get a fixed price and timeline within one working day.</p>
            <div className="row">
              <Link className="btn btn-navy cut" href="/contact/">Book a free call <span className="arr">→</span></Link>
              <a className="btn btn-white cut" href={site.whatsapp} target="_blank" rel="noreferrer">WhatsApp us</a>
            </div>
          </div>
          <Image className="mk cut" src="/images/mark/mark-onnavy-2.webp" alt="" width={760} height={760} sizes="380px" />
        </div>
      </div>
    </section>
  );
}
