import Link from "next/link";
import type { Project } from "@/content/projects";
import { Inspectable } from "./Inspectable";
import { PlaceholderFrame } from "./PlaceholderFrame";
import { SpecSheet } from "./SpecSheet";
import { ExternalMark } from "./ExternalMark";

export function ProjectCard({ project }: { project: Project }) {
  const nameId = `${project.slug}-name`;
  return (
    <Inspectable
      as="article"
      name="ProjectCard"
      aria-labelledby={nameId}
      className="grid grid-cols-4 gap-x-6 gap-y-6 md:grid-cols-9 print:block"
      data-testid="project-card"
    >
      <div className="col-span-4 md:order-2 md:col-span-4 print:hidden">
        <PlaceholderFrame index={project.index} name={project.name} url={project.liveUrl} />
      </div>
      <div className="col-span-4 md:order-1 md:col-span-5">
        <p className="caption print:hidden">
          {project.index} · {project.kind}
        </p>
        <h3
          id={nameId}
          className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl print:mt-0 print:inline print:text-sm"
        >
          <Link
            href={`/work/${project.slug}`}
            className="hover:underline hover:decoration-2 hover:underline-offset-4"
          >
            {project.name}
          </Link>
        </h3>
        <p className="mt-3 max-w-prose leading-7 text-muted print:mt-0 print:max-w-none print:leading-[1.35]">
          {project.summary}
        </p>
        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs uppercase tracking-[0.08em] print:mt-0">
          <li className="print:hidden">
            <Link href={`/work/${project.slug}`} className="link inline-block py-1.5">
              Case study<span className="sr-only">: {project.name}</span>
            </Link>
          </li>
          <li>
            <a
              href={project.liveUrl}
              className="link print-url inline-block py-1.5 print:py-0"
              data-print-url={project.liveUrl}
            >
              Live site<span className="sr-only">: {project.name}</span>
              <ExternalMark />
            </a>
          </li>
          <li className="print:hidden">
            <a href={project.codeUrl} className="link inline-block py-1.5">
              View code<span className="sr-only">: {project.name}</span>
              <ExternalMark />
            </a>
          </li>
        </ul>
        <div className="mt-6 print:hidden">
          <SpecSheet id={`${project.slug}-spec`} headingLevel={4} spec={project.spec} stack={project.stack} />
        </div>
      </div>
    </Inspectable>
  );
}
