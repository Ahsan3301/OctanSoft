import Link from "next/link";
import { CountUp } from "./CountUp";
import { clientStories } from "@/content/testimonials";
import { projects } from "@/content/work";

// TODO(client): confirm and keep in step with the books.
const REVENUE = "$250K+";
// TODO(client): swap for a real country count. Regions: US, UK, Europe, Gulf.
const REGIONS_SERVED = 4;

const googleReviews = clientStories.filter((s) => !s.video);
const avgRating = (googleReviews.reduce((sum, s) => sum + s.rating, 0) / googleReviews.length).toFixed(1);

const stats = [
  { v: REVENUE, grad: true, h: "Billed to clients", p: "Repeat work from founders and agencies.", cta: "See the work →", href: "/work/" },
  { v: String(projects.length), h: "Products shipped", p: "Sites, platforms and apps, all live.", cta: "Case studies →", href: "/work/" },
  { v: avgRating, h: "Google rating", p: "Every review public, every name real.", cta: "Read reviews →", href: "/client-stories/" },
  { v: String(REGIONS_SERVED), h: "Markets served", p: "US, UK, Europe and the Gulf.", cta: "About us →", href: "/about/" },
];

export function Numbers() {
  return (
    <section className="nums">
      <div className="wrap ngrid">
        {stats.map((s) => (
          <div key={s.h} className="n rv">
            <strong>{s.grad ? <span className="g"><CountUp value={s.v} /></span> : <CountUp value={s.v} />}</strong>
            <h3>{s.h}</h3>
            <p>{s.p}</p>
            <Link className="tlink" href={s.href}>{s.cta}</Link>
          </div>
        ))}
      </div>
    </section>
  );
}
