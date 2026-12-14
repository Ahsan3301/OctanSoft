import Image from "next/image";
import Link from "next/link";
import { ReviewCard, Stars } from "@/components/FilmFacade";
import { ServiceTabs } from "@/components/ServiceTabs";
import { PricingCards } from "@/components/PricingCards";
import { CtaBand, FaqList, SectionHead } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema, pageMetadata } from "@/lib/seo";
import { clientStories } from "@/content/testimonials";
import { faqs, process, services } from "@/content/services";
import { caseStudies, projects } from "@/content/work";

export const metadata = pageMetadata({
  title: "OctanSoft | WordPress & SaaS Builds for Brands That Outgrew Templates",
  description:
    "OctanSoft is a Lahore studio building WordPress sites, custom web apps and SaaS for brands in the US, UK, Europe and the Gulf, and the white-label build team for agencies. Fixed price in writing.",
  path: "/",
});

// TODO(client): confirm and keep these in step with the books.
const REVENUE = "$250K+"; // from the client brief, not in the content files
// TODO(client): swap for a real country count. Regions come from site copy.
const REGIONS_SERVED = 4; // US, UK, Europe, Gulf

const googleReviews = clientStories.filter((s) => !s.video);
const avgRating = (
  googleReviews.reduce((sum, s) => sum + s.rating, 0) / googleReviews.length
).toFixed(1);

const heroProjects = projects.filter((p) => p.image);
const laneA = heroProjects.filter((_, i) => i % 2 === 0);
const laneB = heroProjects.filter((_, i) => i % 2 === 1);

const featuredCases = ["arlington-auto-care", "ironclad-cases", "gobi-overland", "summerland-pools"]
  .map((slug) => {
    const study = caseStudies.find((c) => c.slug === slug);
    const project = projects.find((p) => p.slug === slug);
    return study && project ? { study, project } : null;
  })
  .filter((x): x is NonNullable<typeof x> => x !== null);

const serviceTabs = services.map((s) => ({
  slug: s.slug,
  name: s.name,
  pitch: s.outcome + " " + s.description.split(". ")[0] + ".",
  checks: [`Delivery: ${s.timeline}`, `Price: from ${s.priceFrom}`, s.includes[0]],
  image: s.image,
}));

const stats = [
  { value: REVENUE, label: "Revenue from client work" },
  { value: String(projects.length), label: "Projects shipped" },
  { value: avgRating, label: `Average rating, ${googleReviews.length} Google reviews` },
  { value: String(REGIONS_SERVED), label: "Regions served: US, UK, Europe, Gulf" },
];

const doors = [
  {
    bg: "/images/bg/door-brands.webp",
    title: "For brands",
    lead: "You have outgrown a template and need a site or product that carries the business.",
    points: [
      "WordPress, Next.js and custom builds your team can edit without a developer",
      "Fixed price in writing before work starts",
      "Staging link from week one, code in your name from the first commit",
    ],
    href: "/services/",
    cta: "See what we build",
  },
  {
    bg: "/images/bg/door-agencies.webp",
    title: "For agencies: white-label",
    lead: "You sell the work. We build it under your brand and stay off the client call.",
    points: [
      "Dedicated developer days each month, in your tools and your Slack",
      "NDA first, clean IP transfer at handover",
      "Scale up or pause with 30 days' notice",
    ],
    href: "/services/white-label-development/",
    cta: "See the white-label model",
  },
];

