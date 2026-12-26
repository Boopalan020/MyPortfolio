"use client";

import { useEffect } from "react";
import { resolvedTheme, STORAGE_KEY, systemQuery } from "@/lib/theme";

/**
 * Keeps the page's theme in step with the system preference (when the visitor hasn't overridden it)
 * and with other open tabs. Mounted once in the root layout; the toggle buttons only switch.
 */
export default function ThemeSync() {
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

  return null;
}
