import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ScrollingShot } from "./ScrollingShot";
import { site } from "@/content/site";
import { caseStudies, type Project } from "@/content/work";

const caseSlugs = new Set(caseStudies.map((c) => c.slug));

/** Small section label. */
export function Kicker({ children }: { children: ReactNode; light?: boolean }) {
  return <p className="text-sm font-semibold text-primary">{children}</p>;
}

/** Section header: small label, big tight headline, optional lead. */
export function SectionHead({
  index,
  title,
  lead,
}: {
  index: string;
  title: ReactNode;
  lead?: string;
  light?: boolean;
  stack?: boolean;
}) {
  return (
    <div>
      <div className="reveal"><p className="text-sm font-semibold text-primary">{index}</p></div>
      <div className="reveal">
        <h2 className="font-display mt-3 max-w-3xl text-h2 text-text">{title}</h2>
      </div>
      {lead && (
        <div className="reveal">
          <p className="mt-4 max-w-2xl text-lead leading-relaxed text-muted">{lead}</p>
        </div>
      )}
    </div>
  );
}

export function CtaBand({
  title = "Tell us what you are building.",
  lead = "A few lines is enough. We reply within one working day with next steps, or an honest no if we are not the right fit.",
}: {
  title?: string;
  lead?: string;
}) {
  return (
    <section className="border-t border-line bg-base">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-24">
        <div className="relative overflow-hidden rounded-2xl border border-line-2 bg-panel px-6 py-12 sm:px-12 sm:py-16">
          <Image src="/images/bg/cta.webp" alt="" fill loading="lazy" sizes="(max-width: 1440px) 100vw, 1360px" className="object-cover object-right opacity-60" aria-hidden="true" />
          <div className="relative">
          <h2 className="font-display max-w-4xl text-display text-text">{title}</h2>
          <p className="mt-5 max-w-2xl text-lead leading-relaxed text-muted">{lead}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/contact/" className="btn-primary rounded-lg px-6 py-3.5 text-base">
              Book a call
            </Link>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary rounded-lg px-6 py-3.5 text-base"
            >
              WhatsApp us instead
            </a>
          </div>
          <ul className="mt-10 grid gap-x-8 gap-y-2 text-sm text-muted sm:grid-cols-2 lg:grid-cols-4">
            {site.guarantees.map((g) => (
              <li key={g} className="flex gap-2">
                <span className="text-cyan" aria-hidden="true">+</span>
                {g}
              </li>
            ))}
          </ul>
          </div>
        </div>
      </div>
    </section>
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
    <section className="border-b border-line bg-base">
      <div className="mx-auto max-w-[1440px] px-5 pb-16 pt-32 sm:px-10 sm:pt-40">
        <p className="rise text-sm font-semibold text-primary">{index}</p>
        <h1 className="font-display rise rise-1 mt-4 max-w-5xl text-h1 text-text">{title}</h1>
        {lead && (
          <p className="rise rise-2 mt-6 max-w-2xl text-lead leading-relaxed text-muted">{lead}</p>
        )}
        {children}
      </div>
    </section>
  );
}

export function WorkCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  const hasCase = caseSlugs.has(project.slug);
  const href = hasCase ? `/work/${project.slug}/` : project.liveUrl;
  const body = (
    <>
        {project.imageFull ? (
          <ScrollingShot
            src={project.imageFull}
            alt={`${project.name} website — full-page scrolling preview`}
            domain={project.liveUrl ? new URL(project.liveUrl).hostname.replace(/^www\./, "") : ""}
            aspect="aspect-[16/10]"
            priority={priority}
          />
        ) : (
          <span className="work-dim oct-cut relative block aspect-[23/10] overflow-hidden bg-ink-2">
            <Image
              src={project.image}
              alt={`${project.name} website homepage`}
              width={1280}
              height={610}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 760px"
              className="work-img h-full w-full object-contain object-center"
              priority={priority}
            />
          </span>
        )}
        <span className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <span className="font-display text-xl text-coal">{project.name}</span>
          <span className="data-mono min-w-0 text-slate">{project.sector.toUpperCase()}</span>
        </span>
        <span className="mt-1.5 block max-w-xl text-[15px] leading-relaxed text-slate">{project.summary}</span>
        {!href && (
          <span className="data-mono mt-2 block text-slate/70">ARCHIVED PROJECT</span>
        )}
    </>
  );
  return (
    <article className="group">
      {href ? (
        <Link href={href} {...(hasCase ? {} : { target: "_blank", rel: "noreferrer" })} className="block">
          {body}
        </Link>
      ) : (
        <div>{body}</div>
      )}
    </article>
  );
}

export function FaqList({ faqs }: { faqs: readonly { q: string; a: string }[] }) {
  return (
    <div className="space-y-3">
      {faqs.map((f) => (
        <details key={f.q} className="faq group rounded-xl border border-line bg-base-2 px-5 sm:px-7">
          <summary className="flex items-center justify-between gap-6 py-5">
            <span className="font-wide text-lg font-semibold text-coal">{f.q}</span>
            <span className="faq-plus flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line-2 text-xl font-light text-cyan" aria-hidden="true">
              +
            </span>
          </summary>
          <p className="max-w-3xl pb-6 leading-relaxed text-slate">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function WordmarkMarquee({ items }: { items: readonly string[] }) {
  const row = [...items, ...items];
  return (
    <div className="marquee overflow-hidden" aria-label="Clients we have shipped for">
      <div className="marquee-track flex w-max items-center gap-16 pr-16">
        {row.map((name, i) => (
          <span
            key={`${name}-${i}`}
            className="font-condensed whitespace-nowrap text-xl uppercase tracking-wide text-muted/60"
            aria-hidden={i >= items.length}
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Credited results ticker for the hero base. */
export function ProofTicker({ items }: { items: readonly string[] }) {
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className="overflow-hidden border-t border-ink-line" aria-label="Proof points">
      <div className="ticker-track flex w-max items-center gap-10 py-3 pr-10">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap text-sm text-muted" aria-hidden={i >= items.length}>
            {t}
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
