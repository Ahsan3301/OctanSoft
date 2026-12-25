/**
 * Work — real client projects audited 2026-12-12.
 *
 * Raw material: 12 client homepage screenshots + live client URLs from
 * the WordPress portfolio archive. WordPress portfolio pages themselves
 * are empty shells with no metrics, so case studies below tell the
 * verifiable story (client, sector, what was built, what's live) and
 * invent no numbers. Results metrics get added only when the client
 * confirms them.
 */

export type Project = {
  slug: string;
  name: string;
  sector: string;
  category: string;
  service: string;
  /** Absent when the client site is no longer live (e.g. Forkis — domain parked). */
  liveUrl?: string;
  image: string;
  /** Full-page capture used by the scrolling live preview, when available. */
  imageFull?: string;
  summary: string;
  featured?: boolean;
  /** Full-length desktop and mobile captures for the device mockups. */
  shots?: { d: string; m?: string };
  /** Large custom builds (platforms, booking, dashboards): led with across the site. */
  custom?: boolean;
};

export const projects: Project[] = [
  {
    slug: "arlington-auto-care",
    name: "Arlington Auto Care",
    sector: "Automotive services, Texas",
    category: "Business website + booking",
    service: "website-development",
    liveUrl: "https://arlingtonautocaretx.com/",
    image: "/images/work/arlington-auto-care.webp",
    imageFull: "/images/work-full/arlington-auto-care.webp",
    summary:
      "Auto repair site for Arlington, TX built around two actions: call, or book an appointment. Services, financing and contact stay one tap away on every screen.",
    featured: true,
  },
  {
    slug: "ironclad-cases",
    name: "Ironclad Cases",
    sector: "Industrial protective cases",
    category: "E-commerce website",
    service: "website-development",
    liveUrl: "https://ironcladcases.com/",
    image: "/images/work/ironclad-cases.webp",
    imageFull: "/images/work-full/ironclad-cases.webp",
    summary:
      "Custom protective cases and precision foam inserts for medical, aerospace, industrial and defense equipment, with quote requests routed by use case.",
    featured: true,
  },
  {
    slug: "gobi-overland",
    name: "Gobi Overland",
    sector: "Expedition travel platform",
    category: "Platform website",
    service: "saas-mvp-development",
    liveUrl: "https://gobi-overland.com/",
    image: "/images/work/gobi-overland.webp",
    imageFull: "/images/work-full/gobi-overland.webp",
    summary:
      "The Global Expedition Vehicle Network: a platform connecting expedition operators, overland hubs and explorers, with operator onboarding and app access.",
    featured: true,
  },
  {
    slug: "summerland-pools",
    name: "Summerland Pools",
    sector: "Pool construction, Florida",
    category: "Website development",
    service: "website-development",
    liveUrl: "https://summerlandpools.net/",
    image: "/images/work/summerland-pools.webp",
    imageFull: "/images/work-full/summerland-pools.webp",
    summary:
      "Pool building and remodel site for Delray Beach, Florida, with a free-quote funnel. The client displays a 4.8-star rating from 49 reviews on their own site.",
    featured: true,
  },
  {
    slug: "eaglesight-foundations",
    name: "Eagle Sight Foundations",
    sector: "Manufactured-home services, North Florida",
    category: "Business website",
    service: "website-development",
    liveUrl: "https://eaglesightfoundations.com/",
    image: "/images/work/eaglesight-foundations.webp",
    imageFull: "/images/work-full/eaglesight-foundations.webp",
    summary:
      "Mobile home installation and transportation in North Florida. Licensed, local, and built around a single quote request.",
  },
  {
    slug: "one-click-bookkeeping",
    name: "One Click Bookkeeping",
    sector: "Accounting & bookkeeping",
    category: "Business website",
    service: "website-development",
    liveUrl: "https://oneclickbookkeping.com/",
    image: "/images/work/one-click-bookkeeping.webp",
    imageFull: "/images/work-full/one-click-bookkeeping.webp",
    summary:
      "Bookkeeping service site with one promise on the homepage: clean books, peace of mind. Services and onboarding kept deliberately simple.",
  },
  {
    slug: "osobniasistent",
    name: "Osobniasistent",
    sector: "Executive concierge, Czech Republic",
    category: "Brand identity",
    service: "branding-identity",
    liveUrl: "https://www.osobniasistent.com/",
    image: "/images/work/osobniasistent.webp",
    imageFull: "/images/work-full/osobniasistent.webp",
    summary:
      "Brand identity for a Czech concierge service for managers: discreet driver and assistant services, presented with restraint.",
  },
  {
    slug: "camille-cares",
    name: "Camille Comfort Care",
    sector: "Supportive housing & care, US",
    category: "Brand identity",
    service: "branding-identity",
    liveUrl: "https://camillecares.org/",
    image: "/images/work/camille-cares.webp",
    imageFull: "/images/work-full/camille-cares.webp",
    summary:
      "Identity and site for non-medical supportive living for adults transitioning from hospitals, treatment or homelessness.",
  },
  {
    slug: "odeeo",
    name: "Odeeo",
    sector: "In-game audio advertising",
    category: "Website design",
    service: "website-development",
    liveUrl: "https://odeeo.io/",
    image: "/images/work/odeeo.webp",
    imageFull: "/images/work-full/odeeo.webp",
    summary: "Website design for an in-game audio advertising platform.",
  },
  {
    slug: "callvix",
    name: "Callvix",
    sector: "Pest-control answering service",
    category: "Business website",
    service: "custom-web-apps",
    liveUrl: "https://callvix.com/",
    image: "/images/work/callvix.webp",
    imageFull: "/images/work-full/callvix.webp",
    summary:
      "Answering service for pest-control companies, sold on speed: booked in 90 seconds.",
  },
  {
    slug: "forkis",
    name: "Forkis",
    sector: "ERP talent staffing",
    category: "Business website",
    service: "website-development",
    // forkis.com is parked for sale (checked 2026-12-13); keep the project
    // in the portfolio without a live link.
    image: "/images/work/forkis.webp",
    summary: "Staffing site for ERP talent, built for fast candidate and client intake.",
  },
  {
    slug: "allexir-365-health",
    name: "Allexir 365 Health",
    sector: "Beauty & biotech",
    category: "Business website",
    service: "website-development",
    liveUrl: "https://allexir365health.com/",
    image: "/images/work/allexir-365-health.webp",
    imageFull: "/images/work-full/allexir-365-health.webp",
    summary: "Advanced beauty science brand site for a health and biotech product line.",
  },
  {
    slug: "djhub-network",
    name: "DJ Hub Network",
    sector: "Music talent platform, UK",
    category: "Platform + profiles",
    service: "saas-mvp-development",
    liveUrl: "https://djhubnetwork.co.uk/",
    image: "/images/work/djhub-network.webp",
    summary:
      "A UK platform where professional DJs showcase their sound, take direct booking enquiries and manage their career, with no commission on bookings.",
    featured: true,
  },
  {
    slug: "plethora-farms",
    name: "Plethora Farms",
    sector: "Food infrastructure, Canada",
    category: "Brand website",
    service: "website-development",
    liveUrl: "https://plethorafarms.com/",
    image: "/images/work/plethora-farms.webp",
    summary:
      "Site for Canada's first hub-and-spoke food infrastructure: a central vertical farm in Calgary feeding growing units inside the kitchens that serve the food.",
    featured: true,
  },
  {
    slug: "pvs-consult",
    name: "Precision Vector Solutions",
    sector: "Food-safety assurance, GCC",
    category: "Consultancy website",
    service: "website-development",
    liveUrl: "https://pvsconsult.com/",
    image: "/images/work/pvs-consult.webp",
    summary:
      "Independent pest-management assurance for GCC food, flour and protein operations, with a maturity-model dashboard that explains the audit before the first call.",
    featured: true,
  },
  {
    slug: "casameza",
    name: "Casameza",
    sector: "Production sets, Montreal",
    category: "Booking + collections",
    service: "website-development",
    liveUrl: "https://casamezamtl.com/",
    image: "/images/work/casameza.webp",
    summary:
      "\"The museum of possibilities\": ready-made film and photo sets with character, bookable by creators, plus production design and memberships.",
    featured: true,
  },
  {
    slug: "atlas-fireplace",
    name: "Atlas Fireplaces",
    sector: "Home services, Michigan",
    category: "Business website",
    service: "website-development",
    liveUrl: "https://atlasfireplace.com/",
    image: "/images/work/atlas-fireplace.webp",
    summary:
      "Gas fireplace repair, installation and maintenance for homeowners across Macomb and Oakland Counties, with service booking from the first screen.",
  },
  {
    slug: "lpb-chauffeurs",
    name: "LPB Chauffeurs",
    sector: "Luxury chauffeur service, London",
    category: "Business website",
    service: "website-development",
    liveUrl: "https://lpbchauffeurs.com/",
    image: "/images/work/lpb-chauffeurs.webp",
    summary:
      "A luxury chauffeur service in London: airport transfers, weddings and corporate travel, with call and WhatsApp booking one tap away.",
  },
];

