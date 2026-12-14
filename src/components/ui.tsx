import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { AnimatedTitle, GrowTick, Magnetic, MaskedLines, ParallaxLayer } from "./motion/primitives";
import { ScrollingShot } from "./ScrollingShot";
import { site } from "@/content/site";
import { caseStudies, type Project } from "@/content/work";

const caseSlugs = new Set(caseStudies.map((c) => c.slug));

/** Stagger for CSS scroll-driven reveals: later items start later in
 *  their entry range, cascading like the old JS stagger. */
const rng = (i: number) => ({
  animationRange: `entry ${i * 6}% entry ${55 + i * 6}%`,
});

/** Small condensed index label (successor to the v1 mono kicker). */
export function Kicker({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p>
      <span className={`index-word oct-cut-sm inline-flex px-3 py-1.5 text-sm ${light ? "chip-signal" : "chip-ink"}`}>
        {children}
      </span>
    </p>
  );
}

/** Editorial section header: condensed index word on a rail, display headline right. */
export function SectionHead({
  index,
  title,
  lead,
  light = false,
  stack = false,
}: {
  index: string;
  title: ReactNode;
  lead?: string;
  light?: boolean;
  /** Chip above the title instead of the side rail. Use inside narrow columns. */
  stack?: boolean;
}) {
  if (stack) {
    return (
      <div>
        <div className="reveal" style={rng(0)}>
          <p>
            <span className={`index-word oct-cut-sm inline-flex px-3 py-1.5 text-sm leading-snug ${light ? "chip-signal" : "chip-ink"}`}>
              {index}
            </span>
          </p>
        </div>
        <div className="reveal" style={rng(1)}>
          <GrowTick className="mt-6 h-[3px] w-12 bg-gold" />
          <h2 className={`font-display mt-4 text-h2 ${light ? "text-cream" : "text-coal"}`}>
            {typeof title === "string" ? <AnimatedTitle text={title} sheen={light ? "light" : "dark"} /> : title}
          </h2>
        </div>
        {lead && (
          <div className="reveal" style={rng(2)}>
            <p className={`mt-4 text-lead leading-relaxed ${light ? "text-cream/65" : "text-slate"}`}>{lead}</p>
          </div>
        )}
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-10">
      <div className="reveal min-w-0" style={rng(0)}>
        <p>
          <span className={`index-word oct-cut-sm inline-flex px-3 py-1.5 text-sm leading-snug ${light ? "chip-signal" : "chip-ink"}`}>
            {index}
          </span>
        </p>
      </div>
      <div className="min-w-0">
        <div className="reveal" style={rng(1)}>
          <GrowTick />
          <h2 className={`font-display mt-4 max-w-2xl text-h2 ${light ? "text-cream" : "text-coal"}`}>
            {typeof title === "string" ? <AnimatedTitle text={title} sheen={light ? "light" : "dark"} /> : title}
          </h2>
        </div>
        {lead && (
          <div className="reveal" style={rng(2)}>
            <p className={`mt-4 max-w-2xl text-lead leading-relaxed ${light ? "text-cream/65" : "text-slate"}`}>
              {lead}
            </p>
          </div>
        )}
      </div>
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
    <section className="aurora-field relative overflow-hidden text-coal">
      <ParallaxLayer className="absolute inset-0" distance={-24}><div className="aurora-blob aurora-blob-a" /></ParallaxLayer>
      <ParallaxLayer className="absolute inset-0" distance={-12}><div className="contour-light absolute inset-0 opacity-70" /></ParallaxLayer>
      <div className="relative mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-24">
        <div className="oct-cut relative overflow-hidden bg-white px-6 py-12 shadow-[0_30px_60px_-30px_rgba(0,23,77,0.35)] ring-1 ring-lavender-mid sm:px-12">
          <ParallaxLayer className="pointer-events-none absolute inset-0" distance={-10}><div className="contour-light absolute inset-0 opacity-60" /></ParallaxLayer>
          <div className="relative">
        <div>
          <div className="reveal" style={rng(0)}>
            <p><span className="index-word chip-signal oct-cut-sm inline-flex px-3 py-1.5 text-sm">Free scoping call</span></p>
          </div>
          <div className="reveal" style={rng(1)}>
            <span className="mt-6 block h-[3px] w-12 bg-gold" aria-hidden="true" />
            <h2 className="font-display mt-4 max-w-4xl text-display text-coal">{typeof title === "string" ? <AnimatedTitle text={title} sheen="dark" /> : title}</h2>
          </div>
          <div className="reveal" style={rng(2)}>
            <p className="mt-5 max-w-2xl text-lead leading-relaxed text-slate">{lead}</p>
          </div>
          <div className="reveal" style={rng(3)}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Magnetic>
                <Link
                  href="/contact/"
                  className="btn-sheen btn-gold oct-cut-sm block px-6 py-3.5 font-condensed text-base font-bold uppercase tracking-wide"
                >
                  Book a free call
                </Link>
              </Magnetic>
              <Magnetic>
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="oct-cut-sm block bg-white px-6 py-3.5 font-condensed text-base font-bold uppercase tracking-wide text-ink-2 ring-1 ring-lavender-mid transition-colors hover:bg-lavender-pale"
                >
                  WhatsApp us instead
                </a>
              </Magnetic>
            </div>
          </div>
          <div className="reveal" style={rng(4)}>
            <ul className="data-mono mt-10 flex flex-wrap gap-x-7 gap-y-2 text-slate">
              {site.guarantees.map((g) => (
                <li key={g}><span className="text-gold-deep">—</span> {g.toUpperCase()}</li>
              ))}
            </ul>
          </div>
        </div>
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
    <section className="aurora-field-deep relative overflow-hidden text-coal">
      <ParallaxLayer className="absolute inset-0" distance={-30}><div className="aurora-blob aurora-blob-a" /></ParallaxLayer>
      <ParallaxLayer className="absolute inset-0" distance={-16}><div className="aurora-blob aurora-blob-c" /></ParallaxLayer>
      <div className="aurora-beam" aria-hidden="true" />
      <ParallaxLayer className="absolute inset-0" distance={-12}><div className="contour-light absolute inset-0" /></ParallaxLayer>
      <div className="relative mx-auto max-w-[1440px] px-5 pb-16 pt-36 sm:px-10 sm:pt-44">
        <p className="rise"><span className="index-word chip-signal oct-cut-sm inline-flex px-3 py-1.5 text-sm">{index}</span></p>
        <span className="rise mt-7 block h-[3px] w-14 bg-gold" aria-hidden="true" />
        <h1 className="font-display mt-4 max-w-5xl text-h1 text-coal">
          {typeof title === "string" ? (
            <AnimatedTitle text={title} immediate sheen="dark" />
          ) : (
            <MaskedLines lines={[title]} lineClassName="font-display" />
          )}
        </h1>
        {lead && (
          <p className="rise rise-2 mt-6 max-w-2xl text-lead leading-relaxed text-slate">{lead}</p>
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
        <details key={f.q} className="faq group oct-cut-sm bg-white px-5 ring-1 ring-lavender-mid transition-shadow open:shadow-[0_18px_36px_-24px_rgba(0,23,77,0.4)] sm:px-7">
          <summary className="flex items-center justify-between gap-6 py-5">
            <span className="font-wide text-lg font-semibold text-coal">{f.q}</span>
            <span className="faq-plus oct-cut-sm flex h-8 w-8 shrink-0 items-center justify-center bg-lavender-pale text-xl font-light text-signal-deep" aria-hidden="true">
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
            className="font-condensed whitespace-nowrap text-xl uppercase tracking-wide text-ink-2/35"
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
          <span key={i} className="data-mono flex items-center gap-10 whitespace-nowrap text-cream/75" aria-hidden={i >= items.length}>
            {t.toUpperCase()}
            <span className="inline-block h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
