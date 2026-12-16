import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { caseStudies } from "@/content/work";

// Static export: sitemap is generated at build time from content collections.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const core = [
    { path: "/", priority: 1.0 },
    { path: "/work/", priority: 0.9 },
    { path: "/services/", priority: 0.9 },
    { path: "/client-stories/", priority: 0.9 },
    { path: "/pricing/", priority: 0.8 },
    { path: "/process/", priority: 0.7 },
    { path: "/about/", priority: 0.7 },
    { path: "/contact/", priority: 0.8 },
    { path: "/insights/", priority: 0.6 },
    { path: "/team/", priority: 0.5 },
    { path: "/careers/", priority: 0.4 },
    { path: "/privacy/", priority: 0.3 },
    { path: "/terms/", priority: 0.3 },
  ];
  return [
    ...core.map((c) => ({
      url: `${site.url}${c.path}`,
      lastModified: now,
      priority: c.priority,
    })),
    ...services.map((s) => ({
      url: `${site.url}/services/${s.slug}/`,
      lastModified: now,
      priority: 0.85,
    })),
    ...caseStudies.map((c) => ({
      url: `${site.url}/work/${c.slug}/`,
      lastModified: now,
      priority: 0.8,
    })),
  ];
}
