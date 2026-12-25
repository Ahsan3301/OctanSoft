import Link from "next/link";
import { Reveal } from "@/components/home/Reveal";
import { V4Cta, V4Hero } from "@/components/v4/work-parts";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Insights | OctanSoft",
  description:
    "Practical guides from the OctanSoft studio on websites, SaaS builds and the decisions that decide whether a site sells. Written from live client work, not theory.",
  path: "/insights/",
});

const articles = [
  {
    slug: "custom-website-vs-template-website",
    title: "Custom website vs template website: which is better for your business?",
    excerpt:
      "Templates are fast and cheap until they are not. Custom builds cost more up front and less later. Here is the honest breakdown across design, speed, SEO, security and total cost, with a clear rule for choosing.",
    readingTime: "6 min read",
    date: "12 December 2026",
  },
];

export default function InsightsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Insights", path: "/insights/" },
            ]),
          ],
        }}
      />
      <Reveal />
      <div className="v4">
      <V4Hero
        kicker="Insights"
        title={<>Guides from <span className="g">live client work.</span></>}
        lead="Short, specific answers to the decisions that decide whether a website sells. No listicles written for search engines. If we have not shipped it, we do not write about it."
      />
      <section style={{ background: "var(--pale)", padding: "var(--sec) 0" }}>
        <div className="wrap">
        <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {articles.map((a) => (
            <li key={a.slug} className="rv">
              <article className="group cut relative flex h-full flex-col bg-white p-7 transition-transform duration-300 hover:-translate-y-1 sm:p-8" style={{ ["--cut" as string]: "28px" }}>
                <p className="text-sm font-semibold text-body">
                  <time>{a.date}</time> · {a.readingTime}
                </p>
                <h2 className="mt-4 leading-snug text-graphite" style={{ fontSize: 26, fontWeight: 500 }}>
                  <Link href={`/insights/${a.slug}/`} className="after:absolute after:inset-0 focus-visible:outline-none">
                    {a.title}
                  </Link>
                </h2>
                <p className="mt-4 flex-1 leading-relaxed text-body">{a.excerpt}</p>
                <span className="tlink mt-6 self-start">
                  Read the guide <span aria-hidden="true">&rarr;</span>
                </span>
              </article>
            </li>
          ))}
        </ul>
        <p className="rv mt-14 max-w-2xl pt-8 leading-relaxed text-body" style={{ borderTop: "1px solid var(--line-l)" }}>
          More guides are in the works, each one tied to a build we shipped.
          In the meantime, the{" "}
          <Link href="/client-stories/" className="font-semibold text-navy underline underline-offset-4">
            client stories
          </Link>{" "}
          and{" "}
          <Link href="/work/" className="font-semibold text-navy underline underline-offset-4">
            live work
          </Link>{" "}
          show the same lessons in practice.
        </p>
        </div>
      </section>
      <V4Cta
        variant="card"
        title={"Tell us what you are building."}
        lead="A few lines is enough. We reply within one working day with next steps, or an honest no if we are not the right fit."
      />
      </div>
    </>
  );
}
