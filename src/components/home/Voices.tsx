import Image from "next/image";
import Link from "next/link";
import { clientStories } from "@/content/testimonials";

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
    <section className="voices dark">
      <div className="wrap">
        <div className="center rv">
          <span className="kicker">Client stories</span>
          <h2 style={{ marginTop: 16 }}>Founders, <b className="g">on camera.</b></h2>
        </div>
        <div className="vgrid">
          {films.map((s) => (
            <Link key={s.slug} className="vid cut rv" href="/client-stories/">
              <Image src={`/images/films/${s.slug}.webp`} alt="" width={720} height={1120} sizes="(max-width: 600px) 90vw, 300px" />
              <span className="pl cut" aria-hidden="true" />
              <span className="who"><b>{s.name}</b><span>{founderLine[s.slug]}</span></span>
            </Link>
          ))}
          {review && (
            <div className="review cut rv">
              <span className="stars" aria-label="5 out of 5 stars">★★★★★</span>
              <q>{review.quote}</q>
              <div className="by">
                <Image src="/images/reviews/ahmed-asim.webp" alt="" width={84} height={84} />
                <div><b>{review.name}</b>Google review</div>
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
