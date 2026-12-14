"use client";

import Link from "next/link";
import { ParallaxLayer } from "./motion/primitives";
import { useState } from "react";
import { pricing } from "@/content/work";

const filters = [
  { id: "all", label: "Compare all" },
  { id: "Launch", label: "I need a website" },
  { id: "Build", label: "I need a product" },
  { id: "Partner", label: "I am an agency" },
] as const;

/**
 * Pricing cards with a "what are you building" selector that brings the
 * matching plan forward. Featured plan stays navy; selection adds a
 * cobalt ring and lifts the card.
 */
export function PricingCards() {
  const [active, setActive] = useState<string>("all");

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="What are you building?">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={active === f.id}
            onClick={() => setActive(f.id)}
            className={`oct-cut-sm px-4 py-2.5 font-condensed text-sm font-bold uppercase tracking-wide transition ${
              active === f.id
                ? "btn-gold"
                : "border border-line text-ink hover:bg-paper-2"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
        {pricing.plans.map((plan) => {
          const selected = active === plan.tier;
          const dimmed = active !== "all" && !selected;
          return (
            <article
              key={plan.name}
              className={`oct-cut relative flex flex-col p-7 transition-all duration-300 sm:p-8 ${
                ("featured" in plan && plan.featured)
                  ? "grain aurora-dark text-cream"
                  : "bg-white text-coal ring-1 ring-lavender-mid"
              } ${selected ? "ring-2 ring-gold lg:-translate-y-2" : ""} ${dimmed ? "opacity-55" : ""}`}
            >
              {("featured" in plan && plan.featured) ? (
                <ParallaxLayer className="pointer-events-none absolute inset-0" distance={-10}><span className="contour-field absolute inset-0 opacity-40" /></ParallaxLayer>
              ) : null}
              <p className="relative">
                <span className={`index-word oct-cut-sm inline-flex px-3 py-1.5 text-sm ${("featured" in plan && plan.featured) ? "chip-gold" : "chip-ink"}`}>
                  {plan.name}
                </span>
              </p>
              <p className="relative mt-4 font-display text-5xl font-bold">
                {plan.price}
                <span className={`ml-1 text-lg font-medium ${("featured" in plan && plan.featured) ? "text-cream/60" : "text-slate"}`}>
                  {plan.unit}
                </span>
              </p>
              <p className={`relative mt-3 text-[16px] leading-relaxed ${("featured" in plan && plan.featured) ? "text-cream/75" : "text-slate"}`}>
                {plan.summary}
              </p>
              <ul className="relative mt-6 flex-1 space-y-2.5">
                {plan.includes.map((inc) => (
                  <li key={inc} className={`flex gap-2.5 text-[15px] leading-relaxed ${("featured" in plan && plan.featured) ? "text-cream/85" : "text-slate"}`}>
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                    {inc}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact/"
                className={`oct-cut-sm relative mt-8 block px-5 py-3.5 text-center font-condensed text-base font-bold uppercase tracking-wide transition-transform hover:-translate-y-px ${
                  ("featured" in plan && plan.featured) ? "btn-gold" : "bg-ink text-cream"
                }`}
              >
                {plan.cta}
              </Link>
            </article>
          );
        })}
      </div>
    </div>
  );
}
