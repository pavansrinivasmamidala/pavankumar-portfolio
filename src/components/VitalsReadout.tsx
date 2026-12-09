"use client";

import { useEffect, useState } from "react";
import {
  VITAL_LABELS,
  VITAL_ORDER,
  formatRating,
  formatVital,
  type VitalName,
  type VitalReading,
} from "@/lib/vitals";

type Readings = Partial<Record<VitalName, VitalReading>>;

const RATING_MARK: Record<VitalReading["rating"], string> = {
  good: "bg-ink",
  "needs-improvement": "bg-accent",
  poor: "bg-accent",
};

/**
 * This page's own Core Web Vitals, measured in the visitor's browser with
 * the web-vitals library. Loaded after hydration so it never competes
 * with the page it measures; buffered entries mean nothing is missed.
 */
export function VitalsReadout() {
  const [readings, setReadings] = useState<Readings>({});

  useEffect(() => {
    let active = true;
    import("web-vitals").then(({ onLCP, onCLS, onINP }) => {
      if (!active) return;
      const report = (name: VitalName) => (m: { value: number; rating: VitalReading["rating"] }) => {
        if (!active) return;
        setReadings((r) => ({ ...r, [name]: { value: m.value, rating: m.rating } }));
      };
      onLCP(report("LCP"), { reportAllChanges: true });
      onCLS(report("CLS"), { reportAllChanges: true });
      onINP(report("INP"), { reportAllChanges: true });
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section aria-labelledby="vitals-title" className="min-w-0" data-testid="vitals">
      <h2 id="vitals-title" className="caption">
        This page · live Core Web Vitals
      </h2>
      <dl className="mt-2 grid grid-cols-3 gap-x-4 font-mono text-xs">
        {VITAL_ORDER.map((name) => {
          const r = readings[name];
          return (
            <div key={name} className="min-w-0 border-t border-rule pt-2" data-vital={name}>
              <dt>
                <abbr title={VITAL_LABELS[name]} className="no-underline">
                  {name}
                </abbr>
              </dt>
              <dd className="mt-1 tabular-nums">
                {r ? (
                  <>
                    <span data-testid={`vital-${name}`}>{formatVital(name, r.value)}</span>
                    <span className="mt-0.5 flex items-center gap-1.5 text-muted">
                      <span aria-hidden="true" className={`inline-block size-1.5 ${RATING_MARK[r.rating]}`} />
                      {formatRating(r.rating)}
                    </span>
                  </>
                ) : (
                  <>
                    <span aria-hidden="true">—</span>
                    <span className="sr-only">not measured yet</span>
                    <span className="mt-0.5 block text-muted">
                      {name === "INP" ? "interact to measure" : "measuring"}
                    </span>
                  </>
                )}
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
