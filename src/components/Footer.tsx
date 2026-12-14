import Link from "next/link";
import { Logo } from "./Header";
import { LocalTime } from "./LocalTime";
import { SocialIcon } from "./SocialIcon";
import { site } from "@/content/site";
import { services } from "@/content/services";

/** Footer: availability, Lahore time, link columns, legal. */
export function Footer() {
  return (
    <footer className="border-t border-line bg-base-2 text-text">
      <div className="mx-auto max-w-[1440px] px-5 pt-16 sm:px-10 sm:pt-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo tone="cream" />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-muted">
              Websites, web apps and SaaS built in Lahore, shipped for clients
              in the US, UK, Europe and the Gulf. Fixed price in writing.
              Code you own from the first commit.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="flex items-center gap-2 text-sm text-text">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                Booking new projects
              </span>
              <span className="text-sm text-muted">Replies within 24h</span>
              <span className="text-muted">
                <LocalTime />
              </span>
            </div>
            <p className="mt-3 text-sm text-dim">Lahore time (PKT) overlaps Europe, the Gulf and US mornings.</p>
          </div>

          <nav className="md:col-span-3" aria-label="Services">
            <h3 className="text-sm font-semibold text-text">Services</h3>
            <ul className="mt-4 space-y-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}/`} className="inline-block py-2 text-[15px] text-text transition-colors hover:text-cyan">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="md:col-span-2" aria-label="Company">
            <h3 className="text-sm font-semibold text-text">Company</h3>
            <ul className="mt-4 space-y-2.5">
              {[
                ["Work", "/work/"],
                ["Client stories", "/client-stories/"],
                ["Pricing", "/pricing/"],
                ["Process", "/process/"],
                ["About", "/about/"],
                ["Insights", "/insights/"],
                ["Careers", "/careers/"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="inline-block py-2 text-[15px] text-text transition-colors hover:text-cyan">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-text">Talk to us</h3>
            <ul className="mt-4 space-y-2.5 text-[15px] text-text">
              <li>
                <a href={`mailto:${site.email}`} className="inline-block py-2 hover:text-cyan">{site.email}</a>
              </li>
              {site.phones.map((p) => (
                <li key={p.href}>
                  <a href={p.href} className="inline-block py-2 hover:text-cyan">{p.label}</a>
                </li>
              ))}
              <li>
                <a href={site.whatsapp} target="_blank" rel="noreferrer" className="inline-block py-2 hover:text-cyan">
                  WhatsApp us
                </a>
              </li>
              <li className="text-muted">{site.address}</li>
            </ul>
            <div className="mt-5 flex gap-2.5">
              {site.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="flex h-11 w-11 items-center justify-center rounded-lg text-text ring-1 ring-line-2 transition-colors hover:text-cyan hover:ring-cyan"
                >
                  <SocialIcon label={s.label} className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pb-28 pr-16 pt-6 text-sm text-muted lg:pb-8 lg:pr-20">
          <p>© {new Date().getFullYear()} OctanSoft. All rights reserved.</p>
          <p className="flex gap-6">
            <Link href="/privacy/" className="inline-block py-2 hover:text-cream">Privacy</Link>
            <Link href="/terms/" className="inline-block py-2 hover:text-cream">Terms</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
