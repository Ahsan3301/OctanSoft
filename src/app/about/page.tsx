import Image from "next/image";
import Link from "next/link";
import { CtaBand, SectionHead } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { industries } from "@/content/work";
import { clientStories } from "@/content/testimonials";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "About OctanSoft | Software & Design Studio in Lahore",
  description:
    "OctanSoft is a Lahore software and design studio shipping websites, web apps and SaaS for clients in the US, UK, Europe and the Gulf. Fixed prices, weekly demos, honest answers.",
  path: "/about/",
});

const sectionPad = "mx-auto max-w-[1440px] px-5 py-20 sm:px-10 sm:py-28";
const link = "font-semibold text-primary underline-offset-4 hover:text-cyan hover:underline";

const googleReviews = clientStories.filter((s) => !s.video);

const principles = [
  {
    title: "Fixed price, in writing, first",
    body: "Discovery ends with a written scope and one number. If the work grows, the change gets its own written price before we touch it. Hourly billing rewards slowness, so we do not use it.",
  },
  {
    title: "Built in the open",
    body: "Your staging link goes live in the first build week and stays live. Weekly demos show working software. If something slips, you hear it the same day, with the new date attached.",
  },
  {
    title: "You own everything",
    body: "Code, designs, repository and accounts are yours from the first commit. No hostage situations, no export fees, no rebuilding from scratch if you ever leave.",
  },
  {
    title: "An honest no beats a bad yes",
    body: "If a template, a freelancer or your in-house team is the better answer, we will say so on the first call. A studio that takes every job is a studio that finishes none of them well.",
  },
];

const facts = [
  { value: "Live", label: "Client sites, open to inspection" },
  { value: String(googleReviews.length), label: "Five-star Google reviews" },
  { value: "24h", label: "Reply promise" },
  { value: "30 days", label: "Fix window after launch" },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "About", path: "/about/" },
            ]),
          ],
        }}
      />

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-line bg-base">
        <Image src="/images/bg/hero.webp" alt="" fill priority sizes="100vw" className="object-cover opacity-40" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-[1440px] items-end gap-12 px-5 pb-16 pt-32 sm:px-10 sm:pt-40 lg:grid-cols-[1.2fr_1fr] lg:pb-24">
          <div className="min-w-0">
            <p className="rise text-sm font-semibold text-primary">About OctanSoft</p>
            <h1 className="font-display rise rise-1 mt-4 text-h1 text-text">
              A small Lahore studio that{" "}
              <span className="underline decoration-cyan decoration-[0.07em] underline-offset-[0.14em]">
                answers the phone.
              </span>
            </h1>
            <p className="rise rise-2 mt-6 max-w-xl text-lead leading-relaxed text-muted">
              We build websites, custom web apps and SaaS for clients in the US, UK, Europe and the
              Gulf. You talk to the people doing the work, and the price is fixed before we start.
            </p>
            <div className="rise rise-3 mt-9 flex flex-wrap gap-3">
              <Link href="/contact/" className="btn-primary rounded-lg px-7 py-4 text-base">
                Book a call
              </Link>
              <Link href="/work/" className="btn-secondary rounded-lg px-7 py-4 text-base">
                See the work
              </Link>
            </div>
          </div>
          <div className="rise rise-2 overflow-hidden rounded-2xl border border-line">
            <Image
              src="/images/brand/team-office.webp"
              alt="The OctanSoft studio in Lahore"
              width={1400}
              height={583}
              priority
              sizes="(max-width: 1024px) 100vw, 560px"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* STORY + FACTS */}
      <section className="bg-base">
        <div className={`${sectionPad} grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20`}>
          <SectionHead
            index="How we run"
            title="Same routine on every project."
            lead="Pakistan time overlaps a full working day with Europe and the Gulf, and the morning with the US east coast. Questions get answered the same day."
          />
          <div className="reveal space-y-5 text-lead leading-relaxed text-muted">
            <p>
              Every engagement runs the same way. One named project manager. A staging link from the
              first build week. A weekly demo with a written changelog. A fixed price agreed before
              the build, and a 30-day fix window after launch.
            </p>
            <p>
              Our clients include a Texas repair shop, a Florida pool builder, an industrial case
              manufacturer, an expedition platform and a German digital agency that hires us as its
              build team. The work is live, and you can open the sites from our{" "}
              <Link href="/work/" className={link}>work page</Link>.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-[1440px] px-5 pb-20 sm:px-10 sm:pb-28">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col bg-base-2 p-6 sm:p-8">
                <dt className="order-2 mt-3 text-sm leading-snug text-muted">{f.label}</dt>
                <dd className="font-display order-1 text-[clamp(2rem,3.6vw,3.2rem)] text-cyan">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="border-t border-line bg-base-2">
        <div className={sectionPad}>
          <SectionHead
            index="Principles"
            title="Four rules, kept boring on purpose."
            lead="These decide how every project runs, including the ones where they cost us a sale."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {principles.map((p, i) => (
              <article key={p.title} className="reveal rounded-2xl border border-line bg-base p-7 sm:p-9">
                <span className="font-display text-3xl text-cyan">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display mt-4 text-h3 text-text">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PEOPLE + QUOTE */}
      <section className="border-t border-line bg-base">
        <div className={`${sectionPad} grid items-start gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20`}>
          <div className="reveal">
            <h2 className="font-display text-h2 text-text">Who you will actually talk to.</h2>
            <p className="mt-5 max-w-xl text-lead leading-relaxed text-muted">
              One named project manager runs your build and answers you directly. Developers and
              designers join the weekly demo, so the people building your site hear your feedback
              first-hand.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {site.guarantees.map((g) => (
                <li key={g} className="flex gap-3 leading-snug text-text">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
                  {g}
                </li>
              ))}
            </ul>
          </div>
          <figure className="reveal m-0 rounded-2xl border border-line-2 bg-panel p-7 sm:p-10">
            <blockquote className="font-display text-[clamp(1.4rem,2.4vw,2rem)] leading-[1.25] tracking-[-0.02em] text-text">
              “From the start, both Fuad and Huzaifah have been professional, responsive, and
              committed to bringing my vision to life.”
            </blockquote>
            <figcaption className="mt-6 text-muted">
              <span className="font-semibold text-text">DJ Tee</span>, Google review (5-star)
            </figcaption>
            <Link href="/client-stories/" className={`${link} mt-5 inline-block py-2`}>
              Read all {googleReviews.length} reviews <span aria-hidden="true">→</span>
            </Link>
          </figure>
        </div>
      </section>

      {/* SECTORS */}
      <section className="border-t border-line bg-base-2">
        <div className={sectionPad}>
          <SectionHead
            index="Sectors"
            title="Industries we have actually shipped in."
            lead="Not a list of everything. These are the sectors with live OctanSoft builds behind them."
          />
          <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
            {industries.map((i) => (
              <article key={i.name} className="reveal bg-base-2 p-6 sm:p-8">
                <h3 className="font-display text-xl text-text">{i.name}</h3>
                <p className="mt-3 leading-relaxed text-muted">{i.detail}</p>
              </article>
            ))}
          </div>
          <p className="reveal mt-10 max-w-3xl leading-relaxed text-muted">
            Based in {site.address}. Reach us at{" "}
            <a href={`mailto:${site.email}`} className={`${link} inline-block py-2`}>
              {site.email}
            </a>{" "}
            or see the{" "}
            <Link href="/work/" className={`${link} inline-block py-2`}>
              live work
            </Link>{" "}
            before you write.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
