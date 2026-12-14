import Image from "next/image";
import Link from "next/link";
import { services } from "@/content/services";
import type { ClientStory } from "@/content/testimonials";
import { caseStudies, pricing, type Project } from "@/content/work";

const caseSlugs = new Set(caseStudies.map((c) => c.slug));

/**
 * Server-rendered first frames for the lazy islands. Each replica
 * matches the interactive island's initial layout exactly, so the
 * swap to the live component (triggered before it scrolls into
 * view) is invisible — and the page stays complete without JS.
 */

function StarsRow({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <span className="flex gap-0.5 text-gold" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9z" />
        </svg>
      ))}
    </span>
  );
}

function formatDuration(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function TheatreFallback({ stories }: { stories: ClientStory[] }) {
  const story = stories[0];
  const serviceName = services.find((x) => x.slug === story.service)?.name ?? story.service;
  return (
    <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
      {/* Film index */}
      <div className="order-3 lg:order-1 lg:col-span-4">
        <p className="data-mono text-cream/55">THE STORIES — {stories.length} CLIENTS ON CAMERA</p>
        <ul className="mt-4 divide-y divide-ink-line border-y border-ink-line">
          {stories.map((s, i) => {
            const isActive = i === 0;
            return (
              <li key={s.slug} className="relative">
                <span
                  className={`absolute inset-y-0 left-0 w-[3px] bg-gold ${isActive ? "opacity-100" : "opacity-0"}`}
                  aria-hidden="true"
                />
                <Link
                  href={`/client-stories/#${s.slug}`}
                  className={`group block w-full py-4 pl-4 pr-2 text-left ${isActive ? "bg-cream/[0.045]" : ""}`}
                >
                  <span className="flex items-baseline gap-3">
                    <span
                      className={`data-mono oct-cut-sm shrink-0 px-2 py-1 font-bold ${isActive ? "chip-signal" : "text-cream/40"}`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`font-condensed text-lg uppercase leading-none tracking-wide sm:text-[1.3rem] ${isActive ? "translate-x-1 text-cream" : "text-cream/60"}`}
                    >
                      {s.name}
                    </span>
                    <span className={`data-mono ml-auto shrink-0 ${isActive ? "text-gold-pale" : "text-cream/40"}`}>
                      {s.video ? formatDuration(s.video.durationSeconds) : ""}
                    </span>
                  </span>
                  <span className="mt-1.5 block pl-12 text-sm text-cream/55">
                    {[s.company, services.find((x) => x.slug === s.service)?.name].filter(Boolean).join(" · ")}
                  </span>
                  {isActive && (
                    <span className="block">
                      <span className="client-voice mt-3 block pl-12 text-base italic leading-snug text-cream/85">
                        “{s.pullQuote}”
                      </span>
                      <span className="data-mono mt-2 block pl-12 text-gold-pale">NOW SHOWING — CLICK TO WATCH</span>
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="data-mono mt-4 text-cream/50">
          <span className="fine-only">THE STAGE CYCLES ON ITS OWN — HOVER TO HOLD · ← → TO MOVE</span>
          <span className="coarse-only">TAP A NAME TO WATCH</span>
        </p>
      </div>

      {/* Stage */}
      <div className="order-1 flex flex-col items-center lg:order-2 lg:col-span-4">
        <div className="w-full max-w-[340px]">
          <div className="relative w-full">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-10 rounded-full opacity-70"
              style={{ background: "radial-gradient(circle, rgba(108,99,245,0.38) 0%, rgba(227,179,65,0.13) 52%, transparent 78%)" }}
            />
            <Link
              href={`/client-stories/#${story.slug}`}
              className="film-card group relative block w-full text-left"
              aria-label={`Watch client story: ${story.name}`}
            >
              <span className="film-stage oct-cut relative block aspect-[9/16] w-full max-h-[min(68vh,600px)] overflow-hidden ring-1 ring-lavender/30 shadow-[0_50px_90px_-40px_rgba(0,0,0,0.85)]">
                <span className="absolute inset-0">
                  <Image
                    src={story.video!.poster}
                    alt=""
                    fill
                    sizes="400px"
                    className="object-cover object-center"
                  />
                </span>
                <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-ink/35" aria-hidden="true" />
                <span className="absolute inset-0 flex flex-col p-6 sm:p-7">
                  <span className="flex items-start justify-between gap-3">
                    <span className="oct-cut-sm flex h-12 w-12 items-center justify-center bg-cream font-display text-base text-ink">
                      {initials(story.name)}
                    </span>
                    <span className="data-mono flex items-center gap-2 border border-gold/50 bg-ink/40 px-2.5 py-1 text-[10px] tracking-[0.14em] text-gold-pale backdrop-blur-sm">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" aria-hidden="true" />
                      NOW SHOWING
                    </span>
                  </span>
                  <span className="mt-auto">
                    <span className="font-condensed block text-xl uppercase leading-snug tracking-wide text-cream">
                      {story.name}
                    </span>
                    <span className="mt-0.5 block text-sm leading-snug text-cream/75">
                      {[story.role, story.company, story.country].filter(Boolean).join(" · ")}
                    </span>
                    <span className="mt-3.5 flex items-center justify-between">
                      <StarsRow />
                      <span className="data-mono text-cream/60">
                        {formatDuration(story.video!.durationSeconds)} · 9:16
                      </span>
                      <span className="play-ring relative flex h-12 w-12 items-center justify-center rounded-full bg-gold text-ink">
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M7 4.5v15l13-7.5-13-7.5z" />
                        </svg>
                      </span>
                    </span>
                  </span>
                </span>
              </span>
            </Link>
          </div>
        </div>

        <div className="mt-6 flex w-[min(78vw,340px)] items-center justify-between gap-3">
          <div className="flex gap-2">
            <span className="oct-cut-sm flex h-10 w-10 items-center justify-center border border-ink-line text-cream" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </span>
            <span className="oct-cut-sm flex h-10 w-10 items-center justify-center border border-ink-line text-cream" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </div>
          <div className="flex flex-1 items-center gap-1.5" aria-hidden="true">
            {stories.map((t, i) => (
              <span key={t.slug} className="flex h-10 flex-1 items-center">
                <span className="relative block h-1.5 w-full overflow-hidden bg-cream/20">
                  {i === 0 && <span className="absolute inset-0 origin-left bg-gold" style={{ transform: "scaleX(0.12)" }} />}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Editorial column */}
      <div className="order-2 lg:order-3 lg:col-span-4">
        <p>
          <span className="index-word chip-signal oct-cut-sm inline-flex px-3 py-1.5 text-sm">
            Client story — {serviceName}
          </span>
        </p>
        <blockquote className="client-voice mt-5 text-[1.7rem] leading-[1.25] text-cream sm:text-[2rem]">
          “{story.pullQuote}”
        </blockquote>
        <p className="mt-4 flex items-center gap-3">
          <StarsRow className="h-4 w-4" />
          <span className="data-mono text-cream/60">FIVE STARS, ON CAMERA</span>
        </p>
        <dl className="mt-6 divide-y divide-ink-line border-y border-ink-line text-sm">
          <div className="flex justify-between gap-4 py-3">
            <dt className="data-mono text-cream/50">CLIENT</dt>
            <dd className="text-right font-medium text-cream">{story.name}</dd>
          </div>
          {story.company && (
            <div className="flex justify-between gap-4 py-3">
              <dt className="data-mono text-cream/50">COMPANY</dt>
              <dd className="text-right font-medium text-cream">{story.company}</dd>
            </div>
          )}
          <div className="flex justify-between gap-4 py-3">
            <dt className="data-mono text-cream/50">WORK</dt>
            <dd className="text-right">
              <Link
                href={`/services/${story.service}/`}
                className="inline-block py-2 font-medium text-cream underline decoration-gold decoration-2 underline-offset-4 hover:text-gold-pale"
              >
                {serviceName}
              </Link>
            </dd>
          </div>
          <div className="flex justify-between gap-4 py-3">
            <dt className="data-mono text-cream/50">RUNTIME</dt>
            <dd className="text-right font-medium text-cream">{formatDuration(story.video!.durationSeconds)}</dd>
          </div>
        </dl>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href={`/client-stories/#${story.slug}`}
            className="btn-gold oct-cut-sm inline-flex items-center gap-2 px-6 py-3 font-condensed text-base font-bold uppercase tracking-wide"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M7 4.5v15l13-7.5-13-7.5z" />
            </svg>
            Watch the story
          </Link>
          <Link
            href={`/client-stories/#${story.slug}`}
            className="inline-block py-2 font-medium text-cream underline decoration-signal decoration-2 underline-offset-4 hover:text-gold-pale"
          >
            All client stories
          </Link>
        </div>
        <p className="data-mono mt-5 text-cream/50">CAPTIONS BURNED IN · FULL TRANSCRIPT IN THE PLAYER</p>
      </div>
    </div>
  );
}

export function ProcessFallback({
  steps,
}: {
  steps: readonly { title: string; body: string; detail: string }[];
}) {
  return (
    <div className="relative">
      <div className="absolute -left-1 top-0 hidden h-full lg:block" aria-hidden="true">
        <div className="sticky top-32 flex flex-col items-center gap-3">
          {steps.map((step) => (
            <span key={step.title} className="block h-2 w-2 rotate-45" style={{ backgroundColor: "rgba(242,245,251,0.25)" }} />
          ))}
          <div className="relative mt-1 h-24 w-[3px] bg-ink-line" />
        </div>
      </div>
      <div className="space-y-6 lg:pl-14">
        {steps.map((step, index) => (
          <div key={step.title} className="sticky" style={{ top: `${104 + index * 16}px` }}>
            <article className="oct-cut aurora-dark relative overflow-hidden p-6 text-cream ring-1 ring-ink-line sm:p-8">
              <span
                className="font-display pointer-events-none absolute -right-2 -top-6 select-none text-[7rem] leading-none text-cream/[0.05]"
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-12">
                <p className="font-display text-5xl text-cream lg:col-span-2">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div className="lg:col-span-6">
                  <h3 className="font-display text-2xl sm:text-3xl">{step.title}</h3>
                  <p className="mt-3 max-w-xl leading-relaxed text-cream/82">{step.body}</p>
                </div>
                <p className="data-mono leading-relaxed text-cream/65 lg:col-span-4">{step.detail.toUpperCase()}</p>
              </div>
            </article>
          </div>
        ))}
      </div>
    </div>
  );
}

function StaticShotFrame({ project }: { project: Project }) {
  const domain = project.liveUrl ? new URL(project.liveUrl).hostname.replace(/^www\./, "") : "";
  return (
    <span className="shot-frame oct-cut relative flex aspect-[16/10] w-full max-w-full flex-col overflow-hidden bg-ink-2 ring-1 ring-ink-line">
      <span className="flex h-9 shrink-0 items-center gap-3 border-b border-ink-line bg-ink px-3.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-cream/25" />
          <span className="h-2 w-2 rounded-full bg-cream/25" />
          <span className="h-2 w-2 rounded-full bg-signal" />
        </span>
        <span className="flex min-w-0 items-center gap-1.5 font-mono text-[11px] tracking-wide text-cream/60">
          <svg width="9" height="11" viewBox="0 0 9 11" fill="none" aria-hidden="true">
            <path d="M1.5 4.5V3a3 3 0 0 1 6 0v1.5M1 4.5h7V10H1z" stroke="currentColor" strokeWidth="1.1" />
          </svg>
          <span className="truncate">{domain}</span>
        </span>
        <span className="ml-auto flex shrink-0 items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-cream/70">
          <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
          Live
        </span>
      </span>
      <span className="relative flex min-h-0 flex-1 items-start justify-center overflow-hidden">
        {/* Resting first frame of the live ScrollingShot: full-page
            capture at natural width, centered, top in view. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.imageFull ?? project.image}
          alt={`${project.name} website`}
          width={1024}
          height={4608}
          loading="lazy"
          decoding="async"
          className="h-auto w-[min(100%,1024px)] shrink-0"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-ink/30 to-transparent"
        />
      </span>
    </span>
  );
}

export function SliderFallback({ projects }: { projects: Project[] }) {
  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-4">
        <p className="data-mono text-slate">LIVE PROJECTS — SCROLL OR USE THE ARROWS</p>
        <div className="flex gap-2" aria-hidden="true">
          <span className="oct-cut-sm flex h-11 w-11 items-center justify-center border border-line text-ink opacity-30">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </span>
          <span className="oct-cut-sm flex h-11 w-11 items-center justify-center border border-line text-ink">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </div>
      <div
        className="work-rail -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 sm:-mx-10 sm:px-10"
        aria-label="Client projects"
      >
        {projects.map((p) => {
          const href = caseSlugs.has(p.slug) ? `/work/${p.slug}/` : p.liveUrl;
          const card = (
            <>
              <StaticShotFrame project={p} />
              <span className="mt-4 block">
                <span className="font-display block text-xl font-bold text-ink group-hover:text-ink-2">{p.name}</span>
                <span className="data-mono mt-1 block text-slate">{p.sector.toUpperCase()}</span>
              </span>
              <span className="mt-1.5 block text-[15px] leading-relaxed text-slate">{p.summary}</span>
              <span className="data-mono mt-3 block text-ink-2">
                {caseSlugs.has(p.slug) ? "READ THE CASE STUDY →" : p.liveUrl ? "VISIT LIVE SITE ↗" : "ARCHIVED PROJECT"}
              </span>
            </>
          );
          return (
            <article key={p.slug} className="group w-[min(78vw,380px)] shrink-0 snap-start">
              {href ? (
                href.startsWith("/") ? (
                  <Link href={href} className="block">{card}</Link>
                ) : (
                  <a href={href} target="_blank" rel="noreferrer" className="block">{card}</a>
                )
              ) : (
                card
              )}
            </article>
          );
        })}
      </div>
      <div className="mt-5 h-[3px] w-full bg-line" aria-hidden="true">
        <div className="h-full bg-ink-2" style={{ width: "6%" }} />
      </div>
    </div>
  );
}

const pricingFilters = [
  { id: "all", label: "Compare all" },
  { id: "Launch", label: "I need a website" },
  { id: "Build", label: "I need a product" },
  { id: "Partner", label: "I am an agency" },
] as const;

export function PricingFallback() {
  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="What are you building?">
        {pricingFilters.map((f) => (
          <span
            key={f.id}
            role="tab"
            aria-selected={f.id === "all"}
            className={`oct-cut-sm px-4 py-2.5 font-condensed text-sm font-bold uppercase tracking-wide ${
              f.id === "all" ? "btn-gold" : "border border-line text-ink"
            }`}
          >
            {f.label}
          </span>
        ))}
      </div>
      <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
        {pricing.plans.map((plan) => {
          const featured = "featured" in plan && plan.featured;
          return (
            <article
              key={plan.name}
              className={`oct-cut relative flex flex-col p-7 sm:p-8 ${
                featured ? "grain aurora-dark text-cream" : "bg-white text-coal ring-1 ring-lavender-mid"
              }`}
            >
              {featured ? (
                <span className="contour-field pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
              ) : null}
              <p className="relative">
                <span className={`index-word oct-cut-sm inline-flex px-3 py-1.5 text-sm ${featured ? "chip-gold" : "chip-ink"}`}>
                  {plan.name}
                </span>
              </p>
              <p className="relative mt-4 font-display text-5xl font-bold">
                {plan.price}
                <span className={`ml-1 text-lg font-medium ${featured ? "text-cream/60" : "text-slate"}`}>
                  {plan.unit}
                </span>
              </p>
              <p className={`relative mt-3 text-[16px] leading-relaxed ${featured ? "text-cream/75" : "text-slate"}`}>
                {plan.summary}
              </p>
              <ul className="relative mt-6 flex-1 space-y-2.5">
                {plan.includes.map((inc) => (
                  <li key={inc} className={`flex gap-2.5 text-[15px] leading-relaxed ${featured ? "text-cream/85" : "text-slate"}`}>
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                    {inc}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact/"
                className={`oct-cut-sm relative mt-8 block px-5 py-3.5 text-center font-condensed text-base font-bold uppercase tracking-wide ${
                  featured ? "btn-gold" : "bg-ink text-cream"
                }`}
              >
                {plan.cta}
              </Link>
            </article>
          );
        })}
      </div>
    </div>
  );
}
