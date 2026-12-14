"use client";

import { useMemo, useState } from "react";
import { FilmFacade } from "@/components/FilmFacade";
import type { ClientStory } from "@/content/testimonials";
import { services } from "@/content/services";

export function StoriesWall({ stories }: { stories: ClientStory[] }) {
  const present = useMemo(() => {
    const slugs = new Set(stories.map((s) => s.service));
    return services.filter((s) => slugs.has(s.slug as ClientStory["service"]));
  }, [stories]);
  const [filter, setFilter] = useState<string>("all");
  const shown = filter === "all" ? stories : stories.filter((s) => s.service === filter);
  const btn = (on: boolean) =>
    `rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
      on ? "bg-primary text-base" : "border border-line-2 text-text hover:border-primary"
    }`;

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter stories by service">
        <button type="button" onClick={() => setFilter("all")} aria-pressed={filter === "all"} className={btn(filter === "all")}>
          All stories ({stories.length})
        </button>
        {present.map((s) => (
          <button
            key={s.slug}
            type="button"
            onClick={() => setFilter(s.slug)}
            aria-pressed={filter === s.slug}
            className={btn(filter === s.slug)}
          >
            {s.name} ({stories.filter((x) => x.service === s.slug).length})
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm text-muted" aria-live="polite">
        Showing {shown.length} of {stories.length} stories
      </p>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((s) => (
          <div key={s.slug} id={s.slug}>
            <FilmFacade story={s} />
          </div>
        ))}
      </div>
    </div>
  );
}
