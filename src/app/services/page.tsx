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
        index="services"
        title="Everything between the idea and the launch."
        lead="Design and build in one team, so nothing gets lost between a designer who left and a developer who never saw the brief. Every service below ends the same way: a fixed price agreed in week one and a staging link you can open any day."
      >
        <div className="rise rise-2 mt-8 flex flex-wrap gap-x-8 gap-y-2 border-t border-lavender-mid pt-6 font-mono text-sm text-slate">
          <span>6 services, one team</span>
          <span>client sites live right now</span>
          <span>fixed price before work starts</span>
        </div>
      </PageHero>

      {/* ---------- Service index ---------- */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10">
        <SectionHead
          index="what we do"
          title="Pick the problem. We will name the price."
          lead="Each service page carries its own case study, a client story and a straight line to pricing. No service is sold without proof next to it."
        />
        <div className="mt-10">
          <ServiceIndex />
        </div>
        <p className="reveal mt-8 max-w-2xl leading-relaxed text-slate">
          Not sure which one fits? Most projects start as one service and borrow
          from another. Tell us the problem on a free call and we will scope the
          smallest build that solves it.
        </p>
      </section>

      {/* ---------- Industries ---------- */}
      <section className="border-y border-line bg-paper-2/60">
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10">
          <SectionHead
            index="industries"
            title="Sectors we have actually shipped in"
            lead="Not a list of everything. These are the ones where live client sites already prove the work, so we know the regulations, the integrations and the usual traps."
          />
          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind) => (
              <article key={ind.name} className="reveal border-t-2 border-ink pt-5">
                <h3 className="font-display text-h3 font-bold">{ind.name}</h3>
                <p className="mt-2.5 leading-relaxed text-slate">{ind.detail}</p>
              </article>
            ))}
          </div>
          <p className="reveal mt-10">
            <Link href="/work/" className="inline-block py-2 font-medium text-cream underline decoration-signal decoration-2 underline-offset-4 hover:text-white">
              See the live sites behind each sector
            </Link>
          </p>
        </div>
      </section>

      {/* ---------- Process strip ---------- */}
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead
              light
              index="how every service runs"
              title="Four stages. You always know which one you are in."
              lead="The process does not change with the service. Only the length of the build stage does."
            />
            <Link href="/process/" className="inline-block shrink-0 py-2 font-medium text-cream underline decoration-signal decoration-2 underline-offset-4 hover:text-white">
              The full process
            </Link>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden bg-ink-line md:grid-cols-2 xl:grid-cols-4">
            {process.map((p, i) => (
              <article key={p.stage} className="reveal bg-ink p-6">
                <p className="font-mono text-sm text-cream/70">
                  {String(i + 1).padStart(2, "0")} — {p.when}
                </p>
                <h3 className="font-display mt-3 text-h3 font-bold">{p.stage}</h3>
                <p className="mt-2.5 leading-relaxed text-white/85">{p.detail}</p>
              </article>
            ))}
          </div>
          <ul className="reveal mt-10 flex flex-wrap gap-x-8 gap-y-2 font-mono text-sm text-white/75">
            {site.guarantees.map((g) => (
              <li key={g}>— {g}</li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Tell us which problem you are solving."
        lead="A few lines is enough. We reply within one working day with the service that fits, a fixed-price scope, or an honest no."
      />
    </>
  );
}
