/**
 * Services. Definitions merge the WordPress service pages (5) with the
 * stronger copy from the sigma draft (6, adds SEO & performance).
 * Search-intent targets per content-ia-research.md.
 */

export type Service = {
  slug: string;
  name: string;
  /** One-line outcome, used on index rows and cards. */
  outcome: string;
  description: string;
  includes: string[];
  stack: string[];
  /** Starting price shown on the index (CONFIRM with client before launch). */
  priceFrom: string;
  timeline: string;
  /** Representative client work image for the index hover preview. */
  image: string;
  /** Matching case-study slug in work.ts. */
  caseStudy?: string;
  /** Matching client-story slug in testimonials.ts. */
  story?: string;
  seo: { title: string; description: string; intent: string };
};

export const services: Service[] = [
  {
    slug: "website-development",
    name: "Website development",
    priceFrom: "$500+",
    timeline: "3–5 weeks",
    image: "/images/work/arlington-auto-care.webp",
    outcome: "A site that sends enquiries, not a brochure that sits there.",
    description:
      "Marketing sites built on Next.js, WordPress or Shopify, whichever your team can actually maintain after we leave. Fast, indexable, and editable without a developer. Every build ships with technical SEO, analytics and a walkthrough so your team can update it.",
    includes: [
      "Custom design, no theme with your logo pasted on",
      "CMS editing with a recorded walkthrough",
      "Technical SEO, schema and analytics wired in",
      "Core Web Vitals budget enforced before launch",
    ],
    stack: ["Next.js", "WordPress", "Shopify", "Webflow"],
    caseStudy: "arlington-auto-care",
    story: "waleed-amir",
    seo: {
      title: "Website Development Agency | OctanSoft",
      description:
        "OctanSoft builds fast, SEO-ready marketing websites on Next.js, WordPress and Shopify. Fixed price in writing, staging link from day one, launch in about four weeks.",
      intent: "website development agency",
    },
  },
  {
    slug: "custom-web-apps",
    name: "Custom web apps",
    priceFrom: "$7,500",
    timeline: "6–10 weeks",
    image: "/images/work/callvix.webp",
    outcome: "Dashboards and portals shaped around how your business already runs.",
    description:
      "Dashboards, portals, CRMs and internal tools built around your exact workflow, not around a template someone else wrote. Secure architecture, clean APIs, and an admin your team will actually open.",
    includes: [
      "Role-based access and audit trails",
      "API and third-party integrations",
      "Admin panel your team can run without us",
      "Staging URL and weekly demos throughout",
    ],
    stack: ["React", "Node.js", "Postgres", "REST / GraphQL"],
    story: "dj-tee",
    seo: {
      title: "Custom Web App Development | OctanSoft",
      description:
        "Custom dashboards, portals and internal tools from OctanSoft. Built around your workflow with secure architecture, integrations and a named project manager.",
      intent: "custom web application development",
    },
  },
  {
    slug: "saas-mvp-development",
    name: "SaaS & MVP development",
    priceFrom: "$7,500",
    timeline: "8–12 weeks",
    image: "/images/work/odeeo.webp",
    outcome: "The smallest version worth charging for, shipped in one quarter.",
    description:
      "We scope the smallest version worth charging for, build auth, billing and a dashboard people can read, and leave a codebase a future team can pick up. Built to validate fast and survive the rewrite that follows success.",
    includes: [
      "Discovery and fixed-price scope in week one",
      "Auth, subscriptions and Stripe billing",
      "Admin and analytics from day one",
      "Handover docs and a code walkthrough",
    ],
    stack: ["Next.js", "Stripe", "Postgres", "Auth"],
    caseStudy: "gobi-overland",
    seo: {
      title: "SaaS MVP Development | OctanSoft",
      description:
        "OctanSoft builds SaaS MVPs with auth, billing and dashboards in two to four months. Fixed price before work starts, weekly demos, code you own from the first commit.",
      intent: "SaaS MVP development",
    },
  },
  {
    slug: "branding-identity",
    name: "Branding & identity",
    priceFrom: "Fixed quote",
    timeline: "2–4 weeks",
    image: "/images/work/osobniasistent.webp",
    outcome: "An identity system your next designer can pick up without guessing.",
    description:
      "Logo, type, colour and the rules that hold them together, delivered as a system: guidelines, asset library and templates. Built to survive contact with real marketing, not just a launch-day mockup.",
    includes: [
      "Logo suite and identity system",
      "Brand guidelines your team can follow",
      "Marketing collateral templates",
      "Social and deck templates included",
    ],
    stack: ["Identity", "Guidelines", "Assets"],
    story: "lemar",
    seo: {
      title: "Branding & Identity Design | OctanSoft",
      description:
        "Brand identities from OctanSoft: logo, type, colour and guidelines delivered as a usable system, with templates for social, decks and marketing collateral.",
      intent: "branding agency",
    },
  },
  {
    slug: "white-label-development",
    name: "White label development",
    priceFrom: "Book a call",
    timeline: "Starts in days",
    image: "/images/work/ironclad-cases.webp",
    outcome: "Your agency's silent build team, under your brand.",
    description:
      "We work in your tools, join your Slack, and stay off the client call unless you want us there. Your clients see your brand. You get senior build capacity without hiring. NDA signed before anything is shared.",
    includes: [
      "Dedicated developer days each month",
      "Your brand, your tools, your client relationship",
      "NDA and clean IP transfer",
      "Scale up or pause with 30 days' notice",
    ],
    stack: ["Retainer", "NDA", "On demand"],
    story: "joshua-kretzschmar",
    seo: {
      title: "White Label Development Partner | OctanSoft",
      description:
        "White label web development for agencies: OctanSoft builds under your brand, in your tools, under NDA. Dedicated capacity that scales up or pauses with 30 days' notice.",
      intent: "white label development partner",
    },
  },
  {
    slug: "seo-performance",
    name: "SEO & performance",
    priceFrom: "Scoped audit",
    timeline: "2 weeks",
    image: "/images/work/summerland-pools.webp",
    outcome: "The unglamorous work that decides whether anyone sees the site.",
    description:
      "Technical SEO, Core Web Vitals and site speed. Audits with a fix list ranked by impact, then the fixes themselves: crawlability, schema, image and script weight, and the templates that generate your pages.",
    includes: [
      "Technical audit with ranked fix list",
      "Core Web Vitals remediation",
      "Schema and metadata systems",
      "Before/after measurement, in writing",
    ],
    stack: ["Core Web Vitals", "Schema", "Audits"],
    seo: {
      title: "Technical SEO & Performance | OctanSoft",
      description:
        "Technical SEO and Core Web Vitals fixes from OctanSoft. Audits ranked by impact, schema systems, and measured before/after results.",
      intent: "technical SEO services",
    },
  },
];

