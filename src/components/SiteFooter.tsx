import Link from "next/link";
import { githubProfile, sourceRepo } from "@/content/site";
import { Inspectable } from "./Inspectable";
import { VitalsReadout } from "./VitalsReadout";

export function SiteFooter() {
  return (
    <Inspectable as="footer" name="SiteFooter" className="container-grid mt-auto print:hidden">
      <div className="grid grid-cols-4 gap-x-6 gap-y-8 border-t border-ink py-10 md:grid-cols-12">
        <div className="col-span-4 md:col-span-5">
          <p className="font-mono text-xs uppercase tracking-[0.08em]">Pavan Kumar</p>
          <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
            Built to spec with Next.js, React, TypeScript and Tailwind CSS. Press{" "}
            <kbd className="border border-rule px-1 font-mono text-xs">I</kbd> to inspect any page.
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs uppercase tracking-[0.08em]">
            <li>
              <Link href="/colophon" className="inline-block py-1.5 underline underline-offset-4">
                Colophon
              </Link>
            </li>
            <li>
              <a href={sourceRepo} className="inline-block py-1.5 underline underline-offset-4">
                Site source
              </a>
            </li>
            <li>
              <a href={githubProfile} className="inline-block py-1.5 underline underline-offset-4">
                GitHub
              </a>
            </li>
          </ul>
        </div>
        <div className="col-span-4 md:col-span-6 md:col-start-7">
          <VitalsReadout />
        </div>
      </div>
    </Inspectable>
  );
}
