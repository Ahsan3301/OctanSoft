/**
 * Team page data. To add a person: push { name, role, photo?, bio? }.
 * Photos go in public/images/team/<name>.webp, square, at least 600px.
 * Without a photo the card shows initials.
 */
export type Member = {
  name: string;
  role: string;
  /** One line on what they own on a project. */
  focus?: string;
  photo?: string;
  bio?: string;
  /** Placeholder until the real person, photo and title are supplied. */
  placeholder?: boolean;
};

/*
 * TODO(client): replace each placeholder with the real person:
 *   { name: "Full Name", role: "Their title", focus: "One line", photo: "/images/team/full-name.webp" }
 * and delete `placeholder: true`. Photos: portrait 4:5, at least 800x1000, plain or office background.
 */
export const members: Member[] = [
  {
    name: "Huzaifah Tajamul",
    role: "Founder",
    focus: "Client relationships, scoping and the fixed price",
    bio: "Runs client relationships and scoping. If you book a call, this is usually who you talk to first.",
  },
  { name: "Team member", role: "Project manager", focus: "Scope, dates and the weekly demo", placeholder: true },
  { name: "Team member", role: "Lead designer", focus: "Brand, UI and design systems", placeholder: true },
  { name: "Team member", role: "UI/UX designer", focus: "Wireframes, flows and prototypes", placeholder: true },
  { name: "Team member", role: "Front-end developer", focus: "Fast, accessible pages on every screen", placeholder: true },
  { name: "Team member", role: "Back-end developer", focus: "Accounts, payments, dashboards, APIs", placeholder: true },
  { name: "Team member", role: "WordPress developer", focus: "Custom themes, CMS and integrations", placeholder: true },
  { name: "Team member", role: "QA engineer", focus: "Real-device testing before you see it", placeholder: true },
  { name: "Team member", role: "SEO specialist", focus: "Schema, Core Web Vitals and analytics", placeholder: true },
];

/** The roles every project draws on. */
export const roles = [
  { role: "Project manager", does: "Your single point of contact. Owns the scope, the dates and the weekly demo." },
  { role: "Product designer", does: "Wireframes and full designs in your brand, reviewed live with you before build." },
  { role: "Front-end developers", does: "Turn the design into fast, accessible pages that work on every screen." },
  { role: "Back-end developers", does: "Accounts, bookings, payments, dashboards and the integrations behind them." },
  { role: "Quality assurance", does: "Test every build on real devices before you see it, and again before launch." },
  { role: "SEO and performance", does: "Schema, Core Web Vitals and analytics, wired in before the site goes live." },
];
