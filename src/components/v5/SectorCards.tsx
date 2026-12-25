import Link from "next/link";
import { caseStudies, industries, industryProof, projects } from "@/content/work";

/**
 * Sectors, each shown through a site we built for it. "cards" puts the
 * screenshot on top (services); "rows" sets it beside the copy (about).
 */
export function SectorCards({ layout = "cards" }: { layout?: "cards" | "rows" }) {
  return (
    <ul className={`sec-cards is-${layout}`}>
      {industries.map((ind) => {
        const p = projects.find((x) => x.slug === industryProof[ind.name]);
        const hasCase = p && caseStudies.some((c) => c.project === p.slug);
        return (
          <li key={ind.name} className="sec-card">
            <div className="sec-shot">
              {p ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={p.image}
                  srcSet={[480, 800].map((w) => `${p.image.replace(".webp", `-${w}.webp`)} ${w}w`).join(", ") + `, ${p.image} 1200w`}
                  sizes={layout === "rows" ? "(max-width: 640px) 130px, 200px" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"}
                  alt={`${p.name} website`}
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <span className="sec-wl">Your brand here</span>
              )}
            </div>
            <div className="sec-copy">
              <h3>{ind.name}</h3>
              <p>{ind.detail}</p>
              {p ? (
                hasCase ? (
                  <Link className="sec-link" href={`/work/${p.slug}/`}>{p.name} case study</Link>
                ) : (
                  <a className="sec-link" href={p.liveUrl} target="_blank" rel="noopener noreferrer">Open {p.name}</a>
                )
              ) : (
                <Link className="sec-link" href="/services/white-label-development/">How white label works</Link>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
