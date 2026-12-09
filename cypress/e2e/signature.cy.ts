describe("Inspect mode", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.get("h1").should("be.visible");
  });

  it("is off by default", () => {
    cy.get("html").should("not.have.attr", "data-inspect");
    cy.contains("button", "Inspect").should("have.attr", "aria-pressed", "false");
    cy.get("[data-inspect-tag]").first().should("not.be.visible");
  });

  it("I key turns it on and announces it; Esc turns it off", () => {
    cy.get("body").type("i");
    cy.get("html").should("have.attr", "data-inspect", "on");
    cy.get("[role=status]")
      .should("contain.text", "Inspect mode on")
      .and("contain.text", "Press Escape to exit");
    cy.get('[data-inspect="Hero"] > [data-inspect-tag]')
      .should("be.visible")
      .and("have.attr", "aria-hidden", "true")
      .and("have.attr", "data-meta")
      .and("match", /^role=region "Pavan Kumar\." · \d+×\d+ · pad /);
    cy.get('[data-inspect="SiteHeader"] > [data-inspect-tag]')
      .should("have.attr", "data-meta")
      .and("match", /role=banner/);
    cy.get('[data-inspect="SiteFooter"] > [data-inspect-tag]')
      .should("have.attr", "data-meta")
      .and("match", /role=contentinfo/);
    cy.get("[data-testid=inspect-grid]").should("exist");

    cy.get("body").type("{esc}");
    cy.get("html").should("not.have.attr", "data-inspect");
    cy.get("[role=status]").should("have.text", "Inspect mode off.");
    cy.get("[data-testid=inspect-grid]").should("not.exist");
  });

  it("the toggle button works from the keyboard", () => {
    cy.contains("button", "Inspect").focus();
    cy.realPress("Enter");
    cy.contains("button", "Inspect").should("have.attr", "aria-pressed", "true");
    cy.get("html").should("have.attr", "data-inspect", "on");
    cy.realPress("Space");
    cy.contains("button", "Inspect").should("have.attr", "aria-pressed", "false");
    cy.get("html").should("not.have.attr", "data-inspect");
  });

  it("works on case studies too", () => {
    cy.visit("/work/taskflow");
    cy.get("body").type("i");
    cy.get('[data-inspect="CaseStudyChapter"]').should("have.length", 7);
    cy.get('[data-inspect="ChapterIndex"] > [data-inspect-tag]')
      .should("have.attr", "data-meta")
      .and("match", /role=complementary "On this page"/);
  });
});

describe("Theme", () => {
  it("toggle switches theme and it survives a reload with no flash", () => {
    cy.visitWithTheme("/", "light");
    cy.get("body").should("have.css", "background-color", "rgb(245, 243, 238)");
    cy.contains("button", "Dark").should("have.attr", "aria-pressed", "false").click();
    cy.get("html").should("have.attr", "data-theme", "dark");
    cy.get("body").should("have.css", "background-color", "rgb(14, 14, 13)");

    // On reload the inline <head> script applies the saved theme before first paint.
    cy.reload();
    cy.document().its("documentElement").should("have.attr", "data-theme", "dark");
    cy.contains("button", "Dark").should("have.attr", "aria-pressed", "true");
  });

  it("the theme script runs in <head>, before any stylesheet or content", () => {
    cy.request("/")
      .its("body")
      .then((html: string) => {
        const head = html.slice(0, html.indexOf("</head>"));
        const scriptAt = head.indexOf('localStorage.getItem("theme")');
        expect(scriptAt, "inline theme script in <head>").to.be.greaterThan(-1);
        expect(html.indexOf("<body")).to.be.greaterThan(scriptAt);
      });
  });

  it("follows the system preference when nothing is saved", () => {
    cy.visit("/", {
      onBeforeLoad(win) {
        win.localStorage.removeItem("theme");
      },
    });
    cy.get("html").should("not.have.attr", "data-theme");
  });
});

describe("Live vitals", () => {
  it("reports this page's LCP and CLS, measured in the browser", () => {
    cy.visit("/");
    // Don't scroll first: in Chromium, input stops LCP observation.
    cy.get("[data-testid=vital-LCP]", { timeout: 10000 })
      .invoke("text")
      .should("match", /^\d+(\.\d+)? (ms|s)$/);
    cy.get("[data-testid=vital-CLS]", { timeout: 10000 })
      .invoke("text")
      .should("match", /^\d\.\d+$/);
    cy.get("[data-testid=vitals]").should("contain.text", "INP");
  });
});

describe("Spec sheets", () => {
  it("every project card has a spec sheet labelled as local measurements", () => {
    cy.visit("/");
    cy.get("[data-testid=project-card]")
      .should("have.length", 3)
      .each(($card) => {
        cy.wrap($card).find("[data-testid=spec-sheet]").should("exist").and("contain.text", "Lighthouse");
        cy.wrap($card)
          .find("[data-testid=spec-basis]")
          .should("contain.text", "Measured locally")
          .and("contain.text", "Not live-site figures");
        cy.wrap($card).find("[data-testid=spec-sheet] time").should("have.attr", "datetime", "2026-12-09");
      });
  });

  it("each case study has its spec sheet, live link and code link", () => {
    const slugs = {
      "ally-ui": "https://ui.pavankumar.work",
      "larkspur-portal": "https://portal.pavankumar.work",
      taskflow: "https://taskflow.pavankumar.work",
    } as const;
    for (const [slug, live] of Object.entries(slugs)) {
      cy.visit(`/work/${slug}`);
      cy.get("[data-testid=spec-sheet]").should("exist");
      cy.get("[data-testid=live-link]").should("have.attr", "href", live);
      cy.get("[data-testid=code-link]").should(
        "have.attr",
        "href",
        `https://github.com/pavansrinivasmamidala/${slug}`,
      );
      for (const h of [
        "Problem",
        "What I built",
        "Key engineering decisions",
        "Accessibility",
        "Performance",
        "Testing",
      ]) {
        cy.contains("h2", h).should("exist");
      }
    }
  });

  it("Larkspur states it is an independent demo with synthetic data", () => {
    cy.visit("/work/larkspur-portal");
    cy.get("[data-testid=disclaimer]")
      .should("be.visible")
      .and("contain.text", "independent demo with synthetic data")
      .and("contain.text", "inspired by the healthcare portals I work on");
  });
});
