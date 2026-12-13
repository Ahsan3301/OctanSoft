import { CtaBand, PageHero, SectionHead } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Careers | OctanSoft",
  description:
    "Work at OctanSoft, a Lahore software and design studio shipping for clients in the US, UK, Europe and the Gulf. Current openings and how to apply speculatively.",
  path: "/careers/",
});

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

      <PageHero
        index="careers"
        title="Build work clients actually use."
        lead="We are a small Lahore studio shipping websites, web apps and SaaS for clients in the US, UK, Europe and the Gulf. Design and build sit in one team, and clients talk to the people doing the work."
      />

      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10">
        <div className="reveal oct-cut-sm border border-line bg-white/60 p-7 sm:p-9">
          <p className="kicker text-ink-2">open roles</p>
          <h2 className="font-display mt-3 text-h2 font-bold">No open roles listed right now.</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-slate">
            We hire when client work demands it, not to fill a page. Rather
            than invent openings, here is the honest route in: send a
            speculative application and we will keep it on file for the next
            hire. Strong portfolios get read even without a listing.
          </p>
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent("Speculative application — OctanSoft")}`}
            className="oct-cut-sm mt-6 inline-block bg-ink px-6 py-3.5 font-semibold text-white hover:bg-ink-2"
          >
            Apply speculatively
          </a>
          <p className="mt-4 text-sm leading-relaxed text-slate">
            Include links to live work, your role, and two sentences on the
            hardest problem you have shipped a fix for. CVs without work links
            rarely survive the first read.
          </p>
        </div>

        <div className="mt-20">
          <SectionHead
            index="what we look for"
            title="The bar, stated plainly"
            lead="Four things matter more than years of experience. If these sound like you, apply even without a listing."
          />
          <div className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2">
            {lookFor.map((x) => (
              <article key={x.title} className="reveal border-t-2 border-ink pt-5">
                <h3 className="font-display text-h3 font-bold">{x.title}</h3>
                <p className="mt-2.5 max-w-xl leading-relaxed text-slate">{x.body}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="reveal">
            <SectionHead stack index="how we work" title="Small team, direct lines" />
            <ul className="mt-6 space-y-3">
              {[
                "Design and development in one team, one room in Lahore",
                "Weekly client demos: you present your own work",
                "Fixed-price scopes, so projects end instead of drifting",
                "Staging links and written changelogs as daily habits",
                "Client hours across Europe, the Gulf and US mornings",
              ].map((x) => (
                <li key={x} className="flex gap-2.5 leading-relaxed text-slate">
                  <span className="text-ink-2" aria-hidden="true">—</span>
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal">
            <SectionHead index="the work" title="What you would build" />
            <p className="mt-4 leading-relaxed text-slate">
              Marketing sites that have to convert, dashboards people open
              daily, SaaS MVPs racing a launch date, and white-label builds
              for agencies abroad. Live examples sit on our work page, from a
              Texas repair shop to an expedition platform. If shipping that
              kind of range sounds good, we should talk when the next seat
              opens.
            </p>
            <p className="mt-4 leading-relaxed text-slate">
              Freelancers and agencies: we occasionally bring in specialists
              for overflow. The same application route works. Say clearly that
              you are applying as a contractor.
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        title="No listing, still interested?"
        lead="Send live work links and two sentences on your hardest shipped fix. We read every serious application and reply either way."
      />
    </>
  );
}
