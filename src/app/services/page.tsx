import Link from "next/link";
import { CtaBand, PageHero, SectionHead } from "@/components/ui";
import { ServiceIndex } from "@/components/ServiceIndex";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { process } from "@/content/services";
import { industries } from "@/content/work";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Services | OctanSoft",
  description:
    "Six services, one team: website development, custom web apps, SaaS MVPs, branding, white label development and technical SEO. Fixed price in writing, staging link from day one.",
  path: "/services/",
});

const sectionPad = "mx-auto max-w-[1440px] px-5 py-20 sm:px-10 sm:py-28";

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Services", path: "/services/" },
            ]),
          ],
        }}
      />

      <PageHero
        index="Services"
        title="Everything between the idea and the launch."
        lead="Design and build in one team, so nothing gets lost between a designer who left and a developer who never saw the brief. Every service below ends the same way: a fixed price agreed in week one and a staging link you can open any day."
      >
        <ul className="rise rise-3 mt-10 flex flex-wrap gap-x-8 gap-y-2 text-sm text-muted">
          <li>6 services, one team</li>
          <li>Client sites live right now</li>
          <li>Fixed price before work starts</li>
        </ul>
      </PageHero>

      <section className="bg-base">
        <div className={sectionPad}>
          <SectionHead
            index="What we do"
            title="Pick the problem. We will name the price."
            lead="Each service page carries its own case study, a client story and a straight line to pricing."
          />
          <div className="mt-12">
            <ServiceIndex />
          </div>
          <p className="reveal mt-10 max-w-2xl leading-relaxed text-muted">
            Not sure which one fits? Most projects start as one service and borrow from another. Tell
            us the problem on a free call and we will scope the smallest build that solves it.
          </p>
        </div>
      </section>

      <section className="border-t border-line bg-base-2">
        <div className={sectionPad}>
          <SectionHead
            index="Industries"
            title="Sectors we have actually shipped in."
            lead="Not a list of everything. These are the ones where live client sites already prove the work, so we know the regulations, the integrations and the usual traps."
          />
          <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind) => (
              <article key={ind.name} className="reveal bg-base-2 p-6 sm:p-8">
                <h3 className="font-display text-xl text-text">{ind.name}</h3>
                <p className="mt-3 leading-relaxed text-muted">{ind.detail}</p>
              </article>
            ))}
          </div>
          <p className="mt-10">
            <Link href="/work/" className="btn-secondary inline-block rounded-lg px-6 py-3.5 text-base">
              See the live sites behind each sector
            </Link>
          </p>
        </div>
      </section>

      <section className="border-t border-line bg-base">
        <div className={sectionPad}>
          <SectionHead
            index="How every service runs"
            title="Four stages. You always know which one you are in."
            lead="The process does not change with the service. Only the length of the build stage does."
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
          <ul className="mt-10 grid gap-x-8 gap-y-2 text-sm text-muted sm:grid-cols-2 lg:grid-cols-4">
            {site.guarantees.map((g) => (
              <li key={g} className="flex gap-2">
                <span className="text-cyan" aria-hidden="true">+</span>
                {g}
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Link href="/process/" className="btn-secondary inline-block rounded-lg px-6 py-3.5 text-base">
              The full process
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="Tell us which problem you are solving."
        lead="A few lines is enough. We reply within one working day with the service that fits, a fixed-price scope, or an honest no."
      />
    </>
  );
}
