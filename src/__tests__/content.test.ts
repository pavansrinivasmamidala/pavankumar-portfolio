import { getAdjacentProjects, getProject, projects } from "@/content/projects";
import { lighthouseRuns } from "@/content/measurements";
import { projectSlugs } from "@/content/slugs";
import { getContact, siteUrls } from "@/content/site";

describe("projects content", () => {
  it("has the three case studies in order, matching the slugs the proxy allows", () => {
    expect(projects.map((p) => p.slug)).toEqual(["ally-ui", "larkspur-portal", "taskflow"]);
    expect(projects.map((p) => p.slug)).toEqual([...projectSlugs]);
  });

  it("defaults live URLs to the final subdomains and code URLs to GitHub", () => {
    expect(getProject("ally-ui")!.liveUrl).toBe(siteUrls.ui);
    expect(siteUrls.ui).toBe("https://ui.pavankumar.work");
    expect(siteUrls.portal).toBe("https://portal.pavankumar.work");
    expect(siteUrls.taskflow).toBe("https://taskflow.pavankumar.work");
    for (const p of projects) {
      expect(p.codeUrl).toBe(`https://github.com/pavansrinivasmamidala/${p.slug}`);
      expect(p.liveUrl).not.toMatch(/vercel\.app/);
    }
  });

  it("never shows a number without a date (honesty rule)", () => {
    const all = [
      ...projects.flatMap((p) => Object.values(p.spec)),
      ...lighthouseRuns.flatMap((r) => [r.performance, r.accessibility, r.bestPractices, r.seo]),
    ];
    for (const m of all) {
      expect(m.value === null).toBe(m.measuredOn === null);
    }
  });

  it("states that Larkspur is an independent demo with synthetic data", () => {
    const larkspur = getProject("larkspur-portal")!;
    expect(larkspur.disclaimer).toMatch(/independent demo with synthetic data/);
    expect(larkspur.disclaimer).toMatch(/inspired by the healthcare portals I work on/);
    expect(JSON.stringify(larkspur)).not.toMatch(/Elevance/);
  });

  it("wraps around for previous/next navigation", () => {
    expect(getAdjacentProjects("ally-ui").prev.slug).toBe("taskflow");
    expect(getAdjacentProjects("taskflow").next.slug).toBe("ally-ui");
  });
});

describe("getContact", () => {
  it("always has GitHub and hides email and LinkedIn when unset", () => {
    expect(getContact({})).toEqual({
      github: "https://github.com/pavansrinivasmamidala",
      email: null,
      linkedin: null,
    });
  });

  it("shows email and LinkedIn only when valid", () => {
    expect(
      getContact({
        NEXT_PUBLIC_CONTACT_EMAIL: " me@example.com ",
        NEXT_PUBLIC_LINKEDIN_URL: "https://www.linkedin.com/in/x",
      }),
    ).toMatchObject({ email: "me@example.com", linkedin: "https://www.linkedin.com/in/x" });
    expect(
      getContact({
        NEXT_PUBLIC_CONTACT_EMAIL: "not-an-email",
        NEXT_PUBLIC_LINKEDIN_URL: "javascript:alert(1)",
      }),
    ).toMatchObject({ email: null, linkedin: null });
  });
});
