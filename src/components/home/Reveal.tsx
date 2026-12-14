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
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return null;
}
