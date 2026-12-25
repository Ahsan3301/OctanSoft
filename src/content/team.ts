/**
 * Team page data, in the order the cards appear. The first person gets the
 * large founder card, `lead: true` gets the second large one.
 * Photos go in public/images/team/<name>.webp, portrait 4:5, at least 800x1000.
 * Without a photo the card shows initials.
 */
export type Member = {
  name: string;
  role: string;
  /** One line on what they own on a project. */
  focus?: string;
  photo?: string;
  bio?: string;
  linkedin?: string;
  lead?: boolean;
};

export const members: Member[] = [
  {
    name: "Huzaifah Tajamul",
    role: "Founder",
    bio: "Started OctanSoft with no investors and grew it into a team of ten. Also co-founded Baldwin and The June Store, so knows what it is like to be the client. If you book a call, this is usually who you talk to first.",
    linkedin: "https://www.linkedin.com/in/huzaifah2000",
  },
  {
    name: "Fuad Abdullah",
    role: "Co-Founder, Senior Custom Developer",
    bio: "Builds the custom side of OctanSoft: web apps, dashboards and the features no plugin covers.",
    lead: true,
  },
  { name: "Umair Khan", role: "Lead WordPress Developer", focus: "Custom themes, CMS setup and integrations" },
  { name: "Ahsan", role: "Lead SEO Specialist", focus: "Technical SEO, schema and analytics" },
  { name: "Darren Jhonson", role: "Custom Architecture Planner", focus: "How a custom build fits together before code starts" },
  { name: "Mohammad Saad", role: "Odoo ERP Developer", focus: "Odoo modules, workflows and integrations" },
  { name: "Hira Rashid", role: "Client Relationship Manager", focus: "Keeps clients informed from kickoff to handover" },
  { name: "Saad Ullah Khan", role: "Junior WordPress Developer", focus: "Page builds, updates and fixes" },
  { name: "Minal Ahmad", role: "Shopify Developer", focus: "Shopify storefronts, themes and apps" },
  { name: "Aun Bukhari", role: "GHL & HubSpot Specialist", focus: "CRM setup, pipelines and automation" },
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
