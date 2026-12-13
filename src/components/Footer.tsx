import Link from "next/link";
import { Logo } from "./Header";
import { site } from "@/content/site";
import { services } from "@/content/services";

export function Footer() {
  return (
    <footer className="grain relative overflow-hidden bg-ink text-cream">
      <div className="contour-field contour-field-center absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1440px] px-5 pb-10 pt-20 sm:px-10">
        <p className="font-display text-display leading-[0.98]">
          OctanSoft<span className="ml-2 inline-block h-3 w-3 rotate-45 bg-signal align-baseline" aria-hidden="true" />
        </p>
        <div className="mt-14 grid gap-12 border-t border-ink-line pt-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-cream/65">
              Websites, web apps and SaaS built in Lahore, shipped for clients
              in the US, UK, Europe and the Gulf. Fixed price in writing.
              Code you own from the first commit.
            </p>
            <p className="data-mono mt-5 text-cream/60">
              {site.city} · PKT OVERLAPS EUROPE, THE GULF AND US MORNINGS
            </p>
          </div>
          <nav className="md:col-span-3" aria-label="Services">
            <h3><span className="index-word chip-signal oct-cut-sm inline-flex px-2.5 py-1 text-xs">Services</span></h3>
            <ul className="mt-4 space-y-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}/`} className="inline-block py-2 text-[15px] text-cream/85 transition-colors hover:text-cream">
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
                  <Link href={href} className="inline-block py-2 text-[15px] text-cream/85 transition-colors hover:text-cream">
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
                <a href={`mailto:${site.email}`} className="inline-block py-2 hover:text-cream">{site.email}</a>
              </li>
              {site.phones.map((p) => (
                <li key={p.href}>
                  <a href={p.href} className="inline-block py-2 hover:text-cream">{p.label}</a>
                </li>
              ))}
              <li>
                <a href={site.whatsapp} target="_blank" rel="noreferrer" className="inline-block py-2 hover:text-cream">
                  WhatsApp us
                </a>
              </li>
              <li className="text-cream/65">{site.address}</li>
            </ul>
            <div className="mt-5 flex gap-5">
              {site.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="inline-block py-2 font-condensed text-sm uppercase tracking-wide text-cream/75 hover:text-cream">
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-ink-line pb-28 pt-6 text-sm text-cream/60 lg:pb-0 lg:pr-20">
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