export const process = [
  {
    stage: "Discovery",
    when: "Week 1",
    detail:
      "We pull the problem apart: who buys, what blocks them, what the current site gets wrong. You leave with a written scope and a fixed price.",
  },
  {
    stage: "Design",
    when: "Weeks 1–2",
    detail:
      "Structure before surface. Wireframes, then full design in your brand, reviewed live on a call rather than mailed as a PDF.",
  },
  {
    stage: "Build",
    when: "Weeks 2–4 for sites, months for products",
    detail:
      "Built in the open on a staging URL you can open any day. Weekly demo, written changelog, nothing saved up for a big reveal.",
  },
  {
    stage: "Optimise",
    when: "After launch",
    detail:
      "Analytics, Core Web Vitals and a 30-day fix window. Plus a walkthrough so your team can edit the thing without us.",
  },
] as const;

export const faqs = [
  {
    q: "How much does a project cost?",
    a: "It depends on scope, and we tell you the number before anyone starts. You get a written scope with a fixed price, invoiced against milestones. No hourly surprises.",
  },
  {
    q: "How long does it take?",
    a: "A marketing site is usually four weeks from kickoff. A web app or MVP is two to four months depending on scope. You get a dated plan at the end of discovery, and we tell you the same day if anything slips.",
  },
  {
    q: "Who owns the code and designs?",
    a: "You do, from the first commit. The repository is created in your account or transferred at handover, along with design files and any accounts we set up on your behalf.",
  },
  {
    q: "Will you sign an NDA?",
    a: "Yes. Everyone on the team signs an NDA, and we will sign yours before the first call if you prefer. We do not publish work from clients who would rather we did not.",
  },
  {
    q: "How do we stay in touch during the build?",
    a: "A shared Slack or WhatsApp channel, a weekly demo call, and a staging URL you can open any time. One named project manager answers you, not a rotating inbox.",
  },
  {
    q: "Do you work white label for agencies?",
    a: "Often. We run white label retainers where we build under your brand, in your tools, and stay off the client calls unless you want us there.",
  },
] as const;
