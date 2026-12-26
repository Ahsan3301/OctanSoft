import Image from "next/image";
import { Devices } from "@/components/v5/Devices";
import { Horizon } from "@/components/v5/Horizon";
import Link from "next/link";
import { SiteFrame } from "@/components/v4/SiteFrame";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/home/Reveal";
import { V4Cta, V4Head } from "@/components/v4/work-parts";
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
      <Reveal />
      <div className="v4">

      {/* HERO */}
      <section className="hero dark hz-host" data-hz="case">
        <Horizon id="case" />
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="rv text-sm" style={{ color: "#9fb2d0" }}>
            <Link href="/work/" className="inline-block py-2 hover:text-white hover:underline">
              Work
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="text-white">{project.name}</span>
          </nav>
          <p className="kicker rv mt-4" style={{ color: "var(--cyan)" }}>
            Case study · {study.sector}
          </p>
          <h1 className="rv" style={{ fontSize: "clamp(36px, 4.8vw, 64px)", fontWeight: 600, letterSpacing: "-0.035em", lineHeight: 1.05, marginTop: 18, maxWidth: 900 }}>
            {study.title}
          </h1>
          <p className="rv" style={{ fontSize: 19, maxWidth: 640, marginTop: 24, color: "#c6d2e6" }}>{project.summary}</p>
          <dl className="rv mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="case-fact cut p-5 sm:p-6">
                <dt className="text-sm" style={{ color: "#9fb2d0" }}>{f.label}</dt>
                <dd className="mt-1.5 text-lg font-semibold text-white">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* FULL-PAGE SCREENSHOT */}
      <section className={project.shots ? "case-stage" : undefined} style={project.shots ? undefined : { background: "var(--pale)", padding: "96px 0" }}>
        <div className="wrap">
          <figure className="m-0">
            {project.shots ? (
              <div className="v5 mx-auto max-w-[1100px]">
                <Devices slug={project.slug} size="lg" priority />
              </div>
            ) : project.imageFull ? (
              <div
                tabIndex={0}
                role="region"
                data-own-scroll
                aria-label={`Full-page screenshot of ${project.name}, scrollable`}
                className="cut mx-auto max-h-[80vh] max-w-[1100px] overflow-y-auto bg-white p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue"
                style={{ ["--cut" as string]: "28px" }}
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
              <div className="cut mx-auto max-w-[1100px] overflow-hidden bg-white p-2" style={{ ["--cut" as string]: "28px" }}>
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
            <figcaption className="mx-auto mt-5 max-w-[1100px] text-sm text-body">
              {project.name}: {!project.liveUrl ? "archived homepage, as delivered." : project.shots ? "desktop and phone. Hover, or scroll past on a phone, to see the full pages." : project.imageFull ? "the full page, scroll inside the frame." : project.liveUrl ? "live homepage." : "archived homepage, as delivered."}{" "}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tlink ml-1"
                >
                  Open the live site <span aria-hidden="true">→</span>
                </a>
              )}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* CHALLENGE / APPROACH / OUTCOME */}
      <section style={{ background: "#fff", padding: "var(--sec) 0" }}>
        <div className="wrap grid gap-16 lg:grid-cols-[1fr_340px] lg:gap-20">
          <div className="min-w-0">
            <div>
              <V4Head kicker="Challenge" title={<>What was <b>in the way.</b></>} />
              <p className="rv mt-6 max-w-3xl text-[19px] leading-relaxed text-graphite">{study.problem}</p>
            </div>

            <div className="mt-20">
              <V4Head kicker="Approach" title={<>How we <b>built it.</b></>} />
              <ol className="mt-8 grid gap-3">
                {study.approach.map((step, i) => (
                  <li
                    key={step}
                    className="rv cut grid gap-3 bg-pale p-6 sm:grid-cols-[4rem_1fr] sm:gap-6 sm:p-8"
                    style={{ ["--cut" as string]: "20px" }}
                  >
                    <span className="g text-3xl font-semibold" style={{ color: "var(--navy)" }}>{String(i + 1).padStart(2, "0")}</span>
                    <span className="max-w-2xl leading-relaxed text-graphite">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-20">
              <V4Head kicker="Outcome" title={<>Where it <b>landed.</b></>} />
              <p className="rv mt-6 max-w-3xl text-[19px] leading-relaxed text-graphite">{study.outcome}</p>
              <p className="rv mt-4 max-w-3xl leading-relaxed text-body">
                {project.liveUrl
                  ? "The site is live today. Judge it the way customers do: open it, try to book, buy or enquire, and count the taps it takes."
                  : "This project is archived: the engagement ended and the domain has since lapsed. The build is shown here as delivered."}
              </p>
              <div className="rv mt-8 flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-navy cut"
                  >
                    Visit {project.name} <span className="arr">→</span>
                  </a>
                )}
                {service && (
                  <Link href={`/services/${service.slug}/`} className="btn cut" style={{ background: "var(--pale)", color: "var(--navy)" }}>
                    The {service.name} service
                  </Link>
                )}
              </div>
            </div>
          </div>

          <aside className="min-w-0">
            <div className="grid gap-6 lg:sticky lg:top-28">
              <div className="rv cut bg-pale p-6" style={{ ["--cut"as string]: "22px" }}>
                <h2 className="text-xl font-medium text-graphite" style={{ fontSize: 22 }}>Build facts</h2>
                <dl className="mt-5 grid gap-5 text-[15px]">
                  <div>
                    <dt className="text-sm text-body">Built with</dt>
                    <dd className="mt-2 flex flex-wrap gap-2">
                      {study.stack.map((t) => (
                        <span key={t} className="cut bg-white px-3 py-1 text-sm font-semibold text-navy" style={{ ["--cut" as string]: "6px" }}>
                          {t}
                        </span>
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm text-body">Live at</dt>
                    <dd className="mt-1">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block break-all py-2 font-semibold text-navy underline-offset-4 hover:underline"
                        >
                          {liveHost}
                        </a>
                      ) : (
                        <span className="inline-block py-2 text-body">Archived</span>
                      )}
                    </dd>
                  </div>
                </dl>
              </div>

              {story && (
                <figure className="rv cut m-0 p-6" style={{ background: "var(--navy)", ["--cut" as string]: "22px" }}>
                  <blockquote className="text-xl font-medium leading-snug text-white">“{story.pullQuote}”</blockquote>
                  <figcaption className="mt-4 text-sm" style={{ color: "#b9c6dc" }}>
                    <span className="font-semibold text-white">{story.name}</span>
                    {story.company ? `, ${story.company}` : ""}
                    <br />
                    {story.source}
                  </figcaption>
                </figure>
              )}

              <div className="rv cut bg-pale p-6" style={{ ["--cut" as string]: "22px" }}>
                <h2 className="font-medium text-graphite" style={{ fontSize: 22 }}>Want this for your business?</h2>
                <p className="mt-3 leading-relaxed text-body">
                  Same starting point as {project.name}: a written scope, a fixed price, and a staging link from
                  the first build.
                </p>
                <Link href="/pricing/" className="btn btn-grad cut mt-5 w-full justify-center">
                  See starting prices
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* NEXT */}
      <section style={{ background: "var(--pale)", padding: "var(--sec) 0" }}>
        <div className="wrap">
          <V4Head kicker="Keep reading" title={<>Next <b>case study.</b></>} />
          <Link
            href={`/work/${next.slug}/`}
            className="group rv cut mt-12 grid items-center gap-8 bg-white p-4 transition-transform duration-300 hover:-translate-y-1 sm:p-5 lg:grid-cols-[1fr_1fr] lg:gap-12"
            style={{ ["--cut" as string]: "30px" }}
          >
            {nextProject && (
              <SiteFrame slug={nextProject.slug} tone="light" />
            )}
            <span className="block px-1 pb-2 lg:pr-8">
              <span className="block text-sm font-semibold text-body">{next.sector}</span>
              <span className="mt-2 block text-[clamp(26px,3vw,38px)] font-medium leading-tight text-graphite">{next.title}</span>
              <span className="mt-4 block max-w-xl leading-relaxed text-body">{next.outcome}</span>
              <span className="tlink mt-5">
                Read the case study <span aria-hidden="true">→</span>
              </span>
            </span>
          </Link>
        </div>
      </section>

      <V4Cta
        variant="steps"
        title={"Your project, told this straight."}
        lead="Tell us what you are building. We reply within one working day with a written scope and a fixed price, or an honest no."
      />
      </div>
    </>
  );
}
