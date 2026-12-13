/**
 * Client stories — single source of truth for the video-testimonials wall.
 *
 * SWAP-READY BY DESIGN: to publish a real client film, fill in `video`
 * (and `poster`, `captions`, `transcript`) on that entry. No component
 * changes needed. Entries without `video` render as honest written-review
 * tiles with a designed poster treatment — never as fake video thumbnails.
 *
 * Client films (supplied by the user 2026-12-13, 9:16, captions burned in):
 * - Mondar Chaudhary, Founder, Plethora Farms (website + SEO).
 * - Juan Rodriguez, Founder, Precision Vector Solutions.
 * - Tyrell (UK), The DJ Hub platform, built from scratch.
 * - A website client whose film labels him "Verified Client"; his name
 *   to be confirmed by the user before it is published here.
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
    slug: "mondar-chaudhary",
    name: "Mondar Chaudhary",
    company: "Plethora Farms",
    role: "Founder",
    service: "website-development",
    rating: 5,
    quote:
      "We used OctanSoft for developing our website and ensuring our SEO is in place. Huzaifah and his team are fantastic. I would definitely recommend them to any new business or existing business trying to implement a digital solution. Definitely the guys to work with.",
    pullQuote: "Huzaifah and his team are fantastic. Definitely the guys to work with.",
    source: "Client film",
    video: {
      src: "/videos/mondar-chaudhary.mp4",
      kind: "file",
      poster: "/images/films/mondar-chaudhary.webp",
      transcript:
        "Hi, I am Mondar Chaudhary, the founder of Plethora Farms. We used OctanSoft for developing our website and ensuring our SEO is in place. Huzaifah and his team are fantastic. I would definitely recommend them to any new business or existing business trying to implement a digital solution. Definitely the guys to work with.",
      uploadDate: "2026-12-13",
      durationSeconds: 31,
    },
  },
  {
    slug: "juan-rodriguez",
    name: "Juan Rodriguez",
    company: "Precision Vector Solutions",
    role: "Founder",
    service: "custom-web-apps",
    rating: 5,
    quote:
      "I've been working with OctanSoft over the past few months on projects, and I've really appreciated their cooperativeness, their responsiveness, and their willingness to work through the details. Understanding our requirements and listening to feedback really matters to me. It's been a positive working relationship and I look forward to future projects together.",
    pullQuote:
      "Understanding our requirements and listening to feedback really matters to me.",
    source: "Client film",
    video: {
      src: "/videos/juan-rodriguez.mp4",
      kind: "file",
      poster: "/images/films/juan-rodriguez.webp",
      transcript:
        "Hi, I'm Juan Rodriguez, the founder of Precision Vector Solutions. I've been working with OctanSoft over the past few months on projects, and I've really appreciated their cooperativeness, their responsiveness, and their willingness to work through the details. Precision Vector Solutions is a technical business, so understanding our requirements and listening to feedback really matters to me. So it's been a positive working relationship and I look forward to future projects together. Thank you to OctanSoft, the team, for your support.",
      uploadDate: "2026-12-13",
      durationSeconds: 47,
    },
  },
  {
    slug: "tyrell",
    name: "Tyrell",
    company: "The DJ Hub",
    country: "UK",
    role: "Founder",
    service: "custom-web-apps",
    rating: 5,
    quote:
      "I've been working with OctanSoft now for over a year and a half. They've built my website called the DJ Hub, the first ever DJ platform. The team is actually outstanding. They've built the website from scratch, all the way up to the top, built end to end, from the coding to the database. If you're thinking to get any work done, definitely go to OctanSoft, because they build amazing websites.",
    pullQuote: "Built end to end — from the coding to the database.",
    source: "Client film",
    video: {
      src: "/videos/tyrell.mp4",
      kind: "file",
      poster: "/images/films/tyrell.webp",
      transcript:
        "Hi guys, my name is Tyrell, I'm from the UK. I've been working with OctanSoft now for over a year and a half. They've built my website called the DJ Hub, the first ever DJ platform. The team is actually outstanding. They've built the website from scratch, all the way up to the top, built end to end, from the coding to the database. Yeah, I like to give a big shout out to the team, and if you're thinking to get any work done, definitely go to OctanSoft for your work, because they build amazing websites.",
      uploadDate: "2026-12-13",
      durationSeconds: 36,
    },
  },
  {
    slug: "verified-client",
    name: "Verified client",
    role: "Website project",
    service: "website-development",
    rating: 5,
    quote:
      "Thank you so much OctanSoft for building this website for me. I'm really satisfied with the service. The customer service has been amazing. Very responsive team, and they did an amazing job on my website. We're still in contact, and I recommend them. These guys are professionals, they know what they're doing, and they also have an excellent customer service.",
    pullQuote: "These guys are professionals. They know what they're doing.",
    source: "Client film",
    video: {
      src: "/videos/verified-client.mp4",
      kind: "file",
      poster: "/images/films/verified-client.webp",
      transcript:
        "Thank you so much OctanSoft for building this website for me. I'm really satisfied with the service. The customer service has been amazing. The experience has been amazing. Very responsive team. And they did an amazing job on my website. We're still in contact and yeah, I recommend them. These guys are professionals. They know what they're doing, and they also have an excellent customer service. Thank you very much.",
      uploadDate: "2026-12-13",
      durationSeconds: 36,
    },
  },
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

export const featuredStorySlug = "mondar-chaudhary";
