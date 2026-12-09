import type { Metadata } from "next";
import { Inspectable } from "@/components/Inspectable";
import { MeasurementValue } from "@/components/SpecSheet";
import { budgets, firstLoadJsKb, lighthouseMethod, lighthouseRuns } from "@/content/measurements";
import { sourceRepo } from "@/content/site";
import pkg from "../../../package.json";

const description =
  "How pavankumar.work is built: the stack, Inspect mode, accessibility and performance budgets, and this site's own measured Lighthouse scores.";

export const metadata: Metadata = {
  title: "Colophon",
  description,
  alternates: { canonical: "/colophon" },
  openGraph: { title: "Colophon — Pavan Kumar", description, url: "/colophon" },
  twitter: { card: "summary_large_image", title: "Colophon — Pavan Kumar", description },
};

const deps = pkg.dependencies as Record<string, string>;
const devDeps = pkg.devDependencies as Record<string, string>;
const v = (name: string) => (deps[name] ?? devDeps[name] ?? "").replace(/^[\^~]/, "");

const stack: ReadonlyArray<{ name: string; version: string; role: string }> = [
  { name: "Next.js", version: v("next"), role: "App Router, static prerendering, next/og images" },
  { name: "React", version: v("react"), role: "Server Components by default; three small client islands" },
  { name: "TypeScript", version: v("typescript"), role: "strict mode, typed content in src/content" },
  { name: "Tailwind CSS", version: v("tailwindcss"), role: "design tokens as CSS variables" },
  { name: "Geist Sans & Mono", version: v("geist"), role: "self-hosted via next/font" },
  { name: "web-vitals", version: v("web-vitals"), role: "the live readout in the footer" },
  { name: "Jest + Testing Library", version: v("jest"), role: "component tests, with jest-axe" },
  { name: "Cypress + cypress-axe", version: v("cypress"), role: "end-to-end and accessibility tests" },
  { name: "Lighthouse CI", version: v("@lhci/cli"), role: "budgets enforced on every push" },
];

function Block({
  id,
  title,
  number,
  children,
}: {
  id: string;
  title: string;
  number: string;
  children: React.ReactNode;
}) {
  return (
    <Inspectable
      as="section"
      name="ColophonSection"
      aria-labelledby={`${id}-title`}
      id={id}
      className="grid grid-cols-4 gap-x-6 gap-y-6 border-t border-ink py-12 md:grid-cols-12"
    >
      <div className="col-span-4 md:col-span-3">
        <p className="caption" aria-hidden="true">
          {number}
        </p>
        <h2 id={`${id}-title`} className="mt-1 text-2xl font-semibold tracking-tight">
          {title}
        </h2>
      </div>
      <div className="col-span-4 min-w-0 md:col-span-9">{children}</div>
    </Inspectable>
  );
}

