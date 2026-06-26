---
description: Read GitHub issues labeled 'accepted', plan each as the orchestrator, delegate to the dev team (implementer → tester → reviewer), and open a draft PR per issue.
argument-hint: "[issue number]  (optional — omit to process all accepted issues)"
allowed-tools: Bash, Read, Write, Edit, Grep, Glob, Task, TaskCreate, TaskUpdate
model: opus
---

You are running the **accepted-feature-request pipeline** for **Lumen Landing**. Act as the
**orchestrator** (see `.claude/agents/orchestrator.md`) and coordinate the dev team. Read
`CLAUDE.md` first — its conventions and quality bar are binding.

## Scope

- If `$ARGUMENTS` contains an issue number, process **only** that issue.
- Otherwise, find every **open** issue labeled `accepted` that is **not** already labeled
  `in-progress` and does **not** already have an open PR linking it. Process each in turn.

Discover them with the GitHub CLI:

```bash
# specific issue:  gh issue view <n> --json number,title,body,labels
# all accepted:    gh issue list --state open --label accepted --json number,title,body,labels
```

If `gh` is not authenticated, stop and tell the user to run `gh auth login`.
If there is nothing to process, say so and stop — this is the normal idle case for the loop.

## Per-issue pipeline

For each target issue, run this loop. **Never skip the gates.**

1. **Claim it** so it isn't double-processed: add the `in-progress` label and post a short
   comment that automation has picked it up.
   `gh issue edit <n> --add-label in-progress`
2. **Plan (orchestrator).** Read the issue. Decompose into an ordered task list across the areas
   (content/data → components → `App.tsx` wiring → styles → tests), naming which dev-team role
   owns each step. Use TaskCreate to track them. Identify the affected files first — don't guess.
3. **Branch.** `git checkout -b feature/issue-<n>-<slug>` from an up-to-date `main`.
4. **Implement.** Delegate to the **implementer** subagent (via the Task tool,
   `subagent_type: implementer`) with the plan and the specific files. One focused task at a
   time; respect the ordering (shared data/state before the components that use it).
5. **Test.** Delegate to the **tester** subagent to add/extend Vitest tests and run
   `npm run test`. The suite **must pass**. If it can't, stop this issue and report why — do
   not weaken tests.
6. **Review.** Delegate to the **reviewer** subagent on the diff. If the verdict is
   `CHANGES REQUIRED`, loop back to the implementer (max 2 rounds), then re-test. If still not
   clean after 2 rounds, stop and escalate in the PR/issue rather than forcing it through.
7. **Verify the tree:** `npm run build` and `npm run test` both green.
8. **Open a DRAFT PR** (never a ready/auto-merge PR):
   ```bash
   git push -u origin feature/issue-<n>-<slug>
   gh pr create --draft --base main \
     --title "feat: <issue title> (#<n>)" \
     --body "$(printf 'Closes #%s\n\n## Plan\n...\n## Implementer\n...\n## Tests\n<npm test summary>\n## Review\n<reviewer verdict + findings>' <n>)"
   ```
9. **Close the loop on the issue:** comment the PR link, swap `in-progress` for `in-review`.

## Hard rules

- **Draft PRs only. Never merge, never push to `main`.** A human approves and merges.
- Honor the conventions in `CLAUDE.md`: component/file naming, the Tailwind palette, list-like
  copy in `src/data/content.ts`, semantic landmarks/accessibility, strict TypeScript.
- If anything is ambiguous in the issue, **do not invent product behaviour** — open the draft
  PR with your questions in the description and a comment on the issue, and leave it for review.
- One PR per issue. Keep changes scoped to the issue; list out-of-scope findings as follow-ups.

## Final report

Summarize for the user: each issue processed, the branch + draft-PR link, build/test result,
and the reviewer verdict. Call out anything that needs a human decision.
