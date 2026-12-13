/**
 * Client stories — single source of truth for the video-testimonials wall.
 *
 * SWAP-READY BY DESIGN: to publish a real client film, fill in `video`
 * (and `poster`, `captions`, `transcript`) on that entry. No component
 * changes needed. Entries without `video` render as honest written-review
 * tiles with a designed poster treatment — never as fake video thumbnails.
 *
 * Sources (audited 2026-12-12, corrected transcriptions from full-size
 * Google review screenshots in the WordPress media library):
 * - 6 real named 5-star Google reviews. Joshua Kretzschmar (Germany,
 *   agency client) is the featured story: the most detailed review and
 *   direct proof for agency/white-label buyers.
 * - The anonymous "Verified Client" reviews in the two rejected Vercel
 *   drafts are NOT used: rewritten between drafts, unattributable.
 */

export type ClientStory = {
  slug: string;
  name: string;
  company?: string;
  country?: string;
  role?: string;
  service:
    | "website-development"
    | "custom-web-apps"
    | "saas-mvp-development"
    | "branding-identity"
    | "white-label-development"
    | "seo-performance";
  rating: 5;
  quote: string;
  pullQuote: string;
  source: string;
  caseStudy?: string;
  video?: {
    src: string;
    kind: "file" | "youtube" | "vimeo";
    poster: string;
    captions?: string;
    transcript: string;
    uploadDate: string;
    durationSeconds: number;
  };
};

export const clientStories: ClientStory[] = [
  {
    slug: "joshua-kretzschmar",
    name: "Joshua Kretzschmar",
    country: "Germany",
    role: "Online marketing & digitalisation agency",
    service: "white-label-development",
    rating: 5,
    quote:
      "A truly outstanding agency! We are an online marketing and digitalisation agency based in Germany and approached Octansoft to create a new website for us. Communication was straightforward, transparent, and proactive. From the initial draft through the domain transfer, they supported us every step of the way",
    pullQuote:
      "Communication was straightforward, transparent, and proactive. They supported us every step of the way.",
    source: "Google review (5-star, Local Guide), Germany",
  },
  {
    slug: "lemar",
    name: "Lemar",
    service: "branding-identity",
    rating: 5,
    quote:
      "The team are exceptional! Rebranded my website weeks before the deadline. Communication was 10/10, they always updated me on what they were doing and even solved server issues that we were having difficulty with! Highly recommend the team",
    pullQuote: "Rebranded my website weeks before the deadline. Communication was 10/10.",
    source: "Google review (5-star)",
  },
  {
    slug: "dj-tee",
    name: "DJ Tee",
    service: "custom-web-apps",
    rating: 5,
    quote:
      "I've had a really positive experience working with OCTANSOFT on building my platform. From the start, both Fuad and Huzaifah have been professional, responsive, and committed to bringing my vision to life. Highly recommend OCTANSOFT to anyone looking for a reliable development team",
    pullQuote:
      "Both Fuad and Huzaifah have been professional, responsive, and committed to bringing my vision to life.",
    source: "Google review (5-star)",
  },
  {
    slug: "waleed-amir",
    name: "Waleed Amir",
    service: "website-development",
    rating: 5,
    quote:
      "Excellent service, very professional team, made my vision come true for my website. Will definitely use their services again",
    pullQuote: "Made my vision come true for my website.",
    source: "Google review (5-star)",
  },
  {
    slug: "ahmed-asim",
    name: "Ahmed Asim",
    service: "website-development",
    rating: 5,
    quote:
      "Highly recommended, really a professional work and a professional team. They are expert in their work. Will definitely use their services again",
    pullQuote: "Really professional work and a professional team.",
    source: "Google review (5-star)",
  },
  {
    slug: "hamza-javaid",
    name: "Hamza Javaid",
    service: "website-development",
    rating: 5,
    quote: "Excellent work experience with your thanks for providing our website on time",
    pullQuote: "Providing our website on time.",
    source: "Google review (5-star)",
  },
];

export const featuredStorySlug = "joshua-kretzschmar";
