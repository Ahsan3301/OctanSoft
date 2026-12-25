import Link from "next/link";
import { HeroPlanet } from "@/components/v5/HeroPlanet";
import { SiteFrame } from "@/components/v4/SiteFrame";
import { ScrollVar } from "./ScrollVar";

/**
 * v5 hero: a night horizon in parallax layers. The sky drifts slowly, the
 * planet surface rises faster, and three live client sites float at their
 * own depths. The same curve returns later as the globe in the Reach section.
 */
const sites = [
  { slug: "djhub-network", cls: "d1" },
  { slug: "casameza", cls: "d2" },
  { slug: "plethora-farms", cls: "d3" },
];

const platforms = [
  { slug: "djhub-network", name: "DJ Hub", what: "Booking platform for DJs" },
  { slug: "gobi-overland", name: "Gobi Overland", what: "Expedition travel platform" },
  { slug: "casameza", name: "Casameza", what: "Film set booking" },
];

export function Hero() {
  return (
    <section className="h5 dark">
      <ScrollVar selector=".h5" />
      <div className="h5-sky" aria-hidden="true" />
      <div className="h5-planet" aria-hidden="true" />
      <HeroPlanet />
      <div className="h5-rim" aria-hidden="true" />
      <div className="h5-stars-a" aria-hidden="true" />
      <div className="h5-stars-b" aria-hidden="true" />
      <svg className="h5-orbit" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <ellipse cx="800" cy="1180" rx="1150" ry="520" />
        <ellipse cx="800" cy="1180" rx="1320" ry="640" className="o2" />
        <circle r="4" className="sat"><animateMotion dur="38s" repeatCount="indefinite" path="M -350 1180 A 1150 520 0 0 1 1950 1180" /></circle>
      </svg>

      <div className="wrap h5-grid">
        <div className="h5-copy">
          <h1>Websites and software that ship.</h1>
          <p className="h5-lead">
            A small professional team building custom platforms, web apps and websites for brands in the USA, UK,
            Canada and the UAE. One fixed price, agreed in writing before we start.
          </p>
          <div className="h5-ctas">
            <Link className="btn btn-grad" href="/contact/">
              Get a fixed quote <span className="arr">→</span>
            </Link>
            <Link className="btn btn-white" href="/work/">
              See the work
            </Link>
          </div>
        </div>

        <div className="h5-stage" aria-label="Client sites we built">
          {sites.map((s, i) => (
            <div key={s.slug} className={`h5-site ${s.cls}`}>
              <SiteFrame slug={s.slug} priority={i === 0} devices={false} />
            </div>
          ))}
        </div>
      </div>

      <div className="wrap h5-strip">
        <p className="h5-count"><b>1500+</b><span>websites delivered</span></p>
        <ul aria-label="Custom platforms we built">
          {platforms.map((p) => (
            <li key={p.slug}>
              <Link href={`/work/${p.slug}/`}>
                <b>{p.name}</b>
                <span>{p.what}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
