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

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="OctanSoft home">
      <span className="oct-cut-sm block h-10 w-10 overflow-hidden bg-ink-2 ring-1 ring-ink-line">
        <Image
          src="/images/brand/logo-mark.webp"
          alt=""
          width={40}
          height={40}
          className="h-full w-full object-contain p-1"
          priority
        />
      </span>
      <span className="font-display text-lg text-cream">
        OctanSoft
      </span>
    </Link>
  );
}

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
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        hidden && !open ? "lg:-translate-y-full" : "translate-y-0"
      } ${
        scrolled || open
          ? "bg-ink shadow-[0_1px_0_0_var(--color-ink-line)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-center px-5 sm:px-10 lg:justify-between">
        <Logo />
        <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
          {nav.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`inline-block py-2.5 font-condensed text-[15px] uppercase tracking-[0.08em] transition-colors ${
                  active ? "text-cream shadow-[inset_0_-2px_0_#3D7BFF]" : "text-cream/85 hover:text-cream"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Magnetic>
            <Link
              href="/contact/"
              className="btn-sheen oct-cut-sm block bg-cream px-5 py-2.5 font-condensed text-[15px] font-bold uppercase tracking-[0.08em] text-ink"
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
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 top-[68px] z-40 overflow-y-auto bg-ink px-5 pb-28 pt-4 lg:hidden"
            aria-label="Menu"
          >
            <div className="mx-auto max-w-lg">
              <div className="flex items-center justify-between pb-2">
                <span className="index-word chip-signal oct-cut-sm inline-flex px-3 py-1.5 text-sm">Menu</span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="oct-cut-sm flex h-11 w-11 items-center justify-center text-cream ring-1 ring-ink-line transition-transform active:scale-95"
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
                    className="flex min-h-[56px] items-center gap-4 border-b border-ink-line/70 py-3 transition-transform active:scale-[0.99]"
                  >
                    <span className={`oct-cut-sm flex h-10 w-10 shrink-0 items-center justify-center ${active ? "chip-signal" : "bg-ink-2 text-cream/70 ring-1 ring-ink-line"}`}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                    <span className="font-condensed flex-1 text-xl uppercase tracking-wide text-cream">{item.label}</span>
                    {active ? <span className="data-mono text-cream/50">CURRENT</span> : null}
                  </Link>
                );
              })}

              <p className="mt-7">
                <span className="index-word chip-signal oct-cut-sm inline-flex px-3 py-1.5 text-sm">Services</span>
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                {services.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={`/services/${svc.slug}/`}
                    className="oct-cut-sm flex min-h-[52px] items-center bg-ink-2 px-4 py-3 font-condensed text-[15px] font-bold uppercase tracking-wide text-cream ring-1 ring-ink-line transition-transform active:scale-[0.98]"
                  >
                    {svc.name}
                  </Link>
                ))}
              </div>

              <div className="mt-7 grid grid-cols-2 gap-2.5">
                <a href={site.phones[0].href} className="oct-cut-sm flex min-h-[52px] items-center justify-center bg-cream px-4 py-3 text-center font-condensed text-base font-bold uppercase tracking-wide text-ink transition-transform active:scale-[0.98]">
                  Call us
                </a>
                <a href={site.whatsapp} target="_blank" rel="noreferrer" className="oct-cut-sm flex min-h-[52px] items-center justify-center px-4 py-3 text-center font-condensed text-base font-bold uppercase tracking-wide text-cream ring-1 ring-ink-line transition-transform active:scale-[0.98]">
                  WhatsApp
                </a>
              </div>
              <Link
                href="/contact/"
                className="oct-cut-sm mt-2.5 flex min-h-[52px] items-center justify-center bg-ink-2 px-4 py-3 text-center font-condensed text-base font-bold uppercase tracking-wide text-cream ring-1 ring-ink-line transition-transform active:scale-[0.98]"
              >
                Book a free call
              </Link>
              <p className="mt-5 text-center text-sm text-cream/60">
                {site.phones[0].label} · {site.email}
              </p>
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </>
  );
}
