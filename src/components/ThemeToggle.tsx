"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "dark" | "light";
const STORAGE_KEY = "theme";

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

const systemQuery = () => window.matchMedia("(prefers-color-scheme: light)");
const systemTheme = (): Theme => (systemQuery().matches ? "light" : "dark");

function readStored(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

/** The scheme to render: an explicit override if one is stored, otherwise the system preference. */
const resolvedTheme = (): Theme => readStored() ?? systemTheme();

/**
 * Two-state toggle over three states (system / light / dark): flip to the opposite of what is
 * rendered; if that matches the system preference, drop the override so the site follows the
 * system again, otherwise store it. A stored value that the system later happens to match is kept.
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

  // Keep the page in step with the system (when not overridden) and with other open tabs.
  useEffect(() => {
    const sync = () => {
      document.documentElement.dataset.theme = resolvedTheme();
    };
    const query = systemQuery();
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY || e.key === null) sync();
    };
    query.addEventListener("change", sync);
    window.addEventListener("storage", onStorage);
    return () => {
      query.removeEventListener("change", sync);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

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
