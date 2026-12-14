import Image from "next/image";
import Link from "next/link";
import { CtaBand, FaqList, SectionHead } from "@/components/ui";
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

const sectionPad = "mx-auto max-w-[1440px] px-5 py-20 sm:px-10 sm:py-28";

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

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-line bg-base">
        <Image src="/images/bg/edge-alt.webp" alt="" fill priority sizes="100vw" className="object-cover opacity-40" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1440px] px-5 pb-16 pt-32 sm:px-10 sm:pb-24 sm:pt-40">
          <p className="rise text-sm font-semibold text-primary">Pricing</p>
          <h1 className="font-display rise rise-1 mt-4 max-w-5xl text-h1 text-text">
            Starting points,{" "}
            <span className="underline decoration-cyan decoration-[0.07em] underline-offset-[0.14em]">
              not surprises.
            </span>
          </h1>
          <p className="rise rise-2 mt-6 max-w-2xl text-lead leading-relaxed text-muted">
            Figures below are where projects start. Your number comes after a scoping call, in
            writing, fixed before anyone writes code. If we are not the right fit at that price, we
            will say so on the call.
          </p>
          <div className="rise rise-3 mt-9 flex flex-wrap gap-3">
            <Link href="/contact/" className="btn-primary rounded-lg px-7 py-4 text-base">
              Get a fixed price
            </Link>
            <Link href="/process/" className="btn-secondary rounded-lg px-7 py-4 text-base">
              How a build runs
            </Link>
          </div>
        </div>
      </section>

      {/* PLANS */}
      <section className="bg-base">
        <div className={sectionPad}>
          <PricingCards />
          <p className="reveal mt-8 max-w-3xl text-sm leading-relaxed text-muted">
            Starting points assume the scope described. A six-page site with standard integrations
            lands at the Launch figure. Custom product work is scoped per build. Either way, the
            price you sign is the price you pay for that scope.
          </p>
        </div>
      </section>

      {/* INCLUDED */}
      <section className="border-t border-line bg-base-2">
        <div className={`${sectionPad} grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20`}>
          <SectionHead
            index="Every engagement"
            title="Included no matter which plan you pick."
            lead="The boring guarantees that make a project survivable. These are not upsells."
          />
          <ul className="divide-y divide-line border-y border-line">
            {[
              ...site.guarantees,
              "Staging URL and weekly demos from the first build week",
              "Code, designs and repository owned by you from the first commit",
            ].map((g) => (
              <li key={g} className="reveal flex items-baseline gap-4 py-4">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
                <span className="text-lg text-text">{g}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* COMPARISON */}
      <section className="border-t border-line bg-base">
        <div className={sectionPad}>
          <SectionHead
            index="Compare honestly"
            title="What the alternatives actually cost you."
            lead="Hiring, freelancing and big agencies all win somewhere. Here is where each option is strongest, including the rows where we lose."
          />
          <div className="reveal mt-12 overflow-x-auto rounded-xl border border-line">
            <table className="w-full min-w-[720px] border-collapse bg-base-2 text-left">
              <thead>
                <tr className="border-b border-line-2">
                  <th scope="col" className="p-4 sm:px-6"><span className="sr-only">Criteria</span></th>
                  <th scope="col" className="p-4 font-display text-lg text-cyan">OctanSoft</th>
                  <th scope="col" className="p-4 font-medium text-muted">In-house team</th>
                  <th scope="col" className="p-4 font-medium text-muted">Freelancer</th>
                  <th scope="col" className="p-4 font-medium text-muted">Large agency</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row[0]} className="border-b border-line last:border-b-0">
                    <th scope="row" className="p-4 font-medium text-text sm:px-6">{row[0]}</th>
                    <td className="p-4 font-semibold text-text">{row[1]}</td>
                    <td className="p-4 text-muted">{row[2]}</td>
                    <td className="p-4 text-muted">{row[3]}</td>
                    <td className="p-4 text-muted">{row[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-line bg-base-2">
        <div className={`${sectionPad} grid gap-12 lg:grid-cols-[1fr_1.8fr] lg:gap-20`}>
          <SectionHead
            index="Pricing questions"
            title="Money questions, answered straight."
            lead="Anything else, ask on the contact page. We reply within one working day."
          />
          <FaqList faqs={pricingFaqs} />
        </div>
      </section>

      <CtaBand
        title="Get your fixed price in week one."
        lead="One scoping call, one written scope, one number. No obligation to proceed, and the scope document is yours either way."
      />
    </>
  );
}
