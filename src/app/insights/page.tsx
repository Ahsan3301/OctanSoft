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
      <section className="mx-auto max-w-[1440px] px-5 py-14 sm:px-10 sm:py-20">
        <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {articles.map((a) => (
            <li key={a.slug} className="reveal">
              <article className="group relative flex h-full flex-col rounded-2xl border border-line bg-base-2 p-7 transition-colors hover:border-primary sm:p-8">
                <p className="text-sm text-dim">
                  <time>{a.date}</time> · {a.readingTime}
                </p>
                <h2 className="font-display mt-4 text-h3 leading-snug text-text">
                  <Link href={`/insights/${a.slug}/`} className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none">
                    {a.title}
                  </Link>
                </h2>
                <p className="mt-4 flex-1 leading-relaxed text-muted">{a.excerpt}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary group-hover:text-cyan">
                  Read the guide <span aria-hidden="true">&rarr;</span>
                </span>
              </article>
            </li>
          ))}
        </ul>
        <p className="reveal mt-12 max-w-2xl border-t border-line pt-8 leading-relaxed text-muted">
          More guides are in the works, each one tied to a build we shipped.
          In the meantime, the{" "}
          <Link href="/client-stories/" className="font-medium text-primary underline underline-offset-4 hover:text-cyan">
            client stories
          </Link>{" "}
          and{" "}
          <Link href="/work/" className="font-medium text-primary underline underline-offset-4 hover:text-cyan">
            live work
          </Link>{" "}
          show the same lessons in practice.
        </p>
      </section>
      <CtaBand />
    </>
  );
}
