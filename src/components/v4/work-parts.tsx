import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/content/site";

/** v4 navy hero band for the work / stories / insights routes. Render inside `.v4`. */
export function V4Hero({
  kicker,
  title,
  lead,
  children,
}: {
  kicker?: string;
  title: ReactNode;
  lead?: string;
  children?: ReactNode;
}) {
  return (
    <section className="hero dark">
      <div className="wrap" style={{ maxWidth: 980 }}>
        {kicker && (
          <p className="kicker rv" style={{ color: "var(--cyan)" }}>
            {kicker}
          </p>
        )}
        <h1 className="rv" style={{ fontSize: "clamp(40px, 5.4vw, 72px)", fontWeight: 600, letterSpacing: "-0.035em", lineHeight: 1.04, marginTop: 20 }}>
          {title}
        </h1>
        {lead && (
          <p className="lead rv" style={{ fontSize: 19, maxWidth: 640, marginTop: 24, color: "#c6d2e6" }}>
            {lead}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}

/** Section heading: kicker, big heading, optional sub. */
export function V4Head({
  kicker,
  title,
  lead,
  dark,
}: {
  kicker: string;
  title: ReactNode;
  lead?: string;
  dark?: boolean;
}) {
  return (
    <div className="rv" style={{ maxWidth: 720 }}>
      <p className="kicker">{kicker}</p>
      <h2 style={{ marginTop: 16, color: dark ? "#fff" : undefined }}>{title}</h2>
      {lead && <p style={{ marginTop: 18, fontSize: 18, color: dark ? "#b9c6dc" : undefined }}>{lead}</p>}
    </div>
  );
}

/** Gradient CTA card, same as the homepage close. */
export function V4Cta({ title, lead }: { title: ReactNode; lead: string }) {
  return (
    <section className="cta-wrap">
      <div className="wrap">
        <div className="cta cut rv">
          <div>
            <span className="badge"><span className="gl">G</span><span className="stars">★★★★★</span> 5.0 rating</span>
            <h2>{title}</h2>
            <p>{lead}</p>
            <div className="row">
              <Link className="btn btn-navy cut" href="/contact/">Book a call <span className="arr">→</span></Link>
              <a className="btn btn-white cut" href={site.whatsapp} target="_blank" rel="noreferrer">WhatsApp us</a>
            </div>
          </div>
          <Image className="mk cut" src="/images/mark/mark-onnavy-2.webp" alt="" width={760} height={760} sizes="380px" />
        </div>
      </div>
    </section>
  );
}
