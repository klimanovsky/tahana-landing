# Project rules

## Language
- Everything committed to this repository is in English: code, comments,
  all docs (*.md), commit messages, PR descriptions.
- Exceptions: Hebrew website copy in the Hebrew translation files,
  quoted petition text, and the source PDFs in docs/.
- Talk to me in Russian in the chat.

## Source of truth
- `docs/SPEC.md` defines scope, requirements (FR-n) and acceptance criteria.
  Read it before starting a task; if a task conflicts with it, ask first.
- `docs/PLAN.md` is the stage-by-stage implementation plan.
- `docs/references/ANALYSIS.md` explains the visual direction.

## Role and approach
- Act as a frontend engineer. Write minimal, efficient code.
- Prefer well-maintained open-source packages and Astro/Tailwind built-ins
  over hand-written solutions. Add a dependency only if it ships little or
  no client JS (budget: ≤ 30 KB gzip excluding analytics).

## Definition of done
- TDD: write a failing test first (Vitest for logic, Playwright for
  behaviour), then the code that makes it pass.
- A task is not done until tests, the build and Lighthouse are all green
  (mobile performance ≥ 90, SEO ≥ 95).
- After each stage: tick its item in `docs/PLAN.md` and make a commit.

## Hard requirements
- SEO, responsive layout (from 360 px, no horizontal overflow) and fast
  loading are mandatory, not nice-to-have.
- The hero (first screen) and every Sign button work without JS. Sign is a
  plain `<a>` to the atzuma URL in the same tab; JS only enhances it
  (sticky button, hint, analytics) and never delays navigation.
- Every effect respects `prefers-reduced-motion: reduce`: off, content shown
  in its final state. No scroll-jacking.

## RTL
- Hebrew (`/`, RTL) is the primary language; English is at `/en/`.
- Use logical properties and utilities only: `ms-`/`me-`, `ps-`/`pe-`,
  `start`/`end`, `inline`/`block`. Never `left`/`right`, `ml-`/`mr-`,
  `pl-`/`pr-` or `text-left`/`text-right`.
- Mirror directional visuals (arrows, hand-drawn marks, timeline). Wrap mixed
  Hebrew/English fragments in `<bdi>` where needed.

## Content and config
- No hard-coded site copy in components: every string lives in the
  per-language translation files, and both languages have the same keys.
- The petition URL and all dates (deadlines, meetings) live only in
  `src/config.ts`. Import them; never repeat them elsewhere.
- Every fact in the copy has a source. Every image has alt text in both
  languages; third-party images also need a credit and a licence. The user's
  own photos carry no caption or credit.

## Project commands
- `pnpm install` — install dependencies (Node ≥ 22.12, pnpm 10).
- `pnpm exec playwright install chromium` — one-off, the browser for e2e tests.
- `pnpm dev` — dev server at http://localhost:4321/.
- `pnpm test` — Vitest unit tests (`tests/unit/`).
- `pnpm build` — `astro check` (types) + static build into `dist/` + the JS
  budget check (`scripts/js-budget.mjs`, ≤ 30 KB gzip).
- `pnpm preview` — serve `dist/` at http://localhost:4321/.
- `pnpm test:e2e` — Playwright (`tests/e2e/`) against `pnpm preview`; run
  `pnpm build` first. Projects: mobile 360×640, desktop 1440×900,
  reduced-motion, no-js. One project: `pnpm test:e2e --project=mobile`.
- `pnpm lhci` — Lighthouse CI on both pages (perf ≥ 0.9, SEO ≥ 0.95); needs
  a build. Reports go to `.lighthouseci/reports/`.
- `pnpm verify` — the whole CI chain locally: test → build → e2e → Lighthouse.
- CI: `.github/workflows/ci.yml` runs the `check` job on every push and PR;
  on `main` the `deploy` job publishes `dist/` to GitHub Pages after it.
