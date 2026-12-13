import Image from "next/image";
import Link from "next/link";
import { FilmFacade, Stars } from "@/components/FilmFacade";
import { StoriesWall } from "@/components/StoriesWall";
import { CtaBand, Kicker, PageHero, SectionHead } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata, videoSchema } from "@/lib/seo";
import { clientStories, featuredStorySlug } from "@/content/testimonials";
import { services } from "@/content/services";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Client Stories & Video Testimonials | OctanSoft",
  description:
    "Hear it from the people who paid us. Client films with named founders, plus named five-star Google reviews shown in full.",
  path: "/client-stories/",
});

const featured = clientStories.find((s) => s.slug === featuredStorySlug) ?? clientStories[0];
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
        index="client stories"
        title="Hear it from the people who paid us."
        lead="Real clients, on camera and in writing. Films play exactly as recorded, and every written review is shown in full — nothing trimmed to flatter us."
      >
        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mx-auto w-[min(78vw,380px)]">
              <FilmFacade story={featured} size="feature" />
              <p className="mt-3 text-center font-mono text-xs text-white/50">
                featured story — {featured.name}
                {featured.company ? `, ${featured.company}` : ""}. {featured.role}.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="reveal oct-cut-sm aurora-dark p-6 ring-1 ring-ink-line">
              <p className="flex items-center gap-3">
                <Stars className="h-5 w-5" />
                <span className="font-display text-2xl font-bold">6 five-star reviews</span>
              </p>
              <p className="mt-3 leading-relaxed text-white/75">
                The films on this page are real clients, recorded with their
                consent and shown unedited. The written reviews are named
                Google reviews, quoted exactly as written. We do not edit
                quotes down to the flattering half.
              </p>
              <ul className="mt-5 space-y-2 font-mono text-sm text-white/65">
                <li>— client films, recorded with consent</li>
                <li>— written reviews shown in full</li>
                <li>— transcripts with every film</li>
              </ul>
              <Link href="/contact/" className="mt-4 inline-block py-2 font-medium text-cream underline decoration-signal decoration-2 underline-offset-4 hover:text-white">
                Ask us for references
              </Link>
            </div>
            <div className="reveal mt-4 border border-ink-line p-6">
              <Kicker light>featured verdict</Kicker>
              <p className="client-voice mt-3 text-xl leading-relaxed">“{featured.pullQuote}”</p>
              <p className="mt-3 text-sm text-white/75">
                {featured.name} — {featured.source}
              </p>
            </div>
          </div>
        </div>
      </PageHero>

      <section className="grain aurora-dark relative overflow-hidden text-white">
        <div className="aurora-blob aurora-blob-dark-b" aria-hidden="true" />
        <div className="aurora-beam-dark" aria-hidden="true" />
        <div className="aurora-edge" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1440px] px-5 pb-20 sm:px-10">
          <SectionHead
            light
            index="the wall"
            title="Filter by the work you are buying"
            lead="Looking for a website, a platform, a rebrand or a white-label partner? Start with the client who bought the same thing."
          />
          <div className="mt-10">
            <StoriesWall stories={clientStories} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10">
        <SectionHead
          index="written reviews, in full"
          title="The words, exactly as written"
          lead="Screenshots sit in our media library from the original Google reviews. The text below is transcribed verbatim, including the short ones. Short and true beats long and polished."
        />
        <div className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-2">
          {clientStories.map((s) => (
            <article key={s.slug} className="reveal border-t-2 border-ink pt-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <Stars />
                  <h3 className="font-display mt-2 text-xl font-bold">{s.name}</h3>
                  <p className="font-mono text-xs text-slate">
                    {[s.role, s.country, serviceName(s.service)].filter(Boolean).join(" · ")}
                  </p>
                </div>
                {reviewImages[s.slug] && (
                  <span className="oct-cut-sm relative block h-16 w-24 shrink-0 overflow-hidden bg-paper-2">
                    <Image
                      src={reviewImages[s.slug]}
                      alt={`Google review screenshot from ${s.name}`}
                      fill
                      sizes="96px"
                      className="object-cover object-top"
                    />
                  </span>
                )}
              </div>
              <blockquote className="client-voice mt-4 text-lg leading-relaxed text-ink">“{s.quote}”</blockquote>
              <p className="mt-3 text-sm text-slate">{s.source}</p>
              <p className="mt-2">
                <Link href={`/services/${s.service}/`} className="inline-block py-2 font-medium text-ink-2 underline decoration-signal decoration-2 underline-offset-4 hover:text-ink">
                  See {serviceName(s.service).toLowerCase()}
                </Link>
              </p>
            </article>
          ))}
        </div>

        <div className="reveal mt-14 grid gap-8 border border-line bg-white/60 p-6 sm:p-8 lg:grid-cols-2">
          <div>
            <h3 className="font-display text-h3 font-bold">Want to check these reviews yourself?</h3>
            <p className="mt-3 leading-relaxed text-slate">
              These reviews live on Google under our business profile. Search
              OctanSoft on Google Maps, or ask us and we will point you to the
              exact reviews and, with permission, introduce you to a past
              client for a reference call.
            </p>
            <Link href="/contact/" className="mt-2 inline-block py-2 font-medium text-ink-2 underline decoration-signal decoration-2 underline-offset-4 hover:text-ink">
              Ask us for references
            </Link>
          </div>
          <div>
            <h3 className="font-display text-h3 font-bold">How the films get made</h3>
            <ol className="mt-3 list-decimal space-y-2 pl-5 leading-relaxed text-slate">
              <li>After launch, we ask. No pressure, no script handed down.</li>
              <li>We send a one-page recording guide: phone camera, daylight, three questions.</li>
              <li>The client records two minutes, approves the cut, and signs a simple release.</li>
              <li>We publish with captions and a full transcript on this page.</li>
            </ol>
            <p className="mt-3 leading-relaxed text-slate">
              Until that happens for a given client, their tile says film in
              production and shows the written review instead. We would rather
              show you a true sentence than a staged video.
            </p>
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
