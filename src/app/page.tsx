import type { Metadata } from "next";
import Link from "next/link";
import { Inspectable } from "@/components/Inspectable";
import { ProjectCard } from "@/components/ProjectCard";
import { Section } from "@/components/Section";
import { ExternalMark } from "@/components/ExternalMark";
import { education, experience, heroFacts, person, principles, skillGroups } from "@/content/profile";
import { projects } from "@/content/projects";
import { getContact, hostOf } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  jobTitle: person.jobTitle,
};

export default function Home() {
  const contact = getContact();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />

      {/* Hero */}
      <Inspectable
        as="section"
        name="Hero"
        aria-labelledby="hero-title"
        className="container-grid print-tight pb-16 pt-10 md:pb-24 md:pt-16"
      >
        <p className="caption print:hidden">Front-end engineering · Portfolio</p>
        <h1
          id="hero-title"
          className="mt-6 text-[clamp(3.75rem,14vw,11rem)] font-semibold leading-[0.84] tracking-[-0.055em] print:mt-1 print:text-[3rem] print:leading-none print:tracking-[-0.04em]"
        >
          <span className="block print:inline">Pavan</span>{" "}
          <span className="block print:inline">
            Kumar<span className="text-accent">.</span>
          </span>
        </h1>
        <div aria-hidden="true" className="mt-5 flex items-center gap-3 print:hidden">
          <span className="h-3 w-px bg-muted" />
          <span className="h-px flex-1 bg-muted" />
          <span className="shrink-0 font-mono text-[0.625rem] uppercase tracking-[0.08em] text-muted">
            h1 · clamp(3.75rem, 14vw, 11rem) · leading 0.84
          </span>
          <span className="h-px w-8 bg-muted" />
          <span className="h-3 w-px bg-muted" />
        </div>

        <div className="mt-10 grid grid-cols-4 gap-x-6 gap-y-10 md:grid-cols-12 print:mt-2 print:gap-y-2">
          <div className="col-span-4 md:col-span-7">
            <p className="font-mono text-sm uppercase tracking-[0.08em] print:mt-1">{person.titleLine}</p>
            <p className="mt-4 max-w-[34ch] text-2xl leading-snug tracking-tight md:text-3xl print:mt-1 print:max-w-none print:text-base">
              {person.positioning}
            </p>
            <ul className="mt-8 flex flex-wrap gap-3 print:hidden">
              <li>
                <Link
                  href="#work"
                  className="inline-flex h-11 items-center bg-ink px-5 font-mono text-xs uppercase tracking-[0.08em] text-paper transition-colors duration-150 hover:bg-accent hover:text-[#141414]"
                >
                  Selected work
                </Link>
              </li>
              <li>
                <Link
                  href="/colophon"
                  className="inline-flex h-11 items-center border border-ink px-5 font-mono text-xs uppercase tracking-[0.08em] transition-colors duration-150 hover:bg-ink hover:text-paper"
                >
                  How this site is built
                </Link>
              </li>
            </ul>
          </div>
          <dl className="col-span-4 self-end border-t border-ink md:col-span-4 md:col-start-9 print:grid print:grid-cols-2 print:gap-x-6">
            {heroFacts.map((f) => (
              <div
                key={f.label}
                className="grid grid-cols-[6.5rem_1fr] gap-x-3 border-b border-rule py-2.5 print:py-1"
              >
                <dt className="caption self-center">{f.label}</dt>
                <dd className="text-sm">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Inspectable>

      <div className="container-grid">
        <Section
          id="work"
          index="01 / Selected work"
          title="Selected work"
          name="WorkSection"
          intro="Three projects, each with a spec sheet. Every number is real and dated; until the sites are deployed, they come from local production builds."
        >
          <ol className="grid gap-14 md:gap-20 print:gap-1.5">
            {projects.map((p) => (
              <li key={p.slug}>
                <ProjectCard project={p} />
              </li>
            ))}
          </ol>
        </Section>

        <Section id="experience" index="02 / Experience" title="Experience" name="ExperienceTimeline">
          <ol className="relative border-l border-ink">
            {experience.map((role) => (
              <li
                key={role.company}
                className="relative pb-10 pl-6 last:pb-0 md:pl-8 print:pb-1.5 print:pl-4"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[5px] top-1.5 size-[9px] border border-ink ${role.end === null ? "bg-accent" : "bg-paper"}`}
                />
                <div className="grid gap-x-6 gap-y-2 md:grid-cols-9 print:grid-cols-9 print:gap-y-0">
                  <p className="caption md:col-span-2 md:pt-1 print:col-span-2">
                    <time dateTime={role.start}>{role.startLabel}</time> –{" "}
                    {role.end ? <time dateTime={role.end}>{role.endLabel}</time> : role.endLabel}
                  </p>
                  <div className="md:col-span-7 print:col-span-7">
                    <h3 className="text-xl font-semibold tracking-tight print:text-sm">
                      {role.company}
                      <span className="font-normal text-muted"> · {role.title}</span>
                    </h3>
                    {role.note ? <p className="caption mt-1 print:hidden">{role.note}</p> : null}
                    <ul className="mt-3 grid gap-1.5 leading-7 print:mt-0.5 print:gap-0 print:leading-[1.35]">
                      {role.points.map((pt) => (
                        <li key={pt} className="flex gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-[0.8em] h-px w-3 shrink-0 bg-muted print:mt-[0.55em]"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-10 grid gap-x-6 gap-y-2 border-t border-rule pt-6 md:grid-cols-9 print:mt-2 print:grid-cols-9 print:pt-1.5">
            <h3 className="caption md:col-span-2 md:pt-1 print:col-span-2">Education</h3>
            <p className="md:col-span-7 print:col-span-7">
              <span className="font-semibold">{education.degree}</span>, {education.school}
              <span className="text-muted">
                {" "}
                · <time dateTime={education.start}>{education.startLabel}</time> –{" "}
                <time dateTime={education.end}>{education.endLabel}</time>
              </span>
            </p>
          </div>
        </Section>

        <Section id="skills" index="03 / Skills" title="Skills" name="SkillsGrid">
          <div className="grid gap-px border border-rule bg-rule sm:grid-cols-2">
            {skillGroups.map((g, i) => (
              <div key={g.label} className={`bg-paper p-5 print:p-1.5 ${i === 0 ? "sm:col-span-2" : ""}`}>
                <h3 className="caption">{g.label}</h3>
                <ul className="mt-3 flex flex-wrap gap-x-1 gap-y-1.5 text-sm print:mt-0.5 print:gap-y-0">
                  {g.items.map((item, j) => (
                    <li key={item}>
                      {item}
                      {j < g.items.length - 1 ? (
                        <span aria-hidden="true" className="text-muted">
                          {" "}
                          ·
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ul>
                {g.note ? <p className="mt-3 font-mono text-xs text-muted print:mt-0.5">{g.note}</p> : null}
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="principles"
          index="04 / Principles"
          title="Principles"
          name="Principles"
          className="print:hidden"
        >
          <ol className="grid gap-px border border-rule bg-rule md:grid-cols-2">
            {principles.map((p, i) => (
              <li key={p.id} className="bg-paper p-6 md:p-8">
                <p
                  aria-hidden="true"
                  className="flex items-end gap-3 font-mono text-5xl font-bold leading-none tracking-tighter"
                >
                  {String(i + 1).padStart(2, "0")}
                  <span className="mb-1.5 h-2 w-8 bg-accent" />
                </p>
                <h3 className="mt-5 text-xl font-semibold tracking-tight">
                  {p.title}
                  <span className="caption ml-2 align-middle">{p.label}</span>
                </h3>
                <p className="mt-2 leading-7 text-muted">{p.body}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="contact" index="05 / Contact" title="Contact" name="Contact">
          <p className="max-w-[40ch] text-2xl leading-snug tracking-tight md:text-3xl print:hidden">
            The best way to reach me is below.
          </p>
          <p className="mt-3 max-w-prose leading-7 text-muted print:hidden">
            GitHub has the source for this site and all three projects.
          </p>
          <ul className="mt-8 grid border-t border-ink md:grid-cols-3 print:mt-1 print:flex print:gap-6 print:border-0">
            <li className="border-b border-rule md:border-b-0 md:border-r md:last:border-r-0 print:border-0">
              <a
                href={contact.github}
                className="group block py-5 md:pr-6 print:py-0"
                data-testid="contact-github"
              >
                <span className="caption block">GitHub</span>
                <span className="link mt-1 block break-all text-lg">
                  {hostOf(contact.github)}/pavansrinivasmamidala
                  <ExternalMark />
                </span>
              </a>
            </li>
            {contact.email ? (
              <li className="border-b border-rule md:border-b-0 md:border-r md:px-6 md:last:border-r-0 print:border-0 print:px-0">
                <a
                  href={`mailto:${contact.email}`}
                  className="block py-5 print:py-0"
                  data-testid="contact-email"
                >
                  <span className="caption block">Email</span>
                  <span className="link mt-1 block break-all text-lg">{contact.email}</span>
                </a>
              </li>
            ) : null}
            {contact.linkedin ? (
              <li className="md:px-6 print:px-0">
                <a href={contact.linkedin} className="block py-5 print:py-0" data-testid="contact-linkedin">
                  <span className="caption block">LinkedIn</span>
                  <span className="link mt-1 block break-all text-lg">
                    {hostOf(contact.linkedin)}
                    <ExternalMark />
                  </span>
                </a>
              </li>
            ) : null}
          </ul>
        </Section>
      </div>
    </>
  );
}
