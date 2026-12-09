import {
  accessibleName,
  annotateInspectables,
  describeBox,
  implicitRole,
  isTypingTarget,
  shorthand,
} from "@/lib/inspect";

describe("shorthand", () => {
  it("collapses box values like CSS shorthand", () => {
    expect(shorthand(24, 24, 24, 24)).toBe("24");
    expect(shorthand(96, 32, 96, 32)).toBe("96 32");
    expect(shorthand(8, 16, 24, 16)).toBe("8 16 24");
    expect(shorthand(1, 2, 3, 4)).toBe("1 2 3 4");
    expect(shorthand(95.6, 0, 96.2, 0)).toBe("96 0");
  });
});

describe("describeBox", () => {
  it("reports size, padding and gap", () => {
    expect(
      describeBox({ width: 1184.4, height: 640, padding: [96, 0, 96, 0], rowGap: 24, columnGap: 24 }),
    ).toBe("1184×640 · pad 96 0 · gap 24");
  });
  it("omits zero padding and missing gaps", () => {
    expect(describeBox({ width: 10, height: 20, padding: [0, 0, 0, 0], rowGap: null, columnGap: null })).toBe(
      "10×20",
    );
  });
  it("shows distinct row and column gaps", () => {
    expect(describeBox({ width: 1, height: 1, padding: [0, 0, 0, 0], rowGap: 32, columnGap: 24 })).toBe(
      "1×1 · gap 32 24",
    );
  });
});

describe("implicitRole and accessibleName", () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <header id="top"></header>
      <main>
        <section id="named" aria-labelledby="t"><h2 id="t">Selected   work</h2></section>
        <section id="anon"></section>
        <article id="art"><header id="inner"></header><footer id="innerf"></footer></article>
      </main>
      <nav id="nav" aria-label="Primary"></nav>
      <aside id="aside"></aside>
      <div id="custom" role="note"></div>
      <footer id="bottom"></footer>`;
  });

  const byId = (id: string) => document.getElementById(id)!;

  it("maps landmarks like the accessibility tree does", () => {
    expect(implicitRole(byId("top"))).toBe("banner");
    expect(implicitRole(byId("bottom"))).toBe("contentinfo");
    expect(implicitRole(byId("inner"))).toBe("generic");
    expect(implicitRole(byId("innerf"))).toBe("generic");
    expect(implicitRole(byId("nav"))).toBe("navigation");
    expect(implicitRole(byId("aside"))).toBe("complementary");
    expect(implicitRole(byId("art"))).toBe("article");
    expect(implicitRole(byId("custom"))).toBe("note");
  });

  it("treats a section as a region only when it has a name", () => {
    expect(implicitRole(byId("named"))).toBe("region");
    expect(implicitRole(byId("anon"))).toBe("generic");
  });

  it("computes names from aria-label and aria-labelledby", () => {
    expect(accessibleName(byId("nav"))).toBe("Primary");
    expect(accessibleName(byId("named"))).toBe("Selected work");
    expect(accessibleName(byId("anon"))).toBe("");
  });
});

describe("annotateInspectables", () => {
  it("writes role and box metrics onto each tag", () => {
    document.body.innerHTML = `
      <section data-inspect="WorkSection" aria-label="Work">
        <span data-inspect-tag></span>
      </section>
      <div data-inspect="Plain"><span data-inspect-tag></span></div>`;
    expect(annotateInspectables()).toBe(2);
    const tags = document.querySelectorAll("[data-inspect-tag]");
    expect(tags[0].getAttribute("data-meta")).toMatch(/^role=region "Work" · \d+×\d+/);
    expect(tags[1].getAttribute("data-meta")).toMatch(/^role=generic · /);
  });
});

describe("isTypingTarget", () => {
  it("is true inside form fields and editable content", () => {
    document.body.innerHTML = `<input id="i"/><textarea id="t"></textarea><div id="e" contenteditable="true"><b id="b">x</b></div><button id="btn">x</button>`;
    expect(isTypingTarget(document.getElementById("i"))).toBe(true);
    expect(isTypingTarget(document.getElementById("t"))).toBe(true);
    expect(isTypingTarget(document.getElementById("b"))).toBe(true);
    expect(isTypingTarget(document.getElementById("btn"))).toBe(false);
    expect(isTypingTarget(null)).toBe(false);
  });
});
