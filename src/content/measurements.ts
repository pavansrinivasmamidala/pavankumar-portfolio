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

/** The day the live site was measured. */
const LIVE_ON = "2026-12-09";

export const lighthouseRuns: readonly LighthouseRun[] = [
  {
    path: "/",
    label: "Home",
    performance: measured(99, LIVE_ON, { note: "runs 97–100" }),
    accessibility: measured(100, LIVE_ON),
    bestPractices: measured(100, LIVE_ON),
    seo: measured(100, LIVE_ON),
  },
  {
    path: "/work/ally-ui",
    label: "Case study",
    performance: measured(100, LIVE_ON, { note: "all 5 runs" }),
    accessibility: measured(100, LIVE_ON),
    bestPractices: measured(100, LIVE_ON),
    seo: measured(100, LIVE_ON),
  },
];

/** First-load JavaScript on "/", as transferred from the live site, in kB (framework included). */
export const firstLoadJsKb: Measurement = measured(149, LIVE_ON);

/** How the numbers above were taken. */
export const lighthouseMethod =
  "Measured on the live site (the production deployment on Vercel) with Lighthouse 13.6 via Lighthouse CI: mobile emulation (Moto G Power, simulated slow 4G, 4× CPU slowdown), median of 5 runs, LCP 0.9 s and CLS 0 on both pages.";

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
