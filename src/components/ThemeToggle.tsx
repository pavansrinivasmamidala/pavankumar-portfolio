"use client";

import { useSyncExternalStore } from "react";
import { getResolvedTheme, setTheme, subscribeTheme, type Theme } from "@/lib/theme";

const getServerSnapshot = (): Theme | null => null;

/**
 * Light/dark toggle. The theme itself is applied before first paint by an
 * inline script in <head>; this button only reads and changes it.
 */
export function ThemeToggle() {
  const theme = useSyncExternalStore<Theme | null>(subscribeTheme, getResolvedTheme, getServerSnapshot);
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      aria-pressed={theme === null ? undefined : isDark}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="inline-flex h-9 items-center gap-2 border border-ink px-3 font-mono text-xs uppercase tracking-[0.08em] transition-colors duration-150 hover:bg-ink hover:text-paper"
    >
      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" className="shrink-0">
        <circle cx="6" cy="6" r="5.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M6 0.75a5.25 5.25 0 0 1 0 10.5z" fill="currentColor" />
      </svg>
      Dark
    </button>
  );
}
