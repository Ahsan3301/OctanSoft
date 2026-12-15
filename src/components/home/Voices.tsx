import Link from "next/link";
import { clientStories } from "@/content/testimonials";
import { VoiceCard } from "./VoiceCard";
import { GoogleMark, ReviewAvatar } from "@/components/GoogleReview";

const filmSlugs = ["mondar-chaudhary", "juan-rodriguez", "tyrell"];
const founderLine: Record<string, string> = {
  "mondar-chaudhary": "Founder, Plethora Farms",
  "juan-rodriguez": "Founder, Precision Vector",
  tyrell: "Founder, The DJ Hub",
};

export function Voices() {
  const films = filmSlugs.flatMap((slug) => {
    const s = clientStories.find((c) => c.slug === slug);
    return s ? [s] : [];
  });
  const review = clientStories.find((c) => c.slug === "ahmed-asim");
  return (
    <section className="voices dark" id="stories">
      <div className="wrap">
        <div className="center rv">
          <span className="kicker">Client stories</span>
          <h2 style={{ marginTop: 16 }}>Founders, <b className="g">on camera.</b></h2>
        </div>
        <div className="vgrid">
          {films.map((s, i) => (
            <div key={s.slug} className="vslot" data-speed={[0.04, -0.03, 0.06][i % 3]}>
              <VoiceCard story={s} line={founderLine[s.slug]} />
            </div>
          ))}
          {review && (
            <div className="review cut rv" data-speed="-0.05">
              <span className="stars" aria-label="5 out of 5 stars">★★★★★</span>
              <q>{review.quote}</q>
              <div className="by">
                <ReviewAvatar name={review.name} size={42} />
                <div><b>{review.name}</b><span className="gsrc"><GoogleMark size={14} /> Google review</span></div>
              </div>
            </div>
          )}
        </div>
        <div className="ctas rv">
          <Link className="btn btn-grad cut" href="/client-stories/">All client stories <span className="arr">→</span></Link>
        </div>
      </div>
    </section>
  );
}
