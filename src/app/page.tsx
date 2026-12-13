import Image from "next/image";
import Link from "next/link";
import { FilmFacade, ReviewCard } from "@/components/FilmFacade";
import { FilmPortal } from "@/components/FilmPortal";
import { ProcessDeck } from "@/components/ProcessDeck";
import { ServiceIndex } from "@/components/ServiceIndex";
import { CtaBand, FaqList, ProofTicker, SectionHead, WordmarkMarquee } from "@/components/ui";
import { WorkSlider } from "@/components/WorkSlider";
import { ScrollingShot } from "@/components/ScrollingShot";
import { PainsList } from "@/components/PainsList";
import { PricingCards } from "@/components/PricingCards";
import { Counter, Magnetic, MaskedLines, Reveal, RevealItem } from "@/components/motion/primitives";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema, pageMetadata } from "@/lib/seo";
import { clientStories, featuredStorySlug } from "@/content/testimonials";
import { faqs, process } from "@/content/services";
import { caseStudies, clientWordmarks, projects } from "@/content/work";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "OctanSoft | Websites, Web Apps & SaaS That Actually Ship",
  description:
    "OctanSoft builds fast, search-ready websites, web apps and SaaS products for clients in the US, UK, Europe and the Gulf. Fixed price in writing, client films up front, reply within one working day.",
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
        <div className="aurora-blob aurora-blob-a" aria-hidden="true" />
        <div className="aurora-blob aurora-blob-b" aria-hidden="true" />
        <div className="aurora-blob aurora-blob-c" aria-hidden="true" />
        <div className="aurora-beam" aria-hidden="true" />
        <div className="contour-light absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-[1440px] gap-14 px-5 pt-36 sm:px-10 sm:pt-44 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="rise"><span className="index-word chip-signal oct-cut-sm inline-flex px-3 py-1.5 text-sm">
              Websites · Web apps · SaaS — Lahore, shipping worldwide</span></p>
            <h1 className="mt-6 text-mega">
              <MaskedLines
                lineClassName="font-display"
                lines={[
                  <>Most sites lose</>,
                  <>
                    the <span className="client-voice font-normal text-gold-deep">sale</span> before
                  </>,
                  <>the page loads.</>,
                ]}
              />
            </h1>
            <p className="rise rise-3 mt-7 max-w-xl text-lead leading-relaxed text-slate">
              We build fast, search-ready websites and products for companies
              in the US, UK, Europe and the Gulf — then we put our clients on
              camera to prove it. Watch them first. Judge us after.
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
                  Watch client films
                </Link>
              </Magnetic>
            </div>
            <ul className="rise rise-5 mt-12 grid max-w-xl grid-cols-2 gap-x-8 gap-y-0">
              {site.guarantees.map((g) => (
                <li key={g} className="data-mono border-t-2 border-gold py-3 text-slate">
                  {g.toUpperCase()}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative lg:col-span-5">
            <div className="pointer-events-none absolute -right-10 top-6 h-[520px] w-[520px] rounded-full bg-lavender/40 blur-3xl" aria-hidden="true" />
            <div className="oct-cut pointer-events-none absolute left-1/2 top-3 h-[92%] w-[min(82vw,360px)] -translate-x-[42%] bg-lavender/50 lg:left-auto lg:right-[-14px] lg:translate-x-0" aria-hidden="true" />
            <div className="clip-reveal relative mx-auto w-[min(82vw,360px)] lg:ml-auto lg:mr-0" style={{ animationDelay: "0.35s" }}>
              <FilmFacade story={featured} size="feature" />
            </div>
            <p className="data-mono relative mx-auto mt-4 w-[min(82vw,360px)] text-slate lg:ml-auto lg:mr-0">
              FEATURED STORY — {featured.name.toUpperCase()}{featured.company ? `, ${featured.company.toUpperCase()}` : ""} · CLIENT FILM, TAP TO WATCH</p>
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

      {/* CLIENT FILMS — portal */}
      <section className="grain aurora-dark relative overflow-hidden text-cream">
        <div className="aurora-blob aurora-blob-dark-a" aria-hidden="true" />
        <div className="aurora-blob aurora-blob-dark-b" aria-hidden="true" />
        <div className="aurora-beam-dark" aria-hidden="true" />
        <div className="aurora-edge" aria-hidden="true" />
        <div className="contour-field contour-field-center absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-24">
          <SectionHead
            light
            index="Client films"
            title="Hear it from the people who paid us."
            lead="Four clients, on camera, in their own words — recorded with consent and shown unedited. The stage cycles through them on its own; take over whenever you like. The written Google reviews live further down, kept separate because they come from a different place."
          />
          <Reveal className="mt-14">
            <RevealItem>
              <FilmPortal stories={portalStories} />
            </RevealItem>
          </Reveal>
          <Reveal className="mt-10">
            <RevealItem>
              <Link
                href="/client-stories/"
                className="font-condensed text-lg font-bold uppercase tracking-wide text-cream underline decoration-gold decoration-2 underline-offset-4 hover:text-gold-pale"
              >
                All client stories →
              </Link>
            </RevealItem>
          </Reveal>
        </div>
      </section>

      {/* PROOF NUMBERS — paper */}
      <section className="bg-paper">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-24">
          <Reveal>
            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
              {[
                { value: 6, suffix: "", word: "", label: "Five-star Google reviews", note: "Named clients, verbatim, linked to source" },
                { value: 0, suffix: "", word: "Live", label: "Client sites you can open", note: "Judge the work the way their customers do" },
                { value: 0, suffix: "", word: "Real", label: "Case studies, no invented numbers", note: "The problem, the build decisions, what shipped" },
                { value: 24, suffix: "h", word: "", label: "Reply window", note: "One working day, usually much faster" },
              ].map((s) => (
                <RevealItem key={s.label} className="oct-cut bg-white p-7 ring-1 ring-lavender-mid">
                  <span className="mb-5 block h-[3px] w-12 bg-gold" aria-hidden="true" />
                  <p className="font-display text-6xl text-gold-deep">
                    {s.word ? s.word : <Counter value={s.value} suffix={s.suffix} />}
                    <span className="text-ink-2">.</span>
                  </p>
                  <p className="font-condensed mt-3 text-xl uppercase tracking-wide text-coal">{s.label}</p>
                  <p className="mt-1.5 text-[15px] text-slate">{s.note}</p>
                </RevealItem>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROBLEM — numbered pains */}
      <section className="bg-paper-2">
        <div className="mx-auto max-w-[1440px] px-5 pb-16 sm:px-10 sm:pb-24">
          <SectionHead
            index="Why sites fail"
            title="Three ways your current site is costing you work."
          />
          <PainsList pains={pains} />
        </div>
      </section>

      {/* SERVICES — index */}
      <section className="bg-paper">
        <div className="mx-auto max-w-[1440px] px-5 pb-16 sm:px-10 sm:pb-24">
          <SectionHead
            index="Services"
            title="Pick the build. We bring the proof."
            lead="Six services, fixed prices in writing after a free scoping call. Every line opens a service page carrying its own case study and client story."
          />
          <Reveal className="mt-12">
            <RevealItem className="oct-cut bg-white px-5 py-4 ring-1 ring-lavender-mid sm:px-8">
              <ServiceIndex />
            </RevealItem>
          </Reveal>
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
              <article key={study.slug} className="grid gap-8 lg:grid-cols-12 lg:gap-14">
                <div className={`lg:col-span-5 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="lg:sticky lg:top-32">
                    <Reveal>
                      <RevealItem>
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
                      </RevealItem>
                    </Reveal>
                  </div>
                </div>
                <div className={`lg:col-span-7 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <Reveal>
                    <RevealItem clip>
                      <Link href={`/work/${study.slug}/`} className="group block">
                        {project.imageFull ? (
                          <ScrollingShot
                            src={project.imageFull}
                            alt={`${project.name} website — full-page scrolling preview`}
                            domain={project.liveUrl ? new URL(project.liveUrl).hostname.replace(/^www\./, "") : ""}
                            aspect="aspect-[16/10]"
                          />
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
                          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-block py-1.5 text-ink-2 underline decoration-signal decoration-2 underline-offset-4 hover:text-ink">
                            LIVE SITE ↗
                          </a>
                        )}
                      </p>
                    </RevealItem>
                  </Reveal>
                </div>
              </article>
            ))}
          </div>
          <Reveal className="mt-20">
            <RevealItem>
              <WorkSlider projects={projects.filter((p) => p.liveUrl)} />
            </RevealItem>
          </Reveal>
          <Reveal className="mt-12">
            <RevealItem>
              <Link
                href="/work/"
                className="inline-block py-2 font-condensed text-lg font-bold uppercase tracking-wide text-ink-2 underline decoration-signal decoration-2 underline-offset-4 hover:text-ink"
              >
                See all the work →
              </Link>
            </RevealItem>
          </Reveal>
        </div>
      </section>


      {/* GOOGLE REVIEWS — written proof, separate source */}
      <section className="bg-paper-2">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-24">
          <SectionHead
            index="Google reviews"
            title="Five stars, in their own words."
            lead="These are not films and we do not dress them up as films. They are named Google reviews, quoted exactly as written — open any card to read the full text."
          />
          <Reveal className="mt-12">
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {googleReviews.map((s) => (
                <RevealItem key={s.slug}>
                  <ReviewCard story={s} />
                </RevealItem>
              ))}
            </div>
          </Reveal>
          <Reveal className="mt-10">
            <RevealItem>
              <Link
                href="/client-stories/#google-reviews"
                className="inline-block py-2 font-condensed text-lg font-bold uppercase tracking-wide text-ink-2 underline decoration-gold decoration-2 underline-offset-4 hover:text-ink"
              >
                Read them with the screenshots →
              </Link>
            </RevealItem>
          </Reveal>
        </div>
      </section>

      {/* PROCESS — stacking deck on ink */}
      <section className="grain aurora-dark relative overflow-clip text-cream">
        <div className="aurora-blob aurora-blob-dark-a" aria-hidden="true" />
        <div className="aurora-beam-dark" aria-hidden="true" />
        <div className="aurora-edge" aria-hidden="true" />
        <div className="contour-field absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-24">
          <SectionHead
            light
            index="Process"
            title="Built in the open, priced in writing."
            lead="Four stages. You watch the build happen on a staging URL, with a written changelog every week. Nothing is saved up for a big reveal."
          />
          <Reveal className="mt-12">
            <RevealItem>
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
            </RevealItem>
          </Reveal>
          <div className="mt-14">
            <ProcessDeck
              steps={process.map((p) => ({
                title: p.stage,
                body: p.detail,
                detail: p.when,
              }))}
            />
          </div>
        </div>
      </section>

      {/* PRICING preview */}
      <section className="bg-paper">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-24">
          <SectionHead
            index="Pricing"
            title="Starting points, not bait."
            lead="Final price is fixed in writing after scoping. If the number moves, you hear it from us before work starts, not on the invoice."
          />
          <Reveal className="mt-14">
            <RevealItem>
              <PricingCards />
            </RevealItem>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-paper">
        <div className="mx-auto max-w-[1440px] px-5 pb-16 sm:px-10 sm:pb-24">
          <SectionHead index="Questions" title="Asked on almost every first call." />
          <Reveal className="mt-12">
            <RevealItem>
              <div className="max-w-4xl">
                <FaqList faqs={faqs} />
              </div>
            </RevealItem>
          </Reveal>
          <p className="mt-8 text-slate">
            Something else on your mind?{" "}
            <a href={`mailto:${site.email}`} className="font-semibold text-ink-2 underline-offset-4 hover:underline">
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
