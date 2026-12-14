import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand, FaqList, SectionHead } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema, pageMetadata, serviceSchema } from "@/lib/seo";
import { faqs, process, services } from "@/content/services";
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

const sectionPad = "mx-auto max-w-[1440px] px-5 py-20 sm:px-10 sm:py-28";

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const story = service.story ? clientStories.find((s) => s.slug === service.story) : undefined;
  const caseStudy = service.caseStudy ? caseStudies.find((c) => c.slug === service.caseStudy) : undefined;
  const caseProject = caseStudy ? projects.find((p) => p.slug === caseStudy.project) : undefined;
  const liveWork = projects.filter((p) => p.service === service.slug);
  const related = [
    ...(caseProject ? [caseProject] : []),
    ...liveWork.filter((p) => p.slug !== caseProject?.slug),
  ].slice(0, 3);
  const caseSlugs = new Set(caseStudies.map((c) => c.slug));
  const serviceFaqs = (faqPicks[service.slug] ?? [0, 1, 2]).map((i) => faqs[i]);
  const others = services.filter((s) => s.slug !== service.slug);

  const facts = [
    { label: "Starting price", value: service.priceFrom },
    { label: "Typical timeline", value: service.timeline },
    { label: "Built with", value: service.stack.join(", ") },
  ];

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

      {/* HERO */}
      <section className="border-b border-line bg-base">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 pb-16 pt-32 sm:px-10 sm:pt-40 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pb-24">
          <div className="min-w-0">
            <nav aria-label="Breadcrumb" className="rise text-sm text-muted">
              <Link href="/services/" className="inline-block py-2 hover:text-text hover:underline">
                Services
              </Link>
              <span aria-hidden="true"> / </span>
              <span className="text-text">{service.name}</span>
            </nav>
            <h1 className="font-display rise rise-1 mt-4 text-h1 text-text">{service.name}</h1>
            <p className="rise rise-2 mt-6 max-w-xl text-lead leading-relaxed text-muted">{service.outcome}</p>
            <div className="rise rise-3 mt-9 flex flex-wrap gap-3">
              <Link href="/contact/" className="btn-primary rounded-lg px-7 py-4 text-base">
                Book a call
              </Link>
              <Link href="/pricing/" className="btn-secondary rounded-lg px-7 py-4 text-base">
                See pricing
              </Link>
            </div>
            <dl className="rise rise-4 mt-10 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-[1fr_1fr_1.4fr]">
              {facts.map((f) => (
                <div key={f.label} className="bg-base-2 p-5">
                  <dt className="text-sm text-muted">{f.label}</dt>
                  <dd className="font-display mt-1.5 text-xl text-text">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="rise rise-2 overflow-hidden rounded-2xl border border-line bg-base-2">
            <Image
              src={service.image}
              alt={`${service.name}: example client site`}
              width={1280}
              height={610}
              priority
              sizes="(max-width: 1024px) 100vw, 600px"
              className="aspect-[4/3] w-full object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* WHAT'S INCLUDED */}
      <section className="bg-base">
        <div className={`${sectionPad} grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20`}>
          <div>
            <SectionHead index="What is included" title="What you get." lead={service.description} />
            <p className="reveal mt-6 max-w-xl leading-relaxed text-muted">
              Every engagement runs the same way: written scope and fixed price in week one, staging
              URL from the first build, weekly demo, and a 30-day fix window after launch.
            </p>
          </div>
          <ul className="reveal self-start overflow-hidden rounded-xl border border-line">
            {service.includes.map((item, i) => (
              <li
                key={item}
                className={`flex items-start gap-4 bg-base-2 p-5 sm:p-6 ${i > 0 ? "border-t border-line" : ""}`}
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
                <span className="leading-relaxed text-text">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* RELATED WORK */}
      {related.length > 0 && (
        <section className="border-t border-line bg-base-2">
          <div className={sectionPad}>
            <SectionHead
              index="Related work"
              title="Proof in this service."
              lead="Real client builds, not mockups."
            />
            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => {
                const hasCase = caseSlugs.has(p.slug);
                const href = hasCase ? `/work/${p.slug}/` : p.liveUrl;
                const body = (
                  <>
                    <span className="block overflow-hidden rounded-xl border border-line">
                      <Image
                        src={p.image}
                        alt={`${p.name} website homepage`}
                        width={1280}
                        height={610}
                        sizes="(max-width: 768px) 100vw, 440px"
                        className="aspect-[16/10] w-full object-cover object-top"
                      />
                    </span>
                    <span className="mt-5 block px-1">
                      <span className="block text-sm text-muted">{p.sector}</span>
                      <span className="font-display mt-1.5 block text-h3 text-text">{p.name}</span>
                      <span className="mt-3 block font-semibold text-primary group-hover:text-cyan">
                        {href ? (hasCase ? "Read the case study" : "Visit live site") : "Archived project"}
                        {href && <span aria-hidden="true"> →</span>}
                      </span>
                    </span>
                  </>
                );
                return (
                  <article
                    key={p.slug}
                    className="group reveal rounded-2xl border border-line bg-base p-4 transition-colors hover:border-primary sm:p-5"
                  >
                    {href ? (
                      <Link href={href} {...(hasCase ? {} : { target: "_blank", rel: "noopener noreferrer" })} className="block">
                        {body}
                      </Link>
                    ) : (
                      <div>{body}</div>
                    )}
                  </article>
                );
              })}
            </div>
            {story && (
              <figure className="reveal mt-12 rounded-2xl border border-line-2 bg-panel p-7 sm:p-10">
                <blockquote className="font-display max-w-3xl text-[clamp(1.25rem,2.2vw,1.9rem)] leading-[1.25] tracking-[-0.02em] text-text">
                  “{story.pullQuote}”
                </blockquote>
                <figcaption className="mt-5 text-muted">
                  <span className="font-semibold text-text">{story.name}</span>
                  {story.company ? `, ${story.company}` : ""} · {story.source}.{" "}
                  <Link href="/client-stories/" className="inline-block py-2 font-semibold text-primary underline-offset-4 hover:text-cyan hover:underline">
                    All client stories
                  </Link>
                </figcaption>
              </figure>
            )}
          </div>
        </section>
      )}

      {/* PROCESS */}
      <section className="border-t border-line bg-base">
        <div className={sectionPad}>
          <SectionHead
            index="Process"
            title="Four steps, priced in writing."
            lead="You watch the build on a staging URL, with a written changelog every week."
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
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-line bg-base-2">
        <div className={sectionPad}>
          <SectionHead
            index="Questions"
            title={`Questions about ${service.name.toLowerCase()}.`}
            lead="The three that come up most for this service. The rest are answered on the first call."
          />
          <div className="mt-12 max-w-4xl">
            <FaqList faqs={serviceFaqs} />
          </div>
        </div>
      </section>

      {/* OTHER SERVICES */}
      <section className="border-t border-line bg-base">
        <div className={sectionPad}>
          <SectionHead index="Keep looking" title="Other services." lead="Most projects borrow from two." />
          <div className="mt-12 overflow-hidden rounded-xl border border-line">
            {others.map((s, i) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}/`}
                className={`group grid items-center gap-2 bg-base-2 px-5 py-5 transition-colors hover:bg-panel sm:grid-cols-12 sm:gap-6 sm:px-7 ${i > 0 ? "border-t border-line" : ""}`}
              >
                <span className="font-display text-xl text-text sm:col-span-4">{s.name}</span>
                <span className="leading-relaxed text-muted sm:col-span-6">{s.outcome}</span>
                <span className="font-semibold text-primary group-hover:text-cyan sm:col-span-2 sm:justify-self-end">
                  From {s.priceFrom} <span aria-hidden="true">→</span>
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
