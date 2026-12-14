import Link from "next/link";
import { ParallaxLayer } from "./motion/primitives";
import { Logo } from "./Header";
import { LocalTime } from "./LocalTime";
import { SocialIcon } from "./SocialIcon";
import { site } from "@/content/site";
import { services } from "@/content/services";

/**
 * Statement footer: navy gradient band (the current site's rhythm
 * break), a working top zone — availability, live Lahore time, link
 * columns — then a full-bleed OCTANSOFT wordmark as the closing
 * brand moment.
 */
export function Footer() {
  return (
    <footer className="grain aurora-dark relative overflow-hidden text-cream">
      <ParallaxLayer className="absolute inset-0" distance={-26}><div className="aurora-blob aurora-blob-dark-a" /></ParallaxLayer>
      <ParallaxLayer className="absolute inset-0" distance={-18}><div className="aurora-blob aurora-blob-dark-b" /></ParallaxLayer>
      <div className="aurora-beam-dark" aria-hidden="true" />
      <div className="aurora-edge" aria-hidden="true" />
      <ParallaxLayer className="absolute inset-0" distance={-12}><div className="contour-field contour-field-center absolute inset-0 opacity-60" /></ParallaxLayer>
      <div className="relative mx-auto max-w-[1440px] px-5 pt-16 sm:px-10 sm:pt-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo tone="cream" />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-cream/65">
              Websites, web apps and SaaS built in Lahore, shipped for clients
              in the US, UK, Europe and the Gulf. Fixed price in writing.
              Code you own from the first commit.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="flex items-center gap-2 text-sm text-cream/85">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
                </span>
                Booking new projects
              </span>
              <span className="data-mono text-cream/60">Replies within 24h</span>
              <span className="text-cream/60">
                <LocalTime />
              </span>
            </div>
            <p className="data-mono mt-3 text-cream/50">
              PKT OVERLAPS EUROPE, THE GULF AND US MORNINGS
            </p>
          </div>

          <nav className="md:col-span-3" aria-label="Services">
            <h3><span className="index-word chip-signal oct-cut-sm inline-flex px-2.5 py-1 text-xs">Services</span></h3>
            <ul className="mt-4 space-y-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}/`} className="inline-block py-2 text-[15px] text-cream/85 transition-colors hover:text-lavender">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="md:col-span-2" aria-label="Company">
            <h3><span className="index-word chip-signal oct-cut-sm inline-flex px-2.5 py-1 text-xs">Company</span></h3>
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
                  <Link href={href} className="inline-block py-2 text-[15px] text-cream/85 transition-colors hover:text-lavender">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h3><span className="index-word chip-signal oct-cut-sm inline-flex px-2.5 py-1 text-xs">Talk to us</span></h3>
            <ul className="mt-4 space-y-2.5 text-[15px] text-cream/85">
              <li>
                <a href={`mailto:${site.email}`} className="inline-block py-2 hover:text-lavender">{site.email}</a>
              </li>
              {site.phones.map((p) => (
                <li key={p.href}>
                  <a href={p.href} className="inline-block py-2 hover:text-lavender">{p.label}</a>
                </li>
              ))}
              <li>
                <a href={site.whatsapp} target="_blank" rel="noreferrer" className="inline-block py-2 hover:text-lavender">
                  WhatsApp us
                </a>
              </li>
              <li className="text-cream/65">{site.address}</li>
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
                  className="oct-cut-sm flex h-11 w-11 items-center justify-center bg-cream/[0.04] text-cream/85 ring-1 ring-ink-line transition-colors hover:bg-gold/10 hover:text-gold-pale hover:ring-gold/60"
                >
                  <SocialIcon label={s.label} className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="gold-rule mt-14 h-px" aria-hidden="true" />

        <div className="relative select-none pt-8" aria-hidden="true">
          <ParallaxLayer className="block" distance={22}><p className="footer-wordmark font-display whitespace-nowrap text-center leading-[0.85]">
            OCTANSOFT
            <span className="ml-[0.06em] inline-block h-[0.16em] w-[0.16em] rotate-45 bg-gold align-baseline" />
          </p></ParallaxLayer>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink-line pb-28 pr-16 pt-6 text-sm text-cream/60 lg:pb-8 lg:pr-20">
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
