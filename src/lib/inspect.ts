/**
 * Pure helpers for Inspect mode: what devtools would tell you about an
 * element — its ARIA role, accessible name, box size and spacing.
 */

const LANDMARK_SCOPES = "article, aside, main, nav, section";

export function implicitRole(el: Element): string {
  const explicit = el.getAttribute("role");
  if (explicit) return explicit.split(/\s+/)[0];

  const tag = el.tagName.toLowerCase();
  switch (tag) {
    case "header":
      return el.parentElement?.closest(LANDMARK_SCOPES) ? "generic" : "banner";
    case "footer":
      return el.parentElement?.closest(LANDMARK_SCOPES) ? "generic" : "contentinfo";
    case "main":
      return "main";
    case "nav":
      return "navigation";
    case "aside":
      return "complementary";
    case "article":
      return "article";
    case "figure":
      return "figure";
    case "form":
      return accessibleName(el) ? "form" : "generic";
    case "section":
      return accessibleName(el) ? "region" : "generic";
    case "ul":
    case "ol":
      return "list";
    case "dl":
      return "list";
    case "h1":
    case "h2":
    case "h3":
    case "h4":
    case "h5":
    case "h6":
      return "heading";
    default:
      return "generic";
  }
}

export function accessibleName(el: Element): string {
  const label = el.getAttribute("aria-label");
  if (label?.trim()) return label.trim();

  const labelledBy = el.getAttribute("aria-labelledby");
  if (labelledBy) {
    const doc = el.ownerDocument;
    const text = labelledBy
      .split(/\s+/)
      .map((id) => doc.getElementById(id)?.textContent?.trim() ?? "")
      .filter(Boolean)
      .join(" ");
    if (text) return text.replace(/\s+/g, " ");
  }
  return "";
}

/** CSS-shorthand style box values: "24", "96 32", "8 16 24", "1 2 3 4". */
export function shorthand(top: number, right: number, bottom: number, left: number): string {
  const [t, r, b, l] = [top, right, bottom, left].map((n) => Math.round(n));
  if (t === r && r === b && b === l) return `${t}`;
  if (t === b && r === l) return `${t} ${r}`;
  if (r === l) return `${t} ${r} ${b}`;
  return `${t} ${r} ${b} ${l}`;
}

export interface BoxMetrics {
  width: number;
  height: number;
  padding: [number, number, number, number];
  rowGap: number | null;
  columnGap: number | null;
}

export function readBox(el: Element): BoxMetrics {
  const cs = getComputedStyle(el);
  const rect = el.getBoundingClientRect();
  const px = (v: string) => {
    const n = parseFloat(v);
    return Number.isFinite(n) ? n : 0;
  };
  const isLayout = /(grid|flex)/.test(cs.display);
  const gap = (v: string) => (isLayout && v && v !== "normal" ? px(v) : null);
  return {
    width: rect.width,
    height: rect.height,
    padding: [px(cs.paddingTop), px(cs.paddingRight), px(cs.paddingBottom), px(cs.paddingLeft)],
    rowGap: gap(cs.rowGap),
    columnGap: gap(cs.columnGap),
  };
}

export function describeBox(box: BoxMetrics): string {
  const parts = [`${Math.round(box.width)}×${Math.round(box.height)}`];
  const [t, r, b, l] = box.padding;
  if (t || r || b || l) parts.push(`pad ${shorthand(t, r, b, l)}`);
  const { rowGap, columnGap } = box;
  if (rowGap || columnGap) {
    const rg = Math.round(rowGap ?? 0);
    const cg = Math.round(columnGap ?? 0);
    parts.push(rg === cg ? `gap ${rg}` : `gap ${rg} ${cg}`);
  }
  return parts.join(" · ");
}

export function describeElement(el: Element): string {
  const role = implicitRole(el);
  const name = accessibleName(el);
  const shortName = name.length > 28 ? `${name.slice(0, 27)}…` : name;
  const roleText = shortName ? `role=${role} "${shortName}"` : `role=${role}`;
  return `${roleText} · ${describeBox(readBox(el))}`;
}

/** Should a keypress be left alone because the visitor is typing? */
export function isTypingTarget(target: EventTarget | null): boolean {
  if (!target || !(target instanceof Element)) return false;
  if (target.closest("input, textarea, select, [contenteditable=''], [contenteditable='true']")) {
    return true;
  }
  return (target as HTMLElement).isContentEditable === true;
}

/** Writes role, name and box metrics onto every inspectable element's tag. */
export function annotateInspectables(root: ParentNode = document): number {
  const els = root.querySelectorAll<HTMLElement>("[data-inspect]");
  els.forEach((el) => {
    const tag = el.querySelector<HTMLElement>(":scope > [data-inspect-tag]");
    if (tag) tag.setAttribute("data-meta", describeElement(el));
  });
  return els.length;
}
