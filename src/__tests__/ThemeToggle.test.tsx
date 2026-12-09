import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { ThemeToggle } from "@/components/ThemeToggle";
import { THEME_STORAGE_KEY, themeInitScript } from "@/lib/theme";

function mockSystemDark(dark: boolean) {
  window.matchMedia = jest.fn().mockImplementation((query: string) => ({
    matches: dark && query.includes("dark"),
    media: query,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  }));
}

beforeEach(() => {
  localStorage.clear();
  document.documentElement.removeAttribute("data-theme");
  mockSystemDark(false);
});

describe("theme init script (no flash on load)", () => {
  it("applies a saved theme to <html> before React runs", () => {
    localStorage.setItem(THEME_STORAGE_KEY, "dark");
    new Function(themeInitScript)();
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
  });

  it("leaves <html> alone without a saved choice, so CSS follows the system", () => {
    new Function(themeInitScript)();
    expect(document.documentElement).not.toHaveAttribute("data-theme");
  });

  it("ignores junk values", () => {
    localStorage.setItem(THEME_STORAGE_KEY, "<script>");
    new Function(themeInitScript)();
    expect(document.documentElement).not.toHaveAttribute("data-theme");
  });
});

describe("ThemeToggle", () => {
  it("reflects the system preference when nothing is saved", () => {
    mockSystemDark(true);
    render(<ThemeToggle />);
    expect(screen.getByRole("button", { name: "Dark" })).toHaveAttribute("aria-pressed", "true");
  });

  it("switches theme, applies it to <html> and remembers it", async () => {
    const user = userEvent.setup();
    render(<ThemeToggle />);
    const button = screen.getByRole("button", { name: "Dark" });
    expect(button).toHaveAttribute("aria-pressed", "false");

    await user.click(button);
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");
    expect(button).toHaveAttribute("aria-pressed", "true");

    await user.click(button);
    expect(document.documentElement).toHaveAttribute("data-theme", "light");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
    expect(button).toHaveAttribute("aria-pressed", "false");
  });

  it("is operable from the keyboard and has no axe violations", async () => {
    const user = userEvent.setup();
    const { container } = render(<ThemeToggle />);
    await user.tab();
    expect(screen.getByRole("button", { name: "Dark" })).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(await axe(container)).toHaveNoViolations();
  });
});
