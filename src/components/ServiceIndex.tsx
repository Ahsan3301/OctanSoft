import Link from "next/link";
import { SiteFrame } from "@/components/v4/SiteFrame";
import { services } from "@/content/services";

/** Services grid: one cut-corner card per service with image, outcome, price and timeline. */
export function ServiceIndex() {
  return (
    <div className="ip-grid ip-g3">
      {services.map((s) => (
        <Link key={s.slug} href={`/services/${s.slug}/`} className="ip-card cut rv">
          <div className="im">
            <SiteFrame slug={s.image.split("/").pop()!.replace(".webp", "")} tone="light" />
          </div>
          <div className="bd">
            <h3>{s.name}</h3>
            <p>{s.outcome}</p>
            <ul>
              {s.includes.slice(0, 3).map((inc) => (
                <li key={inc}>{inc}</li>
              ))}
            </ul>
            <div className="foot">
              <span>
                From <b>{s.priceFrom}</b>
                {s.timeline}
              </span>
              <span className="tlink">
                Explore <span aria-hidden="true">→</span>
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
