import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/home/Reveal";
import { V4Cta, V4Head, V4Hero } from "@/components/v4/work-parts";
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
      <Reveal />
      <div className="v4">

      <V4Hero
        kicker="Work"
        title={<>Live sites, <span className="g">real businesses.</span></>}
        lead="Our client sites are live right now. Open any of them and judge the work the way their customers do. The case studies tell the full story: the problem, the build decisions, and what shipped. Archived work is labelled as such."
      >
        <div className="trust rv" style={{ display: "flex", gap: 26, marginTop: 36, fontSize: 14, color: "#9fb2d0", flexWrap: "wrap" }}>
          <span>{projects.length} projects</span>
          <span>{caseStudies.length} full case studies</span>
          <span>Archived work labelled</span>
        </div>
      </V4Hero>

      <section className="cv-auto cv-work-rows" style={{ background: "#fff", padding: "120px 0" }}>
        <div className="wrap">
          <V4Head
            kicker="Case studies"
            title={<>Builds, <b>told straight.</b></>}
            lead="Each one starts with the business problem, not the tech stack. The stack is listed at the end, where it belongs."
          />
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {caseStudies.map((c, i) => {
              const project = projects.find((p) => p.slug === c.project);
              if (!project) return null;
              return (
                <Link
                  key={c.slug}
                  href={`/work/${c.slug}/`}
                  className="group rv cut block bg-pale p-4 transition-transform duration-300 hover:-translate-y-1 sm:p-5"
                  style={{ ["--cut" as string]: "26px" }}
                >
                  <div className="cut overflow-hidden" style={{ ["--cut" as string]: "16px" }}>
                    <Image
                      src={project.image}
                      alt={`${project.name} website homepage`}
                      width={1280}
                      height={610}
                      priority={i < 2}
                      sizes="(max-width: 768px) 100vw, 600px"
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                  </div>
                  <div className="px-1 pb-2 pt-5">
                    <p className="text-sm font-semibold text-body">
                      {project.name} · {c.sector} · {serviceName(c.service)}
                    </p>
                    <h3 className="mt-2 text-[26px] font-medium text-graphite">{c.title}</h3>
                    <p className="mt-3 leading-relaxed text-body">{c.outcome}</p>
                    <p className="tlink mt-5">
                      Read the case study <span aria-hidden="true">→</span>
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="cv-auto cv-work-grid" style={{ background: "var(--pale)", padding: "120px 0" }}>
        <div className="wrap">
          <V4Head
            kicker="All projects"
            title={<>The <b>full shelf.</b></>}
            lead="Case-study projects open their story here. The rest link straight to the live client site, because the site itself is the proof."
          />
          <div className="mt-12">
            <WorkFilter />
          </div>
          <p className="mt-14">
            <Link href="/client-stories/" className="btn btn-navy cut">
              Hear what the clients say <span className="arr">→</span>
            </Link>
          </p>
        </div>
      </section>

      <V4Cta
        title={<>Your business could be<br />the next live site.</>}
        lead="Tell us what you are building. We reply within one working day with a written scope and a fixed price, or an honest no."
      />
    </div>
    </>
  );
}