function Lane({ items, down = false }: { items: typeof heroProjects; down?: boolean }) {
  const copies = [0, 1];
  return (
    <div className="min-w-0 flex-1 overflow-hidden">
      <div className={`lane-track ${down ? "lane-track-down" : ""}`}>
        {copies.map((c) => (
          <div key={c} className="flex flex-col gap-4 pb-4" aria-hidden={c === 1 ? true : undefined}>
            {items.map((p, i) => (
              <figure key={`${c}-${p.slug}`} className="m-0">
                <div className="overflow-hidden rounded-xl border border-line bg-base-2">
                  <Image
                    src={p.image}
                    alt={c === 0 ? `${p.name} website` : ""}
                    width={1280}
                    height={610}
                    sizes="(max-width: 1024px) 45vw, 280px"
                    priority={c === 0 && i < 2}
                    className="aspect-[4/3] w-full object-cover object-top"
                  />
                </div>
                <figcaption className="mt-2 truncate text-sm text-muted">{p.name}</figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

const sectionPad = "mx-auto max-w-[1440px] px-5 py-20 sm:px-10 sm:py-28";

export default function HomePage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [faqSchema(faqs)] }} />

      {/* 1. HERO */}
      <section className="relative overflow-hidden bg-base">
        <Image src="/images/bg/hero.webp" alt="" fill priority sizes="100vw" className="object-cover opacity-50" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-5 pb-16 pt-32 sm:px-10 sm:pt-36 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:pb-24 lg:pt-40">
          <div className="min-w-0">
            <h1 className="font-display rise text-mega text-text">
              WordPress &amp; SaaS builds for brands that{" "}
              <span className="underline decoration-cyan decoration-[0.07em] underline-offset-[0.14em]">
                outgrew templates.
              </span>
            </h1>
            <p className="rise rise-2 mt-7 max-w-xl text-lead leading-relaxed text-muted">
              OctanSoft is a Lahore studio that builds WordPress sites, custom web apps and SaaS for
              brands in the US, UK, Europe and the Gulf, and the white-label team behind agencies.
            </p>
            <div className="rise rise-3 mt-9 flex flex-wrap gap-3">
              <Link href="/contact/" className="btn-primary rounded-lg px-7 py-4 text-base">
                Book a call
              </Link>
              <Link href="/work/" className="btn-secondary rounded-lg px-7 py-4 text-base">
                See the work
              </Link>
            </div>
            <p className="rise rise-4 mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
              <Stars />
              <span>
                <span className="font-semibold text-text">{avgRating}</span> from {googleReviews.length}{" "}
                Google reviews
              </span>
            </p>
          </div>

          <div
            className="lanes rise rise-2 flex h-[440px] gap-4 sm:h-[520px] lg:h-[640px]"
            role="group"
            aria-label="Recent client work, scrolling"
          >
            <Lane items={laneA} />
            <Lane items={laneB} down />
          </div>
        </div>
      </section>

      {/* 2. TWO DOORS */}
      <section className="border-t border-line bg-base">
        <div className={sectionPad}>
          <SectionHead
            index="Who we work with"
            title="Two ways to work with us."
            lead="Direct for brands that want a build they own. White-label for agencies that need senior capacity without hiring."
          />
          <div className="reveal mt-12 grid gap-6 md:grid-cols-2">
            {doors.map((d) => (
              <article key={d.title} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-base-2">
                <Image src={d.bg} alt="" width={1200} height={900} loading="lazy" sizes="(max-width: 768px) 100vw, 640px" className="aspect-[16/6] w-full object-cover" aria-hidden="true" />
                <div className="flex flex-1 flex-col p-7 sm:p-10">
                <h3 className="font-display text-h3 text-text">{d.title}</h3>
                <p className="mt-3 text-muted">{d.lead}</p>
                <ul className="mt-6 flex-1 space-y-3">
                  {d.points.map((p) => (
                    <li key={p} className="flex gap-3 leading-snug text-text">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
                <Link
                  href={d.href}
                  className="mt-8 inline-flex items-center gap-2 self-start py-2 font-semibold text-primary underline-offset-4 hover:text-cyan hover:underline"
                >
                  {d.cta} <span aria-hidden="true">→</span>
                </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PROOF BAND */}
      <section className="relative overflow-hidden border-y border-line bg-base-2">
        <Image src="/images/bg/strip.webp" alt="" fill loading="lazy" sizes="100vw" className="object-cover opacity-40" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1440px] px-5 py-14 sm:px-10 sm:py-16">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col bg-base-2 p-6 sm:p-8">
                <dt className="order-2 mt-3 text-sm leading-snug text-muted">{s.label}</dt>
                <dd className="font-display order-1 text-[clamp(2.4rem,4.4vw,4rem)] text-cyan">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 4. SERVICES */}
      <section className="cv-auto cv-services bg-base">
        <div className={sectionPad}>
          <SectionHead
            index="Services"
            title="Pick the build. We bring the proof."
            lead="Six services, each with a fixed price in writing after a free scoping call."
          />
          <div className="reveal mt-12">
            <ServiceTabs items={serviceTabs} />
          </div>
        </div>
      </section>

      {/* 5. SELECTED WORK */}
      <section className="cv-auto cv-work border-t border-line bg-base-2">
        <div className={sectionPad}>
          <SectionHead
            index="Selected work"
            title="Live sites. Real clients."
            lead="Four builds from the portfolio. Each case study says what we made and why, with numbers only where the client confirmed them."
          />
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {featuredCases.map(({ study, project }) => (
              <Link
                key={study.slug}
                href={`/work/${study.slug}/`}
                className="group reveal block rounded-2xl border border-line bg-base p-4 transition-colors hover:border-primary sm:p-5"
              >
                <div className="overflow-hidden rounded-xl border border-line">
                  <Image
                    src={project.image}
                    alt={`${project.name} website homepage`}
                    width={1280}
                    height={610}
                    sizes="(max-width: 768px) 100vw, 640px"
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                </div>
                <div className="px-1 pb-2 pt-5">
                  <p className="text-sm text-muted">{project.name} · {study.sector}</p>
                  <h3 className="font-display mt-2 text-h3 text-text">{study.title}</h3>
                  <p className="mt-4 font-semibold text-primary group-hover:text-cyan">
                    Read the case study <span aria-hidden="true">→</span>
                  </p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-12">
            <Link href="/work/" className="btn-secondary inline-block rounded-lg px-6 py-3.5 text-base">
              View all work
            </Link>
          </div>
        </div>
      </section>

      {/* 6. FOUNDER NOTE */}
      <section className="border-t border-line bg-base">
        <div className={`${sectionPad} grid items-center gap-10 lg:grid-cols-[320px_1fr] lg:gap-16`}>
          {/* TODO(client): replace with a real photo at public/images/brand/founder.webp */}
          <div
            className="flex aspect-square w-full max-w-[320px] items-center justify-center rounded-2xl border border-line-2 bg-panel"
            role="img"
            aria-label="Huzaifah Tajamul, founder of OctanSoft"
          >
            <span className="font-display text-7xl text-cyan">HT</span>
          </div>
          <figure className="m-0">
            <blockquote className="font-display max-w-3xl text-[clamp(1.5rem,2.8vw,2.4rem)] leading-[1.2] tracking-[-0.025em] text-text">
              Most agencies sell you a template and call it a build. We scope the work, put the price
              in writing, and show you the site on a staging link in the first week. If we are not
              the right fit, I will tell you on the first call.
            </blockquote>
            <figcaption className="mt-6 text-muted">
              <span className="font-semibold text-text">Huzaifah Tajamul</span>, Founder
            </figcaption>
            <Link href="/about/" className="mt-6 inline-block py-2 font-semibold text-primary underline-offset-4 hover:text-cyan hover:underline">
              About OctanSoft <span aria-hidden="true">→</span>
            </Link>
          </figure>
        </div>
      </section>

      {/* 7. REVIEWS */}
      <section className="cv-auto cv-reviews border-t border-line bg-base-2">
        <div className={sectionPad}>
          <SectionHead
            index="Reviews"
            title="Five stars, in their own words."
            lead="Named Google reviews, quoted as written. Open any card to read the full text."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {googleReviews.slice(0, 6).map((s) => (
              <div key={s.slug} className="reveal">
                <ReviewCard story={s} />
              </div>
            ))}
          </div>
          <div className="mt-12">
            <Link href="/client-stories/" className="btn-secondary inline-block rounded-lg px-6 py-3.5 text-base">
              Read all client stories
            </Link>
          </div>
        </div>
      </section>

      {/* 8. PROCESS */}
      <section className="border-t border-line bg-base">
        <div className={sectionPad}>
          <SectionHead
            index="Process"
            title="Four steps, priced in writing."
            lead="You watch the build on a staging URL, with a written changelog every week. Nothing is saved up for a big reveal."
          />
          <ol className="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <li key={p.stage} className="reveal bg-base-2 p-6 sm:p-8">
                <span className="font-display text-4xl text-cyan">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display mt-5 text-xl text-text">{p.stage}</h3>
                <p className="mt-1 text-sm text-dim">{p.when}</p>
                <p className="mt-4 leading-relaxed text-muted">{p.detail}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12">
            <Link href="/process/" className="btn-secondary inline-block rounded-lg px-6 py-3.5 text-base">
              See the full process
            </Link>
          </div>
        </div>
      </section>

      {/* 9. PRICING */}
      <section className="cv-auto cv-pricing border-t border-line bg-base-2">
        <div className={sectionPad}>
          <SectionHead
            index="Pricing"
            title="Starting points, not bait."
            lead="Final price is fixed in writing after scoping. If the number moves, you hear it from us before work starts, not on the invoice."
          />
          <div className="mt-12">
            <PricingCards />
          </div>
        </div>
      </section>

      {/* 10. FAQ */}
      <section className="cv-auto cv-faq border-t border-line bg-base">
        <div className={sectionPad}>
          <SectionHead index="Questions" title="Asked on almost every first call." />
          <div className="mt-12 max-w-4xl">
            <FaqList faqs={faqs} />
          </div>
          <p className="mt-10">
            <Link href="/contact/" className="btn-primary inline-block rounded-lg px-6 py-3.5 text-base">
              Ask us something else
            </Link>
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
