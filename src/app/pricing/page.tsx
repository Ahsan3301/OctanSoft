import Link from "next/link";
import { IpCta, IpFaq, IpHead, IpHero, V4Page } from "@/components/v4/svc-parts";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/seo";
import { PricingCards } from "@/components/PricingCards";
import { faqs } from "@/content/services";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Pricing | OctanSoft",
  description:
    "OctanSoft pricing starts at $500 for a basic website and $7,500 for a product build; white-label is priced on a call for delivery. Fixed price in writing after scoping.",
  path: "/pricing/",
});

const pricingFaqs = [
  faqs[0],
  {
    q: "How do payments work?",
    a: "Against milestones, split across the build so you never pay for work you have not seen. Bank transfer, Payoneer or card, in your currency. Every invoice matches the written scope.",
  },
  {
    q: "What if the scope changes mid-build?",
    a: "Small changes ride along. Anything that moves the price gets a written change note with the new number before we start it. You approve it or we do not build it.",
  },
  {
    q: "Is there a cheaper way to start?",
    a: "Yes. A scoping call costs nothing and ends with a written scope and fixed price. If the full build is too much right now, we will tell you what a smaller first phase looks like.",
  },
  faqs[1],
];

const comparison: [string, string, string, string, string][] = [
  ["Price known before work starts", "Fixed in writing", "Salary, open-ended", "Sometimes", "Rarely"],
  ["Design and build in one team", "Yes", "If you hire both", "Rarely", "Yes, at agency rates"],
  ["Start within two weeks", "Yes", "Months of hiring", "If free", "Slow onboarding"],
  ["Cover for sickness and holidays", "Yes", "No", "No", "Yes"],
  ["Scale down without redundancies", "Yes", "No", "Yes", "Contract-bound"],
  ["Support after delivery", "30-day fix window", "Your problem", "Varies", "Retainer required"],
];

export default function PricingPage() {
  return (
    <V4Page>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Pricing", path: "/pricing/" },
            ]),
            faqSchema(pricingFaqs),
          ],
        }}
      />

      <IpHero
        kicker="Pricing"
        title="Starting points,"
        accent="not surprises."
        lead="Figures below are where projects start. Your number comes after a scoping call, in writing, fixed before anyone writes code. If we are not the right fit at that price, we will say so on the call."
      >
        <div className="ctas">
          <Link href="/contact/" className="btn btn-grad cut">
            Get a fixed price <span className="arr">→</span>
          </Link>
          <Link href="/process/" className="btn btn-white cut">
            How a build runs
          </Link>
        </div>
      </IpHero>

      <section className="ip-sec ip-pale">
        <div className="wrap">
          <PricingCards />
          <p className="ip-note-sm rv">
            Starting points assume the scope described. A basic site starts at $500; more pages,
            integrations and custom design move the number up, in writing, before work starts. Custom product work is scoped per build. Either way, the
            price you sign is the price you pay for that scope.
          </p>
        </div>
      </section>

      <section className="ip-sec ip-navy dark">
        <div className="wrap ip-2col">
          <IpHead
            kicker="Every engagement"
            title={<>Included no matter which plan <b className="g">you pick.</b></>}
            sub="The boring guarantees that make a project survivable. These are not upsells."
          />
          <ul className="ip-tick ip-dark rv" style={{ marginTop: 8 }}>
            {[
              ...site.guarantees,
              "Staging URL and weekly demos from the first build week",
              "Code, designs and repository owned by you from the first commit",
            ].map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ip-sec ip-pale">
        <div className="wrap">
          <IpHead
            kicker="Compare honestly"
            title={<>What the alternatives <b className="g">actually cost you.</b></>}
            sub="Hiring, freelancing and big agencies all win somewhere. Here is where each option is strongest, including the rows where we lose."
          />
          <div className="ip-table-wrap cut rv">
            <table className="ip-table">
              <thead>
                <tr>
                  <th scope="col"><span className="sr-only">Criteria</span></th>
                  <th scope="col" className="us">OctanSoft</th>
                  <th scope="col">In-house team</th>
                  <th scope="col">Freelancer</th>
                  <th scope="col">Large agency</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row[0]}>
                    <th scope="row">{row[0]}</th>
                    <td className="us" data-l="OctanSoft">{row[1]}</td>
                    <td data-l="In-house team">{row[2]}</td>
                    <td data-l="Freelancer">{row[3]}</td>
                    <td data-l="Large agency">{row[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="ip-sec ip-white" style={{ paddingBottom: 120 }}>
        <div className="wrap ip-2col ip-faqgrid">
          <IpHead
            kicker="Pricing questions"
            title={<>Money questions, <b className="g">answered straight.</b></>}
            sub="Anything else, ask on the contact page. We reply within one working day."
          />
          <IpFaq faqs={pricingFaqs} />
        </div>
      </section>

      <IpCta
        guarantees={false}
        title="Get your fixed price in week one."
        lead="One scoping call, one written scope, one number. No obligation to proceed, and the scope document is yours either way."
      />
    </V4Page>
  );
}
