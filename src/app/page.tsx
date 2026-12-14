import Image from "next/image";
import Link from "next/link";
import { FilmFacade, ReviewCard } from "@/components/FilmFacade";
import { ServiceIndex } from "@/components/ServiceIndex";
import { CtaBand, FaqList, ProofTicker, SectionHead, WordmarkMarquee } from "@/components/ui";
import { ScrollingShot } from "@/components/ScrollingShot";
import { PainsList } from "@/components/PainsList";
import { Counter, Magnetic, MaskedLines, Parallax, ParallaxLayer } from "@/components/motion/primitives";
import {
  LazyFilmPortal,
  LazyPricingCards,
  LazyProcessDeck,
  LazyWorkSlider,
} from "@/components/LazyIslands";
import {
  PricingFallback,
  ProcessFallback,
  SliderFallback,
  TheatreFallback,
} from "@/components/island-fallbacks";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema, pageMetadata } from "@/lib/seo";
import { clientStories, featuredStorySlug } from "@/content/testimonials";
import { faqs, process } from "@/content/services";
import { caseStudies, clientWordmarks, projects } from "@/content/work";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "OctanSoft | Websites, Web Apps & SaaS That Actually Ship",
  description:
    "OctanSoft builds fast, search-ready websites, web apps and SaaS products for clients in the US, UK, Europe and the Gulf. Fixed price in writing, client stories up front, reply within one working day.",
  path: "/",
});

const featured = clientStories.find((s) => s.slug === featuredStorySlug) ?? clientStories[0];
const filmStories = clientStories.filter((s) => s.video);
const portalStories = [featured, ...filmStories.filter((s) => s.slug !== featured.slug)];
const googleReviews = clientStories.filter((s) => !s.video);
const caseProjects = caseStudies
  .map((c) => ({ study: c, project: projects.find((p) => p.slug === c.project)! }))
  .filter((x) => x.project);

