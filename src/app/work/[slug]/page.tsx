import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalMark } from "@/components/ExternalMark";
import { Inspectable } from "@/components/Inspectable";
import { PlaceholderFrame } from "@/components/PlaceholderFrame";
import { SpecSheet } from "@/components/SpecSheet";
import { getAdjacentProjects, getProject, projects, type Project } from "@/content/projects";
import { hostOf } from "@/content/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const title = `${project.name} — case study`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { type: "article", title, description: project.summary, url: `/work/${project.slug}` },
    twitter: { card: "summary_large_image", title, description: project.summary },
  };
}

const chapters = [
  { id: "problem", label: "Problem" },
  { id: "built", label: "What I built" },
  { id: "decisions", label: "Key decisions" },
  { id: "accessibility", label: "Accessibility" },
  { id: "performance", label: "Performance" },
  { id: "testing", label: "Testing" },
  { id: "stack", label: "Stack & spec" },
] as const;

function Chapter({
  id,
  number,
  title,
  children,
}: {
  id: string;
  number: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Inspectable
      as="section"
      name="CaseStudyChapter"
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-6 border-t border-ink pb-12 pt-6"
    >
      <p className="caption" aria-hidden="true">
        {String(number).padStart(2, "0")}
      </p>
      <h2 id={`${id}-title`} className="mt-1 text-2xl font-semibold tracking-tight">
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </Inspectable>
  );
}

