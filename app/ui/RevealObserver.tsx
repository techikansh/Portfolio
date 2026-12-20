"use client";

import { useEffect } from "react";

/**
 * Turns on scroll reveals once React has hydrated. Anything already on screen
 * (or scrolled past, e.g. after a language switch) is marked visible first, so it never flickers; everything below the fold
 * fades in the first time it scrolls into view. If this never runs, the
 * page simply shows everything.
 */
export default function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    if (!("IntersectionObserver" in window)) return;

    const vh = window.innerHeight;
    for (const el of els) {
      const r = el.getBoundingClientRect();
      if (r.top < vh) el.classList.add("is-in");
    }
    root.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        }
      },
      // threshold 0 so very tall blocks (long roles on phones) still reveal
      { rootMargin: "0px 0px -10% 0px", threshold: 0 },
    );
    els.filter((el) => !el.classList.contains("is-in")).forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return null;
}
