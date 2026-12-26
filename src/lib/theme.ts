export type Theme = "dark" | "light";

/** localStorage key holding an explicit light/dark override; absent = follow the system. */
export const STORAGE_KEY = "theme";

export const systemQuery = () => window.matchMedia("(prefers-color-scheme: light)");
export const systemTheme = (): Theme => (systemQuery().matches ? "light" : "dark");

export function readStored(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

/** The scheme to render: an explicit override if one is stored, otherwise the system preference. */
export const resolvedTheme = (): Theme => readStored() ?? systemTheme();
