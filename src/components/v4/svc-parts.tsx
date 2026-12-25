import { Dawn } from "@/components/v5/Dawn";
import { Horizon } from "@/components/v5/Horizon";
import type { ReactNode } from "react";
import { Reveal } from "@/components/home/Reveal";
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
    <section className="ip-hero dark hz-host" data-hz="ip">
      <Horizon id="ip" />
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

/** Closing band for the service, pricing and process pages. */
export function IpCta({ title, lead, guarantees = true, variant = "steps" }: { title: string; lead: string; guarantees?: boolean; variant?: "steps" | "card" }) {
  return <Dawn title={title} lead={lead} guarantees={guarantees} variant={variant} />;
}
