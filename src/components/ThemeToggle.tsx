"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { STORAGE_KEY, systemTheme, type Theme } from "@/lib/theme";

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

function getSnapshot(): Theme {
  return (document.documentElement.dataset.theme as Theme) || "dark";
}

function getServerSnapshot(): Theme {
  return "dark";
}

/**
 * Two-state toggle over three states (system / light / dark): flip to the opposite of what is
 * rendered; if that matches the system preference, drop the override so the site follows the
 * system again, otherwise store it. A stored value that the system later happens to match is kept.
 * (Page-wide syncing with the system and other tabs lives in ThemeSync, mounted once.)
 */
function applyToggle(target: Theme) {
  try {
    if (target === systemTheme()) localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, target);
  } catch {
    // storage unavailable (private mode): the theme still applies for this visit
  }
  document.documentElement.dataset.theme = target;
}

/** Cross-fade the switch with a View Transition where supported, unless the visitor prefers reduced motion. */
function toggleTheme(current: Theme) {
  const target: Theme = current === "dark" ? "light" : "dark";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || typeof document.startViewTransition !== "function") {
    applyToggle(target);
    return;
  }
  document.startViewTransition(() => applyToggle(target));
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <button
      type="button"
      onClick={() => toggleTheme(theme)}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      className="flex h-11 w-11 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-foreground"
    >
      {theme === "dark" ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
    </button>
  );
}
