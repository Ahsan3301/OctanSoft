import { services } from "@/content/services";
import { ServiceTabs, type TabItem } from "./ServiceTabs";

const price = (slug: string) => services.find((s) => s.slug === slug)?.priceFrom ?? "";

const items: TabItem[] = [
  {
    id: "websites",
    label: "Websites",
    tag: "01 / 03",
    title: (<>Custom <b>websites</b></>),
    pitch: "A site that sends enquiries, not a brochure that sits there. Built on WordPress, Next.js or Shopify, editable by your team.",
    points: ["3–5 week delivery", "Designed for your brand, no themes", "Local SEO and Core Web Vitals included"],
    cta: "Explore websites",
    href: "/services/website-development/",
    price: price("website-development"),
    image: "/images/work/summerland-pools.webp",
    alt: "Summerland Pools website",
  },
  {
    id: "apps",
    label: "Web apps & SaaS",
    tag: "02 / 03",
    title: (<>Web apps <b>&amp; SaaS</b></>),
    pitch: "Portals, dashboards and MVPs with real users behind them, from first sketch to paying customers.",
    points: ["6–12 week builds, shipped in weekly slices", "Auth, billing and admin done properly", "Code and infrastructure in your name"],
    cta: "Explore web apps",
    href: "/services/custom-web-apps/",
    price: price("custom-web-apps"),
    image: "/images/work/gobi-overland.webp",
    alt: "Gobi Overland platform",
  },
  {
    id: "white-label",
    label: "White-label for agencies",
    tag: "03 / 03",
    title: (<>White-label <b>development</b></>),
    pitch: "You sell the work. We build it under your brand and stay off the client call.",
    points: ["Dedicated developer days every month", "NDA first, clean IP transfer at handover", "Works in your Slack, Jira or ClickUp"],
    cta: "Partner with us",
    href: "/services/white-label-development/",
    price: price("white-label-development"),
    image: "/images/work/odeeo.webp",
    alt: "Odeeo website",
  },
];

export function Services() {
  return (
    <section className="services" id="services">
      <div className="wrap">
        <div className="center rv">
          <span className="kicker">What we build</span>
          <h2 style={{ marginTop: 16 }}>One studio. <b className="g">Three ways</b> to work.</h2>
          <p className="sub">Every engagement starts with a free scoping call and ends with a fixed price in writing.</p>
        </div>
        <ServiceTabs items={items} />
      </div>
    </section>
  );
}
