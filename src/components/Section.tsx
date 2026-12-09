import type { ReactNode } from "react";
import { Inspectable } from "./Inspectable";

/**
 * A home-page section on the 12-column grid: a hairline rule, a mono index
 * label in the left three columns, content in the right nine.
 */
export function Section({
  id,
  index,
  title,
  name,
  intro,
  children,
  className = "",
}: {
  id: string;
  index: string;
  title: string;
  /** Component name for Inspect mode. */
  name: string;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  const headingId = `${id}-title`;
  return (
    <Inspectable
      as="section"
      name={name}
      id={id}
      aria-labelledby={headingId}
      className={`print-tight scroll-mt-6 border-t border-ink py-16 md:py-24 ${className}`}
    >
      <div className="grid grid-cols-4 gap-x-6 gap-y-8 md:grid-cols-12 print:grid-cols-12 print:gap-y-0">
        <div className="col-span-4 md:col-span-3 print:col-span-2">
          <p className="caption print:hidden" aria-hidden="true">
            {index}
          </p>
          <h2
            id={headingId}
            className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl print:mt-0 print:text-sm"
          >
            {title}
          </h2>
          {intro ? (
            <div className="mt-3 max-w-xs text-sm leading-6 text-muted print:hidden">{intro}</div>
          ) : null}
        </div>
        <div className="col-span-4 min-w-0 md:col-span-9 print:col-span-10">{children}</div>
      </div>
    </Inspectable>
  );
}
