import Image from "next/image";
import { Horizon } from "@/components/v5/Horizon";
import { SectionHead } from "@/components/ui";
import { Dawn } from "@/components/v5/Dawn";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Careers | OctanSoft",
  description:
    "Work at OctanSoft, a Lahore software and design studio shipping for clients in the USA, UK, Canada and the UAE. Current openings and how to apply speculatively.",
  path: "/careers/",
});

const sectionPad = "mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-[120px]";
const applyHref = `mailto:${site.email}?subject=${encodeURIComponent("Speculative application — OctanSoft")}`;

const lookFor = [
  {
    title: "Builders who ship",
    body: "Portfolios of live work beat certificates. Show us sites or products real people use, and tell us what broke and how you fixed it.",
  },
  {
    title: "Clear writers",
    body: "Our clients read changelogs, scopes and demo notes. If you can explain a technical decision in plain words, you will fit here.",
  },
  {
    title: "Owners, not ticket-takers",
    body: "Small team, named responsibility. You will talk to clients, defend your choices and hear feedback first-hand.",
  },
  {
    title: "Speed and detail, together",
    body: "We hold a Core Web Vitals budget and a design standard on the same build. Caring about both is the job.",
  },
];

const howWeWork = [
  "Design and development in one team, one room in Lahore",
  "Weekly client demos: you present your own work",
  "Fixed-price scopes, so projects end instead of drifting",
  "Staging links and written changelogs as daily habits",
  "Client hours across the UK, the UAE and North American mornings",
];

export default function CareersPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Careers", path: "/careers/" },
            ]),
          ],
        }}
      />

      {/* HERO */}
      <section className="relative overflow-hidden bg-hero hz-host" data-hz="careers">
        <Horizon id="careers" />
        <Image src="/images/bg/edge-alt.webp" alt="" fill priority sizes="100vw" className="object-cover opacity-20" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-24">
          <p className="rise kicker">Careers</p>
          <h1 className="font-display rise rise-1 mt-5 max-w-5xl text-h1 font-semibold tracking-[-0.03em] text-white">
            Build work clients <span className="g">actually use.</span>
          </h1>
          <p className="rise rise-2 mt-6 max-w-2xl text-lead leading-relaxed text-[#c6d2e6]">
            We are a small professional team shipping websites, web apps and SaaS for clients in the
            USA, UK, Canada and the UAE. Design and build sit in one team, and clients talk to the
            people doing the work.
          </p>
          <div className="rise rise-3 mt-9 flex flex-wrap gap-3">
            <a href={applyHref} className="btn btn-grad cut">
              Apply speculatively <span className="arr">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* OPEN ROLES */}
      <section className="bg-pale">
        <div className={sectionPad}>
          <div className="reveal cut bg-navy p-7 [--cut:36px] sm:p-12">
            <p className="kicker">Open roles</p>
            <h2 className="font-display mt-4 max-w-3xl text-h2 font-semibold tracking-[-0.025em] text-white">No open roles listed right now.</h2>
            <p className="mt-5 max-w-3xl text-lead leading-relaxed text-muted">
              We hire when client work demands it, not to fill a page. Rather than invent openings,
              here is the honest route in: send a speculative application and we will keep it on
              file for the next hire. Strong portfolios get read even without a listing.
            </p>
            <a href={applyHref} className="btn btn-grad cut mt-8">
              Apply speculatively <span className="arr">→</span>
            </a>
            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted">
              Include links to live work, your role, and two sentences on the hardest problem you
              have shipped a fix for. CVs without work links rarely survive the first read.
            </p>
          </div>
        </div>
      </section>

      {/* WHAT WE LOOK FOR */}
      <section className="bg-white">
        <div className={sectionPad}>
          <SectionHead
            light
            index="What we look for"
            title="The bar, stated plainly."
            lead="Four things matter more than years of experience. If these sound like you, apply even without a listing."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {lookFor.map((x, i) => (
              <article key={x.title} className="reveal cut bg-pale p-6 [--cut:20px] sm:p-9">
                <span className="font-display text-3xl font-semibold text-blue">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display mt-4 text-h3 font-semibold text-[#27272b]">{x.title}</h3>
                <p className="mt-3 max-w-xl leading-relaxed text-[#5d5c68]">{x.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE WORK + THE WORK */}
      <section className="bg-deep">
        <div className={`${sectionPad} grid gap-12 lg:grid-cols-2 lg:gap-20`}>
          <div>
            <SectionHead index="How we work" title="Small team, direct lines." />
            <ul className="reveal mt-8 space-y-3">
              {howWeWork.map((x) => (
                <li key={x} className="flex gap-3 leading-snug text-white">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-blue" aria-hidden="true" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal">
            <h2 className="font-display text-h2 font-semibold tracking-[-0.025em] text-white">What you would build.</h2>
            <p className="mt-5 leading-relaxed text-muted">
              Marketing sites that have to convert, dashboards people open daily, SaaS MVPs racing a
              launch date, and white-label builds for agencies abroad. Live examples sit on our work
              page, from a Texas repair shop to an expedition platform. If shipping that kind of
              range sounds good, we should talk when the next seat opens.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              Freelancers and agencies: we occasionally bring in specialists for overflow. The same
              application route works. Say clearly that you are applying as a contractor.
            </p>
          </div>
        </div>
      </section>

      <Dawn
        title="No listing, still interested?"
        lead="Send live work links and two sentences on your hardest shipped fix. We read every serious application and reply either way."
      />
    </>
  );
}
