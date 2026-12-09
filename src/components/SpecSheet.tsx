import type { Measurement, SpecSheetData } from "@/content/projects";

export interface SpecRow {
  label: string;
  measurement: Measurement;
  unit?: string;
  /** Short context shown under the label, e.g. "mobile". */
  qualifier?: string;
}

export function specRows(spec: SpecSheetData): SpecRow[] {
  const rows: SpecRow[] = [
    { label: "Lighthouse Perf.", qualifier: "mobile", measurement: spec.lighthousePerformance },
    { label: "Lighthouse A11y", measurement: spec.lighthouseAccessibility },
    { label: "axe violations", measurement: spec.axeViolations },
    { label: "Tests", qualifier: "unit + e2e", measurement: spec.testCount },
    { label: "JS bundle", qualifier: "first load, gzip", measurement: spec.jsBundleKb, unit: "kB" },
  ];
  // A measurement can say more precisely what it measured than the row's default.
  return rows.map((row) => ({ ...row, qualifier: row.measurement.qualifier ?? row.qualifier }));
}

export function MeasurementValue({ measurement, unit }: { measurement: Measurement; unit?: string }) {
  if (measurement.value === null) {
    return (
      <>
        <span aria-hidden="true">—</span>
        <span className="sr-only">Not measured yet</span>
      </>
    );
  }
  return (
    <>
      <span className="tabular-nums">
        {measurement.display ?? measurement.value}
        {unit ? <span className="text-muted"> {unit}</span> : null}
      </span>
      {measurement.measuredOn ? (
        <span className="ml-2 text-muted">
          <span className="sr-only">measured </span>
          <time dateTime={measurement.measuredOn}>{measurement.measuredOn}</time>
        </span>
      ) : null}
      {measurement.note ? (
        <span className="mt-0.5 block text-[0.625rem] leading-4 text-muted">{measurement.note}</span>
      ) : null}
    </>
  );
}

/**
 * A project's spec block: stack plus measured numbers, each with the date
 * it was measured. Anything not measured yet reads "—".
 */
export function SpecSheet({
  spec,
  stack,
  title = "Spec sheet",
  headingLevel = 3,
  id,
  compact = false,
}: {
  spec: SpecSheetData;
  stack: readonly string[];
  title?: string;
  headingLevel?: 2 | 3 | 4;
  id: string;
  compact?: boolean;
}) {
  const H = `h${headingLevel}` as "h2" | "h3" | "h4";
  const rows = specRows(spec);
  const measuredCount = rows.filter((r) => r.measurement.value !== null).length;
  const anyMeasured = measuredCount > 0;
  return (
    <div className="border border-ink" data-testid="spec-sheet">
      <div className="flex items-baseline justify-between gap-4 border-b border-ink px-3 py-2">
        <H id={id} className="caption text-ink">
          {title}
        </H>
        <span className="caption">
          {measuredCount} of {rows.length} measured
        </span>
      </div>
      <dl className="font-mono text-xs">
        {!compact ? (
          <div className="grid grid-cols-[minmax(0,9.5rem)_1fr] gap-x-3 border-b border-rule px-3 py-2">
            <dt className="text-muted">Stack</dt>
            <dd className="leading-5">{stack.join(" · ")}</dd>
          </div>
        ) : null}
        {rows.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-[minmax(0,9.5rem)_1fr] gap-x-3 border-b border-rule px-3 py-2 last:border-b-0"
          >
            <dt className="text-muted">
              {row.label}
              {row.qualifier ? (
                <span className="block text-[0.625rem] leading-4">{row.qualifier}</span>
              ) : null}
            </dt>
            <dd>
              <MeasurementValue measurement={row.measurement} unit={row.unit} />
            </dd>
          </div>
        ))}
      </dl>
      {spec.basis || !anyMeasured ? (
        <p
          className="border-t border-ink px-3 py-2 font-mono text-[0.625rem] leading-4 text-muted"
          data-testid="spec-basis"
        >
          {spec.basis ?? "“—” = not measured yet. Only real, dated measurements go here."}
        </p>
      ) : null}
    </div>
  );
}
