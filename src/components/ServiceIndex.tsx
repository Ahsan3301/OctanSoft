import Image from "next/image";
import Link from "next/link";
import { services } from "@/content/services";

/** Services grid: one cut-corner card per service with image, outcome, price and timeline. */
export function ServiceIndex() {
  return (
    <div className="ip-grid ip-g3">
      {services.map((s) => (
        <Link key={s.slug} href={`/services/${s.slug}/`} className="ip-card cut rv">
          <div className="im">
            <Image
              src={s.image}
              alt=""
              width={1280}
              height={610}
              loading="lazy"
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 400px"
              aria-hidden="true"
            />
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
