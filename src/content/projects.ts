import { githubProfile, siteUrls } from "./site";
import type { projectSlugs } from "./slugs";

/**
 * All project content lives here, typed.
 *
 * Honesty rule: every number on a spec sheet is either one we measured
 * ourselves (with the date it was measured) or `null`, which renders as "—".
 * To record a measurement, replace `unmeasured` with `measured(value, "YYYY-MM-DD")`.
 */

export interface Measurement {
  /** The measured value, or null when not measured yet. */
  value: number | null;
  /** ISO date (YYYY-MM-DD) the value was measured, or null. */
  measuredOn: string | null;
}

export const unmeasured: Measurement = { value: null, measuredOn: null };

export function measured(value: number, measuredOn: string): Measurement {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(measuredOn)) {
    throw new Error(`measuredOn must be YYYY-MM-DD, got "${measuredOn}"`);
  }
  return { value, measuredOn };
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

const emptySpec = (): SpecSheetData => ({
  lighthousePerformance: unmeasured,
  lighthouseAccessibility: unmeasured,
  axeViolations: unmeasured,
  testCount: unmeasured,
  jsBundleKb: unmeasured,
});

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
      "An automated accessibility check (jest-axe) runs against components in the unit test suite, so a regression fails CI instead of reaching a review.",
    ],
    decisions: [
      {
        title: "Follow the WAI-ARIA patterns, don't invent new ones",
        body: "Screen reader and keyboard users already know how a tab list or a dialog should behave. Matching the established patterns means nobody has to learn my component's quirks.",
      },
      {
        title: "Make the accessible path the typed path",
        body: "TypeScript props are the first documentation a developer reads. Where a component needs an accessible name, the types ask for one, instead of a comment hoping someone remembers.",
      },
      {
        title: "Storybook as the test surface",
        body: "Stories double as fixtures: the states shown in the docs are the states the tests check, so the docs can't quietly drift from the behaviour.",
      },
    ],
    accessibility: [
      "Built to WCAG 2.1 AA: visible focus, keyboard-complete interactions, semantic HTML first and ARIA only where HTML runs out.",
      "jest-axe runs in the unit suite; zero violations is the bar for merging.",
      "Respects prefers-reduced-motion in every component that animates.",
    ],
    performance: [
      "A component library ships inside other people's pages, so its weight is their cost. Bundle size is tracked as a spec, not an afterthought.",
      "The measured size is reported on the spec sheet below once taken.",
    ],
    testing: [
      "Jest and Testing Library test behaviour the way a user drives it: by role, by label, by keyboard.",
      "jest-axe adds an automated accessibility assertion to component tests.",
      "CI runs lint, typecheck, tests and the Storybook build on every push.",
    ],
    stack: ["React", "TypeScript", "Storybook", "Jest", "Testing Library", "jest-axe", "WCAG 2.1"],
    spec: emptySpec(),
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
      "Designed for WCAG 2.1 AA with older and low-vision patients in mind: generous type, strong contrast, clear focus and no time-limited interactions.",
      "Data tables use real table semantics so screen readers can announce headers.",
      "Cypress runs axe checks against the main patient and clinician flows.",
    ],
    performance: [
      "Server rendering for first paint, with client-side data fetching only where views are interactive.",
      "Core Web Vitals are measured and reported on the spec sheet once the demo is live.",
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
    spec: emptySpec(),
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
      "Anything that can be dragged can also be done with the keyboard.",
      "Cypress runs axe checks against the main flows.",
    ],
    performance: [
      "Angular production builds with lazy-loaded routes.",
      "Measured numbers are reported on the spec sheet once the app is live.",
    ],
    testing: [
      "Jest for components and services; Cypress for end-to-end flows.",
      "API endpoints are tested against the seeded in-memory store, so tests need no database.",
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
    spec: emptySpec(),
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
