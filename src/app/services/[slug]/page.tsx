import Image from "next/image";
import { Parallax } from "@/components/motion/primitives";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FilmFacade } from "@/components/FilmFacade";
import { ScrollingShot } from "@/components/ScrollingShot";
import { CtaBand, FaqList, Kicker, PageHero, SectionHead } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema, pageMetadata, serviceSchema } from "@/lib/seo";
import { faqs, services } from "@/content/services";
import { clientStories } from "@/content/testimonials";
import { caseStudies, projects } from "@/content/work";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return pageMetadata({
    title: service.seo.title,
    description: service.seo.description,
    path: `/services/${service.slug}/`,
  });
}

/** Three FAQs per service, picked for relevance. Indices into faqs. */
const faqPicks: Record<string, number[]> = {
  "website-development": [0, 1, 2],
  "custom-web-apps": [0, 4, 2],
  "saas-mvp-development": [0, 1, 2],
  "branding-identity": [0, 2, 4],
  "white-label-development": [5, 3, 4],
  "seo-performance": [0, 1, 4],
};

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const story = service.story
    ? clientStories.find((s) => s.slug === service.story)
    : undefined;
  const caseStudy = service.caseStudy
    ? caseStudies.find((c) => c.slug === service.caseStudy)
    : undefined;
  const caseProject = caseStudy
    ? projects.find((p) => p.slug === caseStudy.project)
    : undefined;
  const liveWork = projects.filter((p) => p.service === service.slug && p.liveUrl);
  const serviceFaqs = (faqPicks[service.slug] ?? [0, 1, 2]).map((i) => faqs[i]);
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            serviceSchema(service),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Services", path: "/services/" },
              { name: service.name, path: `/services/${service.slug}/` },
            ]),
            faqSchema(serviceFaqs),
          ],
        }}
      />

      <PageHero index={`service — ${service.seo.intent}`} title={service.name} lead={service.outcome}>
        <div className="rise rise-2 mt-8 flex flex-wrap items-center gap-3">
          {service.stack.map((t) => (
            <span
              key={t}
              className="oct-cut-sm border border-ink-line px-3 py-1.5 font-mono text-sm text-white/80"
            >
              {t}
            </span>
          ))}
          <Link
            href="/pricing/"
            className="ml-1 inline-block py-2 font-medium text-cream underline decoration-signal decoration-2 underline-offset-4 hover:text-white"
          >
            See starting prices
          </Link>
        </div>
      </PageHero>

      {/* ---------- Body: scope + proof ---------- */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <div className="reveal">
              <Kicker>what this covers</Kicker>
              <p className="mt-4 text-lead leading-relaxed text-cream">{service.description}</p>
            </div>

            <div className="reveal mt-12">
              <h2 className="font-display text-h3 font-bold">What you get</h2>
              <ul className="mt-5 divide-y divide-line border-y border-line">
                {service.includes.map((item) => (
                  <li key={item} className="flex items-start gap-3.5 py-4">
                    <span
                      className="oct-cut-sm mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center bg-cream text-ink"
                      aria-hidden="true"
                    >
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M4 12.5l5 5L20 6.5"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="leading-relaxed text-cream">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 leading-relaxed text-slate">
                Every engagement runs the same way: written scope and fixed price
                in week one, staging URL from the first build, weekly demo, and a
                30-day fix window after launch.{" "}
                <Link href="/process/" className="inline-block py-2 font-medium text-cream underline decoration-signal decoration-2 underline-offset-4 hover:text-white">
                  Read the process
                </Link>
                .
              </p>
            </div>

            {liveWork.length > 0 && (
              <div className="reveal mt-12">
                <h2 className="font-display text-h3 font-bold">Live work in this service</h2>
                <p className="mt-2.5 max-w-xl leading-relaxed text-slate">
                  Open any of these. They are live client sites, not mockups.
                </p>
                <ul className="mt-5 divide-y divide-line border-y border-line">
                  {liveWork.map((p) => (
                    <li key={p.slug} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3.5">
                      <span className="font-semibold text-cream">{p.name}</span>
                      <span className="font-mono text-sm text-slate">{p.sector}</span>
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block py-2 font-medium text-cream underline decoration-signal decoration-2 underline-offset-4 hover:text-white"
                      >
                        Visit live site
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <aside className="min-w-0 lg:col-span-5">
            <div className="grid grid-cols-1 gap-8 lg:sticky lg:top-28">
              {story && (
                <div className="reveal">
                  <Kicker>a client on this service</Kicker>
                  <div className="mt-4 w-[min(78vw,320px)]">
                    <FilmFacade story={story} size="feature" />
                  </div>
                  <p className="mt-3 text-sm text-slate">
                    {story.name} · {story.source}.{" "}
                    <Link href="/client-stories/" className="inline-block py-2 font-medium text-cream underline decoration-signal decoration-2 underline-offset-4 hover:text-white">
                      All client stories
                    </Link>
                  </p>
                </div>
              )}

              {caseStudy && caseProject && (
                <Link
                  href={`/work/${caseStudy.slug}/`}
                  className="group reveal block border border-line bg-panel/60 p-5 hover:border-primary"
                >
                  {caseProject.imageFull ? (
                    <Parallax clip={false} distance={12}>
                    <ScrollingShot
                      src={caseProject.imageFull}
                      alt={`${caseProject.name} website — full-page scrolling preview`}
                      domain={caseProject.liveUrl ? new URL(caseProject.liveUrl).hostname.replace(/^www\./, "") : ""}
                      aspect="aspect-[16/10]"
                    />
                    </Parallax>
                  ) : (
                    <span className="oct-cut-sm relative block aspect-[16/10] overflow-hidden bg-ink-2">
                      <Image
                        src={caseProject.image}
                        alt={`${caseProject.name} website homepage`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 480px"
                        className="work-img object-contain object-center"
                      />
                    </span>
                  )}
                  <span className="kicker mt-4 block text-cream">
                    case study — {caseStudy.sector}
                  </span>
                  <span className="font-display mt-2 block text-xl font-bold leading-snug text-cream">
                    {caseStudy.title}
                  </span>
                  <span className="mt-2 block text-[15px] leading-relaxed text-slate">
                    {caseStudy.outcome}
                  </span>
                  <span className="mt-3 block font-medium text-cream">Read the case study</span>
                </Link>
              )}

              <div className="reveal oct-cut-sm aurora-dark p-6 text-white ring-1 ring-ink-line">
                <Kicker light>pricing</Kicker>
                <p className="mt-3 leading-relaxed text-white/80">
                  Starting prices are public, and your fixed quote comes in
                  writing before anyone starts. Milestone invoices, no hourly
                  surprises.
                </p>
                <Link
                  href="/pricing/"
                  className="oct-cut-sm mt-5 block bg-cream px-5 py-3 text-center font-semibold text-ink transition-transform hover:-translate-y-px"
                >
                  See pricing
                </Link>
                <Link
                  href="/contact/"
                  className="mt-1 block py-2 text-center font-medium text-cream underline decoration-signal decoration-2 underline-offset-4 hover:text-white"
                >
                  Or ask for a fixed quote
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHead
                stack
                index="faq"
                title={`Questions about ${service.name.toLowerCase()}`}
                lead="The three that come up most for this service. The rest are answered on the first call."
              />
            </div>
            <div className="lg:col-span-8">
              <FaqList faqs={serviceFaqs} />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Other services ---------- */}
      <section className="border-t border-line bg-paper-2/60">
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10">
          <SectionHead
            index="keep looking"
            title="Other services"
            lead="Most projects borrow from two. Here is the rest of the bench."
          />
          <div className="mt-10 border-t border-line">
            {others.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}/`}
                className="service-row group grid items-center gap-2 border-b border-line px-2 py-5 sm:grid-cols-12 sm:gap-6"
              >
                <span className="font-display text-h3 font-bold text-cream sm:col-span-4">{s.name}</span>
                <span className="leading-relaxed text-slate sm:col-span-5">{s.outcome}</span>
                <span className="font-mono text-sm text-slate sm:col-span-2">{s.stack.join(" · ")}</span>
                <span className="service-arrow justify-self-end text-2xl text-cream sm:col-span-1" aria-hidden="true">
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={`Start ${service.name.toLowerCase()} with a fixed price.`}
        lead="Tell us the problem in a few lines. We reply within one working day with a written scope, a fixed price, or an honest no."
      />
    </>
  );
}