export default function Colophon() {
  return (
    <div className="container-grid">
      <Inspectable as="header" name="ColophonHeader" className="pb-12 pt-8 md:pb-16 md:pt-12">
        <p className="caption">Colophon</p>
        <h1 className="mt-3 text-[clamp(2.75rem,8vw,6rem)] font-semibold leading-[0.9] tracking-[-0.045em]">
          Built to spec<span className="text-accent">.</span>
        </h1>
        <p className="mt-6 max-w-[48ch] text-xl leading-snug tracking-tight md:text-2xl">
          A front-end engineer’s site should prove the craft rather than describe it. Here is how this one is
          made, and how it measures up.
        </p>
      </Inspectable>

      <Block id="stack" number="01" title="Stack">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="sr-only">Libraries and versions used to build this site</caption>
          <thead>
            <tr className="caption border-b border-ink">
              <th scope="col" className="py-2 pr-4 font-normal">
                Library
              </th>
              <th scope="col" className="py-2 pr-4 font-normal">
                Version
              </th>
              <th scope="col" className="hidden py-2 font-normal sm:table-cell">
                Used for
              </th>
            </tr>
          </thead>
          <tbody>
            {stack.map((s) => (
              <tr key={s.name} className="border-b border-rule align-top">
                <th scope="row" className="py-2.5 pr-4 font-semibold">
                  {s.name}
                  <span className="mt-0.5 block font-normal text-muted sm:hidden">{s.role}</span>
                </th>
                <td className="py-2.5 pr-4 font-mono text-xs leading-5 tabular-nums">{s.version}</td>
                <td className="hidden py-2.5 text-muted sm:table-cell">{s.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 max-w-prose leading-7 text-muted">
          Pages are Server Components and prerendered at build time. The only client JavaScript is three small
          islands: the Inspect toggle, the theme toggle and the vitals readout — and the vitals library itself
          is loaded after hydration, so it never competes with the page it measures. Source:{" "}
          <a href={sourceRepo} className="link">
            pavankumar-portfolio on GitHub
          </a>
          .
        </p>
      </Block>

      <Block id="inspect" number="02" title="Inspect mode">
        <div className="grid max-w-prose gap-4 leading-7">
          <p>
            Press <kbd className="border border-rule px-1 font-mono text-sm">I</kbd>, or use the Inspect
            button in the header, and the page shows its own construction: every section is outlined and
            labelled with its component name, its ARIA role and accessible name, its rendered size and its
            padding and gaps — read live from the browser, the way devtools would. A 12-column grid overlay
            shows the layout underneath.
          </p>
          <p>
            It is built to be accessible, not just clever. It is off by default. The button is a real toggle
            button with <code className="font-mono text-sm">aria-pressed</code> and{" "}
            <code className="font-mono text-sm">aria-keyshortcuts</code>. Turning it on or off is announced
            once through a polite live region. The outlines and labels are hidden from assistive technology,
            so a screen reader hears the page, not the scaffolding.{" "}
            <kbd className="border border-rule px-1 font-mono text-sm">Esc</kbd> exits, and the shortcut stays
            out of the way while you are typing in a field.
          </p>
          <p>
            The other details follow the same idea. Spec sheets show only real, dated measurements, or “—”.
            The footer reports this page’s LCP, CLS and INP as measured in your browser. Focus is a thick,
            offset orange ring with an ink hairline — part of the design, not an afterthought. Motion stays
            under 250 ms and switches off entirely when you ask for reduced motion.
          </p>
        </div>
      </Block>

      <Block id="budgets" number="03" title="Budgets">
        <p className="max-w-prose leading-7 text-muted">
          These are enforced, not aspirational. Lighthouse CI fails the build when a page misses a score, the
          JavaScript or page-weight budget, or the LCP or CLS limit. Cypress fails on any axe violation and on
          motion slower than 250 ms. INP needs real interactions, so it can’t be judged in a lab run — the
          footer shows yours, live.
        </p>
        <dl className="mt-6 grid gap-px border border-rule bg-rule font-mono text-xs sm:grid-cols-2">
          {budgets.map((b) => (
            <div key={b.label} className="flex items-baseline justify-between gap-4 bg-paper px-3 py-2.5">
              <dt className="text-muted">{b.label}</dt>
              <dd className="shrink-0 tabular-nums">{b.target}</dd>
            </div>
          ))}
        </dl>
      </Block>

      <Block id="measured" number="04" title="Measured">
        <p className="max-w-prose leading-7 text-muted">
          {lighthouseMethod} Each score shows the date it was taken.
        </p>
        <div className="mt-6 overflow-x-auto">
          <table
            className="w-full min-w-[32rem] border-collapse text-left font-mono text-xs"
            data-testid="lighthouse-table"
          >
            <caption className="sr-only">
              This site’s own Lighthouse scores, with the date each was measured
            </caption>
            <thead>
              <tr className="caption border-b border-ink">
                <th scope="col" className="py-2 pr-4 font-normal">
                  Page
                </th>
                <th scope="col" className="py-2 pr-4 font-normal">
                  Performance
                </th>
                <th scope="col" className="py-2 pr-4 font-normal">
                  Accessibility
                </th>
                <th scope="col" className="py-2 pr-4 font-normal">
                  Best practices
                </th>
                <th scope="col" className="py-2 font-normal">
                  SEO
                </th>
              </tr>
            </thead>
            <tbody>
              {lighthouseRuns.map((run) => (
                <tr key={run.path} className="border-b border-rule align-top">
                  <th scope="row" className="py-2.5 pr-4 font-normal">
                    {run.label}
                    <span className="block text-muted">{run.path}</span>
                  </th>
                  {[run.performance, run.accessibility, run.bestPractices, run.seo].map((m, i) => (
                    <td key={i} className="py-2.5 pr-4">
                      <span className="flex flex-col">
                        <MeasurementValue measurement={m} />
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <dl className="mt-6 grid max-w-md grid-cols-[1fr_auto] gap-x-6 border-t border-ink pt-3 font-mono text-xs">
          <dt className="text-muted">
            First-load JavaScript on “/” (transferred, React and Next.js included)
          </dt>
          <dd>
            <MeasurementValue measurement={firstLoadJsKb} unit="kB" />
          </dd>
        </dl>
      </Block>
    </div>
  );
}
