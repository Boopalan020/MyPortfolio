"use client";

import { useEffect } from "react";

const SECTION_ID = "certifications";
const CLASS = "proof-arrived";
const DURATION_MS = 2400; // longest row: 330ms stagger + 1.8s sweep, with headroom

/**
 * Plays the "proof arrives" acknowledgement on the certifications section *when the visitor
 * actually lands there*: after a link to #certifications finishes its smooth scroll (scrollend),
 * immediately under reduced motion or when nothing scrolls, and once on a direct load with the hash.
 * The section is fully visible without this; it only adds the brief accent wash (see globals.css).
 */
export default function ProofArrival() {
  useEffect(() => {
    const section = document.getElementById(SECTION_ID);
    if (!section) return;

    let clearTimer: number | undefined;
    const play = () => {
      section.classList.remove(CLASS);
      void section.offsetWidth; // restart the animation on repeat clicks
      section.classList.add(CLASS);
      window.clearTimeout(clearTimer);
      clearTimer = window.setTimeout(() => section.classList.remove(CLASS), DURATION_MS);
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const supportsScrollEnd = "onscrollend" in window;

    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.(`a[href="#${SECTION_ID}"]`);
      if (!link) return;

      if (reduce.matches || !supportsScrollEnd) {
        // instant jump (or no scrollend): wait one frame for the jump, then play
        requestAnimationFrame(() => play());
        return;
      }

      let scrolled = false;
      const onScroll = () => {
        scrolled = true;
      };
      const onScrollEnd = () => {
        cleanup();
        play();
      };
      const cleanup = () => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("scrollend", onScrollEnd);
        window.clearTimeout(noScrollTimer);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("scrollend", onScrollEnd, { once: true });
      // already in place: no scroll happens, so no scrollend; play straight away
      const noScrollTimer = window.setTimeout(() => {
        if (!scrolled) {
          cleanup();
          play();
        }
      }, 150);
    };

    document.addEventListener("click", onClick);
    if (window.location.hash === `#${SECTION_ID}`) play();

    return () => {
      document.removeEventListener("click", onClick);
      window.clearTimeout(clearTimer);
    };
  }, []);

  return null;
}
