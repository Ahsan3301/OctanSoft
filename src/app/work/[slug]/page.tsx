import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand, SectionHead } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { caseStudies, projects } from "@/content/work";
import { services } from "@/content/services";
import { clientStories } from "@/content/testimonials";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) return {};
  const project = projects.find((p) => p.slug === study.project);
  return pageMetadata({
    title: `${project?.name ?? study.title} Case Study | OctanSoft`,
    description: `${study.title}. ${study.outcome}`,
    path: `/work/${study.slug}/`,
    ogImage: project?.image,
  });
}

const sectionPad = "mx-auto max-w-[1440px] px-5 py-20 sm:px-10 sm:py-28";

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) notFound();

  const project = projects.find((p) => p.slug === study.project);
  if (!project) notFound();

  const service = services.find((s) => s.slug === study.service);
  const story = study.story ? clientStories.find((s) => s.slug === study.story) : undefined;
  const idx = caseStudies.findIndex((c) => c.slug === study.slug);
  const next = caseStudies[(idx + 1) % caseStudies.length];
  const nextProject = projects.find((p) => p.slug === next.project);
  const liveHost = project.liveUrl?.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

  const facts = [
    { label: "Client", value: project.name },
    { label: "Sector", value: project.sector },
    { label: "Delivered as", value: project.category },
    { label: "Status", value: project.liveUrl ? "Live" : "Archived" },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Work", path: "/work/" },
              { name: project.name, path: `/work/${study.slug}/` },
            ]),
          ],
        }}
      />

      {/* HERO */}
      <section className="border-b border-line bg-base">
        <div className="mx-auto max-w-[1440px] px-5 pb-16 pt-32 sm:px-10 sm:pt-40 lg:pb-24">
          <nav aria-label="Breadcrumb" className="rise text-sm text-muted">
            <Link href="/work/" className="inline-block py-2 hover:text-text hover:underline">
              Work
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="text-text">{project.name}</span>
          </nav>
          <p className="rise rise-1 mt-4 text-sm font-semibold text-primary">
            Case study · {study.sector}
          </p>
          <h1 className="font-display rise rise-1 mt-3 max-w-4xl text-h1 text-text">{study.title}</h1>
          <p className="rise rise-2 mt-6 max-w-2xl text-lead leading-relaxed text-muted">{project.summary}</p>
          <dl className="rise rise-3 mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="bg-base-2 p-5 sm:p-6">
                <dt className="text-sm text-muted">{f.label}</dt>
                <dd className="font-display mt-1.5 text-lg text-text">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* FULL-PAGE SCREENSHOT */}
      <section className="bg-base-2">
        <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-10 sm:py-20">
          <figure className="m-0">
            {project.imageFull ? (
              <div
                tabIndex={0}
                role="region"
                aria-label={`Full-page screenshot of ${project.name}, scrollable`}
                className="mx-auto max-h-[80vh] max-w-[1100px] overflow-y-auto rounded-2xl border border-line-2 bg-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <Image
                  src={project.imageFull}
                  alt={`${project.name} website, full page`}
                  width={1024}
                  height={6000}
                  priority
                  sizes="(max-width: 1100px) 100vw, 1100px"
                  className="h-auto w-full"
                />
              </div>
            ) : (
              <div className="mx-auto max-w-[1100px] overflow-hidden rounded-2xl border border-line-2">
                <Image
                  src={project.image}
                  alt={`${project.name} website homepage`}
                  width={1280}
                  height={610}
                  priority
                  sizes="(max-width: 1100px) 100vw, 1100px"
                  className="h-auto w-full"
                />
              </div>
            )}
            <figcaption className="mx-auto mt-4 max-w-[1100px] text-sm text-muted">
              {project.name}: {project.imageFull ? "the full page, scroll inside the frame." : project.liveUrl ? "live homepage." : "archived homepage, as delivered."}{" "}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-2 font-semibold text-primary underline-offset-4 hover:text-cyan hover:underline"
                >
                  Open the live site <span aria-hidden="true">→</span>
                </a>
              )}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* CHALLENGE / APPROACH / OUTCOME */}
      <section className="border-t border-line bg-base">
        <div className={`${sectionPad} grid gap-16 lg:grid-cols-[1fr_340px] lg:gap-20`}>
          <div className="min-w-0">
            <div>
              <SectionHead index="Challenge" title="What was in the way." />
              <p className="reveal mt-6 max-w-3xl text-lead leading-relaxed text-text">{study.problem}</p>
            </div>

            <div className="mt-20">
              <SectionHead index="Approach" title="How we built it." />
              <ol className="mt-8 overflow-hidden rounded-xl border border-line">
                {study.approach.map((step, i) => (
                  <li
                    key={step}
                    className={`reveal grid gap-3 bg-base-2 p-6 sm:grid-cols-[4rem_1fr] sm:gap-6 sm:p-8 ${i > 0 ? "border-t border-line" : ""}`}
                  >
                    <span className="font-display text-3xl text-cyan">{String(i + 1).padStart(2, "0")}</span>
                    <span className="max-w-2xl leading-relaxed text-text">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-20">
              <SectionHead index="Outcome" title="Where it landed." />
              <p className="reveal mt-6 max-w-3xl text-lead leading-relaxed text-text">{study.outcome}</p>
              <p className="reveal mt-4 max-w-3xl leading-relaxed text-muted">
                {project.liveUrl
                  ? "The site is live today. Judge it the way customers do: open it, try to book, buy or enquire, and count the taps it takes."
                  : "This project is archived: the engagement ended and the domain has since lapsed. The build is shown here as delivered."}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary rounded-lg px-6 py-3.5 text-base"
                  >
                    Visit {project.name}
                  </a>
                )}
                {service && (
                  <Link href={`/services/${service.slug}/`} className="btn-secondary rounded-lg px-6 py-3.5 text-base">
                    The {service.name.toLowerCase()} service
                  </Link>
                )}
              </div>
            </div>
          </div>

          <aside className="min-w-0">
            <div className="grid gap-6 lg:sticky lg:top-28">
              <div className="reveal rounded-2xl border border-line bg-base-2 p-6">
                <h2 className="font-display text-xl text-text">Build facts</h2>
                <dl className="mt-5 grid gap-5 text-[15px]">
                  <div>
                    <dt className="text-sm text-muted">Built with</dt>
                    <dd className="mt-2 flex flex-wrap gap-2">
                      {study.stack.map((t) => (
                        <span key={t} className="rounded-md border border-line-2 px-2.5 py-1 text-sm text-text">
                          {t}
                        </span>
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted">Live at</dt>
                    <dd className="mt-1">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block break-all py-2 font-semibold text-primary underline-offset-4 hover:text-cyan hover:underline"
                        >
                          {liveHost}
                        </a>
                      ) : (
                        <span className="inline-block py-2 text-muted">Archived</span>
                      )}
                    </dd>
                  </div>
                </dl>
              </div>

              {story && (
                <figure className="reveal m-0 rounded-2xl border border-line-2 bg-panel p-6">
                  <blockquote className="font-display text-xl leading-snug text-text">“{story.pullQuote}”</blockquote>
                  <figcaption className="mt-4 text-sm text-muted">
                    <span className="font-semibold text-text">{story.name}</span>
                    {story.company ? `, ${story.company}` : ""}
                    <br />
                    {story.source}
                  </figcaption>
                </figure>
              )}

              <div className="reveal rounded-2xl border border-line bg-base-2 p-6">
                <h2 className="font-display text-xl text-text">Want this for your business?</h2>
                <p className="mt-3 leading-relaxed text-muted">
                  Same starting point as {project.name}: a written scope, a fixed price, and a staging link from
                  the first build.
                </p>
                <Link href="/pricing/" className="btn-primary mt-5 block rounded-lg px-5 py-3 text-center text-base">
                  See starting prices
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* NEXT */}
      <section className="border-t border-line bg-base-2">
        <div className={sectionPad}>
          <SectionHead index="Keep reading" title="Next case study." />
          <Link
            href={`/work/${next.slug}/`}
            className="group reveal mt-12 grid items-center gap-8 rounded-2xl border border-line bg-base p-4 transition-colors hover:border-primary sm:p-5 lg:grid-cols-[1fr_1fr] lg:gap-12"
          >
            {nextProject && (
              <span className="block overflow-hidden rounded-xl border border-line">
                <Image
                  src={nextProject.image}
                  alt={`${nextProject.name} website homepage`}
                  width={1280}
                  height={610}
                  sizes="(max-width: 1024px) 100vw, 620px"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </span>
            )}
            <span className="block px-1 pb-2 lg:pr-8">
              <span className="block text-sm text-muted">{next.sector}</span>
              <span className="font-display mt-2 block text-h2 text-text">{next.title}</span>
              <span className="mt-4 block max-w-xl leading-relaxed text-muted">{next.outcome}</span>
              <span className="mt-5 block font-semibold text-primary group-hover:text-cyan">
                Read the case study <span aria-hidden="true">→</span>
              </span>
            </span>
          </Link>
        </div>
      </section>

      <CtaBand
        title="Your project, told this straight."
        lead="Tell us what you are building. We reply within one working day with a written scope and a fixed price, or an honest no."
      />
    </>
  );
}