function Bullets({ items }: { items: readonly string[] }) {
  return (
    <ul className="grid max-w-prose gap-2 leading-7">
      {items.map((t) => (
        <li key={t} className="flex gap-3">
          <span aria-hidden="true" className="mt-[0.8em] h-px w-3 shrink-0 bg-accent" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <ul className="flex flex-wrap gap-3">
      <li>
        <a
          href={project.liveUrl}
          className="inline-flex h-11 items-center bg-ink px-5 font-mono text-xs uppercase tracking-[0.08em] text-paper transition-colors duration-150 hover:bg-accent hover:text-[#141414]"
          data-testid="live-link"
        >
          Live site
          <ExternalMark />
        </a>
      </li>
      <li>
        <a
          href={project.codeUrl}
          className="inline-flex h-11 items-center border border-ink px-5 font-mono text-xs uppercase tracking-[0.08em] transition-colors duration-150 hover:bg-ink hover:text-paper"
          data-testid="code-link"
        >
          View code
          <ExternalMark />
        </a>
      </li>
    </ul>
  );
}

export default async function CaseStudy({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const { prev, next } = getAdjacentProjects(project.slug);

  return (
    <article aria-labelledby="case-title" className="container-grid">
      <Inspectable as="header" name="CaseStudyHeader" className="pb-12 pt-8 md:pb-16 md:pt-12">
        <nav aria-label="Breadcrumb">
          <ol className="caption flex flex-wrap gap-2">
            <li>
              <Link href="/#work" className="underline underline-offset-4 hover:text-ink">
                Work
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <span aria-current="page">{project.name}</span>
            </li>
          </ol>
        </nav>
        <div className="mt-8 grid grid-cols-4 gap-x-6 gap-y-8 md:grid-cols-12">
          <div className="col-span-4 md:col-span-7">
            <p className="caption">
              {project.index} · {project.kind}
            </p>
            <h1
              id="case-title"
              className="mt-3 text-[clamp(2.75rem,8vw,6rem)] font-semibold leading-[0.9] tracking-[-0.045em]"
            >
              {project.name}
              <span className="text-accent">.</span>
            </h1>
            <p className="mt-6 max-w-[42ch] text-xl leading-snug tracking-tight md:text-2xl">
              {project.summary}
            </p>
            {project.disclaimer ? (
              <p
                className="mt-6 max-w-prose border-l-4 border-accent bg-wash px-4 py-3 text-sm leading-6"
                data-testid="disclaimer"
              >
                <strong className="font-semibold">Independent demo · synthetic data.</strong>{" "}
                {project.disclaimer}
              </p>
            ) : null}
            <div className="mt-8">
              <ProjectLinks project={project} />
            </div>
          </div>
          <div className="col-span-4 md:col-span-5">
            <PlaceholderFrame index={project.index} name={project.name} url={project.liveUrl} />
          </div>
        </div>
      </Inspectable>

      <div className="grid grid-cols-4 gap-x-6 md:grid-cols-12">
        <Inspectable
          as="aside"
          name="ChapterIndex"
          aria-label="On this page"
          className="col-span-4 md:col-span-3"
        >
          <div className="md:sticky md:top-6">
            <p className="caption border-t border-ink pt-6">On this page</p>
            <ol className="mt-3 grid gap-1 pb-8 font-mono text-xs">
              {chapters.map((c, i) => (
                <li key={c.id}>
                  <a
                    href={`#${c.id}`}
                    className="inline-flex gap-3 py-1 hover:underline hover:underline-offset-4"
                  >
                    <span aria-hidden="true" className="text-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {c.label}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </Inspectable>

        <div className="col-span-4 min-w-0 md:col-span-9">
          <Chapter id="problem" number={1} title="Problem">
            <div className="grid max-w-prose gap-4 leading-7">
              {project.problem.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </Chapter>
          <Chapter id="built" number={2} title="What I built">
            <Bullets items={project.built} />
          </Chapter>
          <Chapter id="decisions" number={3} title="Key engineering decisions">
            <ol className="grid gap-px border border-rule bg-rule">
              {project.decisions.map((d, i) => (
                <li key={d.title} className="grid gap-x-6 bg-paper p-5 md:grid-cols-[3rem_1fr]">
                  <span aria-hidden="true" className="font-mono text-2xl font-bold leading-7">
                    {String.fromCharCode(65 + i)}
                  </span>
                  <div>
                    <h3 className="font-semibold leading-7">{d.title}</h3>
                    <p className="mt-1 max-w-prose leading-7 text-muted">{d.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Chapter>
          <Chapter id="accessibility" number={4} title="Accessibility">
            <Bullets items={project.accessibility} />
          </Chapter>
          <Chapter id="performance" number={5} title="Performance">
            <Bullets items={project.performance} />
          </Chapter>
          <Chapter id="testing" number={6} title="Testing">
            <Bullets items={project.testing} />
          </Chapter>
          <Chapter id="stack" number={7} title="Stack & spec sheet">
            <div className="grid gap-8 lg:grid-cols-2">
              <div>
                <h3 className="caption">Stack</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <li key={s} className="border border-rule px-2.5 py-1 font-mono text-xs">
                      {s}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <h3 className="caption">Links</h3>
                  <dl className="mt-3 grid gap-2 font-mono text-xs">
                    <div className="flex gap-3">
                      <dt className="w-12 text-muted">Live</dt>
                      <dd>
                        <a href={project.liveUrl} className="link break-all">
                          {hostOf(project.liveUrl)}
                        </a>
                      </dd>
                    </div>
                    <div className="flex gap-3">
                      <dt className="w-12 text-muted">Code</dt>
                      <dd>
                        <a href={project.codeUrl} className="link break-all">
                          {project.codeUrl.replace(/^https:\/\//, "")}
                        </a>
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
              <SpecSheet
                id="spec-sheet-title"
                spec={project.spec}
                stack={project.stack}
                title={`${project.name} spec sheet`}
              />
            </div>
          </Chapter>
        </div>
      </div>

      <Inspectable
        as="nav"
        name="ProjectPager"
        aria-label="More projects"
        className="border-t border-ink py-10"
      >
        <ul className="grid gap-6 sm:grid-cols-2">
          <li>
            <Link href={`/work/${prev.slug}`} className="group block">
              <span className="caption block">Previous project</span>
              <span className="mt-1 block text-2xl font-semibold tracking-tight group-hover:underline group-hover:underline-offset-4">
                ← {prev.name}
              </span>
            </Link>
          </li>
          <li className="sm:text-right">
            <Link href={`/work/${next.slug}`} className="group block">
              <span className="caption block">Next project</span>
              <span className="mt-1 block text-2xl font-semibold tracking-tight group-hover:underline group-hover:underline-offset-4">
                {next.name} →
              </span>
            </Link>
          </li>
        </ul>
      </Inspectable>
    </article>
  );
}
