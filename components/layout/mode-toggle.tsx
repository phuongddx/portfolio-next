"use client";

import { useRef, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";
import { useMode, type Mode } from "@/components/context/mode-context";

const SEGMENTS: { value: Mode; long: string; short: string }[] = [
  { value: "ios", long: "iOS engineer", short: "iOS" },
  { value: "ai", long: "AI platform", short: "AI" },
];

interface ModeToggleProps {
  /** "compact" shows iOS / AI in the nav; "hero" shows the long labels. */
  variant?: "compact" | "hero";
  labelledBy?: string;
}

// "Read as" radiogroup. The selected pill is painted from html[data-mode] (see globals.css),
// so it is right before hydration; aria-checked follows the React state.
export function ModeToggle({ variant = "compact", labelledBy }: ModeToggleProps) {
  const { mode, setMode } = useMode();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    const next = (i + 1) % SEGMENTS.length;
    refs.current[next]?.focus();
    setMode(SEGMENTS[next].value);
  };

  return (
    <div
      className={cn("seg", variant === "hero" && "seg--hero")}
      role="radiogroup"
      aria-label={labelledBy ? undefined : "Read this resume as"}
      aria-labelledby={labelledBy}
    >
      {SEGMENTS.map((seg, i) => {
        const on = mode === seg.value;
        return (
          <button
            key={seg.value}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            data-value={seg.value}
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            onClick={() => setMode(seg.value)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            {variant === "hero" ? seg.long : seg.short}
          </button>
        );
      })}
    </div>
  );
}
