"use client";

import { useEffect } from "react";

/** Adds .in to every .rv element as it scrolls into view (v4 reveal). */
export function Reveal() {
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>(".rv")];
    const show = (el: Element) => el.classList.add("in");
    if (typeof IntersectionObserver === "undefined") {
      els.forEach(show);
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            show(e.target);
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((el, i) => {
      if (el.closest(".hero")) el.style.transitionDelay = `${i * 0.08}s`;
      else {
        // Stagger siblings in grids and rows so cards arrive one after another.
        const sibs = el.parentElement ? [...el.parentElement.children].filter((c) => c.classList.contains("rv")) : [];
        const idx = sibs.indexOf(el);
        if (sibs.length > 1 && idx > 0) el.style.transitionDelay = `${Math.min(idx, 5) * 0.08}s`;
      }
      io.observe(el);
    });
    // Watch for .rv elements rendered later (filters, client islands).
    const scan = () =>
      document
        .querySelectorAll<HTMLElement>(".rv:not(.in)")
        .forEach((el) => io.observe(el));
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    // Fallback: anything already scrolled into or past view gets shown.
    let raf = 0;
    const sweep = () => {
      raf = 0;
      const limit = window.innerHeight * 0.94;
      document.querySelectorAll<HTMLElement>(".rv:not(.in)").forEach((el) => {
        if (el.getBoundingClientRect().top < limit) show(el);
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(sweep);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    sweep();
    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
