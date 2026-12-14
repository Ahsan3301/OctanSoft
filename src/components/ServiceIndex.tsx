import Image from "next/image";
import Link from "next/link";
import { services } from "@/content/services";

/** Services grid: one card per service with image, outcome, price and timeline. */
export function ServiceIndex() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {services.map((s) => (
        <Link
          key={s.slug}
          href={`/services/${s.slug}/`}
          className="group reveal flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-base-2 transition-colors hover:border-primary"
        >
          <Image
            src={s.image}
            alt=""
            width={1280}
            height={610}
            loading="lazy"
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 440px"
            className="aspect-[16/9] w-full border-b border-line object-cover object-top"
            aria-hidden="true"
          />
          <div className="flex flex-1 flex-col p-6 sm:p-8">
            <h3 className="font-display text-h3 text-text">{s.name}</h3>
            <p className="mt-3 leading-relaxed text-muted">{s.outcome}</p>
            <ul className="mb-7 mt-5 space-y-2.5">
              {s.includes.slice(0, 3).map((inc) => (
                <li key={inc} className="flex gap-3 text-[15px] leading-snug text-text">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
                  {inc}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex items-end justify-between gap-4 border-t border-line pt-5">
              <p className="text-sm text-muted">
                From <span className="font-display text-lg text-text">{s.priceFrom}</span>
                <span className="block">{s.timeline}</span>
              </p>
              <span className="font-semibold text-primary group-hover:text-cyan">
                Explore <span aria-hidden="true">→</span>
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
