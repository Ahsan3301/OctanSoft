/**
 * Team page data. To add a person: push { name, role, photo?, bio? }.
 * Photos go in public/images/team/<name>.webp, square, at least 600px.
 * Without a photo the card shows initials.
 */
export type Member = { name: string; role: string; photo?: string; bio?: string };

export const members: Member[] = [
  {
    name: "Huzaifah Tajamul",
    role: "Founder",
    bio: "Runs client relationships and scoping. If you book a call, this is usually who you talk to first.",
  },
  // TODO(client): add the rest of the team with names, roles and photos.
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
