import Link from "next/link";
import { ParallaxLayer } from "@/components/motion/primitives";
import { CtaBand, PageHero, SectionHead } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { process } from "@/content/services";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Our Process | OctanSoft",
  description:
    "Four stages, a staging link from the first build week, weekly demos and a fixed price in week one. See exactly how OctanSoft runs website and product builds.",
  path: "/process/",
});

const deliverables: Record<string, string[]> = {
  Discovery: [
    "Written scope with pages, features and exclusions spelled out",
    "Fixed price and dated plan, signed before build starts",
    "Content checklist: what we need from you, and by when",
  ],
  Design: [
    "Wireframes for every key page or screen",
    "Full design in your brand, reviewed live on a call",
    "Design files handed over in your account, not locked in ours",
  ],
  Build: [
    "Staging URL you can open any day, updated as we build",
    "Weekly demo call and a written changelog after it",
    "Forms, analytics and SEO wiring tested before launch, not after",
  ],
  Optimise: [
    "Launch checklist: speed, schema, redirects, Search Console",
    "30-day fix window for anything the launch shakes loose",
    "Recorded walkthrough so your team can edit the site without us",
  ],
};

export default function ProcessPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Process", path: "/process/" },
            ]),
          ],
        }}
      />

      <PageHero
        index="how we work"
        title="Four stages. You always know which one you are in."
        lead="No black box, no silent weeks. Every stage ends with something you can open, read or click, and the price is fixed before the build begins."
      />

      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10">
        <div className="space-y-14">
          {process.map((p, i) => (
            <article key={p.stage} className="reveal grid grid-cols-1 gap-6 border-t-2 border-ink pt-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-sm text-cream">
                  {String(i + 1).padStart(2, "0")} — {p.when}
                </p>
                <h2 className="font-display mt-2 text-h2 font-bold">{p.stage}</h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-lead leading-relaxed text-slate">{p.detail}</p>
              </div>
              <div className="lg:col-span-3">
                <p className="kicker text-cream">you receive</p>
                <ul className="mt-3 space-y-2.5">
                  {(deliverables[p.stage] ?? []).map((d) => (
                    <li key={d} className="flex gap-2.5 leading-relaxed text-slate">
                      <span className="text-cream" aria-hidden="true">—</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="grain aurora-dark relative overflow-hidden text-white">
        <ParallaxLayer className="absolute inset-0" distance={-26}><div className="aurora-blob aurora-blob-dark-a" /></ParallaxLayer>
        <div className="aurora-beam-dark" aria-hidden="true" />
        <div className="aurora-edge" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1440px] px-5 py-20 sm:px-10">
          <SectionHead
            light
            index="two tracks"
            title="Sites move in weeks. Products move in months."
            lead="The stages stay the same. The clock changes. Here is the honest version of both timelines."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <article className="reveal oct-cut-sm bg-ink-2/70 p-7 ring-1 ring-ink-line">
              <p><span className="index-word chip-ink oct-cut-sm inline-flex px-3 py-1.5 text-sm">marketing sites</span></p>
              <h3 className="font-display mt-3 text-h3 font-bold">About four weeks</h3>
              <p className="mt-3 leading-relaxed text-white/75">
                Discovery and design overlap in week one. Build runs weeks two
                to four on a staging link. Launch includes speed checks,
                schema, redirects and a walkthrough. Most delays come from
                content arriving late, so the checklist goes out on day one.
              </p>
              <Link href="/services/website-development/" className="mt-4 inline-block py-2 font-medium text-cream underline decoration-gold decoration-2 underline-offset-4 hover:text-gold-pale">
                Website development
              </Link>
            </article>
            <article className="reveal oct-cut-sm bg-ink-2/70 p-7 ring-1 ring-ink-line">
              <p><span className="index-word chip-ink oct-cut-sm inline-flex px-3 py-1.5 text-sm">web apps &amp; SaaS MVPs</span></p>
              <h3 className="font-display mt-3 text-h3 font-bold">Two to four months</h3>
              <p className="mt-3 leading-relaxed text-white/75">
                Discovery scopes the smallest version worth charging for. Build
                proceeds in weekly demo cycles: auth, billing, dashboard, admin.
                You see working software every week, not a reveal at the end.
              </p>
              <Link href="/services/saas-mvp-development/" className="mt-4 inline-block py-2 font-medium text-cream underline decoration-gold decoration-2 underline-offset-4 hover:text-gold-pale">
                SaaS &amp; MVP development
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div className="reveal">
            <SectionHead
              index="communication"
              title="One named person, answering you"
              lead="A shared Slack or WhatsApp channel, a weekly demo call, and a staging URL that stays live. Your project manager knows the build end to end, so you never chase a shared inbox."
            />
            <ul className="mt-6 space-y-3">
              {[
                "Weekly demo: working software, not status theatre",
                "Written changelog after every demo",
                "Same-day notice if anything slips, with the new date",
                "Lahore hours overlap Europe and the Gulf, and mornings with the US east coast",
              ].map((x) => (
                <li key={x} className="flex gap-2.5 leading-relaxed text-slate">
                  <span className="text-cream" aria-hidden="true">—</span>
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal">
            <SectionHead
              index="guarantees"
              title="The boring promises that hold"
            />
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {site.guarantees.map((g) => (
                <li key={g} className="py-4 text-lg font-medium">{g}</li>
              ))}
              <li className="py-4 text-lg font-medium">You own the code, designs and repository from the first commit</li>
            </ul>
            <p className="mt-5 leading-relaxed text-slate">
              Hear how that felt from the client side on the{" "}
              <Link href="/client-stories/" className="inline-block py-2 font-medium text-cream underline decoration-signal decoration-2 underline-offset-4 hover:text-white">
                client stories page
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        title="Start with stage one."
        lead="A scoping call and a written scope cost you nothing. You leave knowing the price, the timeline and whether we are the right team."
      />
    </>
  );
}
