# Lumen Landing — project guide

A small marketing **landing page** for a fictional analytics SaaS called **Lumen**. It exists as
a clean, visual demo for an **AI dev-team workflow**: accepted GitHub issues are turned into
draft pull requests by a team of subagents (orchestrator → implementer → tester → reviewer).

Keep this file accurate — the dev-team agents read it first and treat it as binding.

## Stack

- **React 19 + TypeScript**, built with **Vite 6**.
- **Tailwind CSS v4** via the `@tailwindcss/vite` plugin. Global stylesheet is `src/index.css`
  (`@import "tailwindcss";`). There is no `tailwind.config.js` — configure via CSS if needed.
- **Vitest** + **@testing-library/react** (jsdom) for tests.

## Commands

```bash
npm install        # install deps
npm run dev        # local dev server (http://localhost:5173)
npm run build      # type-check (tsc -b) + production build — must stay green
npm run preview    # serve the production build
npm run test       # run the Vitest suite once (CI mode)
npm run test:watch # watch mode
```

A change is **done** only when `npm run build` and `npm run test` are both green.

## Structure

```
index.html              # Vite entry
src/
  main.tsx              # React root
  App.tsx               # page composition (Navbar → Hero → Features → Pricing → Footer)
  index.css             # Tailwind import + a little global CSS
  components/           # one file per section, default-exported PascalCase component
    Navbar.tsx  Hero.tsx  Features.tsx  Pricing.tsx  Footer.tsx
  data/content.ts       # static page copy (features, pricing plans) as `as const` arrays
  App.test.tsx          # render/behaviour tests for the page
  test/setup.ts         # jest-dom matchers
```

## Conventions

- **Components**: function components, `default export`, PascalCase filename matching the
  component. Presentational only — this site has no router or backend.
- **Styling**: Tailwind utility classes inline in JSX. Match the existing palette
  (`indigo-600` brand, `slate-*` neutrals, `emerald-600` for positive deltas). Reuse spacing
  and rounding idioms from neighbouring components rather than inventing new ones.
- **Content** lives in `src/data/content.ts`, not hard-coded in components, when it's list-like.
- **Accessibility**: keep semantic landmarks (`header`/`banner`, `main`, `footer`/`contentinfo`),
  real headings, and accessible names on interactive elements. The tests assert some of these.
- **TypeScript** is strict (`noUnusedLocals`/`noUnusedParameters` on). No `any`. Keep it building.

## The AI dev team

Accepted feature requests arrive as **GitHub issues labeled `accepted`**. The pipeline:

1. The `/process-accepted-issues` command (see `.claude/commands/`) runs as the **orchestrator**.
2. It claims the issue (`in-progress`), branches `feature/issue-<n>-<slug>` off `main`, and
   delegates to the **implementer** (code), **tester** (Vitest), and **reviewer** (quality gate).
3. It gates on `npm run build` + `npm run test` green and a clean review, then opens a
   **draft PR** that `Closes #<n>` against `main`.

**Humans merge. The automation never merges and never pushes to `main`.** `main` is protected;
all work lands through pull requests. See `.claude/agents/*.md` for each role.
