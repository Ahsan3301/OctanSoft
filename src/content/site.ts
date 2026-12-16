/**
 * Site-wide facts. Contact details audited from the live WordPress site
 * (footer + contact page) on 2026-12-12. Items marked CONFIRM are on the
 * client confirmation list and must be verified before launch.
 */

export const site = {
  name: "OctanSoft",
  legalName: "OctanSoft",
  url: "https://octansoft.com",
  tagline: "Websites, web apps and SaaS that actually ship",
  description:
    "OctanSoft designs and builds websites, custom web apps and SaaS products from Lahore for clients in the USA, UK, Canada and the UAE. Fixed price in writing, staging link from day one, code you own from the first commit.",
  locale: "en_US",
  city: "Lahore, Pakistan",
  // CONFIRM: WP address text is garbled; sigma draft said Gulberg III.
  address: "Park View City, Lahore, Pakistan",
  email: "contact@octansoft.com",
  // CONFIRM: drafts used hello@octansoft.com. Verify which inbox is monitored.
  phones: [
    { label: "+92 313 4819147", href: "tel:+923134819147" },
    { label: "+1 782-222-2490", href: "tel:+17822222490" },
  ],
  // CONFIRM: WP "Chat on WhatsApp" number was not printed; assumed PK mobile.
  whatsapp: "https://wa.me/923134819147",
  socials: [
    { label: "LinkedIn", href: "https://pk.linkedin.com/company/octansoft" },
    { label: "Instagram", href: "https://www.instagram.com/octansoft/" },
    {
      label: "Facebook",
      href: "https://www.facebook.com/people/OctanSoft/61561677632405/",
    },
  ],
  guarantees: [
    "Reply within one working day",
    "NDA signed on request",
    "Fixed price in writing before work starts",
    "30-day fix window after launch",
  ],
} as const;

export const nav = [
  { label: "Work", href: "/work/" },
  { label: "Services", href: "/services/" },
  { label: "Client stories", href: "/client-stories/" },
  { label: "Pricing", href: "/pricing/" },
  { label: "About", href: "/about/" },
] as const;
