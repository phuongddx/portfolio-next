"use client";

import { useMode } from "@/components/context/mode-context";

// AI reading only: a quiet reminder that iOS is the main track.
export function AiBanner() {
  const { setMode } = useMode();
  return (
    <div className="ai-banner" data-only="ai">
      <div className="wrap">
        <span>You&apos;re reading the AI platform version. The main track is iOS engineering.</span>
        <button
          type="button"
          onClick={() => {
            setMode("ios");
            window.scrollTo({ top: 0 });
          }}
        >
          Read the iOS version
        </button>
      </div>
    </div>
  );
}
