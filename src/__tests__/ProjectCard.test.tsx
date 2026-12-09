import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/content/projects";

// jsdom has no CSS, so the visually-hidden suffix may be joined with a space.
const linkName = (label: string, name: string) => new RegExp(`^${label} ?: ${name}$`);

describe("ProjectCard", () => {
  it.each(projects.map((p) => [p.name, p] as const))(
    "%s: links, spec sheet and placeholder",
    async (_, p) => {
      const { container } = render(<ProjectCard project={p} />);
      expect(screen.getByRole("article", { name: p.name })).toBeInTheDocument();
      expect(screen.getByRole("link", { name: linkName("Case study", p.name) })).toHaveAttribute(
        "href",
        `/work/${p.slug}`,
      );
      expect(screen.getByRole("link", { name: linkName("Live site", p.name) })).toHaveAttribute(
        "href",
        p.liveUrl,
      );
      expect(screen.getByRole("link", { name: linkName("View code", p.name) })).toHaveAttribute(
        "href",
        p.codeUrl,
      );
      expect(screen.getByRole("heading", { level: 4, name: "Spec sheet" })).toBeInTheDocument();
      expect(screen.getByText("Screenshot pending")).toBeInTheDocument();
      expect(await axe(container)).toHaveNoViolations();
    },
  );
});
