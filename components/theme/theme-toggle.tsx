"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { MoonIcon, SunIcon } from "@/components/ui/icons";

function useThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const dark = mounted && resolvedTheme === "dark";
  // The server cannot know the theme, so the label settles once mounted.
  const label = !mounted ? "Switch theme" : dark ? "Switch to light theme" : "Switch to dark theme";
  const toggle = () => setTheme(resolvedTheme === "dark" ? "light" : "dark");
  return { label, toggle };
}

/** 44 × 44 icon button for the nav: moon in light, sun in dark (swapped by CSS on [data-theme]). */
export function ThemeToggle() {
  const { label, toggle } = useThemeSwitch();
  return (
    <button className="icon-btn nav__theme" type="button" aria-label={label} onClick={toggle}>
      <MoonIcon />
      <SunIcon />
    </button>
  );
}

/** Text button for the mobile menu. */
export function ThemeTextButton() {
  const { label, toggle } = useThemeSwitch();
  return (
    <button className="btn btn--secondary" type="button" onClick={toggle}>
      {label}
    </button>
  );
}
