import { Dawn } from "@/components/v5/Dawn";
import { Horizon } from "@/components/v5/Horizon";
import type { ReactNode } from "react";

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
    <section className="hero dark hz-host" data-hz="v4">
      <Horizon id="v4" />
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
  return <Dawn title={title} lead={lead} />;
}
