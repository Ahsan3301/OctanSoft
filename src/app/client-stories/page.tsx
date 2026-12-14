import Image from "next/image";
import Link from "next/link";
import { FilmFacade, Stars } from "@/components/FilmFacade";
import { CtaBand, PageHero, SectionHead } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata, videoSchema } from "@/lib/seo";
import { clientStories, featuredStorySlug } from "@/content/testimonials";
import { services } from "@/content/services";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Client Stories & Video Testimonials | OctanSoft",
  description:
    "Hear it from the people who paid us. Client stories with named founders, plus named five-star Google reviews shown in full.",
  path: "/client-stories/",
});

const sectionPad = "mx-auto max-w-[1440px] px-5 py-20 sm:px-10 sm:py-28";

const featured = clientStories.find((s) => s.slug === featuredStorySlug) ?? clientStories[0];
const filmStories = clientStories.filter((s) => s.video);
const orderedFilms = [featured, ...filmStories.filter((s) => s.slug !== featured.slug)];
const googleReviews = clientStories.filter((s) => !s.video);
const serviceName = (slug: string) => services.find((s) => s.slug === slug)?.name ?? slug;

const reviewImages: Record<string, string> = {
  "joshua-kretzschmar": "/images/reviews/joshua-kretzschmar.webp",
  lemar: "/images/reviews/lemar.webp",
  "dj-tee": "/images/reviews/dj-tee.webp",
  "waleed-amir": "/images/reviews/waleed-amir.webp",
  "ahmed-asim": "/images/reviews/ahmed-asim.webp",
  "hamza-javaid": "/images/reviews/hamza-javaid.webp",
};

const itemList = {
  "@type": "ItemList",
  name: "OctanSoft client stories",
  numberOfItems: clientStories.length,
  itemListElement: clientStories.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    url: `${site.url}/client-stories/#${s.slug}`,
    name: s.name,
  })),
};

const reviews = clientStories.map((s) => ({
  "@type": "Review",
  author: { "@type": "Person", name: s.name },
  reviewRating: { "@type": "Rating", ratingValue: 5, bestRating: 5 },
  reviewBody: s.quote,
  itemReviewed: { "@id": `${site.url}/#organization` },
}));

export default function ClientStoriesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Client stories", path: "/client-stories/" },
            ]),
            itemList,
            ...reviews,
            ...clientStories
              .filter((s) => s.video)
              .map((s) => videoSchema({ ...s, video: s.video! })),
          ],
        }}
      />

      <PageHero
        index="Client stories"
        title="Hear it from the people who paid us."
        lead="Two kinds of proof, kept apart because they come from different places: stories clients recorded for us, and written Google reviews. Each one is labelled for what it is."
      >
        <p className="rise rise-3 mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
          <Stars />
          <span>
            <span className="font-semibold text-text">{googleReviews.length} five-star</span> named Google reviews,
            quoted exactly as written
          </span>
        </p>
      </PageHero>

      <section className="cv-auto cv-stories border-b border-line bg-base">
        <div className={sectionPad}>
          <SectionHead
            index="Client stories"
            title="On camera, in their own words."
            lead="Recorded by the clients themselves, with captions and a full transcript on every story. Open any story to watch it."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {orderedFilms.map((s) => (
              <div key={s.slug} id={s.slug} className="reveal mx-auto w-full max-w-[340px]">
                <FilmFacade story={s} />
                <p className="mt-3 text-sm text-muted">
                  <span className="font-semibold text-text">{s.name}</span>
                  {s.company ? `, ${s.company}` : ""}. {serviceName(s.service)}.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="google-reviews" className="cv-auto cv-story-reviews scroll-mt-28 bg-base-2">
        <div className={sectionPad}>
          <SectionHead
            index="Google reviews"
            title="The words, exactly as written."
            lead="A different source from the stories above: written reviews left on Google, shown in full with their screenshots, including the short ones. Short and true beats long and polished."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {googleReviews.map((s) => (
              <article
                key={s.slug}
                id={s.slug}
                className="reveal flex scroll-mt-28 flex-col rounded-2xl border border-line bg-base p-6 sm:p-8"
              >
                <Stars />
                <blockquote className="mt-5 flex-1 text-lg leading-relaxed text-text">“{s.quote}”</blockquote>
                <div className="mt-6 flex items-center gap-4 border-t border-line pt-5">
                  {reviewImages[s.slug] && (
                    <span className="relative block h-14 w-20 shrink-0 overflow-hidden rounded-md border border-line">
                      <Image
                        src={reviewImages[s.slug]}
                        alt={`Google review screenshot from ${s.name}`}
                        fill
                        sizes="80px"
                        className="object-cover object-top"
                      />
                    </span>
                  )}
                  <div className="min-w-0">
                    <h3 className="font-display text-lg text-text">{s.name}</h3>
                    <p className="text-sm text-muted">
                      {[s.role, s.country].filter(Boolean).join(" · ")}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm text-dim">{s.source}</p>
                <Link
                  href={`/services/${s.service}/`}
                  className="mt-1 inline-block self-start py-2 font-semibold text-primary underline-offset-4 hover:text-cyan hover:underline"
                >
                  See {serviceName(s.service).toLowerCase()} <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-base">
        <div className={`${sectionPad} grid gap-px`}>
          <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-2">
            <div className="bg-base-2 p-6 sm:p-10">
              <h2 className="font-display text-h3 text-text">Want to check these reviews yourself?</h2>
              <p className="mt-4 leading-relaxed text-muted">
                These reviews live on Google under our business profile. Search OctanSoft on Google Maps, or
                ask us and we will point you to the exact reviews and, with permission, introduce you to a
                past client for a reference call.
              </p>
              <Link href="/contact/" className="btn-secondary mt-6 inline-block rounded-lg px-6 py-3.5 text-base">
                Ask us for references
              </Link>
            </div>
            <div className="bg-base-2 p-6 sm:p-10">
              <h2 className="font-display text-h3 text-text">How the stories get recorded</h2>
              <ol className="mt-4 list-decimal space-y-2 pl-5 leading-relaxed text-muted marker:text-cyan">
                <li>After launch, we ask. No pressure, no script handed down.</li>
                <li>We send a one-page recording guide: phone camera, daylight, three questions.</li>
                <li>The client records a couple of minutes and approves the final version before anything goes live.</li>
                <li>We publish the story with captions and a full transcript on this page.</li>
              </ol>
              <p className="mt-4 leading-relaxed text-muted">
                Not every client wants to be on camera, and that is fine. Their Google review stands on its
                own above.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Your story could be the next one here."
        lead="Tell us what you are building. We reply within one working day, and we will happily connect you with a past client before you commit to anything."
      />
    </>
  );
}
