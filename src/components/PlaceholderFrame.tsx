import { hostOf } from "@/content/site";

/**
 * A tidy, labelled frame standing in for a project screenshot until the
 * project is live. No stock imagery; it says exactly what it is.
 */
export function PlaceholderFrame({
  index,
  name,
  url,
  className = "",
}: {
  index: string;
  name: string;
  url: string;
  className?: string;
}) {
  return (
    <figure className={`print:hidden ${className}`}>
      <div className="cropmarks relative aspect-[16/10] p-3">
        <div className="hatch flex h-full flex-col justify-between border border-rule bg-paper/0 p-3">
          <div className="flex items-center justify-between gap-2" aria-hidden="true">
            <span className="flex gap-1">
              <span className="size-1.5 border border-muted" />
              <span className="size-1.5 border border-muted" />
              <span className="size-1.5 border border-muted" />
            </span>
            <span className="truncate bg-paper px-1.5 font-mono text-[0.625rem] text-muted">
              {hostOf(url)}
            </span>
          </div>
          <p className="self-center bg-paper px-2 py-1 text-center font-mono text-xs uppercase tracking-[0.08em]">
            Screenshot pending
          </p>
          <span className="self-end bg-paper px-1.5 font-mono text-[0.625rem] text-muted" aria-hidden="true">
            16 : 10
          </span>
        </div>
      </div>
      <figcaption className="caption mt-2 flex justify-between gap-4">
        <span>
          Fig. {index.replace("P/", "")} — {name}
        </span>
        <span>Placeholder until live</span>
      </figcaption>
    </figure>
  );
}
