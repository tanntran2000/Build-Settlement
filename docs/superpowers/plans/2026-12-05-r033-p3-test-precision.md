# R-033 P3 Test Precision Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Status:** approved by the owner (G1), 2026-12-05. Owner (Tân), verbatim: "Sửa P3 ngay"; "Duyệt G1".

**Goal:** Close the two P3 notes from Astra's R-033 round 2 review (`docs/verification/r033-pr117/review/astra-round2.md`) so the first-download e2e test proves what it claims. Test-only; no game, UI or build change.

**Base:** `main` `c3c8b1c3f2ef0e31e8bb09de2076f154cc4067a2` (tree `7ce69163974a4f6d433620a7a770d301f07d965d`, R-033 #117 merged).
**Branch:** `test/r033-p3-precision`.
**Roles:** Builder Codex Sol 6.1 xhigh (existing R-033 thread, shared runner `_shared/haven-run.cjs` only); Reviewer Astra 6.2 high (new thread); Claude Tester; only dot or Tân merges.

## Global Constraints

- One file changes: `tests/e2e/first-download.spec.ts`. No product code, config, dependency, CI or `.github/` change.
- LAW-08: no assertion is removed or loosened; both edits make an existing check stricter. No timeout change, no skip.
- The 200,000 B budget and the D1 counting rule stay byte-identical.

## Decisions

| # | Decision | Why |
|---|---|---|
| P1 | Line 13, `chunk()`: `\.js$` inside the template literal becomes `[.]js$`. | The template literal drops the backslash, so the RegExp got a wildcard dot: `assets/RolePicker-abcXjs` matched. `[.]` needs no escaping. |
| P2 | Lines 89–90, the failed-load test: replace the two whole-region `toContainText` checks with one list item filtered by `PANEL_LOAD_FAILED`, `toHaveCount(1)`, and `toContainText(/Occurrences: 1 ·/)`. | "Occurrences: 1" also matched "Occurrences: 10" and another entry's count. `ErrorLog.svelte` renders `Occurrences: {n} · App version`, so the ` ·` bounds the number. |
| P3 | RED-first is shown by Claude's mutant dry-run, not by a failing test at base: the change is to the test itself and base code is correct. | A stricter test is green at base by design; the mutant proves it now catches what v4 missed. |

## File allowlist

- **Modify:** `tests/e2e/first-download.spec.ts` → exact bytes of spec v5, SHA-256 `f63e8d679a40cc2ca6980d1d06d58c056b18c09c37d0202c4837d8bc8523d87c` (copy at `delivery/red/first-download.v5.spec.ts`; v4 at base is `98efef2f39e281b8c9515969522478c6af8b4f64ea64d5e25d9cb893252d1ca9`).
- Any other file: HOLD.

## Review Focus

1. The new list-item filter finds the entry in the real error log (not zero items, not a different region).
2. A failure counted 10 times now fails the test (mutant below).
3. The regex still matches every real chunk name, so tests 1–3 still find all six panels.
4. Nothing else in the spec changed (diff is exactly the lines above).

## Claude dry-run (rule A), at `c3c8b1c`

Script `dryrun.sh`, log `dryrun.txt`, regex check `regex-check.cjs` / `regex-check.txt` (copies in `delivery/red/`).

| Run | Expected | Result |
|---|---|---|
| Mutant: `lazy-panel.ts` records `PANEL_LOAD_FAILED` 10 times per failure, spec v4, failed-load test | PASS (the gap) | 1 passed |
| Same mutant, spec v5 | FAIL | 1 failed: `Expected pattern: /Occurrences: 1 ·/`, received `… Occurrences: 10 · App version …` |
| Real code, spec v5: build, typecheck, lint | exit 0 | exit 0 each |
| Real code, spec v5, all four tests | 4 passed | 4 passed (13.0 s) |
| Regex, `RolePicker`: `assets/RolePicker-DkxxnyMD.js` / `assets/RolePicker-abcXjs` / `…DkxxnyMD.css` | v5: true / false / false | old: true / **true** / false; v5: true / false / false |

The worktree was restored clean to its branch afterwards.

## Task 1: apply spec v5

- [ ] **Step 0 (preflight, HOLD on any failure):** `run:p3-fetch` `git fetch origin`; `run:p3-switch` `git switch -c test/r033-p3-precision c3c8b1c3f2ef0e31e8bb09de2076f154cc4067a2` in the existing worktree; `run:p3-status` worktree clean; verify the v5 copy's SHA-256.
- [ ] **Step 1:** copy v5 over `tests/e2e/first-download.spec.ts`; `run:p3-diff` `git diff --stat` shows 1 file, +4/−3.
- [ ] **Step 2:** `run:p3-build` `npm run build`; `run:p3-typecheck`; `run:p3-lint`; `run:p3-green` `npx playwright test tests/e2e/first-download.spec.ts --reporter=list` → 4 passed.
- [ ] **Step 3:** `commit:p3` with message `test(e2e): tighten first-download log and chunk checks (R-033 P3)`.
- [ ] **Step 4:** `quiet:quiet-gates-p3`, `gates:gates-p3`, `quiet:quiet-smoke-p3`, `smoke:smoke-p3` (expect 473 passed), `push:push-p3 gates-p3 smoke-p3`.

Expected after merge: smoke total unchanged (473), unit total unchanged (3,719).
