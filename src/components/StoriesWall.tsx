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

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter stories by service">
        <button
          type="button"
          onClick={() => setFilter("all")}
          aria-pressed={filter === "all"}
          className={`oct-cut-sm px-4 py-2 text-sm font-semibold ${
            filter === "all" ? "bg-cream text-ink" : "border border-ink-line text-white hover:bg-ink-2"
          }`}
        >
          All stories ({stories.length})
        </button>
        {present.map((s) => {
          const count = stories.filter((x) => x.service === s.slug).length;
          return (
            <button
              key={s.slug}
              type="button"
              onClick={() => setFilter(s.slug)}
              aria-pressed={filter === s.slug}
              className={`oct-cut-sm px-4 py-2 text-sm font-semibold ${
                filter === s.slug ? "bg-cream text-ink" : "border border-ink-line text-white hover:bg-ink-2"
              }`}
            >
              {s.name} ({count})
            </button>
          );
        })}
      </div>
      <p className="mt-4 font-mono text-sm text-white/55" aria-live="polite">
        Showing {shown.length} of {stories.length} stories
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((s) => (
          <div key={s.slug} id={s.slug}>
            <FilmFacade story={s} />
          </div>
        ))}
      </div>
    </div>
  );
}
