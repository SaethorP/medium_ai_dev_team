# Lumen Landing — an AI dev-team demo

A small **React + Vite + TypeScript + Tailwind** marketing landing page that doubles as a live
demo of an **AI dev team**: you file a feature request as a GitHub issue, label it `accepted`,
and a team of Claude Code subagents turns it into a **draft pull request** — which you review
and merge. Great for a clean *before / after* story.

![stack](https://img.shields.io/badge/React-19-149eca) ![vite](https://img.shields.io/badge/Vite-6-646cff) ![tailwind](https://img.shields.io/badge/Tailwind-v4-38bdf8)

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
npm run test     # Vitest suite
```

## The dev team

Four specialist agents live in `.claude/agents/`, coordinated by a command in
`.claude/commands/`:

| Role | File | Does |
|------|------|------|
| **orchestrator** | `agents/orchestrator.md` | Plans the work, decomposes into tasks, delegates, gates. Never writes feature code. |
| **implementer** | `agents/implementer.md` | Writes the React/Tailwind code for one scoped task. |
| **tester** | `agents/tester.md` | Adds/runs Vitest + Testing Library tests. |
| **reviewer** | `agents/reviewer.md` | Read-only quality gate: correctness, a11y, conventions. |

The playbook they follow is `.claude/commands/process-accepted-issues.md`. `CLAUDE.md` holds the
binding architecture and conventions every agent reads first.

## The workflow (what the Medium post demonstrates)

1. **File a feature request** as a GitHub issue.
2. **Accept it** — add the `accepted` label. That's the trigger.
3. **The AI team runs the command** `/process-accepted-issues`:
   plan → branch → implement → test → review → **draft PR** that `Closes #<n>`.
4. **You review and merge** the draft PR. The automation never merges and never pushes to
   `main` — `main` is branch-protected and all work lands via PR.

### Running it as automation (a loop)

From an authenticated Claude Code session in this repo:

```text
/loop 5m /process-accepted-issues
```

This polls every 5 minutes, picks up any **open** issue labeled `accepted` (that isn't already
`in-progress` or linked to an open PR), and produces a draft PR. Run it once without the
interval (`/loop /process-accepted-issues`) to let the model self-pace, or just run
`/process-accepted-issues` directly for a one-shot. Requires `gh auth login`.

## Issue labels

| Label | Meaning |
|-------|---------|
| `accepted` | Approved feature request — the pipeline will pick it up. |
| `in-progress` | Claimed by the automation; don't double-process. |
| `in-review` | A draft PR is open and waiting for a human. |
