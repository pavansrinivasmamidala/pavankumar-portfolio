import { githubProfile, siteUrls } from "./site";
import type { projectSlugs } from "./slugs";

/**
 * All project content lives here, typed.
 *
 * Honesty rule: every number on a spec sheet is either one we measured
 * ourselves (with the date it was measured) or `null`, which renders as "—".
 * To record a measurement, replace `unmeasured` with `measured(value, "YYYY-MM-DD")`.
 */

export interface MeasurementDetail {
  /** Overrides how the value is printed, e.g. a range "216–231". */
  display?: string;
  /** Replaces the row's default qualifier, e.g. "mobile · board page". */
  qualifier?: string;
  /** One line of context shown under the value, e.g. a breakdown. */
  note?: string;
}

export interface Measurement extends MeasurementDetail {
  /** The measured value, or null when not measured yet. */
  value: number | null;
  /** ISO date (YYYY-MM-DD) the value was measured, or null. */
  measuredOn: string | null;
}

export const unmeasured: Measurement = { value: null, measuredOn: null };

export function measured(value: number, measuredOn: string, detail: MeasurementDetail = {}): Measurement {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(measuredOn)) {
    throw new Error(`measuredOn must be YYYY-MM-DD, got "${measuredOn}"`);
  }
  return { value, measuredOn, ...detail };
}

export interface SpecSheetData {
  /** Lighthouse Performance score (mobile), 0–100. */
  lighthousePerformance: Measurement;
  /** Lighthouse Accessibility score, 0–100. */
  lighthouseAccessibility: Measurement;
  /** axe-core violations on the public pages. */
  axeViolations: Measurement;
  /** Number of automated tests (unit + e2e). */
  testCount: Measurement;
  /** First-load JavaScript, compressed, in kB. */
  jsBundleKb: Measurement;
  /**
   * Where and how the numbers were taken, shown on the sheet, e.g.
   * "Measured live, 2026-12-09: Lighthouse against the deployed site …"
   */
  basis?: string;
}

export interface Decision {
  title: string;
  body: string;
}

export type ProjectSlug = (typeof projectSlugs)[number];

export interface Project {
  slug: ProjectSlug;
  /** Figure / index label, e.g. "P/01". */
  index: string;
  name: string;
  /** What kind of thing it is, in a few words. */
  kind: string;
  /** One sentence for cards and metadata. */
  summary: string;
  /** Shown prominently on the case study when present. */
  disclaimer?: string;
  problem: string[];
  built: string[];
  decisions: Decision[];
  accessibility: string[];
  performance: string[];
  testing: string[];
  stack: string[];
  spec: SpecSheetData;
  liveUrl: string;
  codeUrl: string;
}

/** The day the sibling projects' numbers were taken. */
const MEASURED_ON = "2026-12-09";

/** Every sheet says where its numbers come from: Lighthouse on the live site, the rest from the repo's own runs. */
const liveBasis = (detail: string) => `Measured live, ${MEASURED_ON}: ${detail}`;

