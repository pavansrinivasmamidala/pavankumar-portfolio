import "cypress-axe";
import "cypress-real-events";
import type { Result } from "axe-core";

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Cypress {
    interface Chainable {
      /** Injects axe and fails on any WCAG 2.x A/AA violation, logging details. */
      checkPageA11y(context?: string): Chainable<void>;
      /** Visits a page with a theme already saved, as a returning visitor would. */
      visitWithTheme(path: string, theme: "light" | "dark"): Chainable<void>;
      /** Emulates CSS media (print, reduced motion) through the Chrome DevTools Protocol. */
      emulateMedia(options: { media?: "print" | "screen" | ""; reducedMotion?: boolean }): Chainable<void>;
    }
  }
}

function logViolations(violations: Result[]) {
  cy.task(
    "log",
    `${violations.length} accessibility violation(s):\n` +
      violations
        .map(
          (v) =>
            `  [${v.impact}] ${v.id}: ${v.help} (${v.nodes.length})\n    ${v.nodes.map((n) => n.target.join(" ")).join("\n    ")}`,
        )
        .join("\n"),
  );
}

Cypress.Commands.add("checkPageA11y", (context?: string) => {
  cy.injectAxe();
  cy.checkA11y(
    context,
    {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"] },
    },
    logViolations,
  );
});

Cypress.Commands.add("visitWithTheme", (path: string, theme: "light" | "dark") => {
  cy.visit(path, {
    onBeforeLoad(win) {
      win.localStorage.setItem("theme", theme);
    },
  });
});

Cypress.Commands.add("emulateMedia", ({ media = "", reducedMotion = false }) => {
  cy.wrap(
    Cypress.automation("remote:debugger:protocol", {
      command: "Emulation.setEmulatedMedia",
      params: {
        media,
        features: [{ name: "prefers-reduced-motion", value: reducedMotion ? "reduce" : "" }],
      },
    }),
    { log: false },
  );
});

// Reset emulation between tests so one spec can't leak media into another.
beforeEach(() => {
  cy.emulateMedia({});
});

export {};
