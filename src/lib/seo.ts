import type { Metadata } from "next";
import { site } from "@/content/site";

/** True on preview deploys (pages.dev / PR previews): keep them out of search.
 * Driven by NEXT_PUBLIC_SITE_ENV=preview (set in the Cloudflare Pages
 * project env vars until launch) or a non-main CF_PAGES_BRANCH. */
export const isPreview =
  process.env.NEXT_PUBLIC_SITE_ENV === "preview" ||
  (process.env.CF_PAGES_BRANCH !== undefined &&
    process.env.CF_PAGES_BRANCH !== "main");

export function pageMetadata({
  title,
  description,
  path,
  ogImage,
}: {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
}): Metadata {
  const url = `${site.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: isPreview
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: site.locale,
      type: "website",
      // Omit `images` entirely when unset: an explicit undefined key
      // suppresses the file-based opengraph-image routes.
      ...(ogImage ? { images: [{ url: ogImage }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  };
}

export const organizationSchema = {
  "@type": "ProfessionalService",
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  description: site.description,
  email: site.email,
  telephone: site.phones[0].label,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lahore",
    addressCountry: "PK",
  },
  sameAs: site.socials.map((s) => s.href),
  areaServed: ["US", "GB", "AE", "EU", "PK"],
  knowsAbout: [
    "Website development",
    "Custom web applications",
    "SaaS MVP development",
    "Branding and identity",
    "White label development",
    "Technical SEO",
  ],
};

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}

export function faqSchema(faqs: readonly { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceSchema(service: {
  name: string;
  description: string;
  slug: string;
}) {
  return {
    "@type": "Service",
    name: service.name,
    description: service.description,
    url: `${site.url}/services/${service.slug}/`,
    provider: { "@id": `${site.url}/#organization` },
    areaServed: ["US", "GB", "AE", "EU", "PK"],
  };
}

/** VideoObject only for stories with a real recording. Never fabricate. */
export function videoSchema(story: {
  name: string;
  pullQuote: string;
  slug: string;
  video: {
    poster: string;
    uploadDate: string;
    durationSeconds: number;
    transcript: string;
  };
}) {
  const m = Math.floor(story.video.durationSeconds / 60);
  const s = story.video.durationSeconds % 60;
  return {
    "@type": "VideoObject",
    name: `${story.name} on working with OctanSoft`,
    description: story.pullQuote,
    thumbnailUrl: `${site.url}${story.video.poster}`,
    uploadDate: story.video.uploadDate,
    duration: `PT${m}M${s}S`,
    transcript: story.video.transcript,
    url: `${site.url}/client-stories/#${story.slug}`,
  };
}
