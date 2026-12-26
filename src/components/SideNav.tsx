"use client";

import { useEffect, useRef, useState } from "react";
import { NAV_LINKS } from "@/data/nav";

/**
 * Desktop section nav (scrollspy): the active item's indicator line grows and its label brightens.
 *
 * Where supported (Chrome/Edge), the browser tracks the in-view section natively via
 * `scroll-target-group: auto` + `:target-current`; we read it once scrolling settles so the same
 * state drives the visuals and `aria-current`. Elsewhere an IntersectionObserver does the tracking
 * (no per-scroll layout reads).
 */
export default function SideNav() {
  const [active, setActive] = useState(() => NAV_LINKS[0].href.slice(1));
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const ids = NAV_LINKS.map((link) => link.href.slice(1));

    const atBottom = () =>
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

    if (CSS.supports("scroll-target-group: auto")) {
      const sync = () => {
        if (atBottom()) return setActive(ids[ids.length - 1]);
        const current = list.querySelector<HTMLAnchorElement>("a:target-current");
        setActive(current ? current.hash.slice(1) : ids[0]);
      };
      const frame = requestAnimationFrame(sync);
      document.addEventListener("scrollend", sync);
      // a resize (e.g. widening past lg, zoom) changes what is in view without any scroll
      window.addEventListener("resize", sync);
      return () => {
        cancelAnimationFrame(frame);
        document.removeEventListener("scrollend", sync);
        window.removeEventListener("resize", sync);
      };
    }

    // Fallback: a band 30–40% down the viewport; the first section (in page order) inside it wins.
    const visible = new Set<string>();
    const pick = () => {
      if (atBottom()) return setActive(ids[ids.length - 1]);
      const first = ids.find((id) => visible.has(id));
      if (first) setActive(first);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        pick();
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    // Re-check the bottom-of-page rule when scrolling settles; without `scrollend` (older Safari),
    // fall back to a rAF-throttled scroll listener. Resizes are re-checked too.
    let frame = 0;
    const pickSoon = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(pick);
    };
    const settleEvent = "onscrollend" in window ? "scrollend" : "scroll";
    window.addEventListener(settleEvent, pickSoon, { passive: true });
    window.addEventListener("resize", pickSoon);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener(settleEvent, pickSoon);
      window.removeEventListener("resize", pickSoon);
    };
  }, []);

  return (
    <nav aria-label="Sections" className="hidden lg:block">
      <ul ref={listRef} className="space-y-1 [scroll-target-group:auto]">
        {NAV_LINKS.map((link) => {
          const isActive = active === link.href.slice(1);
          return (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                className="group flex items-center gap-4 py-1.5"
              >
                <span
                  aria-hidden="true"
                  className={`h-px transition-all duration-200 ease-out group-hover:w-16 group-hover:bg-foreground group-focus-visible:w-16 ${
                    isActive ? "w-16 bg-foreground" : "w-8 bg-muted/60"
                  }`}
                />
                <span
                  className={`text-xs font-semibold tracking-widest uppercase transition-colors group-hover:text-foreground ${
                    isActive ? "text-foreground" : "text-muted"
                  }`}
                >
                  {link.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
