import type { Metadata } from "next";
import Link from "next/link";
import { Inspectable } from "@/components/Inspectable";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Not found",
  description: "This page doesn't exist.",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <Inspectable
      as="section"
      name="NotFound"
      aria-labelledby="nf-title"
      className="container-grid pb-24 pt-12 md:pt-20"
    >
      <p className="caption">Error 404 · Page not found</p>
      <h1
        id="nf-title"
        className="mt-4 text-[clamp(3.5rem,13vw,10rem)] font-semibold leading-[0.86] tracking-[-0.05em]"
      >
        Not to spec<span className="text-accent">.</span>
      </h1>
      <div aria-hidden="true" className="mt-5 flex items-center gap-3">
        <span className="h-3 w-px bg-muted" />
        <span className="h-px flex-1 bg-muted" />
        <span className="shrink-0 font-mono text-[0.625rem] uppercase tracking-[0.08em] text-muted">
          expected: a page · found: nothing
        </span>
        <span className="h-px w-8 bg-muted" />
        <span className="h-3 w-px bg-muted" />
      </div>
      <p className="mt-8 max-w-[40ch] text-xl leading-snug tracking-tight md:text-2xl">
        There’s nothing at this address. It may have moved, or the link may have a typo.
      </p>
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <div>
          <h2 className="caption">Start here</h2>
          <ul className="mt-3 grid gap-2">
            <li>
              <Link href="/" className="link text-lg">
                Home
              </Link>
            </li>
            <li>
              <Link href="/colophon" className="link text-lg">
                Colophon
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="caption">Case studies</h2>
          <ul className="mt-3 grid gap-2">
            {projects.map((p) => (
              <li key={p.slug}>
                <Link href={`/work/${p.slug}`} className="link text-lg">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Inspectable>
  );
}
