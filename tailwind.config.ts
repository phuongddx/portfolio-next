import type { Config } from "tailwindcss";

// Components use the Build Sheet classes in src/app/globals.css. These utilities point at the
// same CSS custom properties (tokens), so any Tailwind class follows the light and dark themes.
const config: Config = {
  content: ["./src/app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ground: "var(--bg)",
        surface: "var(--surface)",
        "surface-2": "var(--surface-2)",
        ink: "var(--ink)",
        "ink-2": "var(--ink-2)",
        "ink-3": "var(--ink-3)",
        line: "var(--line)",
        accent: "var(--accent)",
        "accent-soft": "var(--accent-soft)",
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        mono: ["var(--font-mono)"],
      },
      spacing: {
        pad: "var(--pad)",
        section: "var(--section-gap)",
      },
    },
  },
  plugins: [],
};
export default config;
