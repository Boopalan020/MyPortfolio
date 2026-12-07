"use client";

import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { contact } from "@/data/resume";
import { NAV_LINKS } from "@/data/nav";
import ThemeToggle from "@/components/ThemeToggle";
import Logo from "@/components/Logo";

/** Small-screen top bar. On desktop the sticky intro column carries the navigation instead. */
export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background lg:hidden">
      <nav aria-label="Primary" className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <a href="#hero" className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Logo size={28} />
          {contact.name}
        </a>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <button
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-foreground hover:bg-surface"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-nav" className="menu-in absolute inset-x-0 top-full border-y border-border bg-background shadow-[0_16px_32px_-16px_rgba(0,0,0,0.35)]">
          <ul className="mx-auto flex max-w-6xl flex-col px-4 py-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 text-base font-medium text-muted hover:bg-surface hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={contact.resumeUrl}
                download
                onClick={() => setOpen(false)}
                className="mt-2 flex items-center gap-2 rounded-lg border border-border px-3 py-3 text-base font-medium text-foreground"
              >
                <Download size={18} aria-hidden="true" />
                Download résumé
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