/** Site is offline, so only its desktop still survives. */
const desktopOnly = ["forkis"];

/** Projects with full desktop + mobile captures (scripts/optimize-shots.mjs). */
const captured = [
  "djhub-network", "plethora-farms", "casameza", "pvs-consult", "gobi-overland", "odeeo", "osobniasistent",
  "one-click-bookkeeping", "arlington-auto-care", "eaglesight-foundations", "allexir-365-health",
  "summerland-pools", "camille-cares", "atlas-fireplace", "lpb-chauffeurs", "ironclad-cases", "callvix", "forkis",
];

/** The big custom builds. */
const customBuilds = ["djhub-network", "gobi-overland", "casameza", "pvs-consult", "plethora-farms"];
for (const p of projects) if (customBuilds.includes(p.slug)) p.custom = true;
for (const p of projects) {
  if (captured.includes(p.slug))
    p.shots = { d: `/images/v5/dev/${p.slug}-d.webp`, m: desktopOnly.includes(p.slug) ? undefined : `/images/v5/dev/${p.slug}-m.webp` };
}

/** The showcase: the most distinctive builds, in display order. */
export const showcase = [
  "djhub-network", "gobi-overland", "casameza", "pvs-consult", "plethora-farms", "odeeo",
  "lpb-chauffeurs", "atlas-fireplace", "osobniasistent", "one-click-bookkeeping", "arlington-auto-care",
  "eaglesight-foundations", "allexir-365-health",
];

