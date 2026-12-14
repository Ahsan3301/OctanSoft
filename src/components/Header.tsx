"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { nav, site } from "@/content/site";
import { services } from "@/content/services";

export function Logo({ tone = "ink" }: { tone?: "ink" | "cream" }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="OctanSoft home">
      <span className="block h-9 w-9 shrink-0 overflow-hidden rounded-lg bg-base-2 ring-1 ring-line">
        <Image
          src="/images/brand/logo-mark.webp"
          alt=""
          width={40}
          height={40}
          className="h-full w-full object-contain p-1.5"
          priority
        />
      </span>
      <span className="font-display text-xl text-text">
        OctanSoft
      </span>
    </Link>
  );
}

/**
 * Floating octagon glass bar — the current site's inset floating header,
 * sharpened: frosted lavender glass, a violet indicator that slides
 * between nav items, gold conversion action, live reply status.
 * Mobile keeps the logo-only top bar (bottom tab bar owns navigation).
 */
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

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

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 320 && y > lastY.current + 4);
      if (y < lastY.current - 4) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
          scrolled ? "border-line bg-base" : "border-transparent bg-base/0"
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-5 sm:px-10">
          <Logo />
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {nav.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-md px-4 py-2 text-[15px] font-medium transition-colors ${
                    active ? "text-text" : "text-muted hover:text-text"
                  }`}
                >
                  {item.label}
                  {active && <span className="absolute inset-x-4 -bottom-0.5 h-px bg-cyan" aria-hidden="true" />}
                </Link>
              );
            })}
          </nav>
          <Link
            href="/contact/"
            className="btn-primary rounded-lg px-4 py-2.5 text-[15px] sm:px-5"
          >
            Book a call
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
            className="fixed inset-x-3 bottom-24 top-[80px] z-40 overflow-y-auto rounded-2xl border border-line-2 bg-base-2 px-5 pb-8 pt-4 lg:hidden"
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
              {[...nav, { label: "Process", href: "/process/" }, { label: "Insights", href: "/insights/" }, { label: "Careers", href: "/careers/" }].map((item) => {
                const active = pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className="flex min-h-[56px] items-center gap-4 border-b border-line py-3 transition-transform active:scale-[0.99] [@media(max-height:920px)]:min-h-[46px] [@media(max-height:920px)]:py-1.5"
                  >
                    <span className={`rounded-lg flex h-10 w-10 shrink-0 items-center justify-center ${active ? "chip-signal" : "bg-lavender-pale text-muted ring-1 ring-line"}`}>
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
                className="btn-gold rounded-lg mt-2.5 flex min-h-[52px] items-center justify-center px-4 py-3 text-center text-base font-semibold transition-transform active:scale-[0.98]"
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
