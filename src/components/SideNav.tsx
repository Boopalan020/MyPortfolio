"use client";

import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/data/nav";

/** Desktop section nav: the active item's indicator line grows and its label brightens. */
export default function SideNav() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.querySelector<HTMLElement>(link.href)).filter(
      (el): el is HTMLElement => el !== null
    );

    // Active = the last section whose top has passed a line 30% down the viewport,
    // so the topmost section on screen wins (About at the top of the page).
    const update = () => {
      const line = window.innerHeight * 0.3;
      let current = sections[0]?.id ?? "";
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) current = section.id;
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom && sections.length) current = sections[sections.length - 1].id;
      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <nav aria-label="Sections" className="hidden lg:block">
      <ul className="space-y-1">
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
