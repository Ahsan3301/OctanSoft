import Link from "next/link";
import { CtaBand, FaqList, PageHero, SectionHead } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/seo";
import { PricingCards } from "@/components/PricingCards";
import { faqs } from "@/content/services";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Pricing | OctanSoft",
  description:
    "OctanSoft pricing starts at $2,400 for a marketing site, $7,500 for a product build and $3,200/month for white-label delivery. Fixed price in writing after scoping.",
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
    <>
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

      <PageHero
        index="pricing"
        title="Starting points, not surprises."
        lead="Figures below are where projects start. Your number comes after a scoping call, in writing, fixed before anyone writes code. If we are not the right fit at that price, we will say so on the call."
      />

      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10">
        <PricingCards />
        <p className="reveal mt-6 max-w-3xl text-sm leading-relaxed text-slate">
          Starting points assume the scope described. A six-page site with
          standard integrations lands at the Launch figure. Custom product
          work is scoped per build. Either way, the price you sign is the
          price you pay for that scope.
        </p>

        <div className="mt-20 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead
              stack
              index="every engagement"
              title="Included no matter which plan you pick"
              lead="The boring guarantees that make a project survivable. These are not upsells."
            />
          </div>
          <div className="lg:col-span-7">
            <ul className="divide-y divide-line border-y border-line">
              {site.guarantees.map((g) => (
                <li key={g} className="reveal flex items-baseline gap-4 py-4">
                  <span className="font-mono text-ink-2" aria-hidden="true">—</span>
                  <span className="text-lg font-medium">{g}</span>
                </li>
              ))}
              <li className="reveal flex items-baseline gap-4 py-4">
                <span className="font-mono text-ink-2" aria-hidden="true">—</span>
                <span className="text-lg font-medium">Staging URL and weekly demos from the first build week</span>
              </li>
              <li className="reveal flex items-baseline gap-4 py-4">
                <span className="font-mono text-ink-2" aria-hidden="true">—</span>
                <span className="text-lg font-medium">Code, designs and repository owned by you from the first commit</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="border-y border-line">
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10">
          <SectionHead
            index="compare honestly"
            title="What the alternatives actually cost you"
            lead="Hiring, freelancing and big agencies all win somewhere. Here is where each option is strongest, including the rows where we lose."
          />
          <div className="reveal mt-10 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-ink">
                  <th scope="col" className="py-3 pr-4 font-mono text-sm font-medium text-slate"> </th>
                  <th scope="col" className="py-3 pr-4 font-display text-lg font-bold">OctanSoft</th>
                  <th scope="col" className="py-3 pr-4 font-medium text-slate">In-house team</th>
                  <th scope="col" className="py-3 pr-4 font-medium text-slate">Freelancer</th>
                  <th scope="col" className="py-3 font-medium text-slate">Large agency</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row[0]} className="border-b border-line">
                    <th scope="row" className="py-3.5 pr-4 font-medium">{row[0]}</th>
                    <td className="py-3.5 pr-4 font-semibold text-ink-2">{row[1]}</td>
                    <td className="py-3.5 pr-4 text-slate">{row[2]}</td>
                    <td className="py-3.5 pr-4 text-slate">{row[3]}</td>
                    <td className="py-3.5 text-slate">{row[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead
              stack
              index="pricing faq"
              title="Money questions, answered straight"
              lead="Anything else, ask on the contact page. We reply within one working day."
            />
          </div>
          <div className="lg:col-span-8">
            <FaqList faqs={pricingFaqs} />
          </div>
        </div>
      </section>

      <CtaBand
        title="Get your fixed price in week one."
        lead="One scoping call, one written scope, one number. No obligation to proceed, and the scope document is yours either way."
      />
    </>
  );
}
