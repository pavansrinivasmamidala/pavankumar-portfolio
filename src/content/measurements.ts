import type { Measurement } from "./projects";
import { measured } from "./projects";

/**
 * This site's own measurements, shown on /colophon.
 * Only numbers we measured ourselves, with the date. "—" until measured.
 */
export interface LighthouseRun {
  path: string;
  label: string;
  performance: Measurement;
  accessibility: Measurement;
  bestPractices: Measurement;
  seo: Measurement;
}

export const lighthouseRuns: readonly LighthouseRun[] = [
  {
    path: "/",
    label: "Home",
    performance: measured(100, "2026-12-09"),
    accessibility: measured(100, "2026-12-09"),
    bestPractices: measured(100, "2026-12-09"),
    seo: measured(100, "2026-12-09"),
  },
  {
    path: "/work/ally-ui",
    label: "Case study",
    performance: measured(100, "2026-12-09"),
    accessibility: measured(100, "2026-12-09"),
    bestPractices: measured(100, "2026-12-09"),
    seo: measured(100, "2026-12-09"),
  },
];

/** First-load JavaScript on "/", compressed, in kB (framework included). */
export const firstLoadJsKb: Measurement = measured(148, "2026-12-09");

/** How the numbers above were taken. */
export const lighthouseMethod =
  "Lighthouse 13.6 via Lighthouse CI, mobile emulation (Moto G Power, simulated slow 4G), median of 3 runs against the production build (next start).";

export const budgets: ReadonlyArray<{ label: string; target: string }> = [
  { label: "Lighthouse Performance (mobile)", target: "≥ 95" },
  { label: "Lighthouse Accessibility", target: "100" },
  { label: "Lighthouse Best Practices", target: "100" },
  { label: "Lighthouse SEO", target: "100" },
  { label: "axe violations", target: "0" },
  { label: "First-load JavaScript (gzip)", target: "≤ 160 kB" },
  { label: "Largest Contentful Paint", target: "≤ 2.5 s" },
  { label: "Cumulative Layout Shift", target: "≤ 0.1" },
  { label: "Interaction to Next Paint", target: "≤ 200 ms" },
  { label: "Motion", target: "≤ 250 ms, none if reduced" },
];
