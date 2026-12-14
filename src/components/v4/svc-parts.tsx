import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/home/Reveal";
import { site } from "@/content/site";
import "./svc-inner.css";

/** Page shell: .v4 scope + reveal observer. */
export function V4Page({ children }: { children: ReactNode }) {
  return (
    <div className="v4">
      <Reveal />
      {children}
    </div>
  );
}

/** Navy hero band. Heading gets one gradient word via `accent`. */
export function IpHero({
  kicker,
  title,
  accent,
  lead,
  children,
  aside,
  crumb,
}: {
  kicker?: string;
  title: ReactNode;
  accent?: ReactNode;
  lead?: string;
  children?: ReactNode;
  aside?: ReactNode;
  crumb?: ReactNode;
}) {
  const body = (
    <div className="rv">
      {crumb ?? (kicker && <span className="kicker">{kicker}</span>)}
      <h1>
        {title}
        {accent && <> <span className="g">{accent}</span></>}
      </h1>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </div>
  );
  return (
    <section className="ip-hero dark">
      <div className="wrap">
        {aside ? (
          <div className="ip-split">
            {body}
            <div className="rv">{aside}</div>
          </div>
        ) : (
          body
        )}
      </div>
    </section>
  );
}

/** Kicker + h2 + optional sub. */
export function IpHead({ kicker, title, sub }: { kicker: string; title: ReactNode; sub?: string }) {
  return (
    <div className="rv">
      <span className="kicker">{kicker}</span>
      <h2 style={{ marginTop: 16 }}>{title}</h2>
      {sub && <p className="sub">{sub}</p>}
    </div>
  );
}

export function IpFaq({ faqs }: { faqs: readonly { q: string; a: string }[] }) {
  return (
    <div className="rv">
      {faqs.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Gradient CTA block, same family as the homepage CTA. */
export function IpCta({ title, lead, guarantees = true }: { title: string; lead: string; guarantees?: boolean }) {
  return (
    <section className="ip-cta-wrap">
      <div className="wrap">
        <div className="ip-cta cut rv">
          <div>
            <h2>{title}</h2>
            <p>{lead}</p>
          </div>
          <div className="row">
            <Link className="btn btn-navy cut" href="/contact/">Book a call <span className="arr">→</span></Link>
            <a className="btn btn-white cut" href={site.whatsapp} target="_blank" rel="noreferrer">WhatsApp us instead</a>
          </div>
        </div>
        {guarantees && (
          <ul className="ip-guar rv">
            {site.guarantees.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
