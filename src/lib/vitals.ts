export type VitalName = "LCP" | "CLS" | "INP";
export type VitalRating = "good" | "needs-improvement" | "poor";

export interface VitalReading {
  value: number;
  rating: VitalRating;
}

export const VITAL_ORDER: readonly VitalName[] = ["LCP", "CLS", "INP"];

export const VITAL_LABELS: Record<VitalName, string> = {
  LCP: "Largest Contentful Paint",
  CLS: "Cumulative Layout Shift",
  INP: "Interaction to Next Paint",
};

export function formatVital(name: VitalName, value: number): string {
  if (name === "CLS") return value.toFixed(value < 0.1 ? 3 : 2);
  if (value >= 1000) return `${(value / 1000).toFixed(2)} s`;
  return `${Math.round(value)} ms`;
}

export function formatRating(rating: VitalRating): string {
  return rating === "needs-improvement" ? "needs work" : rating;
}