const pains = [
  {
    n: "01",
    title: "Your site loads like it is thinking about it",
    body: "Every extra second of load time is a customer who left before your headline appeared. We build to Core Web Vitals budgets and show you the scores before launch, not after.",
    fix: "Static-first builds, images compressed and sized before they ship, and a performance budget agreed at scoping. You see the Lighthouse scores on the staging link, and the launch checklist blocks go-live until they pass.",
    fixHref: "/services/seo-performance/",
    fixLabel: "See the performance service",
  },
  {
    n: "02",
    title: "It looks fine. It just never gets found",
    body: "Search engines rank structure, speed and clarity. A pretty template with no technical SEO is a shop with no sign. Ours ship indexable, schema-marked and measured.",
    fix: "Semantic structure, schema markup, sitemaps and internal linking are part of the build, not an upsell. Every service page carries its own case study and client story, so search engines and buyers both find proof.",
    fixHref: "/services/website-development/",
    fixLabel: "See website development",
  },
  {
    n: "03",
    title: "The last agency vanished at handover",
    body: "You get the code, the logins and a walkthrough from the first commit. Fixed price in writing before we start, weekly demos while we build, no hostage situations.",
    fix: "The repository, hosting and analytics are in your name from week one. Weekly demos on a staging URL, a written changelog, and a 30-day fix window after launch. If we disappeared tomorrow, your next developer could pick up the same day.",
    fixHref: "/process/",
    fixLabel: "See how we work",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [faqSchema(faqs)],
        }}
      />

      {/* HERO — lavender field, navy film stage */}
      <section className="aurora-field relative overflow-hidden text-coal">
        <ParallaxLayer className="absolute inset-0" distance={-30}><div className="aurora-blob aurora-blob-a" /></ParallaxLayer>
        <ParallaxLayer className="absolute inset-0" distance={-22}><div className="aurora-blob aurora-blob-b" /></ParallaxLayer>
        <ParallaxLayer className="absolute inset-0" distance={-16}><div className="aurora-blob aurora-blob-c" /></ParallaxLayer>
        <div className="aurora-beam" aria-hidden="true" />
        <ParallaxLayer className="absolute inset-0" distance={-12}><div className="contour-light absolute inset-0" /></ParallaxLayer>
        <div className="relative mx-auto grid grid-cols-1 max-w-[1440px] gap-14 px-5 pt-36 sm:px-10 sm:pt-44 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="rise"><span className="index-word chip-signal oct-cut-sm inline-flex px-3 py-1.5 text-sm">
              Websites · Web apps · SaaS — Lahore, shipping worldwide</span></p>
            <h1 className="mt-6 text-mega">
              <MaskedLines
                lineClassName="font-display"
                lines={[
                  <>Most sites lose</>,
                  <>
                    the <span className="client-voice shimmer-gold font-normal">sale</span> before
                  </>,
                  <>the page loads.</>,
                ]}
              />
            </h1>
            <p className="rise rise-3 mt-7 max-w-xl text-lead leading-relaxed text-slate">
              We build fast, search-ready websites and products for companies
              in the US, UK, Europe and the Gulf — and our clients are happy
              to tell you how it went. Watch their stories and see for
              yourself.
            </p>
            <div className="rise rise-4 mt-8 flex flex-wrap items-center gap-4">
              <Magnetic>
                <Link
                  href="/contact/"
                  className="btn-sheen btn-gold oct-cut-sm block px-6 py-3.5 font-condensed text-base font-bold uppercase tracking-wide"
                >
                  Book a free call
                </Link>
              </Magnetic>
              <Magnetic>
                <Link
                  href="/client-stories/"
                  className="oct-cut-sm block bg-white px-6 py-3.5 font-condensed text-base font-bold uppercase tracking-wide text-ink-2 ring-1 ring-lavender-mid transition-colors hover:bg-lavender-pale"
                >
                  Watch client stories
                </Link>
              </Magnetic>
            </div>
          </div>
          <div className="relative lg:col-span-5">
            <div className="pointer-events-none absolute -right-10 top-6 h-[520px] w-[520px] rounded-full bg-lavender/40 blur-3xl" aria-hidden="true" />
            <div className="oct-cut pointer-events-none absolute left-1/2 top-3 h-[92%] w-[min(82vw,360px)] -translate-x-[42%] bg-lavender/50 lg:left-auto lg:right-[-14px] lg:translate-x-0" aria-hidden="true" />
            <div className="clip-reveal relative mx-auto w-[min(82vw,360px)] lg:ml-auto lg:mr-0" style={{ animationDelay: "0.35s" }}>
              <Parallax clip={false} distance={16}><FilmFacade story={featured} size="feature" /></Parallax>
            </div>
          </div>
        </div>
        <div className="relative mt-14 bg-ink">
          <ProofTicker
            items={[
              "6 five-star Google reviews",
              "Live client sites, open to inspection",
              "Case studies with no invented numbers",
              "Fixed price in writing",
              "Reply within one working day",
              "You own the code",
            ]}
          />
        </div>
        <div className="relative mx-auto max-w-[1440px] px-5 py-8 sm:px-10">
          <WordmarkMarquee items={clientWordmarks} />
        </div>
      </section>

      {/* CLIENT STORIES — theatre */}
      <section className="cv-auto cv-theatre grain aurora-dark relative overflow-hidden text-cream">
        <ParallaxLayer className="absolute inset-0" distance={-26}><div className="aurora-blob aurora-blob-dark-a" /></ParallaxLayer>
        <ParallaxLayer className="absolute inset-0" distance={-18}><div className="aurora-blob aurora-blob-dark-b" /></ParallaxLayer>
        <div className="aurora-beam-dark" aria-hidden="true" />
        <div className="aurora-edge" aria-hidden="true" />
        <ParallaxLayer className="absolute inset-0" distance={-12}><div className="contour-field contour-field-center absolute inset-0 opacity-60" /></ParallaxLayer>
        <div className="relative mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-24">
          <SectionHead
            light
            index="Client stories"
            title="Hear it from the people who paid us."
            lead="Four clients telling their story on camera, in their own words. The stage cycles through them on its own; take over whenever you like. The written Google reviews live further down, kept separate because they come from a different place."
          />
          <div className="reveal mt-14">
              <LazyFilmPortal stories={portalStories} fallback={<TheatreFallback stories={portalStories} />} />
            </div>
          <div className="reveal mt-10">
              <Link
                href="/client-stories/"
                className="inline-block py-2.5 font-condensed text-lg font-bold uppercase tracking-wide text-cream underline decoration-gold decoration-2 underline-offset-4 hover:text-gold-pale"
              >
                All client stories →
              </Link>
            </div>
        </div>
      </section>

      {/* PROOF NUMBERS — paper */}
      <section className="bg-paper">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-24">
          <div>
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
              {[
                { value: 6, suffix: "", word: "", label: "Five-star Google reviews", note: "Named clients, verbatim, linked to source" },
                { value: 0, suffix: "", word: "Live", label: "Client sites you can open", note: "Judge the work the way their customers do" },
                { value: 0, suffix: "", word: "Real", label: "Case studies, no invented numbers", note: "The problem, the build decisions, what shipped" },
                { value: 24, suffix: "h", word: "", label: "Reply window", note: "One working day, usually much faster" },
              ].map((s, i) => (
                <div
                  key={s.label}
                  className="reveal oct-cut bg-white p-7 ring-1 ring-lavender-mid"
                  style={{ animationRange: `entry ${i * 6}% entry ${55 + i * 6}%` }}
                >
                  <span className="mb-5 block h-[3px] w-12 bg-gold" aria-hidden="true" />
                  <p className="font-display shimmer-gold text-6xl">
                    {s.word ? s.word : <Counter value={s.value} suffix={s.suffix} />}
                    <span className="text-ink-2">.</span>
                  </p>
                  <p className="font-condensed mt-3 text-xl uppercase tracking-wide text-coal">{s.label}</p>
                  <p className="mt-1.5 text-[15px] text-slate">{s.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM — numbered pains */}
      <section className="cv-auto cv-pains bg-paper-2">
        <div className="mx-auto max-w-[1440px] px-5 pb-16 sm:px-10 sm:pb-24">
          <SectionHead
            index="Why sites fail"
            title="Three ways your current site is costing you work."
            lead="Each symptom below is one we diagnose on audit calls every month — and each one has a fix that ships inside the build, not as an upsell."
          />
          <PainsList pains={pains} />
        </div>
      </section>

      {/* SERVICES — index */}
      <section className="cv-auto cv-services bg-paper">
        <div className="mx-auto max-w-[1440px] px-5 pb-16 sm:px-10 sm:pb-24">
          <SectionHead
            index="Services"
            title="Pick the build. We bring the proof."
            lead="Six services, fixed prices in writing after a free scoping call. Every line opens a service page carrying its own case study and client story."
          />
          <div className="reveal mt-12 oct-cut bg-white px-5 py-4 ring-1 ring-lavender-mid sm:px-8">
              <ServiceIndex />
            </div>
        </div>
      </section>

      {/* WORK — split sticky cases */}
      <section className="bg-paper-2">
        <div className="mx-auto max-w-[1440px] px-5 pb-16 sm:px-10 sm:pb-24">
          <SectionHead
            index="Selected work"
            title="Live sites. Real clients. No mockups."
            lead="Every project below is live and clickable. The case studies tell you what was built and why — metrics only where the client confirmed them."
          />
          <div className="mt-16 space-y-24">
            {caseProjects.slice(0, 2).map(({ study, project }, i) => (
              <article key={study.slug} className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
                <div className={`min-w-0 lg:col-span-5 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="lg:sticky lg:top-32">
                    <div className="reveal">
                        <p className="data-mono text-ink-2">
                          {study.sector.toUpperCase()} — CASE STUDY
                        </p>
                        <h3 className="font-display mt-3 text-3xl text-coal sm:text-4xl">{project.name}</h3>
                        <p className="client-voice mt-4 text-[1.35rem] leading-snug text-coal/85">{study.title}</p>
                        <p className="mt-4 leading-relaxed text-slate">{study.problem}</p>
                        <Link
                          href={`/work/${study.slug}/`}
                          className="font-condensed mt-4 inline-block py-2 text-lg font-bold uppercase tracking-wide text-ink-2 underline decoration-signal decoration-2 underline-offset-4 hover:text-ink"
                        >
                          Read the case study →
                        </Link>
                      </div>
                  </div>
                </div>
                <div className={`min-w-0 lg:col-span-7 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className="reveal-clip">
                      <Link href={`/work/${study.slug}/`} className="group block">
                        {project.imageFull ? (
                          <Parallax clip={false} distance={16}>
                          <ScrollingShot
                            src={project.imageFull}
                            alt={`${project.name} website — full-page scrolling preview`}
                            domain={project.liveUrl ? new URL(project.liveUrl).hostname.replace(/^www\./, "") : ""}
                            aspect="aspect-[16/10]"
                          />
                          </Parallax>
                        ) : (
                          <span className="oct-cut relative block aspect-[23/10] overflow-hidden bg-ink-2">
                            <Image
                              src={project.image}
                              alt={`${project.name} website homepage`}
                              width={1280}
                              height={610}
                              sizes="(max-width: 1024px) 100vw, 900px"
                              className="work-img h-full w-full object-contain object-center"
                            />
                          </span>
                        )}
                      </Link>
                      <p className="data-mono mt-3 flex flex-wrap gap-x-5 gap-y-1 text-slate">
                        <span>{study.sector.toUpperCase()}</span>
                        {project.liveUrl && (
                          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-block py-2.5 text-ink-2 underline decoration-signal decoration-2 underline-offset-4 hover:text-ink">
                            LIVE SITE ↗
                          </a>
                        )}
                      </p>
                    </div>
                </div>
              </article>
            ))}
          </div>
          <div className="reveal mt-20">
              <LazyWorkSlider projects={projects.filter((p) => p.liveUrl)} fallback={<SliderFallback projects={projects.filter((p) => p.liveUrl)} />} />
            </div>
          <div className="reveal mt-12">
              <Link
                href="/work/"
                className="inline-block py-2 font-condensed text-lg font-bold uppercase tracking-wide text-ink-2 underline decoration-signal decoration-2 underline-offset-4 hover:text-ink"
              >
                See all the work →
              </Link>
            </div>
        </div>
      </section>


      {/* GOOGLE REVIEWS — written proof, separate source */}
      <section className="cv-auto cv-reviews bg-paper-2">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-24">
          <SectionHead
            index="Google reviews"
            title="Five stars, in their own words."
            lead="A different kind of proof from the stories above: named Google reviews, quoted exactly as written. Open any card to read the full text."
          />
          <div className="mt-12">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {googleReviews.map((s, i) => (
                <div
                  key={s.slug}
                  className="reveal"
                  style={{ animationRange: `entry ${(i % 3) * 6}% entry ${55 + (i % 3) * 6}%` }}
                >
                  <ReviewCard story={s} />
                </div>
              ))}
            </div>
          </div>
          <div className="reveal mt-10">
              <Link
                href="/client-stories/#google-reviews"
                className="inline-block py-2 font-condensed text-lg font-bold uppercase tracking-wide text-ink-2 underline decoration-gold decoration-2 underline-offset-4 hover:text-ink"
              >
                Read them with the screenshots →
              </Link>
            </div>
        </div>
      </section>

      {/* PROCESS — stacking deck on ink */}
      <section className="grain aurora-dark relative overflow-clip text-cream">
        <ParallaxLayer className="absolute inset-0" distance={-26}><div className="aurora-blob aurora-blob-dark-a" /></ParallaxLayer>
        <div className="aurora-beam-dark" aria-hidden="true" />
        <div className="aurora-edge" aria-hidden="true" />
        <ParallaxLayer className="absolute inset-0" distance={-12}><div className="contour-field absolute inset-0" /></ParallaxLayer>
        <div className="relative mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-24">
          <SectionHead
            light
            index="Process"
            title="Built in the open, priced in writing."
            lead="Four stages. You watch the build happen on a staging URL, with a written changelog every week. Nothing is saved up for a big reveal."
          />
          <div className="reveal mt-12">
              <ol className="grid gap-6 border-y border-ink-line py-6 sm:grid-cols-4">
                {process.map((p, i) => (
                  <li key={p.stage} className="relative">
                    <span className="data-mono chip-signal oct-cut-sm inline-flex px-2 py-1 font-bold">{String(i + 1).padStart(2, "0")}</span>
                    <span className="mt-2 block font-display text-lg font-bold text-cream">{p.stage}</span>
                    <span className="data-mono mt-1 block text-cream/60">{p.when.toUpperCase()}</span>
                    {i < process.length - 1 ? (
                      <span className="absolute right-0 top-1 hidden text-cream/40 sm:block" aria-hidden="true">→</span>
                    ) : null}
                  </li>
                ))}
              </ol>
            </div>
          <div className="mt-14">
            <LazyProcessDeck
              steps={process.map((p) => ({
                title: p.stage,
                body: p.detail,
                detail: p.when,
              }))}
              fallback={
                <ProcessFallback
                  steps={process.map((p) => ({
                    title: p.stage,
                    body: p.detail,
                    detail: p.when,
                  }))}
                />
              }
            />
          </div>
        </div>
      </section>

      {/* PRICING preview */}
      <section className="cv-auto cv-pricing bg-paper">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-24">
          <SectionHead
            index="Pricing"
            title="Starting points, not bait."
            lead="Final price is fixed in writing after scoping. If the number moves, you hear it from us before work starts, not on the invoice."
          />
          <div className="reveal mt-14">
              <LazyPricingCards fallback={<PricingFallback />} />
            </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="cv-auto cv-faq bg-paper">
        <div className="mx-auto max-w-[1440px] px-5 pb-16 sm:px-10 sm:pb-24">
          <SectionHead index="Questions" title="Asked on almost every first call." />
          <div className="reveal mt-12">
              <div className="max-w-4xl">
                <FaqList faqs={faqs} />
              </div>
            </div>
          <p className="mt-8 text-slate">
            Something else on your mind?{" "}
            <a href={`mailto:${site.email}`} className="inline-block py-2 font-semibold text-ink-2 underline-offset-4 hover:underline">
              {site.email}
            </a>{" "}
            — a person replies, within one working day.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