// Lists across the site lead with the showcase order.
const rank = (slug: string) => { const i = showcase.indexOf(slug); return i < 0 ? 99 : i; };
projects.sort((a, b) => rank(a.slug) - rank(b.slug));

export type CaseStudy = {
  slug: string;
  project: string;
  sector: string;
  title: string;
  problem: string;
  approach: string[];
  outcome: string;
  stack: string[];
  service: string;
  story?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "arlington-auto-care",
    project: "arlington-auto-care",
    sector: "Automotive",
    title: "A repair shop site built around the booking button",
    problem:
      "Arlington Auto Care sells trust and convenience in Arlington, TX. Drivers comparing repair shops decide in seconds, usually on a phone, usually with a car already misbehaving. A site that buries the phone number loses the job to the next listing.",
    approach: [
      "Two actions dominate every screen: call (817) 461-1404, or book an appointment. Nothing competes with them.",
      "Services and financing get their own paths, because repair cost is the objection that stops bookings.",
      "Dark, workshop-grade visual identity with amber actions, matching the trade instead of looking like a dentist's website.",
    ],
    outcome:
      "A live site where routine maintenance and major repairs are sold on experienced technicians, honest workmanship and dependable service, with booking always in reach.",
    stack: ["Business website", "Online booking", "Local SEO structure"],
    service: "website-development",
  },
  {
    slug: "ironclad-cases",
    project: "ironclad-cases",
    sector: "Industrial e-commerce",
    title: "Protective cases for equipment that cannot break",
    problem:
      "Ironclad Cases sells custom protective cases and precision foam inserts to medical, aerospace, industrial, defense and AV buyers. Those buyers do not impulse-buy. They spec, compare, and request quotes, and the site has to survive technical scrutiny.",
    approach: [
      "Catalogue organised by industry and use case, so an aerospace buyer and a medical buyer each land on relevant proof.",
      "Quote requests routed with context, so enquiries arrive with the equipment details the sales team needs.",
      "Product imagery leads; copy stays technical and specific.",
    ],
    outcome:
      "An e-commerce presence built for considered, high-value purchases rather than cart volume.",
    stack: ["E-commerce", "Quote funnel", "Product catalogue"],
    service: "website-development",
  },
  {
    slug: "gobi-overland",
    project: "gobi-overland",
    sector: "Platform",
    title: "A network for expedition vehicles, hubs and explorers",
    problem:
      "Gobi Overland is building the Global Expedition Vehicle Network: expedition operators, overland hubs and explorers in one platform. A network product has to sell three audiences at once without confusing any of them.",
    approach: [
      "Hubs and Operators get separate entry paths with their own value propositions.",
      "App login and platform access surfaced early, so the site works as a product front door, not just marketing.",
      "Launch messaging kept honest while the platform rolls out.",
    ],
    outcome:
      "A platform site that recruits operators and hubs while explorers discover the network.",
    stack: ["Platform website", "Operator onboarding", "App access"],
    service: "saas-mvp-development",
  },
  {
    slug: "summerland-pools",
    project: "summerland-pools",
    sector: "Home services",
    title: "Pool builds sold on proof and a free quote",
    problem:
      "Summerland Pools builds and remodels pools in Delray Beach, Florida. Pool projects are five-figure decisions. Homeowners shortlist on trust signals, then ask for quotes.",
    approach: [
      "Free-quote form as the primary conversion path, reachable from every service section.",
      "Review proof displayed prominently: the client shows 4.8 stars from 49 ratings on their site.",
      "Project imagery carries the selling; copy stays local and specific to Delray Beach.",
    ],
    outcome:
      "A lead-generation site where every section ends at the same place: a quote request.",
    stack: ["Website development", "Quote funnel", "Local SEO structure"],
    service: "website-development",
  },
  {
    slug: "forkis",
    project: "forkis",
    sector: "ERP talent staffing",
    title: "Two doors into an ERP staffing firm",
    problem:
      "Fokis staffs ERP talent: companies hiring specialists, and specialists looking for their next contract. A staffing site has to serve both audiences without making either queue behind the other — candidates want to apply in minutes, clients want proof the firm understands their stack.",
    approach: [
      "Two entry paths from the first screen: Apply Now for candidates, Get Started for hiring companies. Neither audience wades through the other's content.",
      "Services presented by staffing need, so a client scanning for a specific ERP skill lands on the relevant offer instead of a generic list.",
      "A calm, green identity that reads trustworthy in a market where staffing firms usually look interchangeable.",
    ],
    outcome:
      "A focused intake site for both sides of the staffing market. The engagement has since ended and the domain has lapsed, so this project is archived here as delivered work rather than a live site.",
    stack: ["Business website", "Candidate intake", "Client enquiry funnel"],
    service: "website-development",
  },
  {
    slug: "djhub-network",
    project: "djhub-network",
    sector: "Platforms",
    title: "A home base for the UK's working DJs",
    problem:
      "Professional DJs get booked through scattered DMs, agency cuts and link-in-bio pages. Venues and promoters have no single place to compare sound, availability and reputation.",
    approach: [
      "DJ profiles built around the mix player, genres and verified reviews, so a promoter hears the set before reading the bio.",
      "Direct booking enquiries with no commission, the platform's main promise, repeated at every decision point.",
      "A dark, club-lit interface with violet accents that feels like the scene it serves.",
    ],
    outcome: "A live platform where DJs create profiles, showcase mixes and take bookings directly from venues and promoters across the UK.",
    stack: ["Web platform", "User profiles", "Booking enquiries", "Media player"],
    service: "saas-mvp-development",
  },
  {
    slug: "plethora-farms",
    project: "plethora-farms",
    sector: "Food & agriculture",
    title: "Explaining a new kind of food supply chain in one scroll",
    problem:
      "Plethora Farms is building something without a ready-made category: a central vertical farm plus growing units placed inside commercial kitchens. Partners need to understand the model before they will take a call.",
    approach: [
      "The hub-and-spoke model is shown, not described: the farm, the kitchen unit and the link between them in the first screen.",
      "Separate paths for who it serves, food security and the technology, so investors, chefs and city partners each find their angle.",
      "Deep green palette and real farm photography instead of stock produce shots.",
    ],
    outcome: "A live site that walks partners from the idea to a booked call, with the model clear in the first screen.",
    stack: ["Brand website", "Partner enquiries", "Content structure"],
    service: "website-development",
  },
  {
    slug: "pvs-consult",
    project: "pvs-consult",
    sector: "Professional services",
    title: "Making a technical audit feel concrete before the first call",
    problem:
      "Precision Vector Solutions sells independent pest-management assurance to GCC food manufacturers. Buyers are quality and compliance leads who distrust vague consultancy pages.",
    approach: [
      "A management-summary panel in the hero shows the scoring model the audit produces, so the deliverable is visible up front.",
      "Copy written for compliance teams: contractor verification, audit readiness and BCE-led assessments.",
      "Editorial serif headings on deep navy with an amber action colour, calm and credible rather than salesy.",
    ],
    outcome: "A live site that presents the IPM maturity model and turns visits into assessment requests.",
    stack: ["Consultancy website", "Lead capture", "WhatsApp contact"],
    service: "website-development",
  },
  {
    slug: "casameza",
    project: "casameza",
    sector: "Creative studios",
    title: "Selling film sets as worlds, not square metres",
    problem:
      "Casameza rents ready-made sets in Montreal to content creators and productions. Competing studios list floor space; Casameza needed to sell atmosphere.",
    approach: [
      "Cinematic full-bleed hero and a collections grid where every set reads like a room you could walk into.",
      "Booking, collections, production design and memberships each get a clear path from the first screen.",
      "Bilingual English and French, with a burgundy and gold palette taken from the sets themselves.",
    ],
    outcome: "A live site where creators browse set collections and book their world online.",
    stack: ["Business website", "Online booking", "Bilingual EN/FR"],
    service: "website-development",
  },
];

