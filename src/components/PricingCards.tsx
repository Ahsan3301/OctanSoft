"use client";

import Link from "next/link";
import { useState } from "react";
import { pricing } from "@/content/work";

const filters = [
  { id: "all", label: "Compare all" },
  { id: "Launch", label: "I need a website" },
  { id: "Build", label: "I need a product" },
  { id: "Partner", label: "I am an agency" },
] as const;

/** Pricing cards with a "what are you building" selector that lifts the matching plan. */
export function PricingCards() {
  const [active, setActive] = useState<string>("all");

  return (
    <div>
      <div className="ip-tabs cut" role="tablist" aria-label="What are you building?">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            role="tab"
            className="cut"
            aria-selected={active === f.id}
            onClick={() => setActive(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="ip-plans">
        {pricing.plans.map((plan) => {
          const selected = active === plan.tier;
          const dimmed = active !== "all" && !selected;
          const featured = "featured" in plan && plan.featured;
          return (
            <article
              key={plan.name}
              className={`ip-plan cut ${featured ? "feat" : ""} ${selected ? "sel" : ""} ${dimmed ? "dim" : ""}`}
            >
              <p className="nm">{plan.name}</p>
              <p className="pr">
                {plan.price}
                <small>{plan.unit}</small>
              </p>
              <p className="sm">{plan.summary}</p>
              <ul>
                {plan.includes.map((inc) => (
                  <li key={inc}>{inc}</li>
                ))}
              </ul>
              <Link href="/contact/" className={`btn cut ${featured ? "btn-grad" : "btn-signal"}`}>
                {plan.cta} <span className="arr">→</span>
              </Link>
            </article>
          );
        })}
      </div>
    </div>
  );
}
