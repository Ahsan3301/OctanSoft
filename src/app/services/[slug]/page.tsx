import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IpCta, IpFaq, IpHead, IpHero, V4Page } from "@/components/v4/svc-parts";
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
    <V4Page>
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

      <IpHero
        crumb={
          <nav aria-label="Breadcrumb" className="ip-crumb">
            <Link href="/services/">Services</Link>
            <span aria-hidden="true"> / </span>
            <b>{service.name}</b>
          </nav>
        }
        title={service.name}
        lead={service.outcome}
        aside={
          <div className="ip-shot cut">
            <Image
              className="cut"
              src={service.image}
              alt={`${service.name}: example client site`}
              width={1280}
              height={610}
              priority
              sizes="(max-width: 1024px) 100vw, 560px"
            />
          </div>
        }
      >
        <div className="ctas">
          <Link href="/contact/" className="btn btn-grad cut">
            Book a call <span className="arr">→</span>
          </Link>
          <Link href="/pricing/" className="btn btn-white cut">
            See pricing
          </Link>
        </div>
        <dl className="ip-facts cut">
          {facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </IpHero>

      {/* WHAT'S INCLUDED */}
      <section className="ip-sec ip-white">
        <div className="wrap ip-2col">
          <div>
            <IpHead kicker="What is included" title={<>What <b className="g">you get.</b></>} sub={service.description} />
            <p className="ip-note rv">
              Every engagement runs the same way: written scope and fixed price in week one, staging
              URL from the first build, weekly demo, and a 30-day fix window after launch.
            </p>
          </div>
          <div className="ip-list ip-wrapcut cut rv" style={{ background: "var(--pale)" }}>
            {service.includes.map((item) => (
              <p key={item} style={{ borderTopColor: "#fff" }}>{item}</p>
            ))}
          </div>
        </div>
      </section>

      {/* RELATED WORK */}
      {related.length > 0 && (
        <section className="ip-sec ip-pale">
          <div className="wrap">
            <IpHead kicker="Related work" title={<>Proof in <b className="g">this service.</b></>} sub="Real client builds, not mockups." />
            <div className="ip-grid ip-g3">
              {related.map((p) => {
                const hasCase = caseSlugs.has(p.slug);
                const href = hasCase ? `/work/${p.slug}/` : p.liveUrl;
                const body = (
                  <>
                    <div className="im">
                      <Image
                        src={p.image}
                        alt={`${p.name} website homepage`}
                        width={1280}
                        height={610}
                        sizes="(max-width: 768px) 100vw, 400px"
                      />
                    </div>
                    <div className="bd">
                      <span className="meta">{p.sector}</span>
                      <h3>{p.name}</h3>
                      <span className="go">
                        {href ? (hasCase ? "Read the case study" : "Visit live site") : "Archived project"}
                        {href && <span aria-hidden="true"> →</span>}
                      </span>
                    </div>
                  </>
                );
                return href ? (
                  <Link
                    key={p.slug}
                    href={href}
                    {...(hasCase ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                    className="ip-card cut rv"
                  >
                    {body}
                  </Link>
                ) : (
                  <article key={p.slug} className="ip-card cut rv">
                    {body}
                  </article>
                );
              })}
            </div>
            {story && (
              <figure className="ip-quote cut rv">
                <blockquote>“{story.pullQuote}”</blockquote>
                <figcaption>
                  <b>{story.name}</b>
                  {story.company ? `, ${story.company}` : ""} · {story.source}.{" "}
                  <Link href="/client-stories/">All client stories</Link>
                </figcaption>
              </figure>
            )}
          </div>
        </section>
      )}

      {/* PROCESS */}
      <section className="ip-sec ip-navy dark">
        <div className="wrap">
          <IpHead
            kicker="Process"
            title={<>Four steps, <b className="g">priced in writing.</b></>}
            sub="You watch the build on a staging URL, with a written changelog every week."
          />
          <ol className="ip-grid ip-g4" style={{ listStyle: "none" }}>
            {process.map((p, i) => (
              <li key={p.stage} className="ip-dcard cut rv">
                <span className="num g">{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.stage}</h3>
                <p className="when">{p.when}</p>
                <p>{p.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="ip-sec ip-pale">
        <div className="wrap ip-2col faq">
          <IpHead
            kicker="Questions"
            title={<>Questions about <b className="g">{service.name.toLowerCase()}.</b></>}
            sub="The three that come up most for this service. The rest are answered on the first call."
          />
          <IpFaq faqs={serviceFaqs} />
        </div>
      </section>

      {/* OTHER SERVICES */}
      <section className="ip-sec ip-white" style={{ paddingBottom: 120 }}>
        <div className="wrap">
          <IpHead kicker="Keep looking" title={<>Other <b className="g">services.</b></>} sub="Most projects borrow from two." />
          <div className="ip-wrapcut cut rv" style={{ marginTop: 48 }}>
            {others.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}/`} className="ip-orow">
                <b>{s.name}</b>
                <span>{s.outcome}</span>
                <span>
                  From {s.priceFrom} <span aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <IpCta
        guarantees={false}
        title={`Start ${service.name.toLowerCase()} with a fixed price.`}
        lead="Tell us the problem in a few lines. We reply within one working day with a written scope, a fixed price, or an honest no."
      />
    </V4Page>
  );
}