export const projects: readonly Project[] = [
  {
    slug: "ally-ui",
    index: "P/01",
    name: "Ally UI",
    kind: "Accessible component library",
    summary:
      "A React and TypeScript component library where keyboard support, ARIA and WCAG 2.1 checks are part of every component, documented in Storybook.",
    problem: [
      "Most accessibility bugs I review are not exotic. They are the same few widgets — dialogs, menus, tabs, form fields — rebuilt slightly differently by each team, each time with a missing label, a focus trap that leaks, or a keyboard shortcut nobody wired up.",
      "Fixing them one review comment at a time doesn't scale. The fix has to live in the components themselves, so the accessible version is also the easiest one to use.",
    ],
    built: [
      "A component library in React and TypeScript with Storybook as both the documentation site and the place each component's states are exercised.",
      "Each component documents its keyboard interaction and the ARIA it relies on, next to live examples, so the contract is visible to the people using it.",
      "Automated accessibility checks at two levels: jest-axe in every component's unit tests, and an axe-core scan of every Storybook story in a real browser, in both themes. A regression fails CI instead of reaching a review.",
    ],
    decisions: [
      {
        title: "Follow the WAI-ARIA patterns, don't invent new ones",
        body: "Screen reader and keyboard users already know how a tab list or a dialog should behave. Matching the established patterns means nobody has to learn my component's quirks.",
      },
      {
        title: "Make the accessible path the typed path",
        body: "TypeScript props are the first documentation a developer reads. An icon-only button can't be used without a label: `label` is a required prop and becomes its accessible name, instead of a comment hoping someone remembers.",
      },
      {
        title: "Every documented state is checked",
        body: "Each Storybook story is scanned with axe in light and dark themes, so the states shown in the docs are states that pass, and the docs can't quietly drift into examples that fail.",
      },
    ],
    accessibility: [
      "Built to WCAG 2.1 AA: visible focus, keyboard-complete interactions, semantic HTML first and ARIA only where HTML runs out.",
      "Zero axe violations is the bar for merging: jest-axe in the unit suite, plus a browser scan of every story in both themes.",
      "Motion uses duration tokens that drop to 0 ms under prefers-reduced-motion.",
      "Checked with automated tools and the keyboard so far; a manual screen-reader pass hasn't been done yet.",
    ],
    performance: [
      "A component library ships inside other people's pages, so its weight is their cost. Bundle size is tracked as a spec, not an afterthought.",
      "The whole library is 16.24 kB gzipped (11.32 kB JS + 4.93 kB CSS), with plain CSS tokens and no CSS-in-JS runtime, measured locally on 2026-12-09.",
      "The Lighthouse score on the spec sheet is for the live Storybook intro page, and it is 71: almost all of that weight is Storybook's own manager application, not the library (the docs page on its own scores 81). It's shown as measured.",
    ],
    testing: [
      "Jest and Testing Library test behaviour the way a user drives it: by role, by label, by keyboard.",
      "jest-axe adds an automated accessibility assertion to every component's tests; statement coverage is 96.85%.",
      "CI runs lint, typecheck, tests with coverage, the library build and a size check, then builds Storybook and scans every story with axe.",
    ],
    stack: ["React", "TypeScript", "Storybook", "Jest", "Testing Library", "jest-axe", "WCAG 2.1"],
    spec: {
      lighthousePerformance: measured(71, MEASURED_ON, {
        qualifier: "mobile · Storybook intro page",
        note: "The weight is Storybook's own UI, not the library. Docs page alone: 81",
      }),
      lighthouseAccessibility: measured(100, MEASURED_ON, { qualifier: "Storybook intro page" }),
      axeViolations: measured(0, MEASURED_ON, { note: "70 stories × 2 themes = 140 checks" }),
      testCount: measured(143, MEASURED_ON, { qualifier: "Jest", note: "96.85% statement coverage" }),
      jsBundleKb: measured(16.24, MEASURED_ON, {
        qualifier: "whole library, gzip",
        note: "11.32 kB JS + 4.93 kB CSS",
      }),
      basis: liveBasis(
        "Lighthouse against the deployed Storybook (median of 3). Tests, axe and bundle size from the repo's own test and build runs the same day.",
      ),
    },
    liveUrl: siteUrls.ui,
    codeUrl: `${githubProfile}/ally-ui`,
  },
  {
    slug: "larkspur-portal",
    index: "P/02",
    name: "Larkspur Health",
    kind: "Patient portal & clinician dashboard demo",
    summary:
      "An independent demo of a patient portal and clinician dashboard in Next.js and GraphQL, running on synthetic data, inspired by the healthcare portals I work on.",
    disclaimer:
      "Larkspur Health is an independent demo with synthetic data, inspired by the healthcare portals I work on. It is a fictional brand, not any real provider's product, and nothing in it is medical advice.",
    problem: [
      "Healthcare front ends have two very different audiences. Patients — many of them older or with low vision — need a calm, legible portal they can use without help. Clinicians need dense, data-heavy views they can scan quickly.",
      "My day-to-day work on this kind of portal is confidential, so Larkspur is a from-scratch rebuild of the problem space, with every person and record generated from a fixed seed.",
    ],
    built: [
      "A Next.js app with a patient portal and a clinician dashboard, backed by a GraphQL API (GraphQL Yoga) and Apollo Client.",
      "Each visitor gets their own demo sandbox, seeded from the same fixed seed, with a Reset demo action, so nobody sees anyone else's edits. Sandboxes expire after seven days.",
      "Data lives in Postgres when a database is configured and falls back to an in-memory store otherwise, with a visible banner when edits won't persist.",
      "A “Demo · synthetic data” badge on every screen.",
    ],
    decisions: [
      {
        title: "GraphQL for data-heavy views",
        body: "Clinical screens combine many small pieces of data. A typed GraphQL schema lets each view ask for exactly what it shows, and gives the front end one contract to test against.",
      },
      {
        title: "Per-visitor sandboxes instead of a shared demo",
        body: "A shared demo database degrades the moment someone edits it. Sandboxing each visitor keeps the demo trustworthy and makes the Reset demo action honest.",
      },
      {
        title: "SASS modules for scoped, plain CSS",
        body: "Scoped stylesheets keep component styles local without adding a runtime styling library to the bundle.",
      },
    ],
    accessibility: [
      "Designed for WCAG 2.1 AA with older and low-vision patients in mind: text enlarges to 200% and reflows without clipping, a one-click high-contrast mode, 44 px targets and a 3 px focus ring.",
      "Never colour alone: lab flags say “Above range” or “Below range”, and every trend chart has a full data table with real table semantics.",
      "Cypress runs axe on every page and state, then again at 200% text in high contrast: 0 violations across 15 pages and states, and 0 again against the live site, 2026-12-09.",
    ],
    performance: [
      "Partial Prerendering: a static shell is served at once and the per-visitor parts stream in behind same-size skeletons, so nothing shifts. Server Components run GraphQL in-process and seed the Apollo cache, so hydration needs no extra request.",
      "On the live site, Lighthouse mobile scores 100 for performance on the patient home, appointments and lab results pages (LCP 0.9 s, CLS 0).",
      "Searching, filtering, sorting and paging the 5,000-row clinician table: INP 101 ms on the live site (35 ms on a local production build), under mobile emulation with a 4× CPU slowdown.",
      "Measured on the live deployment on 2026-12-09, with no database connected.",
    ],
    testing: [
      "Jest for units and components; Cypress for end-to-end flows through the portal and dashboard.",
      "Seeded data makes end-to-end tests deterministic.",
      "CI runs lint, typecheck, unit tests, build and Cypress headless.",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "GraphQL Yoga",
      "Apollo Client",
      "SASS modules",
      "Postgres",
      "Jest",
      "Cypress",
    ],
    spec: {
      lighthousePerformance: measured(100, MEASURED_ON, {
        qualifier: "mobile · 3 patient pages",
        note: "Home, appointments and lab results all 100; LCP 0.9 s, CLS 0",
      }),
      lighthouseAccessibility: measured(100, MEASURED_ON, { qualifier: "same 3 pages" }),
      axeViolations: measured(0, MEASURED_ON, {
        note: "15 pages and states, plus 5 again at 200% text in high contrast",
      }),
      testCount: measured(65, MEASURED_ON, { note: "45 Jest + 20 Cypress" }),
      jsBundleKb: measured(233, MEASURED_ON, {
        display: "218–233",
        qualifier: "first load, transferred",
        note: "Range across the 3 patient pages",
      }),
      basis: liveBasis(
        "Lighthouse and first-load JS against the deployed demo. Test counts and axe from the repo's own suites the same day (axe also 0 on the live site).",
      ),
    },
    liveUrl: siteUrls.portal,
    codeUrl: `${githubProfile}/larkspur-portal`,
  },
  {
    slug: "taskflow",
    index: "P/03",
    name: "TaskFlow",
    kind: "Team project tracker",
    summary:
      "A team project tracker in Angular with RxJS and Angular Material, backed by a Node.js and Express REST API.",
    problem: [
      "Project trackers are mostly lists, boards and forms — and those are exactly the places keyboard and screen reader support tends to break, especially drag-and-drop.",
      "I work in React professionally. TaskFlow is where I went deep on Angular, RxJS and Angular Material on a project of real size.",
    ],
    built: [
      "An Angular app for tracking a team's projects and tasks, using Angular Material and the CDK for the UI.",
      "A REST API in Node.js and Express.js.",
      "Per-visitor demo sandboxes seeded from a fixed seed, with a Reset demo action and seven-day expiry; Postgres when configured, in-memory otherwise.",
    ],
    decisions: [
      {
        title: "RxJS streams for state that changes underneath you",
        body: "Task lists are filtered, sorted and edited at the same time. Modelling them as streams keeps derived views consistent without manual bookkeeping.",
      },
      {
        title: "Angular Material and the CDK for the hard widgets",
        body: "The CDK's focus management and accessibility utilities are battle-tested; I'd rather build on them than reimplement focus traps.",
      },
      {
        title: "A separate, boring REST API",
        body: "Express with plain REST endpoints keeps the back end easy to read, easy to test and easy to swap out.",
      },
    ],
    accessibility: [
      "Built to WCAG 2.1 AA: keyboard-complete, visible focus, semantic landmarks.",
      "Anything that can be dragged can also be done from the keyboard, two ways: Alt + arrow keys on a focused card, or its Move menu. Both announce the result through a live region.",
      "Cypress runs axe on every page and dialog the end-to-end tests visit: 0 violations, measured locally on 2026-12-09.",
    ],
    performance: [
      "Every feature area is a lazy-loaded route; the initial bundle is just Angular, the router and auth (about 106 kB transferred). Material, forms and dialogs load when needed.",
      "Lighthouse mobile on the live site, median of 5 runs: 99 on the login page (98–99) and 95 on the board (91–96), above the 90 target on every run. The board's LCP (2.7–2.8 s) waits for its lazy chunks and two API calls under simulated slow 4G.",
      "Measured on the live deployment on 2026-12-09. The local production build was slower (96 and 90), so the figures above are the deployed ones, not the best case.",
    ],
    testing: [
      "Jest for components and services; Cypress for end-to-end flows.",
      "The same API test suite runs against both stores: the in-memory one and real Postgres compiled to WebAssembly (PGlite), so tests need no database server.",
      "CI runs lint, typecheck, unit tests, build and Cypress headless.",
    ],
    stack: [
      "Angular",
      "TypeScript",
      "RxJS",
      "Angular Material",
      "Angular CDK",
      "Node.js",
      "Express.js",
      "Jest",
      "Cypress",
    ],
    spec: {
      lighthousePerformance: measured(95, MEASURED_ON, {
        qualifier: "mobile · board, median of 5",
        note: "Single runs 91–96; login page 99",
      }),
      lighthouseAccessibility: measured(100, MEASURED_ON, { qualifier: "login and board" }),
      axeViolations: measured(0, MEASURED_ON, { note: "Every page and dialog the Cypress tests visit" }),
      testCount: measured(181, MEASURED_ON, { note: "80 Jest (app) + 85 Jest (API) + 16 Cypress" }),
      jsBundleKb: measured(106, MEASURED_ON, {
        qualifier: "initial, est. transfer",
        note: "401 kB raw; everything else is lazy-loaded",
      }),
      basis: liveBasis(
        "Lighthouse against the deployed app. Tests, axe and bundle size from the repo's own test and build runs the same day.",
      ),
    },
    liveUrl: siteUrls.taskflow,
    codeUrl: `${githubProfile}/taskflow`,
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: ProjectSlug): { prev: Project; next: Project } {
  const i = projects.findIndex((p) => p.slug === slug);
  const n = projects.length;
  return { prev: projects[(i - 1 + n) % n], next: projects[(i + 1) % n] };
}
