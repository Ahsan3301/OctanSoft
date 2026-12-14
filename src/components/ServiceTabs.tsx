"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";

export type ServiceTab = {
  slug: string;
  name: string;
  pitch: string;
  checks: string[];
  image: string;
};

/** Accessible tab switcher: roving tabindex, arrow/Home/End keys. */
export function ServiceTabs({ items }: { items: ServiceTab[] }) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const move = (next: number) => {
    const i = (next + items.length) % items.length;
    setActive(i);
    tabRefs.current[i]?.focus();
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      move(i + 1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      move(i - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      move(0);
    } else if (e.key === "End") {
      e.preventDefault();
      move(items.length - 1);
    }
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Services"
        className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-6"
      >
        {items.map((s, i) => {
          const on = i === active;
          return (
            <button
              key={s.slug}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`svc-tab-${s.slug}`}
              aria-selected={on}
              aria-controls={`svc-panel-${s.slug}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={`min-h-[64px] px-4 py-3 text-left text-[15px] font-semibold leading-snug transition-colors ${
                on ? "bg-primary text-base" : "bg-base-2 text-muted hover:bg-panel hover:text-text"
              }`}
            >
              {s.name}
            </button>
          );
        })}
      </div>

      {items.map((s, i) => (
        <div
          key={s.slug}
          role="tabpanel"
          id={`svc-panel-${s.slug}`}
          aria-labelledby={`svc-tab-${s.slug}`}
          hidden={i !== active}
          className="mt-6 grid items-center gap-8 rounded-2xl border border-line bg-base-2 p-6 sm:p-10 lg:grid-cols-2 lg:gap-14"
        >
          <div>
            <h3 className="font-display text-h2 text-text">{s.name}</h3>
            <p className="mt-4 max-w-md text-lead leading-relaxed text-muted">{s.pitch}</p>
            <ul className="mt-6 space-y-3">
              {s.checks.map((c) => (
                <li key={c} className="flex gap-3 text-[16px] leading-snug text-text">
                  <svg viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 shrink-0 text-cyan" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 10.5l4 4 8-9" />
                  </svg>
                  {c}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/services/${s.slug}/`} className="btn-primary rounded-lg px-6 py-3.5 text-base">
                See {s.name.toLowerCase()}
              </Link>
              <Link href="/contact/" className="btn-secondary rounded-lg px-6 py-3.5 text-base">
                Book a call
              </Link>
            </div>
          </div>
          <div className="overflow-hidden rounded-xl border border-line-2 bg-base">
            <Image
              src={s.image}
              alt={`Client work: ${s.name}`}
              width={1280}
              height={610}
              sizes="(max-width: 1024px) 100vw, 640px"
              className="aspect-[16/10] w-full object-cover object-top"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
