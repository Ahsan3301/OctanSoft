import Link from "next/link";
import { Logo } from "./Header";
import { SocialIcon } from "./SocialIcon";
import { site } from "@/content/site";

const serviceLinks = [
  ["Website development", "/services/website-development/"],
  ["Custom web apps", "/services/custom-web-apps/"],
  ["SaaS & MVP", "/services/saas-mvp-development/"],
  ["White-label", "/services/white-label-development/"],
] as const;

const companyLinks = [
  ["Work", "/work/"],
  ["Client stories", "/client-stories/"],
  ["Pricing", "/pricing/"],
  ["Team", "/team/"],
  ["Careers", "/careers/"],
] as const;

/** v4 footer: logo and blurb, three link columns, legal row. */
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="fcols">
          <div className="f-brand">
            <Logo />
            <p style={{ marginTop: 18, maxWidth: 300 }}>
              Websites, web apps and SaaS, built in Lahore for clients in the USA, UK, Canada and the UAE.
            </p>
          </div>
          <div>
            <h4>Services</h4>
            {serviceLinks.map(([label, href]) => (
              <Link key={href} href={href}>{label}</Link>
            ))}
          </div>
          <div>
            <h4>Company</h4>
            {companyLinks.map(([label, href]) => (
              <Link key={href} href={href}>{label}</Link>
            ))}
          </div>
          <div className="f-talk">
            <h4>Talk to us</h4>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            {site.phones.map((p) => (
              <a key={p.href} href={p.href}>{p.label}</a>
            ))}
            <a href={site.whatsapp} target="_blank" rel="noreferrer">WhatsApp us</a>
            <span style={{ display: "block", padding: "5px 0" }}>{site.address.replace(", Pakistan", "")}</span>
          </div>
        </div>
        <div className="fbot pb-24 lg:pb-0">
          <span>© {new Date().getFullYear()} OctanSoft. All rights reserved.</span>
          <span style={{ display: "flex", gap: 14 }}>
            {site.socials.map((s, i) => (
              <span key={s.label} style={{ display: "inline-flex", gap: 14 }}>
                {i > 0 && <span aria-hidden="true">·</span>}
                <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="inline-flex items-center gap-1.5">
                  <SocialIcon label={s.label} className="h-4 w-4" />
                  {s.label}
                </a>
              </span>
            ))}
          </span>
          <span style={{ display: "flex", gap: 14 }}>
            <Link href="/privacy/">Privacy</Link>
            <span aria-hidden="true">·</span>
            <Link href="/terms/">Terms</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
