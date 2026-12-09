import Link from "next/link";
import { Inspectable } from "./Inspectable";
import { InspectMode } from "./InspectMode";
import { ThemeToggle } from "./ThemeToggle";

const nav = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#principles", label: "Principles" },
  { href: "/#contact", label: "Contact" },
  { href: "/colophon", label: "Colophon" },
] as const;

export function SiteHeader() {
  return (
    <Inspectable as="header" name="SiteHeader" className="container-grid print:hidden">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-5">
        <Link href="/" className="group inline-flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid size-9 place-items-center bg-ink font-mono text-sm font-bold tracking-tight text-paper"
          >
            PK
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.08em] max-[22rem]:sr-only">
            Pavan Kumar
          </span>
        </Link>
        <div className="contents md:flex md:flex-wrap md:items-center md:gap-x-6 md:gap-y-3">
          <nav aria-label="Primary" className="order-last w-full md:order-none md:w-auto">
            <ul className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs uppercase tracking-[0.06em] sm:gap-x-5 sm:tracking-[0.08em]">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-block py-1.5 underline-offset-4 hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <InspectMode />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </Inspectable>
  );
}
