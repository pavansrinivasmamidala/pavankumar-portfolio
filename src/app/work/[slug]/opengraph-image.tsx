import { getProject, projects } from "@/content/projects";
import { renderOgCard, ogSize } from "@/lib/og";

export const alt = "Case study by Pavan Kumar";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  return renderOgCard({
    caption: project ? `Case study · ${project.index}` : "Case study",
    title: project?.name ?? "Case study",
    subtitle: project ? `${project.kind}${project.disclaimer ? " · synthetic data" : ""}` : "",
    footer: project ? project.stack.slice(0, 4).join(" · ") : "Pavan Kumar",
  });
}
