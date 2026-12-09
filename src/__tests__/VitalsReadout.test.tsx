import { act, render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import { VitalsReadout } from "@/components/VitalsReadout";
import { formatVital } from "@/lib/vitals";

type Cb = (m: { value: number; rating: "good" | "needs-improvement" | "poor" }) => void;
const callbacks: Record<string, Cb> = {};

jest.mock("web-vitals", () => ({
  onLCP: (cb: Cb) => (callbacks.LCP = cb),
  onCLS: (cb: Cb) => (callbacks.CLS = cb),
  onINP: (cb: Cb) => (callbacks.INP = cb),
}));

describe("formatVital", () => {
  it("formats each metric in its natural unit", () => {
    expect(formatVital("LCP", 1240)).toBe("1.24 s");
    expect(formatVital("LCP", 640.4)).toBe("640 ms");
    expect(formatVital("INP", 48)).toBe("48 ms");
    expect(formatVital("CLS", 0.0123)).toBe("0.012");
    expect(formatVital("CLS", 0.25)).toBe("0.25");
  });
});

describe("VitalsReadout", () => {
  it("shows — until each metric is measured, then the live value", async () => {
    render(<VitalsReadout />);
    expect(screen.getByRole("heading", { name: /live Core Web Vitals/i })).toBeInTheDocument();
    expect(screen.getAllByText("not measured yet")).toHaveLength(3);
    expect(screen.getByText("interact to measure")).toBeInTheDocument();

    await act(async () => {
      await Promise.resolve();
    });
    act(() => {
      callbacks.LCP({ value: 1240, rating: "good" });
      callbacks.CLS({ value: 0, rating: "good" });
    });
    expect(screen.getByTestId("vital-LCP")).toHaveTextContent("1.24 s");
    expect(screen.getByTestId("vital-CLS")).toHaveTextContent("0.000");
    expect(screen.getAllByText("not measured yet")).toHaveLength(1);

    act(() => callbacks.INP({ value: 312, rating: "needs-improvement" }));
    expect(screen.getByTestId("vital-INP")).toHaveTextContent("312 ms");
    expect(screen.getByText("needs work")).toBeInTheDocument();
  });

  it("labels each metric with its full name and has no axe violations", async () => {
    const { container } = render(<VitalsReadout />);
    expect(screen.getByTitle("Largest Contentful Paint")).toHaveTextContent("LCP");
    expect(screen.getByTitle("Interaction to Next Paint")).toHaveTextContent("INP");
    expect(await axe(container)).toHaveNoViolations();
  });
});
