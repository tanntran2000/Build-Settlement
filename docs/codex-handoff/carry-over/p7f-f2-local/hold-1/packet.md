# P7-F F2 Step 0 — HOLD 1

## Changed existing assertions or expected values

None. No existing test was edited. No assertion, threshold, timeout or expected game value was loosened.

## Status and authority

Stopped during F2.0 after two rejected implementation patches. F2.0 is not implemented; F2.1 and F2.2 have not started. This is a HOLD packet, not the requested completed Step 0 packet.

Approved plan/spec source: eae47dcff9cb8abbda554b73312e632430d06b51. Base: c1b2e54464e4045b6ee85da7afe7b9322218353f, tree 9760af0b4b6d5c349aa0d3713093dc6906e1d283. Branch: feat/work-slots-screens-trial. Exact trial tree is in identity.txt.

## Location, cause, proposed correction

Location: the Builder's apply_patch input for F2.0, rather than a failing game rule.

First patch failed to match a partial import line in packages/simulation/src/order-week.ts. The correction used the full import line but repeated the same faulty assumption at the return line in packages/simulation/src/tile-trial-week.ts. Both calls were rejected atomically. git diff --stat after the first failure and the final captured patch show no tracked product edit was applied.

Doubtful assumption: partial text on a long source line can be used as an exact apply_patch context line. It cannot. Proposed next attempt, if released: apply bounded patches with complete source lines and verify each one before proceeding. No next product edit was attempted after the second rejection.

Tool outputs, abbreviated and sanitized:

1. apply_patch verification failed: Failed to find expected lines in <local-path>/packages/simulation/src/order-week.ts: import { teamBonus, societySoldiers, garrisonSecurity,
2. apply_patch verification failed: Failed to find expected lines in <local-path>/packages/simulation/src/tile-trial-week.ts: return Object.freeze({ items, laws, crimeEvent,

These were tool errors, with no shell process exit code. The only test executions are below.

## Tests and current diff

| Run | Result | Exit | Evidence |
|---|---|---|---|
| Initial F2.0 test file | Missing module, zero tests collected; not behavioral RED | 1 | f20-red-import.txt |
| F2.0 with empty API stub | 18 tests: 16 failed, 2 passed | 1 | f20-red.txt |

The stub exists only to collect behavioral RED counts. It returns an empty report and contains no training implementation. No task is GREEN.

New files: packages/simulation/src/__tests__/garrison-training.test.ts and packages/simulation/src/garrison-week.ts. Both belong to F2.0. No product file outside the F2 list is changed. Fixtures, golden files and screenshots to regenerate: not determined; none regenerated. Ruleset remains tile-society-23.

Not run: full units, lint, typecheck, architecture checks/tests, builds, browser, sameness, 200-town invariants, 52-week Security, fed-town balance, guard-bot trial, download and End Week timing. No size, performance or balance claim is made. No pictures were made because no running implementation exists.

## Choices I made

1. Execute directly in the prescribed existing worktree; no delegate, new worktree or install. The Step 0 trial overrides the plan's generic read-only Step 0 sentence.
2. Preserve the plan's priority over the spec. Use the requested external delivery directory for evidence; nothing is pushed or published.
3. Graph metadata was stale and tests were excluded; inspect actual source/test files as fallback. Existing garrison, crime, order, society, post-lead, first-download and navigation tests were found.
4. Record the missing-module run separately and add only an empty exported API stub before measuring real RED. The initial run is not counted as behavioral RED.
5. Treat the repeated patch-context mistake conservatively as the brief's correction limit and stop immediately. No game-rule failure has used a fix iteration.

## Script corrections and preservation

Before RED: quoted a PowerShell git tree expression after its first parse failure; replaced one unsupported rg directory wildcard with concrete roots. No test starting state or expected value was corrected.

The main checkout and every pre-existing worktree are retained. The assigned worktree holds the two new trial files. feat/work-slots-rules stays at 1acc80addb9ada5a297bd9b2849a9822526fb4c0. No amend, reset, stash, clean, force-push or merge was used. No branch was pushed and no PR was opened. Storage reclaimed: 0 B.

Evidence replaces machine paths with <local-path> and local user names with <local-user>. No email, secret, full JSON report or trace.zip is included. SHA256SUMS.txt covers every other packet file. trial.patch is git diff --binary against the base, using a separate temporary index so new files are included without changing the real index.

## Next action

Orchestrator: review this HOLD and issue the next brief. Builder has stopped.

Partial diff size only: product stub 5 lines; new tests 119 lines. These are unfinished F2.0 files; no F2.1 or F2.2 size measurement exists.
