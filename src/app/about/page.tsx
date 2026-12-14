import Image from "next/image";
import Link from "next/link";
import { CtaBand, PageHero, SectionHead, WordmarkMarquee } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { clientWordmarks, industries } from "@/content/work";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "About OctanSoft | Software & Design Studio in Lahore",
  description:
    "OctanSoft is a Lahore software and design studio shipping websites, web apps and SaaS for clients in the US, UK, Europe and the Gulf. Fixed prices, weekly demos, honest answers.",
  path: "/about/",
});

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

      <PageHero
        index="about octansoft"
        title="Built in Lahore. Shipping everywhere."
        lead="We are a software and design studio that builds websites, custom web apps and SaaS products for clients who cannot afford a silent developer or a site that loads after the sale is lost."
      >
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <figure className="reveal lg:col-span-7">
            <span className="oct-cut aurora-dark relative flex aspect-[16/10] flex-col justify-between overflow-hidden border border-ink-line p-7 sm:p-9">
              <span className="aurora-beam-dark" aria-hidden="true" />
              <span className="relative flex items-start justify-between">
                <Image
                  src="/images/brand/logo-mark-transparent.webp"
                  alt="The OctanSoft octagon mark"
                  width={288}
                  height={176}
                  className="w-36 sm:w-44"
                  priority
                />
                <span className="data-mono text-cream/60">EST. LAHORE, PK</span>
              </span>
              <span className="relative mx-auto max-w-md text-center">
                <span className="font-serif text-xl italic leading-relaxed text-cream/80 sm:text-2xl">
                  Eight sides. Engineered, nothing decorative.
                </span>
                <span className="data-mono mt-3 block text-cream/50">
                  THE MARK IS THE METHOD
                </span>
              </span>
              <span className="relative grid grid-cols-3 gap-4 border-t border-ink-line pt-5">
                {[
                  ["BASE", "Lahore, Pakistan"],
                  ["MARKETS", "US · UK · EU · Gulf"],
                  ["FOCUS", "Websites · Apps · SaaS"],
                ].map(([k, v]) => (
                  <span key={k}>
                    <span className="data-mono block text-cream/55">{k}</span>
                    <span className="mt-1.5 block text-[15px] font-medium text-cream">{v}</span>
                  </span>
                ))}
              </span>
            </span>
            <figcaption className="mt-3 font-mono text-xs text-slate">
              the mark is the method — eight sides, engineered, nothing decorative
            </figcaption>
          </figure>
          <div className="lg:col-span-5">
            <div className="reveal space-y-5 leading-relaxed text-slate">
              <p>
                Pakistan time overlaps a full working day with Europe and the
                Gulf, and the morning with the US east coast. That overlap is
                the unglamorous reason projects stay on track: questions get
                answered the same day, demos happen in your hours, and nobody
                waits overnight for a reply.
              </p>
              <p>
                Every engagement runs the same way. One named project manager.
                A staging link from the first build week. A weekly demo with a
                written changelog. A fixed price agreed before the build, and
                a 30-day fix window after launch.
              </p>
              <p>
                Our clients include a Texas repair shop, a Florida pool
                builder, an industrial case manufacturer, an expedition
                platform and a German digital agency that hires us as its
                build team. The work is live, and you can open the sites
                from our work page.
              </p>
            </div>
            <div className="reveal mt-7 grid grid-cols-3 gap-4 border-t border-lavender-mid pt-6">
              <div>
                <p className="font-display text-3xl font-bold text-coal">Live</p>
                <p className="mt-1 text-sm text-slate">client sites, open to inspection</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-coal">6</p>
                <p className="mt-1 text-sm text-slate">five-star Google reviews</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-coal">24h</p>
                <p className="mt-1 text-sm text-slate">reply promise</p>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-14 border-t border-lavender-mid pt-8">
          <p className="kicker text-slate">live client work includes</p>
          <div className="mt-5">
            <WordmarkMarquee items={clientWordmarks} />
          </div>
        </div>
      </PageHero>

      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10">
        <SectionHead
          index="how we work"
          title="Four principles, kept boring on purpose"
          lead="Premium work is mostly discipline repeated. These four rules decide how every project runs, including the ones where they cost us a sale."
        />
        <div className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2">
          {principles.map((p) => (
            <article key={p.title} className="reveal border-t-2 border-ink pt-5">
              <h3 className="font-display text-h3 font-bold">{p.title}</h3>
              <p className="mt-2.5 max-w-xl leading-relaxed text-slate">{p.body}</p>
            </article>
          ))}
        </div>

        <div className="reveal mt-16 grid grid-cols-1 gap-8 border border-line bg-panel/60 p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="font-display text-h3 font-bold">Who you will actually talk to</h3>
            <p className="mt-3 leading-relaxed text-slate">
              One named project manager runs your build and answers you
              directly. Developers and designers join the weekly demo, so the
              people building your site hear your feedback first-hand. Our
              clients name team members in their reviews. DJ Tee, who hired
              us to build a platform, put it this way:
            </p>
          </div>
          <div className="lg:col-span-7">
            <blockquote className="client-voice text-xl leading-relaxed text-cream">
              “From the start, both Fuad and Huzaifah have been professional,
              responsive, and committed to bringing my vision to life.”
            </blockquote>
            <p className="mt-3 text-sm text-slate">
              DJ Tee — Google review (5-star). Read all six reviews on the{" "}
              <Link href="/client-stories/" className="inline-block py-2 font-medium text-cream underline decoration-signal decoration-2 underline-offset-4 hover:text-white">
                client stories page
              </Link>
              .
            </p>
            <ul className="mt-6 grid gap-2 font-mono text-sm text-slate sm:grid-cols-2">
              {site.guarantees.map((g) => (
                <li key={g}>— {g}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-y border-line">
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10">
          <SectionHead
            index="sectors"
            title="Industries we have actually shipped in"
            lead="Not a list of everything. These are the sectors with live OctanSoft builds behind them."
          />
          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((i) => (
              <article key={i.name} className="reveal border-t border-line pt-5">
                <h3 className="font-display text-xl font-bold">{i.name}</h3>
                <p className="mt-2 leading-relaxed text-slate">{i.detail}</p>
              </article>
            ))}
          </div>
          <p className="reveal mt-12 max-w-3xl leading-relaxed text-slate">
            Based in {site.address}. Working hours overlap Europe, the Gulf
            and US mornings. Reach us at{" "}
            <a href={`mailto:${site.email}`} className="inline-block py-2 font-medium text-cream underline decoration-signal decoration-2 underline-offset-4 hover:text-white">
              {site.email}
            </a>{" "}
            or see the{" "}
            <Link href="/work/" className="inline-block py-2 font-medium text-cream underline decoration-signal decoration-2 underline-offset-4 hover:text-white">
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