export const clientWordmarks = [
  "Odeeo",
  "Ironclad Cases",
  "Eagle Sight Foundations",
  "One Click Bookkeeping",
  "Gobi Overland",
  "Callvix",
  "Camille Comfort Care",
  "Allexir 365 Health",
  "Summerland Pools",
  "Arlington Auto Care",
  "Osobniasistent",
] as const;

export const industries = [
  {
    name: "Automotive",
    detail:
      "Dealer and repair sites where the booking button and the phone number do the selling. Arlington Auto Care is live proof.",
  },
  {
    name: "Healthcare & care",
    detail:
      "Clinic, care and health-brand sites built with consent and data handling considered from day one. Camille Comfort Care and Allexir 365 Health ship with us.",
  },
  {
    name: "E-commerce & industrial",
    detail:
      "Catalogues and quote funnels for considered purchases, from protective cases to beauty science. Ironclad Cases is the reference build.",
  },
  {
    name: "Platforms & SaaS",
    detail:
      "Platforms with profiles, onboarding, bookings and app access. DJ Hub Network and Gobi Overland run on what we built.",
  },
  {
    name: "Home services",
    detail:
      "Quote-led local sites for trades that win on trust and response speed. Summerland Pools and Eagle Sight Foundations are live.",
  },
  {
    name: "Agencies (white label)",
    detail:
      "Silent build capacity for agencies that sell more than they can staff. A German digital agency's review on our client-stories page says it plainly.",
  },
] as const;

