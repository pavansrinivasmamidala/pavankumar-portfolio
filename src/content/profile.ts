/**
 * Resume facts for the home page. Source: PLAN.md "Portfolio content".
 * Use these facts only — no invented metrics, clients or awards.
 */

export const person = {
  name: "Pavan Kumar",
  jobTitle: "Senior Front-End Engineer",
  titleLine: "Senior Front-End Engineer · React · Angular · TypeScript",
  positioning:
    "Nine-plus years building front ends, three-plus leading them — now in healthcare, shipping patient portals and clinician dashboards that have to work for everyone who opens them.",
} as const;

export const heroFacts: ReadonlyArray<{ label: string; value: string }> = [
  { label: "Experience", value: "9+ years · 3+ as senior / lead" },
  { label: "Currently", value: "Elevance Health · since Jun 2023" },
  { label: "Practice", value: "Accessibility · Performance · Testing" },
  { label: "Stack", value: "React · Angular · TypeScript" },
];

export interface Role {
  company: string;
  title: string;
  /** ISO year-month for <time dateTime>. */
  start: string;
  end: string | null;
  startLabel: string;
  endLabel: string;
  points: string[];
  note?: string;
}

export const experience: readonly Role[] = [
  {
    company: "Elevance Health",
    title: "Senior Front-End Engineer",
    start: "2023-06",
    end: null,
    startLabel: "Jun 2023",
    endLabel: "Present",
    note: "Work here is confidential — described in words only.",
    points: [
      "Patient portal and clinician dashboard in React (hooks, Redux) and TypeScript, including data-heavy clinical views.",
      "Core Web Vitals work, and WCAG 2.1 compliance for elderly and low-vision users.",
      "Mentor 2–4 engineers; set front-end standards and maintain a Storybook component library.",
      "REST / GraphQL and EHR integration; Jest and Cypress in Git-based CI/CD.",
    ],
  },
  {
    company: "Accenture, India",
    title: "Front-End Engineer",
    start: "2017-04",
    end: "2021-09",
    startLabel: "Apr 2017",
    endLabel: "Sep 2021",
    points: [
      "Enterprise React applications.",
      "REST and GraphQL (Apollo) integrated into Next.js pages and micro-frontends.",
      "Performance and cross-browser work; Jest, Cypress and CI checks.",
      "Mentoring engineers on the team.",
    ],
  },
  {
    company: "TCS",
    title: "Software Engineer",
    start: "2015-04",
    end: "2017-04",
    startLabel: "Apr 2015",
    endLabel: "Apr 2017",
    points: [
      "Responsive, cross-browser user interfaces.",
      "Refactored legacy UI into React components.",
      "REST integration, testing and accessibility improvements.",
    ],
  },
];

export const education = {
  degree: "MS in Computer Science",
  school: "University of Cincinnati",
  start: "2021-09",
  end: "2023-04",
  startLabel: "Sep 2021",
  endLabel: "Apr 2023",
} as const;

export interface SkillGroup {
  label: string;
  items: string[];
  note?: string;
}

/** Grouped exactly as the resume's skills line (PLAN.md), in the same order. */
export const skillGroups: readonly SkillGroup[] = [
  {
    label: "Languages & frameworks",
    items: [
      "JavaScript (ES6+) / TypeScript",
      "Python",
      "Java",
      "HTML5",
      "CSS3",
      "SASS",
      "React",
      "Redux",
      "Node.js",
      "Next.js",
      "Express.js",
      "Tailwind CSS",
      "Angular",
      "RxJS",
      "Angular Material",
    ],
    note: "Angular, RxJS and Angular Material: project experience.",
  },
  {
    label: "Tooling & platforms",
    items: ["Git", "Docker", "Jira", "Linux", "AWS (EC2, S3)", "Vercel", "CI/CD", "Storybook"],
  },
  {
    label: "Quality",
    items: ["Jest", "Cypress", "WCAG 2.1", "Core Web Vitals"],
  },
  {
    label: "APIs & architecture",
    items: ["REST", "GraphQL (Apollo)", "Micro-frontends"],
  },
  {
    label: "Data",
    items: ["MySQL", "PostgreSQL", "MongoDB", "Firebase"],
  },
];

export interface Principle {
  id: string;
  label: string;
  title: string;
  body: string;
}

export const principles: readonly Principle[] = [
  {
    id: "accessibility",
    label: "A11y",
    title: "Accessible by default",
    body: "I build to WCAG 2.1 AA from the first commit and check with a keyboard and a screen reader, not only a scanner. Many people using the portals I work on are older or have low vision. For them, a missing label is a locked door.",
  },
  {
    id: "performance",
    label: "Perf",
    title: "Performance has a budget",
    body: "Core Web Vitals are a spec, not a nice-to-have. I set budgets, measure against them in CI, and treat a regression like a failing test. This site reports its own LCP, CLS and INP in the footer.",
  },
  {
    id: "testing",
    label: "Test",
    title: "Tests describe behaviour",
    body: "Jest and Testing Library for components, Cypress for the paths people actually take, and automated accessibility checks in both. I query by role and label, so the tests fail when the experience breaks — not when the markup moves.",
  },
  {
    id: "mentoring",
    label: "Lead",
    title: "Standards over comments",
    body: "I lead two to four engineers. I'd rather write a standard once and review against it than leave the same comment ten times, and I'd rather talk through a design before the code exists than after.",
  },
];
