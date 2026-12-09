import { render, screen, within } from "@testing-library/react";
import { axe } from "jest-axe";
import { SpecSheet } from "@/components/SpecSheet";
import { measured, unmeasured, type SpecSheetData } from "@/content/projects";

const empty: SpecSheetData = {
  lighthousePerformance: unmeasured,
  lighthouseAccessibility: unmeasured,
  axeViolations: unmeasured,
  testCount: unmeasured,
  jsBundleKb: unmeasured,
};

describe("SpecSheet", () => {
  it("renders every unmeasured stat as — with a screen-reader explanation", () => {
    render(<SpecSheet id="s" spec={empty} stack={["React", "TypeScript"]} />);
    const sheet = screen.getByTestId("spec-sheet");
    expect(within(sheet).getAllByText("—")).toHaveLength(5);
    expect(within(sheet).getAllByText("Not measured yet")).toHaveLength(5);
    expect(sheet).toHaveTextContent("0 of 5 measured");
    expect(sheet).toHaveTextContent("React · TypeScript");
  });

  it("shows a measured value together with the date it was measured", () => {
    render(
      <SpecSheet
        id="s"
        spec={{
          ...empty,
          lighthousePerformance: measured(98, "2026-12-09"),
          jsBundleKb: measured(84.2, "2026-12-10"),
        }}
        stack={["React"]}
      />,
    );
    const sheet = screen.getByTestId("spec-sheet");
    expect(sheet).toHaveTextContent("98");
    expect(sheet).toHaveTextContent("84.2 kB");
    const dates = sheet.querySelectorAll("time");
    expect([...dates].map((d) => d.getAttribute("datetime"))).toEqual(["2026-12-09", "2026-12-10"]);
    expect(sheet).toHaveTextContent("2 of 5 measured");
    expect(within(sheet).getAllByText("—")).toHaveLength(3);
  });

  it("shows a range, a project-specific qualifier, a note and the basis line", () => {
    render(
      <SpecSheet
        id="s"
        spec={{
          ...empty,
          jsBundleKb: measured(231, "2026-12-09", {
            display: "216–231",
            qualifier: "first load, transferred",
            note: "Range across 3 pages",
          }),
          basis: "Measured locally on production builds, 2026-12-09. Not live-site figures.",
        }}
        stack={["React"]}
      />,
    );
    const sheet = screen.getByTestId("spec-sheet");
    expect(sheet).toHaveTextContent("216–231 kB");
    expect(sheet).not.toHaveTextContent("first load, gzip");
    expect(sheet).toHaveTextContent("first load, transferred");
    expect(sheet).toHaveTextContent("Range across 3 pages");
    expect(screen.getByTestId("spec-basis")).toHaveTextContent(/^Measured locally on production builds/);
    expect(sheet).not.toHaveTextContent("not measured yet. Only real");
  });

  it("has no axe violations", async () => {
    const { container } = render(<SpecSheet id="s" spec={empty} stack={["React"]} headingLevel={2} />);
    expect(screen.getByRole("heading", { level: 2, name: "Spec sheet" })).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("measured()", () => {
  it("rejects dates that aren't YYYY-MM-DD", () => {
    expect(() => measured(1, "12/09/2026")).toThrow(/YYYY-MM-DD/);
  });
});
