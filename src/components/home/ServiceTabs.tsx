"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

export type TabItem = {
  id: string;
  label: string;
  tag: string;
  title: React.ReactNode;
  pitch: string;
  points: string[];
  cta: string;
  href: string;
  price: string;
  image: string;
  alt: string;
};

/** Accessible tabs (WAI-ARIA): arrow keys, Home/End, roving tabindex. */
export function ServiceTabs({ items }: { items: TabItem[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const n = items.length;

  const select = (i: number, focus = false) => {
    setActive(i);
    if (focus) refs.current[i]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    if (e.key === "ArrowRight") { e.preventDefault(); select((i + 1) % n, true); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); select((i + n - 1) % n, true); }
    else if (e.key === "Home") { e.preventDefault(); select(0, true); }
    else if (e.key === "End") { e.preventDefault(); select(n - 1, true); }
  };

  return (
    <>
      <div className="tabs-wrap rv">
        <div className="tabs cut" role="tablist" aria-label="Ways to work with us">
          {items.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => { refs.current[i] = el; }}
              className="tab cut"
              role="tab"
              type="button"
              id={`t-${t.id}`}
              aria-selected={active === i}
              aria-controls={`p-${t.id}`}
              tabIndex={active === i ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
      {items.map((t, i) => (
        <div
          key={t.id}
          className={`panel cut${i === 0 ? " rv" : ""}`}
          role="tabpanel"
          id={`p-${t.id}`}
          aria-labelledby={`t-${t.id}`}
          hidden={active !== i}
        >
          <span className="tagx">{t.tag}</span>
          <div>
            <h3>{t.title}</h3>
            <p>{t.pitch}</p>
            <ul>
              {t.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <div className="row">
              <Link className="btn btn-grad cut" href={t.href}>
                {t.cta} <span className="arr">→</span>
              </Link>
              <span className="price">
                From<b>{t.price.replace(/^from\s+/i, "")}</b>
              </span>
            </div>
          </div>
          <div className="shot cut">
            <Image className="cut" src={t.image} alt={t.alt} width={1280} height={880} sizes="(max-width: 1024px) 90vw, 560px" />
          </div>
        </div>
      ))}
    </>
  );
}
