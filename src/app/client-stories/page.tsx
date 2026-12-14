import Image from "next/image";
import Link from "next/link";
import { FilmFacade, Stars } from "@/components/FilmFacade";
import { Reveal } from "@/components/home/Reveal";
import { V4Cta, V4Head, V4Hero } from "@/components/v4/work-parts";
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

      <Reveal />
      <div className="v4">
      <V4Hero
        kicker="Client stories"
        title={<>Hear it from the people <span className="g">who paid us.</span></>}
        lead="Two kinds of proof, kept apart because they come from different places: stories clients recorded for us, and written Google reviews. Each one is labelled for what it is."
      >
        <p className="rv mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm" style={{ color: "#c6d2e6" }}>
          <span style={{ ["--tw-text-opacity" as string]: 1 }}><Stars /></span>
          <span>
            <span className="font-semibold text-white">{googleReviews.length} five-star</span> named Google reviews,
            quoted exactly as written
          </span>
        </p>
      </V4Hero>

      <section className="cv-auto cv-stories dark" style={{ background: "var(--deep)", padding: "120px 0" }}>
        <div className="wrap">
          <V4Head
            dark
            kicker="Client stories"
            title={<>On camera, <b>in their own words.</b></>}
            lead="Recorded by the clients themselves, with captions and a full transcript on every story. Open any story to watch it."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {orderedFilms.map((s) => (
              <div key={s.slug} id={s.slug} className="rv mx-auto w-full max-w-[340px]">
                <FilmFacade story={s} />
                <p className="mt-1 text-sm" style={{ color: "#9fb2d0" }}>{serviceName(s.service)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="google-reviews" className="cv-auto cv-story-reviews scroll-mt-28" style={{ background: "var(--pale)", padding: "120px 0" }}>
        <div className="wrap">
          <V4Head
            kicker="Google reviews"
            title={<>The words, <b>exactly as written.</b></>}
            lead="A different source from the stories above: written reviews left on Google, shown in full with their screenshots, including the short ones. Short and true beats long and polished."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {googleReviews.map((s) => (
              <article
                key={s.slug}
                id={s.slug}
                className="rv cut flex scroll-mt-28 flex-col bg-white p-6 sm:p-8"
                style={{ ["--cut" as string]: "26px" }}
              >
                <span className="text-blue"><Stars /></span>
                <blockquote className="mt-5 flex-1 text-lg leading-relaxed text-graphite">“{s.quote}”</blockquote>
                <div className="mt-6 flex items-center gap-4 pt-5" style={{ borderTop: "1px solid var(--line-l)" }}>
                  {reviewImages[s.slug] && (
                    <span className="cut relative block h-14 w-20 shrink-0 overflow-hidden" style={{ ["--cut"as string]: "8px" }}>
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
                    <h3 className="text-lg font-semibold text-graphite" style={{ fontSize: 18 }}>{s.name}</h3>
                    <p className="text-sm text-body">
                      {[s.role, s.country].filter(Boolean).join(" · ")}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm text-body">{s.source}</p>
                <Link href={`/services/${s.service}/`} className="tlink mt-3 self-start">
                  See {serviceName(s.service).toLowerCase()} <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "#fff", padding: "120px 0" }}>
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rv cut bg-pale p-6 sm:p-10" style={{ ["--cut" as string]: "30px" }}>
              <h2 style={{ fontSize: "clamp(26px,2.8vw,34px)" }}>Want to check these reviews <b>yourself?</b></h2>
              <p className="mt-4 leading-relaxed text-body">
                These reviews live on Google under our business profile. Search OctanSoft on Google Maps, or
                ask us and we will point you to the exact reviews and, with permission, introduce you to a
                past client for a reference call.
              </p>
              <Link href="/contact/" className="btn btn-navy cut mt-6">
                Ask us for references <span className="arr">→</span>
              </Link>
            </div>
            <div className="rv cut p-6 sm:p-10" style={{ background: "var(--navy)", ["--cut" as string]: "30px" }}>
              <h2 style={{ fontSize: "clamp(26px,2.8vw,34px)", color: "#fff" }}>How the stories get <b>recorded</b></h2>
              <ol className="mt-4 list-decimal space-y-2 pl-5 leading-relaxed marker:text-cyan" style={{ color: "#c6d2e6" }}>
                <li>After launch, we ask. No pressure, no script handed down.</li>
                <li>We send a one-page recording guide: phone camera, daylight, three questions.</li>
                <li>The client records a couple of minutes and approves the final version before anything goes live.</li>
                <li>We publish the story with captions and a full transcript on this page.</li>
              </ol>
              <p className="mt-4 leading-relaxed" style={{ color: "#c6d2e6" }}>
                Not every client wants to be on camera, and that is fine. Their Google review stands on its
                own above.
              </p>
            </div>
          </div>
        </div>
      </section>

      <V4Cta
        title={<>Your story could be<br />the next one here.</>}
        lead="Tell us what you are building. We reply within one working day, and we will happily connect you with a past client before you commit to anything."
      />
      </div>
    </>
  );
}
