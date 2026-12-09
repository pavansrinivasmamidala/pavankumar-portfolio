const pages = ["/", "/work/ally-ui", "/work/larkspur-portal", "/work/taskflow", "/colophon"];

describe("Accessibility: zero axe violations", () => {
  for (const theme of ["light", "dark"] as const) {
    for (const path of pages) {
      it(`${path} (${theme})`, () => {
        cy.visitWithTheme(path, theme);
        cy.get("html").should("have.attr", "data-theme", theme);
        cy.get("h1").should("be.visible");
        cy.checkPageA11y();
      });
    }
  }

  it("404 page", () => {
    cy.visit("/definitely-not-a-page", { failOnStatusCode: false });
    cy.get("h1").should("contain.text", "Not to spec");
    cy.checkPageA11y();
  });

  it("with Inspect mode on", () => {
    cy.visit("/");
    cy.get("body").type("i");
    cy.get("html").should("have.attr", "data-inspect", "on");
    cy.checkPageA11y();
  });

  it("with reduced motion, nothing animates", () => {
    cy.emulateMedia({ reducedMotion: true });
    cy.visit("/");
    cy.contains("button", "Inspect").then(($b) => {
      expect(parseFloat(getComputedStyle($b[0]).transitionDuration)).to.be.lessThan(0.001);
    });
    cy.get("html").should("have.css", "scroll-behavior", "auto");
  });

  it("motion stays under 250ms otherwise", () => {
    cy.visit("/");
    cy.contains("button", "Inspect").then(($b) => {
      const ms = parseFloat(getComputedStyle($b[0]).transitionDuration) * 1000;
      expect(ms).to.be.greaterThan(0).and.to.be.lessThan(250);
    });
  });
});

/** Puts keyboard focus at the very start of the page, as on a fresh load. */
function focusDocumentStart() {
  cy.window().then((win) => {
    win.focus();
    const body = win.document.body;
    body.setAttribute("tabindex", "-1");
    body.focus();
    body.removeAttribute("tabindex");
  });
}

describe("Keyboard", () => {
  it("skip link is the first stop and moves focus to main", () => {
    cy.visit("/");
    cy.get("h1").should("be.visible");
    focusDocumentStart();
    cy.realPress("Tab");
    cy.focused().should("have.attr", "href", "#main").and("be.visible").and("have.text", "Skip to content");
    cy.realPress("Enter");
    cy.location("hash").should("eq", "#main");
  });

  it("focus is a thick, offset orange ring (focus as ornament)", () => {
    cy.visit("/");
    cy.get("h1").should("be.visible");
    focusDocumentStart();
    cy.realPress("Tab");
    cy.realPress("Tab");
    // should() retries, so the 160ms focus-in animation settles before we measure.
    cy.focused().should(($el) => {
      expect($el[0].matches(":focus-visible"), "keyboard focus is :focus-visible").to.eq(true);
      const cs = getComputedStyle($el[0]);
      expect(cs.outlineStyle).to.eq("solid");
      expect(cs.outlineWidth).to.eq("3px");
      expect(cs.outlineOffset).to.eq("4px");
      expect(cs.outlineColor).to.match(/rgb\(255, (79|106), (0|43)\)/);
    });
  });

  it("every interactive element on the home page is reachable by keyboard", () => {
    cy.visit("/");
    cy.get("a[href], button")
      .filter(":visible")
      .then(($els) => {
        $els.each((_, el) => {
          expect(el.tabIndex, el.outerHTML.slice(0, 80)).to.be.at.least(0);
        });
      });
  });
});
