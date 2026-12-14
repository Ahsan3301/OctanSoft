import Image from "next/image";
import { Parallax } from "@/components/motion/primitives";
import Link from "next/link";
import { CtaBand, Kicker, PageHero, SectionHead, WordmarkMarquee } from "@/components/ui";
import { WorkFilter } from "@/components/WorkFilter";
import { ScrollingShot } from "@/components/ScrollingShot";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { caseStudies, clientWordmarks, projects } from "@/content/work";
import { services } from "@/content/services";

export const metadata = pageMetadata({
  title: "Work | OctanSoft",
  description:
    "Live client sites from OctanSoft: a Texas repair shop, industrial e-commerce, an expedition platform, pool builders and more. Open any of them. Full case studies inside.",
  path: "/work/",
});


function serviceName(slug: string) {
  return services.find((s) => s.slug === slug)?.name ?? slug;
}

/**
 * Card variant for projects without a case-study route: links straight to
 * the live client site instead of a /work/[slug]/ page that does not exist.
 */

export default function WorkPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Work", path: "/work/" },
            ]),
          ],
        }}
      />

      <PageHero
        index="work"
        title="Live sites, real businesses."
        lead="Our client sites are live right now. Open any of them and judge the work the way their customers do. The case studies tell the full story: the problem, the build decisions, and what shipped. Archived work is labelled as such."
      >
        <div className="rise rise-2 mt-8 flex flex-wrap gap-x-8 gap-y-2 border-t border-lavender-mid pt-6 font-mono text-sm text-slate">
          <span>client sites live right now</span>
          <span>in-depth case studies</span>
          <span>6 five-star Google reviews</span>
        </div>
      </PageHero>

      {/* ---------- Featured case studies ---------- */}
      <section className="cv-auto cv-work-rows mx-auto max-w-[1440px] px-5 py-20 sm:px-10">
        <SectionHead
          index="case studies"
          title="Builds, told straight"
          lead="Each one starts with the business problem, not the tech stack. The stack is listed at the end, where it belongs."
        />
        <div className="mt-14 grid gap-20">
          {caseStudies.map((c, i) => {
            const project = projects.find((p) => p.slug === c.project);
            if (!project) return null;
            const flip = i % 2 === 1;
            return (
              <article
                key={c.slug}
                className="reveal grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
              >
                <div className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
                  <Link href={`/work/${c.slug}/`} className="group block">
                    {project.imageFull ? (
                      <Parallax clip={false} distance={14}>
                      <ScrollingShot
                        src={project.imageFull}
                        alt={`${project.name} website — full-page scrolling preview`}
                        domain={project.liveUrl ? new URL(project.liveUrl).hostname.replace(/^www\./, "") : ""}
                        aspect="aspect-[16/10]"
                        priority={i === 0}
                      />
                      </Parallax>
                    ) : (
                      <span className="oct-cut relative block aspect-[23/10] overflow-hidden bg-ink-2">
                        <Image
                          src={project.image}
                          alt={`${project.name} website homepage`}
                          width={1280}
                          height={610}
                          sizes="(max-width: 1024px) 100vw, 720px"
                          className="work-img h-full w-full object-contain object-center"
                          priority={i === 0}
                        />
                      </span>
                    )}
                  </Link>
                </div>
                <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
                  <Kicker>
                    case study — {c.sector} · {serviceName(c.service)}
                  </Kicker>
                  <h3 className="font-display mt-3 text-h2 font-bold leading-tight">
                    <Link href={`/work/${c.slug}/`} className="inline-block py-1.5 hover:text-white">
                      {c.title}
                    </Link>
                  </h3>
                  <p className="mt-4 leading-relaxed text-slate">{c.problem}</p>
                  <p className="mt-3 leading-relaxed text-cream">{c.outcome}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
                    <Link href={`/work/${c.slug}/`} className="inline-block py-2 font-semibold text-cream underline decoration-signal decoration-2 underline-offset-4 hover:text-white">
                      Read the case study
                    </Link>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block py-2 font-mono text-sm text-slate underline decoration-signal decoration-2 underline-offset-4 hover:text-white"
                      >
                        {project.name} — live site
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ---------- Wordmark marquee on stage ---------- */}
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-10">
          <p><span className="index-word chip-signal oct-cut-sm inline-flex px-3 py-1.5 text-sm">live client work includes</span></p>
          <div className="mt-6">
            <WordmarkMarquee items={clientWordmarks} />
          </div>
          <p className="mt-8 max-w-2xl leading-relaxed text-white/85">
            Different businesses, different sectors, one pattern: the sites
            below are live and taking enquiries today, with archived work
            labelled as such.{" "}
            <Link href="/client-stories/" className="font-medium text-cream underline decoration-signal decoration-2 underline-offset-4 hover:text-white py-2.5 inline-block">
              Hear what the clients say
            </Link>
            .
          </p>
        </div>
      </section>

      {/* ---------- Full project grid ---------- */}
      <section className="cv-auto cv-work-grid mx-auto max-w-[1440px] px-5 py-20 sm:px-10">
        <SectionHead
          index="all projects"
          title="The full shelf"
          lead="Case-study projects open their story here. The rest link straight to the live client site, because the site itself is the proof."
        />
        <div className="mt-12">
          <WorkFilter />
        </div>
      </section>

      <CtaBand
        title="Your business could be the next live site."
        lead="Tell us what you are building. We reply within one working day with a written scope and a fixed price, or an honest no."
      />
    </>
  );
}
