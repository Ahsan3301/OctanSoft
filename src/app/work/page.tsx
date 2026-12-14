import Image from "next/image";
import Link from "next/link";
import { CtaBand, PageHero, SectionHead } from "@/components/ui";
import { WorkFilter } from "@/components/WorkFilter";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { caseStudies, projects } from "@/content/work";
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

const sectionPad = "mx-auto max-w-[1440px] px-5 py-20 sm:px-10 sm:py-28";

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
        index="Work"
        title="Live sites, real businesses."
        lead="Our client sites are live right now. Open any of them and judge the work the way their customers do. The case studies tell the full story: the problem, the build decisions, and what shipped. Archived work is labelled as such."
      >
        <ul className="rise rise-3 mt-10 flex flex-wrap gap-x-8 gap-y-2 text-sm text-muted">
          <li>{projects.length} projects</li>
          <li>{caseStudies.length} full case studies</li>
          <li>Archived work labelled</li>
        </ul>
      </PageHero>

      <section className="cv-auto cv-work-rows bg-base">
        <div className={sectionPad}>
          <SectionHead
            index="Case studies"
            title="Builds, told straight."
            lead="Each one starts with the business problem, not the tech stack. The stack is listed at the end, where it belongs."
          />
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {caseStudies.map((c, i) => {
              const project = projects.find((p) => p.slug === c.project);
              if (!project) return null;
              return (
                <Link
                  key={c.slug}
                  href={`/work/${c.slug}/`}
                  className="group reveal block rounded-2xl border border-line bg-base-2 p-4 transition-colors hover:border-primary sm:p-5"
                >
                  <div className="overflow-hidden rounded-xl border border-line">
                    <Image
                      src={project.image}
                      alt={`${project.name} website homepage`}
                      width={1280}
                      height={610}
                      priority={i < 2}
                      sizes="(max-width: 768px) 100vw, 680px"
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                  </div>
                  <div className="px-1 pb-2 pt-5">
                    <p className="text-sm text-muted">
                      {project.name} · {c.sector} · {serviceName(c.service)}
                    </p>
                    <h3 className="font-display mt-2 text-h3 text-text">{c.title}</h3>
                    <p className="mt-3 leading-relaxed text-muted">{c.outcome}</p>
                    <p className="mt-4 font-semibold text-primary group-hover:text-cyan">
                      Read the case study <span aria-hidden="true">→</span>
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="cv-auto cv-work-grid border-t border-line bg-base-2">
        <div className={sectionPad}>
          <SectionHead
            index="All projects"
            title="The full shelf."
            lead="Case-study projects open their story here. The rest link straight to the live client site, because the site itself is the proof."
          />
          <div className="mt-12">
            <WorkFilter />
          </div>
          <p className="mt-12">
            <Link href="/client-stories/" className="btn-secondary inline-block rounded-lg px-6 py-3.5 text-base">
              Hear what the clients say
            </Link>
          </p>
        </div>
      </section>

      <CtaBand
        title="Your business could be the next live site."
        lead="Tell us what you are building. We reply within one working day with a written scope and a fixed price, or an honest no."
      />
    </>
  );
}
