import { midSentence } from "@/lib/text";
import Link from "next/link";
import { SiteFrame } from "@/components/v4/SiteFrame";
import { services } from "@/content/services";

/**
 * Services as a stack: each service is a full-width card that pins under the
 * nav while the next one slides up over it, and the covered card settles back
 * (scale and dim are driven by --p from Parallax). Plain list on small screens.
 */
const price = (slug: string) => services.find((s) => s.slug === slug)?.priceFrom ?? "";

const cards = [
  {
    name: "Websites",
    pitch: "A site that brings in enquiries, built on WordPress, Next.js or Shopify and easy for your team to edit.",
    points: ["Live in 3 to 5 weeks", "Designed for your brand, no themes", "Local SEO and Core Web Vitals included"],
    href: "/services/website-development/",
    price: price("website-development"),
    site: "plethora-farms",
    tone: "s1",
  },
  {
    name: "Web apps and SaaS",
    pitch: "Portals, dashboards and MVPs with real users behind them, from first sketch to paying customers.",
    points: ["6 to 12 weeks, shipped in weekly slices", "Auth, billing and admin done properly", "Code and infrastructure in your name"],
    href: "/services/custom-web-apps/",
    price: price("custom-web-apps"),
    site: "djhub-network",
    tone: "s2",
  },
  {
    name: "White label for agencies",
    pitch: "You sell the work. We build it under your brand and stay off the client call.",
    points: ["Dedicated developer days each month", "NDA first, clean IP transfer at handover", "Works in your Slack, Jira or ClickUp"],
    href: "/services/white-label-development/",
    price: price("white-label-development"),
    site: "odeeo",
    tone: "s3",
  },
];

export function ServiceStack() {
  return (
    <section className="sstack" id="services">
      <div className="wrap">
        <h2 className="sstack-h">Three ways to work with us. One team behind all of them.</h2>
        <div className="sstack-list">
          {cards.map((c, i) => (
            <article key={c.name} className={`scard ${c.tone}`} data-stack style={{ ["--i" as string]: i }}>
              <div className="scard-copy">
                <span className="scard-n">{i + 1} of 3</span>
                <h3>{c.name}</h3>
                <p>{c.pitch}</p>
                <ul>
                  {c.points.map((pt) => <li key={pt}>{pt}</li>)}
                </ul>
                <div className="scard-foot">
                  <Link className="btn btn-grad" href={c.href}>See {c.name.toLowerCase().startsWith("white") ? "white label" : midSentence(c.name)} <span className="arr">→</span></Link>
                  {c.price && <span className="scard-price">{c.price.startsWith("$") ? <>From <b>{c.price}</b></> : <b>{c.price}</b>}</span>}
                </div>
              </div>
              <div className="scard-shot">
                <SiteFrame slug={c.site} mode="view" aspect="16 / 11" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
