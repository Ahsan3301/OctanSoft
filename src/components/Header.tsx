"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { site } from "@/content/site";
import { services } from "@/content/services";

export function Logo({ tone = "ink" }: { tone?: "ink" | "cream" }) {
  void tone;
  return (
    <Link href="/" className="site-logo" aria-label="OctanSoft home">
      <Image src="/images/brand/logo-mark-transparent.webp" alt="" width={60} height={60} priority />
      octansoft
    </Link>
  );
}

const links = [
  { label: "About", href: "/about/" },
  { label: "Services", href: "/services/" },
  { label: "Work", href: "/work/" },
  { label: "Process", href: "/process/" },
  { label: "Stories", href: "/client-stories/" },
  { label: "Pricing", href: "/pricing/" },
  { label: "Insights", href: "/insights/" },
] as const;

/**
 * v4 chrome: announcement bar plus a sticky blurred navy header with the
 * logo, five links and the gradient "Book a call" action. Below 1024px the
 * links collapse; the bottom tab bar toggles the menu sheet via the
 * "octan:toggle-menu" event.
 */
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const toggle = () => setOpen((v) => !v);
    window.addEventListener("octan:toggle-menu", toggle);
    return () => window.removeEventListener("octan:toggle-menu", toggle);
  }, []);

  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div className="site-top">
        Booking January 2027 builds now. <Link href="/contact/">Get a fixed quote →</Link>
      </div>
      <header className="site-header">
        <div className="wrap site-nav">
          <Logo />
          <nav className="site-links" aria-label="Primary">
            {[{ label: "Home", href: "/" }, ...links].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname.startsWith(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link className="btn btn-grad cut" href="/contact/">
            Book a call <span className="arr">→</span>
          </Link>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <m.nav
            key="sheet"
            initial={{ opacity: 0, y: -14, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.99 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-3 bottom-24 top-[84px] z-40 overflow-y-auto rounded-2xl border border-line-2 bg-hero px-5 pb-8 pt-4 lg:hidden"
            aria-label="Menu"
          >
            <div className="mx-auto max-w-lg">
              <div className="flex items-center justify-between pb-2">
                <span className="index-word text-sm font-semibold text-primary">Menu</span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="rounded-lg flex h-11 w-11 items-center justify-center text-text ring-1 ring-line transition-transform active:scale-95"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <path d="M5 5l14 14M19 5L5 19" />
                  </svg>
                </button>
              </div>
              {[{ label: "Home", href: "/" }, ...links].map((item) => {
                const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className="flex min-h-[56px] items-center gap-4 border-b border-line py-3 transition-transform active:scale-[0.99] [@media(max-height:920px)]:min-h-[46px] [@media(max-height:920px)]:py-1.5"
                  >
                    <span className={`rounded-lg flex h-10 w-10 shrink-0 items-center justify-center ${active ? "bg-blue/20 text-cyan" : "bg-card text-muted ring-1 ring-line"}`}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                    <span className="flex-1 text-xl font-semibold text-text">{item.label}</span>
                    {active ? <span className="text-sm text-muted">Current</span> : null}
                  </Link>
                );
              })}

              <div className="mt-7 grid grid-cols-2 gap-2.5">
                <a href={site.phones[0].href} className="rounded-lg flex min-h-[52px] items-center justify-center bg-panel px-4 py-3 text-center text-base font-semibold text-text transition-transform active:scale-[0.98]">
                  Call us
                </a>
                <a href={site.whatsapp} target="_blank" rel="noreferrer" className="rounded-lg flex min-h-[52px] items-center justify-center bg-panel px-4 py-3 text-center text-base font-semibold text-text ring-1 ring-line transition-transform active:scale-[0.98]">
                  WhatsApp
                </a>
              </div>
              <Link
                href="/contact/"
                className="btn btn-grad cut mt-2.5 flex min-h-[52px] w-full justify-center px-4 py-3 text-center text-base"
              >
                Book a free call
              </Link>
              
              <p className="mt-7">
                <span className="text-sm font-semibold text-primary">Services</span>
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                {services.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={`/services/${svc.slug}/`}
                    className="rounded-lg flex min-h-[52px] items-center bg-panel px-4 py-3 text-[15px] font-semibold text-text ring-1 ring-line transition-transform active:scale-[0.98] [@media(max-height:920px)]:min-h-[44px] [@media(max-height:920px)]:py-2"
                  >
                    {svc.name}
                  </Link>
                ))}
              </div>

              <p className="mt-5 text-center text-sm text-slate">
                {site.phones[0].label} · {site.email}
              </p>
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </>
  );
}
