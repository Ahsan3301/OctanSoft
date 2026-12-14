import Link from "next/link";
import { CtaBand, PageHero } from "@/components/ui";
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
      <PageHero
        index="insights"
        title="Guides from live client work."
        lead="Short, specific answers to the decisions that decide whether a website sells. No listicles written for search engines. If we have not shipped it, we do not write about it."
      />
      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10">
        <div className="grid gap-6 md:grid-cols-2">
          {articles.map((a) => (
            <article key={a.slug} className="reveal oct-cut-sm border border-line bg-panel/60 p-7">
              <p className="font-mono text-xs text-slate">
                {a.date} · {a.readingTime}
              </p>
              <h2 className="font-display mt-3 text-h3 font-bold leading-snug">
                <Link href={`/insights/${a.slug}/`} className="hover:text-white hover:underline">
                  {a.title}
                </Link>
              </h2>
              <p className="mt-3 leading-relaxed text-slate">{a.excerpt}</p>
              <Link href={`/insights/${a.slug}/`} className="mt-3 inline-block py-2 font-medium text-cream underline decoration-signal decoration-2 underline-offset-4 hover:text-white">
                Read the guide
              </Link>
            </article>
          ))}
        </div>
        <p className="reveal mt-10 max-w-2xl leading-relaxed text-slate">
          More guides are in the works, each one tied to a build we shipped.
          In the meantime, the{" "}
          <Link href="/client-stories/" className="inline-block py-2 font-medium text-cream underline decoration-signal decoration-2 underline-offset-4 hover:text-white">
            client stories
          </Link>{" "}
          and{" "}
          <Link href="/work/" className="inline-block py-2 font-medium text-cream underline decoration-signal decoration-2 underline-offset-4 hover:text-white">
            live work
          </Link>{" "}
          show the same lessons in practice.
        </p>
      </section>
      <CtaBand />
    </>
  );
}
