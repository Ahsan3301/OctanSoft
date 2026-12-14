import Image from "next/image";
import Link from "next/link";
import { CtaBand, SectionHead } from "@/components/ui";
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

const sectionPad = "mx-auto max-w-[1440px] px-5 py-20 sm:px-10 sm:py-28";
const link = "font-semibold text-primary underline-offset-4 hover:text-cyan hover:underline";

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

const tracks = [
  {
    label: "Marketing sites",
    title: "About four weeks",
    body: "Discovery and design overlap in week one. Build runs weeks two to four on a staging link. Launch includes speed checks, schema, redirects and a walkthrough. Most delays come from content arriving late, so the checklist goes out on day one.",
    href: "/services/website-development/",
    cta: "Website development",
  },
  {
    label: "Web apps & SaaS MVPs",
    title: "Two to four months",
    body: "Discovery scopes the smallest version worth charging for. Build proceeds in weekly demo cycles: auth, billing, dashboard, admin. You see working software every week, not a reveal at the end.",
    href: "/services/saas-mvp-development/",
    cta: "SaaS & MVP development",
  },
];

const talk = [
  "Weekly demo: working software, not status theatre",
  "Written changelog after every demo",
  "Same-day notice if anything slips, with the new date",
  "Lahore hours overlap Europe and the Gulf, and mornings with the US east coast",
];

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

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-line bg-base">
        <Image src="/images/bg/edge-alt.webp" alt="" fill priority sizes="100vw" className="object-cover opacity-40" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1440px] px-5 pb-16 pt-32 sm:px-10 sm:pb-24 sm:pt-40">
          <p className="rise text-sm font-semibold text-primary">Process</p>
          <h1 className="font-display rise rise-1 mt-4 max-w-5xl text-h1 text-text">
            Four stages. You always know{" "}
            <span className="underline decoration-cyan decoration-[0.07em] underline-offset-[0.14em]">
              which one you are in.
            </span>
          </h1>
          <p className="rise rise-2 mt-6 max-w-2xl text-lead leading-relaxed text-muted">
            No black box, no silent weeks. Every stage ends with something you can open, read or
            click, and the price is fixed before the build begins.
          </p>
          <div className="rise rise-3 mt-9 flex flex-wrap gap-3">
            <Link href="/contact/" className="btn-primary rounded-lg px-7 py-4 text-base">
              Book a call
            </Link>
            <Link href="/pricing/" className="btn-secondary rounded-lg px-7 py-4 text-base">
              See pricing
            </Link>
          </div>
        </div>
      </section>

      {/* STAGES */}
      <section className="bg-base">
        <div className={sectionPad}>
          <ol className="space-y-6">
            {process.map((p, i) => (
              <li
                key={p.stage}
                className="reveal grid gap-8 rounded-2xl border border-line bg-base-2 p-6 sm:p-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12"
              >
                <div>
                  <span className="font-display text-5xl text-cyan">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="font-display mt-4 text-h2 text-text">{p.stage}</h2>
                  <p className="mt-2 text-sm text-dim">{p.when}</p>
                </div>
                <p className="text-lead leading-relaxed text-muted">{p.detail}</p>
                <div className="border-t border-line pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                  <p className="text-sm font-semibold text-text">You receive</p>
                  <ul className="mt-4 space-y-3">
                    {(deliverables[p.stage] ?? []).map((d) => (
                      <li key={d} className="flex gap-3 leading-snug text-muted">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* TRACKS */}
      <section className="border-t border-line bg-base-2">
        <div className={sectionPad}>
          <SectionHead
            index="Timelines"
            title="Sites move in weeks. Products move in months."
            lead="The stages stay the same. The clock changes. Here is the honest version of both."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {tracks.map((t) => (
              <article key={t.label} className="reveal flex flex-col rounded-2xl border border-line bg-base p-7 sm:p-10">
                <p className="text-sm font-semibold text-primary">{t.label}</p>
                <h3 className="font-display mt-3 text-h3 text-text">{t.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted">{t.body}</p>
                <Link href={t.href} className={`${link} mt-6 inline-flex items-center gap-2 self-start py-2`}>
                  {t.cta} <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* COMMUNICATION + GUARANTEES */}
      <section className="border-t border-line bg-base">
        <div className={`${sectionPad} grid gap-12 lg:grid-cols-2 lg:gap-20`}>
          <div>
            <SectionHead
              index="Communication"
              title="One named person, answering you."
              lead="A shared Slack or WhatsApp channel, a weekly demo call, and a staging URL that stays live. Your project manager knows the build end to end, so you never chase a shared inbox."
            />
            <ul className="reveal mt-8 space-y-3">
              {talk.map((x) => (
                <li key={x} className="flex gap-3 leading-snug text-text">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal">
            <h2 className="font-display text-h2 text-text">The boring promises that hold.</h2>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {[...site.guarantees, "You own the code, designs and repository from the first commit"].map((g) => (
                <li key={g} className="py-4 text-lg text-text">{g}</li>
              ))}
            </ul>
            <p className="mt-6 leading-relaxed text-muted">
              Hear how that felt from the client side on the{" "}
              <Link href="/client-stories/" className={`${link} inline-block py-2`}>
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
