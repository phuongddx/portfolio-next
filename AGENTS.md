# Repository Guidelines

## Project Overview
Next.js 14 (App Router) portfolio for Doan Duy Phuong ("Build Sheet" design): a home page with two resume modes, **iOS** and **AI platform**, plus case studies at `/work/[slug]`. Light and dark themes. All content is static: no backend, no API routes, no external fetches.

## Architecture & Data Flow
- `src/app/layout.tsx` nests `ThemeProvider` (next-themes, `data-theme`, key `portfolio-theme`, follows the system until the visitor picks) → `ModeProvider`. Each page renders its own nav, `<main id="main">` and footer.
- `components/context/mode-context.tsx` holds `Mode = "ios" | "ai"`. The `?mode=` URL param wins over `localStorage["portfolio-mode"]`. `components/context/mode-script.ts` sets `html[data-mode]` before paint.
- The home page (`src/app/page.tsx`) renders both readings. Elements marked `data-only="ios"` or `data-only="ai"` are hidden by CSS for the other mode, so there is no flash and no client-only sections.
- Case studies: `src/app/work/[slug]/page.tsx` (static params from `components/data/case-studies-data.ts`), page bodies in `components/case-study/*`.
- Typed content lives in `components/data/*` and is consumed by `components/sections/*`.

## Key Directories
- `src/app/`: layout, page, `work/[slug]`, `globals.css` (design tokens and every component class), `opengraph-image.png`
- `components/`: `ui/` (icons, external link), `sections/`, `case-study/`, `data/`, `layout/` (nav, footer, mode toggle), `context/`, `theme/`
- `lib/utils.ts`: the `cn()` helper (clsx + tailwind-merge)
- `public/`: `DoanPhuong.pdf` (CV download), `images/work/*` and `images/site/*`, `sitemap.xml`, `robots.txt`
- `docs/`: human docs. `plans/`: feature plans and `plans/reports/`

## Development Commands
- `npm install` (npm only; `package-lock.json`)
- `npm run dev`, `npm run build`, `npm run start`, `npm run lint`
- Typecheck: `npx tsc --noEmit` (no script for it)

## Code Conventions & Common Patterns
- kebab-case filenames and named PascalCase exports. Default exports only in `src/app`.
- Import via the `@/*` alias (it maps to the repo root, not `src/`).
- Read mode via `useMode()`, never local state.
- Style with the design classes in `src/app/globals.css` (`.card`, `.chip`, `.btn`, …); colours come from CSS custom properties with a `[data-theme="dark"]` override. Tailwind utilities in `tailwind.config.ts` map to the same tokens.
- Images use `next/image` with `sizes`.
- Add `"use client"` only for hooks, browser APIs or handlers.
- Merge classes with `cn()`.
- See `docs/code-standards.md`.

## Important Files
`src/app/globals.css`, `components/context/mode-context.tsx`, `components/data/projects-data.ts`, `src/app/work/[slug]/page.tsx`, `tailwind.config.ts`, `next.config.mjs` (security headers)

## Runtime/Tooling Preferences
Node 18.17+ (per `docs/deployment-guide.md`; no `.nvmrc` or `engines`). No Prettier. ESLint extends `next/core-web-vitals` and `next/typescript`.

## Testing & QA
No test framework and no CI: not configured. Verify with `npm run lint`, `npx tsc --noEmit` and `npm run build`, plus a manual check of both modes (`/?mode=ios`, `/?mode=ai`), both themes, and `/work/sos-mac`, `/work/epost-design-system`.

## Commit & Pull Request Guidelines
Conventional commits `type(scope): subject`, lowercase imperative (e.g. `feat(data): ...`, `fix(navbar): ...`). No PR template or commit hooks.
