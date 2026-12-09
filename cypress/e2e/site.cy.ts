describe("Home page content", () => {
  beforeEach(() => cy.visit("/"));

  it("has the hero, sections and landmarks in order", () => {
    cy.get("h1").should("have.text", "Pavan Kumar.");
    cy.contains("Senior Front-End Engineer · React · Angular · TypeScript").should("be.visible");
    cy.get("header").first().should("exist");
    cy.get("main#main").should("exist");
    cy.get("footer").should("exist");
    cy.get("main h2").then(($h) => {
      expect([...$h].map((h) => h.textContent)).to.include.members([
        "Selected work",
        "Experience",
        "Skills",
        "Principles",
        "Contact",
      ]);
    });
  });

  it("lists Elevance, Accenture and TCS in the timeline", () => {
    cy.get("#experience h3").then(($h) => {
      const text = [...$h].map((h) => h.textContent).join(" | ");
      expect(text).to.match(/Elevance Health/);
      expect(text).to.match(/Accenture, India/);
      expect(text).to.match(/TCS/);
    });
  });

  it("follows the contact rules: GitHub always, email/LinkedIn only when configured, no phone", () => {
    cy.get("[data-testid=contact-github]").should(
      "have.attr",
      "href",
      "https://github.com/pavansrinivasmamidala",
    );
    cy.get("#contact").within(() => {
      cy.get('a[href^="tel:"]').should("not.exist");
    });
    // Email and LinkedIn render only from env vars (unit-tested in content.test.ts); when present they must be well-formed.
    cy.get("#contact a").each(($a) => {
      expect($a.attr("href")).to.match(/^(https:\/\/|mailto:[^@\s]+@[^@\s]+)/);
    });
  });

  it("has a Person JSON-LD block with name and job title only", () => {
    cy.get('script[type="application/ld+json"]').then(($s) => {
      const data = JSON.parse($s.first().text());
      expect(data).to.deep.equal({
        "@context": "https://schema.org",
        "@type": "Person",
        name: "Pavan Kumar",
        jobTitle: "Senior Front-End Engineer",
      });
    });
  });
});

describe("SEO", () => {
  it("each page has its own title, description, canonical and OG image", () => {
    const pages = [
      ["/", /^Pavan Kumar — Senior Front-End Engineer$/],
      ["/work/ally-ui", /^Ally UI — case study — Pavan Kumar$/],
      ["/colophon", /^Colophon — Pavan Kumar$/],
    ] as const;
    for (const [path, title] of pages) {
      cy.visit(path);
      cy.title().should("match", title);
      cy.get('meta[name="description"]').should("have.attr", "content").and("have.length.greaterThan", 50);
      cy.get('link[rel="canonical"]')
        .should("have.attr", "href")
        .and("match", path === "/" ? /^https:\/\/[^/]+\/?$/ : new RegExp(`${path}$`));
      cy.get('meta[property="og:image"]')
        .should("have.attr", "content")
        .then((src) => {
          cy.request(new URL(String(src)).pathname).then((res) => {
            expect(res.status).to.eq(200);
            expect(res.headers["content-type"]).to.match(/image\/png/);
          });
        });
    }
  });

  it("serves sitemap.xml and robots.txt", () => {
    cy.request("/sitemap.xml").then((res) => {
      expect(res.status).to.eq(200);
      for (const path of ["/work/ally-ui", "/work/larkspur-portal", "/work/taskflow", "/colophon"]) {
        expect(res.body).to.contain(path);
      }
    });
    cy.request("/robots.txt")
      .its("body")
      .should("match", /User-Agent: \*/i)
      .and("match", /Sitemap: .*\/sitemap\.xml/);
  });

  it("has the PK monogram favicon", () => {
    cy.visit("/");
    cy.request("/icon.svg").its("status").should("eq", 200);
    cy.get('link[rel="icon"]').should("exist");
    cy.get('link[rel="apple-touch-icon"]').should("exist");
  });

  it("returns a real 404 with the custom page", () => {
    cy.request({ url: "/nope", failOnStatusCode: false }).its("status").should("eq", 404);
    // Repeat requests: after the first, a PPR fallback shell would answer 200 without the proxy check.
    for (const slug of ["not-a-project", "another-missing-one", "and-a-third"]) {
      cy.request({ url: `/work/${slug}`, failOnStatusCode: false })
        .its("status")
        .should("eq", 404);
    }
    cy.visit("/nope", { failOnStatusCode: false });
    cy.contains("h1", "Not to spec").should("be.visible");
    cy.contains("a", "Ally UI").should("have.attr", "href", "/work/ally-ui");
  });
});

describe("Print stylesheet", () => {
  it("prints the home page as a clean summary", () => {
    cy.visit("/");
    cy.emulateMedia({ media: "print" });
    cy.get("body > header").should("not.be.visible");
    cy.get("body > footer").should("not.be.visible");
    cy.get("#principles").should("not.be.visible");
    cy.get("[data-testid=spec-sheet]").first().should("not.be.visible");
    cy.contains("button", "Inspect").should("not.be.visible");
    cy.get("h1").should("be.visible");
    cy.get("#experience").should("be.visible");
    cy.get("#skills").should("be.visible");
    cy.get("#contact").should("be.visible");
    cy.get("body").should("have.css", "background-color", "rgb(255, 255, 255)");
  });
});
