"use client";

import { useRef } from "react";
import { useServerInsertedHTML } from "next/navigation";
import { themeInitScript } from "@/lib/theme";

/**
 * Inserts the theme init script into the server HTML, outside React's
 * hydrated tree, so it runs during parsing — before first paint — and
 * nothing (an extension, a test runner) touching <head> can cause a
 * hydration mismatch. The attribute it sets on <html> persists across
 * client navigations, so it only needs to run on the initial document.
 */
export function ThemeScript() {
  const inserted = useRef(false);
  useServerInsertedHTML(() => {
    if (inserted.current) return null;
    inserted.current = true;
    return <script id="theme-init" dangerouslySetInnerHTML={{ __html: themeInitScript }} />;
  });
  return null;
}
