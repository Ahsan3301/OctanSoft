import Link from "next/link";
import { IpCta, IpHead, IpHero, V4Page } from "@/components/v4/svc-parts";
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
    <V4Page>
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

      <IpHero
        kicker="Services"
        title="Everything between the idea and"
        accent="the launch."
        lead="Design and build in one team, so nothing gets lost between a designer who left and a developer who never saw the brief. Every service below ends the same way: a fixed price agreed in week one and a staging link you can open any day."
      >
        <ul className="trust">
          <li>6 services, one team</li>
          <li>Client sites live right now</li>
          <li>Fixed price before work starts</li>
        </ul>
      </IpHero>

      <section className="ip-sec ip-pale">
        <div className="wrap">
          <IpHead
            kicker="What we do"
            title={<>Pick the problem. We will <b className="g">name the price.</b></>}
            sub="Each service page carries its own case study, a client story and a straight line to pricing."
          />
          <ServiceIndex />
          <p className="ip-note rv">
            Not sure which one fits? Most projects start as one service and borrow from another. Tell
            us the problem on a free call and we will scope the smallest build that solves it.
          </p>
        </div>
      </section>

      <section className="ip-sec ip-navy dark">
        <div className="wrap">
          <IpHead
            kicker="How every service runs"
            title={<>Four stages. You always know <b className="g">which one you are in.</b></>}
            sub="The process does not change with the service. Only the length of the build stage does."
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
          <ul className="ip-guar" style={{ color: "#9fb2d0" }}>
            {site.guarantees.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
          <div className="ip-actions">
            <Link href="/process/" className="btn btn-white cut">
              The full process <span className="arr">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="ip-sec ip-white" style={{ paddingBottom: 120 }}>
        <div className="wrap">
          <IpHead
            kicker="Industries"
            title={<>Sectors we have actually <b className="g">shipped in.</b></>}
            sub="Not a list of everything. These are the ones where live client sites already prove the work, so we know the regulations, the integrations and the usual traps."
          />
          <div className="ip-grid ip-g3">
            {industries.map((ind) => (
              <article key={ind.name} className="ip-ind cut rv">
                <h3>{ind.name}</h3>
                <p>{ind.detail}</p>
              </article>
            ))}
          </div>
          <div className="ip-actions">
            <Link href="/work/" className="tlink">
              See the live sites behind each sector <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <IpCta
        guarantees={false}
        title="Tell us which problem you are solving."
        lead="A few lines is enough. We reply within one working day with the service that fits, a fixed-price scope, or an honest no."
      />
    </V4Page>
  );
}
