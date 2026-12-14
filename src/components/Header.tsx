"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { Magnetic } from "./motion/primitives";
import { nav, site } from "@/content/site";
import { services } from "@/content/services";

export function Logo({ tone = "ink" }: { tone?: "ink" | "cream" }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="OctanSoft home">
      <span className="oct-cut-sm block h-10 w-10 shrink-0 overflow-hidden bg-ink-2 ring-1 ring-ink-line">
        <Image
          src="/images/brand/logo-mark.webp"
          alt=""
          width={40}
          height={40}
          className="h-full w-full object-contain p-1.5"
          priority
        />
      </span>
      <span className={`font-display text-lg ${tone === "ink" ? "text-ink-2" : "text-cream"}`}>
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
        className={`fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-transform duration-500 sm:px-5 ${
          hidden && !open ? "lg:-translate-y-[120%]" : "translate-y-0"
        }`}
      >
        <div
          className={`oct-cut mx-auto flex h-16 max-w-[1180px] items-center justify-center px-4 ring-1 ring-lavender-mid backdrop-blur-md transition-all duration-500 lg:backdrop-blur-xl sm:px-6 lg:justify-between ${
            scrolled
              ? "bg-white/90 shadow-[0_24px_50px_-20px_rgba(0,23,77,0.45)]"
              : "bg-white/72 shadow-[0_16px_40px_-22px_rgba(0,23,77,0.35)]"
          }`}
        >
          <Logo />
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {nav.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative px-4 py-2 font-condensed text-[15px] font-bold uppercase tracking-[0.08em] transition-colors ${
                    active ? "text-cream" : "text-ink-2/65 hover:text-ink-2"
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId="nav-pill"
                      className="chip-signal oct-cut-sm absolute inset-0"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </Link>
              );
            })}
            <span className="data-mono ml-4 hidden items-center gap-2 text-slate xl:flex" aria-label="Reply time">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
              </span>
              REPLIES IN 24H
            </span>
            <Magnetic>
              <Link
                href="/contact/"
                className="btn-sheen btn-gold oct-cut-sm ml-3 block px-5 py-2.5 font-condensed text-[15px] font-bold uppercase tracking-[0.08em]"
              >
                Book a free call
              </Link>
            </Magnetic>
          </nav>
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
            className="oct-cut fixed inset-x-3 bottom-24 top-[88px] z-40 overflow-y-auto bg-white/94 px-5 pb-8 pt-4 shadow-[0_30px_60px_-20px_rgba(0,23,77,0.5)] ring-1 ring-lavender-mid backdrop-blur-xl lg:hidden"
            aria-label="Menu"
          >
            <div className="mx-auto max-w-lg">
              <div className="flex items-center justify-between pb-2">
                <span className="index-word chip-signal oct-cut-sm inline-flex px-3 py-1.5 text-sm">Menu</span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="oct-cut-sm flex h-11 w-11 items-center justify-center text-ink-2 ring-1 ring-lavender-mid transition-transform active:scale-95"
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
                    className="flex min-h-[56px] items-center gap-4 border-b border-lavender-mid/70 py-3 transition-transform active:scale-[0.99] [@media(max-height:920px)]:min-h-[46px] [@media(max-height:920px)]:py-1.5"
                  >
                    <span className={`oct-cut-sm flex h-10 w-10 shrink-0 items-center justify-center ${active ? "chip-signal" : "bg-lavender-pale text-ink-2/75 ring-1 ring-lavender-mid"}`}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                    <span className="font-condensed flex-1 text-xl uppercase tracking-wide text-ink-2">{item.label}</span>
                    {active ? <span className="data-mono text-slate">CURRENT</span> : null}
                  </Link>
                );
              })}

              <div className="mt-7 grid grid-cols-2 gap-2.5">
                <a href={site.phones[0].href} className="oct-cut-sm flex min-h-[52px] items-center justify-center bg-ink-2 px-4 py-3 text-center font-condensed text-base font-bold uppercase tracking-wide text-cream transition-transform active:scale-[0.98]">
                  Call us
                </a>
                <a href={site.whatsapp} target="_blank" rel="noreferrer" className="oct-cut-sm flex min-h-[52px] items-center justify-center bg-white px-4 py-3 text-center font-condensed text-base font-bold uppercase tracking-wide text-ink-2 ring-1 ring-lavender-mid transition-transform active:scale-[0.98]">
                  WhatsApp
                </a>
              </div>
              <Link
                href="/contact/"
                className="btn-gold oct-cut-sm mt-2.5 flex min-h-[52px] items-center justify-center px-4 py-3 text-center font-condensed text-base font-bold uppercase tracking-wide transition-transform active:scale-[0.98]"
              >
                Book a free call
              </Link>
              
              <p className="mt-7">
                <span className="index-word chip-signal oct-cut-sm inline-flex px-3 py-1.5 text-sm">Services</span>
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                {services.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={`/services/${svc.slug}/`}
                    className="oct-cut-sm flex min-h-[52px] items-center bg-white px-4 py-3 font-condensed text-[15px] font-bold uppercase tracking-wide text-ink-2 ring-1 ring-lavender-mid transition-transform active:scale-[0.98] [@media(max-height:920px)]:min-h-[44px] [@media(max-height:920px)]:py-2"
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
