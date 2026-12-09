import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { InspectMode } from "@/components/InspectMode";
import { Inspectable } from "@/components/Inspectable";

function Page() {
  return (
    <>
      <header>
        <InspectMode />
      </header>
      <main>
        <Inspectable as="section" name="WorkSection" aria-label="Selected work">
          <h2>Selected work</h2>
          <label>
            Search <input type="text" />
          </label>
        </Inspectable>
        <Inspectable name="Plain">
          <p>Body</p>
        </Inspectable>
      </main>
    </>
  );
}

const html = () => document.documentElement;
const status = () => screen.getByRole("status");

afterEach(() => html().removeAttribute("data-inspect"));

describe("Inspect mode", () => {
  it("is off by default and silent on load", () => {
    render(<Page />);
    const button = screen.getByRole("button", { name: "Inspect" });
    expect(button).toHaveAttribute("aria-pressed", "false");
    expect(button).toHaveAttribute("aria-keyshortcuts", "I");
    expect(html()).not.toHaveAttribute("data-inspect");
    expect(status()).toBeEmptyDOMElement();
    expect(screen.queryByTestId("inspect-grid")).not.toBeInTheDocument();
  });

  it("toggles with the button and announces the change", async () => {
    const user = userEvent.setup();
    render(<Page />);
    const button = screen.getByRole("button", { name: "Inspect" });

    await user.click(button);
    expect(button).toHaveAttribute("aria-pressed", "true");
    expect(html()).toHaveAttribute("data-inspect", "on");
    expect(status()).toHaveTextContent("Inspect mode on. 2 elements outlined");
    expect(status()).toHaveTextContent("Press Escape to exit.");
    expect(screen.getByTestId("inspect-grid")).toHaveAttribute("aria-hidden", "true");

    await user.click(button);
    expect(button).toHaveAttribute("aria-pressed", "false");
    expect(html()).not.toHaveAttribute("data-inspect");
    expect(status()).toHaveTextContent("Inspect mode off.");
  });

  it("toggles with the I key and exits with Escape", async () => {
    const user = userEvent.setup();
    render(<Page />);
    await user.keyboard("i");
    expect(html()).toHaveAttribute("data-inspect", "on");
    await user.keyboard("{Escape}");
    expect(html()).not.toHaveAttribute("data-inspect");
    expect(status()).toHaveTextContent("Inspect mode off.");
    await user.keyboard("I");
    expect(html()).toHaveAttribute("data-inspect", "on");
  });

  it("ignores I while typing and with modifier keys", async () => {
    const user = userEvent.setup();
    render(<Page />);
    await user.click(screen.getByRole("textbox", { name: "Search" }));
    await user.keyboard("i");
    expect(html()).not.toHaveAttribute("data-inspect");
    expect(screen.getByRole("textbox")).toHaveValue("i");
    await user.click(document.body);
    await user.keyboard("{Control>}i{/Control}");
    expect(html()).not.toHaveAttribute("data-inspect");
  });

  it("labels inspectables with aria-hidden tags carrying live metrics", async () => {
    const user = userEvent.setup();
    const { container } = render(<Page />);
    const tag = container.querySelector('[data-inspect="WorkSection"] > [data-inspect-tag]')!;
    expect(tag).toHaveAttribute("aria-hidden", "true");
    expect(tag).toHaveTextContent("<WorkSection>");
    await user.keyboard("i");
    expect(tag.getAttribute("data-meta")).toMatch(/^role=region "Selected work"/);
  });

  it("has no axe violations, on or off", async () => {
    const { container } = render(<Page />);
    expect(await axe(container)).toHaveNoViolations();
    await act(async () => {
      screen.getByRole("button", { name: "Inspect" }).click();
    });
    expect(await axe(container)).toHaveNoViolations();
  });
});