/** The live site that stands for each sector (white label has none by design). */
export const industryProof: Record<string, string> = {
  Automotive: "arlington-auto-care",
  "Healthcare & care": "camille-cares",
  "E-commerce & industrial": "ironclad-cases",
  "Platforms & SaaS": "djhub-network",
  "Home services": "summerland-pools",
};

/**
 * Pricing — figures from the client draft, presented as starting points.
 * Client confirmation pending (see confirmation list item 5).
 */
export const pricing = {
  plans: [
    {
      name: "Basic website",
      tier: "Launch",
      price: "$500+",
      unit: "/ starting from",
      summary: "For a business that needs a clean, fast site that brings in enquiries.",
      includes: [
        "Up to 6 pages, designed from scratch",
        "CMS so you can edit copy yourself",
        "Technical SEO and analytics",
        "4 weeks, 30-day fix window",
      ],
      cta: "Get a quote",
    },
    {
      name: "Product build",
      tier: "Build",
      price: "$7,500",
      unit: "/ from",
      summary: "Web apps, dashboards and SaaS MVPs with real users behind them.",
      includes: [
        "Discovery, scope and fixed price up front",
        "Auth, billing and admin included",
        "Staging URL and weekly demos",
        "Handover docs and a code walkthrough",
      ],
      cta: "Book a scoping call",
      featured: true,
    },
    {
      name: "White label retainer",
      tier: "Partner",
      price: "Let's talk",
      unit: "",
      summary: "For agencies that keep winning builds they cannot staff.",
      includes: [
        "Dedicated developer days each month",
        "We work in your Slack, under your brand",
        "NDA signed before anything is shared",
        "Scale up or pause with 30 days' notice",
      ],
      cta: "Book a call to discuss",
    },
  ],
} as const;
