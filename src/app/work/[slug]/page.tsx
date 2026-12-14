import Image from "next/image";
import Link from "next/link";
import { AnimatedTitle, Parallax, ParallaxLayer } from "@/components/motion/primitives";
import { notFound } from "next/navigation";
import { CtaBand, Kicker, SectionHead } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { caseStudies, projects } from "@/content/work";
import { services } from "@/content/services";
import { clientStories } from "@/content/testimonials";
import { FilmFacade } from "@/components/FilmFacade";
import { ScrollingShot } from "@/components/ScrollingShot";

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
  const story = study.story
    ? clientStories.find((s) => s.slug === study.story)
    : undefined;
  const idx = caseStudies.findIndex((c) => c.slug === study.slug);
  const next = caseStudies[(idx + 1) % caseStudies.length];
  const nextProject = projects.find((p) => p.slug === next.project);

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

      {/* ---------- Stage hero ---------- */}
      <section className="aurora-field-deep relative overflow-hidden text-coal">
        <ParallaxLayer className="absolute inset-0" distance={-30}><div className="aurora-blob aurora-blob-a" /></ParallaxLayer>
        <ParallaxLayer className="absolute inset-0" distance={-16}><div className="aurora-blob aurora-blob-c" /></ParallaxLayer>
        <div className="aurora-beam" aria-hidden="true" />
        <ParallaxLayer className="absolute inset-0" distance={-12}><div className="contour-light absolute inset-0" /></ParallaxLayer>
        <div className="relative mx-auto max-w-[1440px] px-5 pb-16 pt-36 sm:px-10 sm:pt-44">
          <nav aria-label="Breadcrumb" className="rise font-mono text-sm text-slate">
            <Link href="/" className="inline-block py-2 font-semibold text-signal-deep hover:underline">
              Home
            </Link>
            <span aria-hidden="true"> / </span>
            <Link href="/work/" className="inline-block py-2 font-semibold text-signal-deep hover:underline">
              Work
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="text-coal">{project.name}</span>
          </nav>
          <div className="rise rise-1 mt-8 grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Kicker light>
                case study — {study.sector} · {project.category}
              </Kicker>
              <h1 className="font-display mt-4 max-w-3xl pr-4 text-h1 font-bold text-coal lg:pr-10"><AnimatedTitle text={study.title} immediate sheen="dark" /></h1>
              <p className="mt-5 max-w-2xl text-lead leading-relaxed text-slate">
                {project.summary}
              </p>
            </div>
            <dl className="grid grid-cols-1 gap-3 font-mono text-sm lg:col-span-4">
              <div className="flex justify-between gap-6 border-b border-lavender-mid pb-2.5">
                <dt className="text-slate">client</dt>
                <dd className="text-right">{project.name}</dd>
              </div>
              <div className="flex justify-between gap-6 border-b border-lavender-mid pb-2.5">
                <dt className="text-slate">sector</dt>
                <dd className="text-right">{project.sector}</dd>
              </div>
              <div className="flex justify-between gap-6 border-b border-lavender-mid pb-2.5">
                <dt className="text-slate">service</dt>
                <dd className="text-right">
                  {service ? (
                    <Link href={`/services/${service.slug}/`} className="inline-block py-2 font-semibold text-signal-deep underline decoration-gold decoration-2 underline-offset-4 hover:text-ink-2">
                      {service.name}
                    </Link>
                  ) : (
                    study.service
                  )}
                </dd>
              </div>
              <div className="flex justify-between gap-6">
                <dt className="text-slate">status</dt>
                <dd className="text-right">{project.liveUrl ? "live" : "archived"}</dd>
              </div>
            </dl>
          </div>
          <figure className="rise rise-2 mt-12">
            {project.imageFull ? (
              <Parallax clip={false} distance={16}>
              <ScrollingShot
                src={project.imageFull}
                alt={`${project.name} website — full-page scrolling preview`}
                domain={project.liveUrl ? new URL(project.liveUrl).hostname.replace(/^www\./, "") : ""}
                aspect="aspect-[16/10]"
                priority
              />
              </Parallax>
            ) : (
              <span className="oct-cut relative block aspect-[23/10] overflow-hidden bg-ink-2">
                <Image
                  src={project.image}
                  alt={`${project.name} website homepage`}
                  width={1280}
                  height={610}
                  sizes="(max-width: 1280px) 100vw, 1216px"
                  className="h-full w-full object-contain object-center"
                  priority
                />
              </span>
            )}
            <figcaption className="mt-3 font-mono text-xs text-white/50">
              {project.name} — {project.imageFull ? "live site, scrolling preview" : project.liveUrl ? "live homepage" : "archived homepage, as delivered"}.{" "}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-2.5 text-cream underline decoration-signal decoration-2 underline-offset-4 hover:text-white"
                >
                  Open the live site
                </a>
              )}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ---------- Case body ---------- */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="reveal">
              <Kicker>the problem</Kicker>
              <h2 className="font-display mt-3 text-h2 font-bold">What was in the way</h2>
              <p className="mt-4 max-w-3xl text-lead leading-relaxed text-ink">{study.problem}</p>
            </div>

            <div className="reveal mt-14">
              <Kicker>the build</Kicker>
              <h2 className="font-display mt-3 text-h2 font-bold">How we built it</h2>
              <ol className="mt-8 grid gap-0">
                {study.approach.map((step, i) => (
                  <li
                    key={step}
                    className="grid gap-2 border-t border-line py-6 sm:grid-cols-12 sm:gap-6"
                  >
                    <span className="font-mono text-sm text-ink-2 sm:col-span-2">
                      step {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="max-w-2xl leading-relaxed text-ink sm:col-span-10">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="reveal mt-14 border-t-2 border-ink pt-8">
              <Kicker>what shipped</Kicker>
              <h2 className="font-display mt-3 text-h2 font-bold">Where it landed</h2>
              <p className="mt-4 max-w-3xl text-lead leading-relaxed text-ink">{study.outcome}</p>
              <p className="mt-4 max-w-3xl leading-relaxed text-slate">
                {project.liveUrl
                  ? "The site is live today. Judge it the way customers do: open it, try to book, buy or enquire, and count the taps it takes."
                  : "This project is archived: the engagement ended and the domain has since lapsed. The build is shown here as delivered."}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="oct-cut-sm bg-ink px-6 py-3.5 font-semibold text-white transition-transform hover:-translate-y-px"
                  >
                    Visit {project.name}
                  </a>
                )}
                {service && (
                  <Link
                    href={`/services/${service.slug}/`}
                    className="oct-cut-sm border border-line px-6 py-3.5 font-semibold text-ink hover:border-ink-2"
                  >
                    The {service.name.toLowerCase()} service
                  </Link>
                )}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="grid grid-cols-1 gap-8 lg:sticky lg:top-28">
              <div className="reveal border border-line bg-white/60 p-6">
                <Kicker>build facts</Kicker>
                <dl className="mt-4 grid gap-3.5 text-[15px]">
                  <div>
                    <dt className="font-mono text-xs text-slate">delivered as</dt>
                    <dd className="mt-1 font-medium text-ink">{project.category}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs text-slate">built with</dt>
                    <dd className="mt-1.5 flex flex-wrap gap-2">
                      {study.stack.map((t) => (
                        <span
                          key={t}
                          className="oct-cut-sm border border-line px-2.5 py-1 font-mono text-[13px] text-ink"
                        >
                          {t}
                        </span>
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs text-slate">live at</dt>
                    <dd className="mt-1">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block break-all py-2 font-medium text-ink-2 underline decoration-signal decoration-2 underline-offset-4 hover:text-ink"
                        >
                          {project.liveUrl.replace("https://", "").replace(/\/$/, "")}
                        </a>
                      ) : (
                        <span className="inline-block py-2 text-slate">archived</span>
                      )}
                    </dd>
                  </div>
                </dl>
              </div>

              {story && (
                <div className="reveal">
                  <Kicker>hear it from a client</Kicker>
                  <div className="mt-4 w-[min(78vw,320px)]">
                    <FilmFacade story={story} />
                  </div>
                </div>
              )}

              <div className="reveal oct-cut-sm aurora-dark p-6 text-white ring-1 ring-ink-line">
                <Kicker light>want this for your business?</Kicker>
                <p className="mt-3 leading-relaxed text-white/80">
                  Same starting point as {project.name}: a written scope, a
                  fixed price, and a staging link from the first build.
                </p>
                <Link
                  href="/pricing/"
                  className="oct-cut-sm mt-5 block bg-cream px-5 py-3 text-center font-semibold text-ink transition-transform hover:-translate-y-px"
                >
                  See starting prices
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* ---------- Next case ---------- */}
      <section className="border-t border-line bg-paper-2/60">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10">
          <SectionHead index="keep reading" title="Next case study" />
          <Link
            href={`/work/${next.slug}/`}
            className="group reveal mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12"
          >
            {nextProject?.imageFull ? (
              <span className="lg:col-span-5">
                <Parallax clip={false} distance={12}>
                <ScrollingShot
                  src={nextProject.imageFull}
                  alt={`${nextProject.name} website — full-page scrolling preview`}
                  domain={nextProject.liveUrl ? new URL(nextProject.liveUrl).hostname.replace(/^www\./, "") : ""}
                  aspect="aspect-[16/10]"
                />
                </Parallax>
              </span>
            ) : nextProject && (
              <span className="oct-cut relative block aspect-[23/10] overflow-hidden bg-ink-2 lg:col-span-5">
                <Image
                  src={nextProject.image}
                  alt={`${nextProject.name} website homepage`}
                  width={1280}
                  height={610}
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="work-img h-full w-full object-contain object-center"
                />
              </span>
            )}
            <span className="lg:col-span-7">
              <span className="kicker block text-ink-2">
                case study — {next.sector}
              </span>
              <span className="font-display mt-2 block text-h2 font-bold leading-tight text-ink group-hover:text-ink">
                {next.title}
              </span>
              <span className="mt-3 block max-w-2xl leading-relaxed text-slate">{next.outcome}</span>
              <span className="mt-4 block font-semibold text-ink-2">Read the case study</span>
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
