import type { ReactNode } from "react";

/** Small section label. */
export function Kicker({ children }: { children: ReactNode; light?: boolean }) {
  return <p className="kicker">{children}</p>;
}

/** Section header: small label, big tight headline, optional lead. */
export function SectionHead({
  index,
  title,
  lead,
  light,
}: {
  index: string;
  title: ReactNode;
  lead?: string;
  light?: boolean;
  stack?: boolean;
}) {
  return (
    <div>
      <div className="reveal"><p className="kicker">{index}</p></div>
      <div className="reveal">
        <h2 className={`font-display mt-4 max-w-3xl text-h2 font-semibold tracking-[-0.025em] ${light ? "text-[#27272b]" : "text-white"}`}>{title}</h2>
      </div>
      {lead && (
        <div className="reveal">
          <p className={`mt-5 max-w-2xl text-lead leading-relaxed ${light ? "text-[#5d5c68]" : "text-muted"}`}>{lead}</p>
        </div>
      )}
    </div>
  );
}

export function PageHero({
  index,
  title,
  lead,
  children,
}: {
  index: string;
  title: ReactNode;
  lead?: string;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-line bg-hero">
      <div className="wrap py-16 sm:py-24">
        <p className="rise kicker">{index}</p>
        <h1 className="font-display rise rise-1 mt-5 max-w-5xl text-h1 font-semibold tracking-[-0.03em] text-white">{title}</h1>
        {lead && (
          <p className="rise rise-2 mt-6 max-w-2xl text-lead leading-relaxed text-muted">{lead}</p>
        )}
        {children}
      </div>
    </section>
  );
}

export function FaqList({ faqs }: { faqs: readonly { q: string; a: string }[] }) {
  return (
    <div className="space-y-3">
      {faqs.map((f) => (
        <details key={f.q} className="faq group cut bg-card px-5 [--cut:16px] sm:px-7">
          <summary className="flex items-center justify-between gap-6 py-5">
            <span className="font-display text-lg font-semibold text-white">{f.q}</span>
            <span className="faq-plus flex h-8 w-8 shrink-0 items-center justify-center border border-line-2 text-xl font-light text-cyan" aria-hidden="true">
              +
            </span>
          </summary>
          <p className="max-w-3xl pb-6 leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
