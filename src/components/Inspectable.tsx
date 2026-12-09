import type { ComponentPropsWithoutRef, ReactNode } from "react";

type InspectableTag =
  "section" | "header" | "footer" | "nav" | "main" | "article" | "aside" | "div" | "figure";

type InspectableProps<T extends InspectableTag> = {
  as?: T;
  /** Component name shown in Inspect mode, e.g. "WorkSection". */
  name: string;
  children?: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "children">;

/**
 * Wraps a landmark or block so Inspect mode can outline it and label it
 * with its component name, role and spacing. The label is aria-hidden:
 * the page announces Inspect mode once through a live region instead.
 */
export function Inspectable<T extends InspectableTag = "div">({
  as,
  name,
  children,
  ...rest
}: InspectableProps<T>) {
  const Tag = (as ?? "div") as InspectableTag;
  return (
    <Tag data-inspect={name} {...(rest as Record<string, unknown>)}>
      <span aria-hidden="true" className="inspect-tag" data-inspect-tag="">
        <span>&lt;{name}&gt;</span>
      </span>
      {children}
    </Tag>
  );
}
