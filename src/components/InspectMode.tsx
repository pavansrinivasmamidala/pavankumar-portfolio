"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { annotateInspectables, isTypingTarget } from "@/lib/inspect";

/**
 * Inspect mode: devtools built into the page.
 *
 * - Toggle with the button or the `I` key; `Esc` exits.
 * - Off by default; state is announced once through a polite live region.
 * - Outlines and labels are CSS + aria-hidden, so they never add noise
 *   to the accessibility tree.
 */
export function InspectMode() {
  const [on, setOn] = useState(false);
  const [message, setMessage] = useState("");
  const onRef = useRef(false);

  const setInspect = useCallback((next: boolean) => {
    if (onRef.current === next) return;
    onRef.current = next;
    setOn(next);
    if (next) {
      const count = document.querySelectorAll("[data-inspect]").length;
      setMessage(
        `Inspect mode on. ${count} elements outlined with their component name, role and spacing. Press Escape to exit.`,
      );
    } else {
      setMessage("Inspect mode off.");
    }
  }, []);

  // Keyboard: I toggles, Esc exits. Never steal keys while someone types.
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "Escape" && onRef.current) {
        e.preventDefault();
        setInspect(false);
        return;
      }
      if ((e.key === "i" || e.key === "I") && !e.repeat && !isTypingTarget(e.target)) {
        e.preventDefault();
        setInspect(!onRef.current);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setInspect]);

  // Reflect state on <html>, annotate boxes, keep measurements live.
  useEffect(() => {
    const root = document.documentElement;
    if (!on) {
      root.removeAttribute("data-inspect");
      return;
    }
    root.setAttribute("data-inspect", "on");
    annotateInspectables();

    let frame = 0;
    const reannotate = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => annotateInspectables());
    };
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(reannotate) : null;
    observer?.observe(document.body);
    window.addEventListener("resize", reannotate);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("resize", reannotate);
      root.removeAttribute("data-inspect");
    };
  }, [on]);

  return (
    <>
      <button
        type="button"
        onClick={() => setInspect(!onRef.current)}
        aria-pressed={on}
        aria-keyshortcuts="I"
        className="group inline-flex h-9 items-center gap-2 border border-ink px-3 font-mono text-xs uppercase tracking-[0.08em] transition-colors duration-150 hover:bg-ink hover:text-paper aria-pressed:bg-accent aria-pressed:text-[#141414] aria-pressed:border-accent"
      >
        <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" className="shrink-0">
          <rect x="0.5" y="0.5" width="11" height="11" stroke="currentColor" strokeDasharray="2 2" />
          <rect x="3.5" y="3.5" width="5" height="5" fill="currentColor" />
        </svg>
        Inspect
        <kbd
          aria-hidden="true"
          className="ml-0.5 border border-current px-1 font-mono text-[0.625rem] leading-4 opacity-80"
        >
          I
        </kbd>
      </button>

      <p role="status" aria-live="polite" className="sr-only" data-testid="inspect-status">
        {message}
      </p>

      {on ? (
        <div aria-hidden="true" className="inspect-grid print:hidden" data-testid="inspect-grid">
          <div className="container-grid grid h-full grid-cols-4 gap-x-6 md:grid-cols-12">
            {Array.from({ length: 12 }, (_, i) => (
              <div
                key={i}
                className={`h-full border-x border-accent/25 bg-wash ${i >= 4 ? "hidden md:block" : ""}`}
              />
            ))}
          </div>
          <div className="fixed bottom-3 left-3 bg-ink px-2 py-1 font-mono text-[0.625rem] uppercase tracking-[0.08em] text-paper">
            Inspect · <span className="md:hidden">4</span>
            <span className="hidden md:inline">12</span> cols · gutter 24 · Esc to exit
          </div>
        </div>
      ) : null}
    </>
  );
}
