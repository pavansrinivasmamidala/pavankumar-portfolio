/** Decorative "leaves this site" arrow. */
export function ExternalMark() {
  return (
    <svg
      aria-hidden="true"
      width="9"
      height="9"
      viewBox="0 0 9 9"
      className="external-mark ml-1 inline-block -translate-y-px align-baseline"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
    >
      <path d="M2 7 7 2M3 2h4v4" />
    </svg>
  );
}
