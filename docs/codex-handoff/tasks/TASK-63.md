# TASK-63 · review · PR #168 · P7-H H1 after fix-3

- **Kind:** review, the official independent G4 re-review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/168, branch `feat/wander-rules`.
- **Commit to inspect:** `c6873f5f63068acdc96d996d7b064c246614b292`, tree `8c122288ebebd5047184c9a02a8cf867fea599d2`: two commits on the head of TASK-62 (`73982a60`), five capped expressions in 2 product files and additions in 2 test files of this PR.
- **Base:** `main` `b8a2b5a38ed1a0c9625798bfe205a02992ff04a3`.
- **Binding documents** on `docs/p7-npc-design` at `237b6ae0b84b0225d8ed9111b44bb537a5ae331c`: the plan, with the new point 24; the spec as before.
- **Answer to your finding:** `docs/codex-handoff/reviews/TASK-62.md`. **Release:** `docs/codex-handoff/carry-over/briefs/p7h-h1-fix-3-tuf.md`.
- **Thread:** the same thread as TASK-60 to TASK-62.
- **Time budget:** 15 min.
- **Output:** `docs/codex-handoff/reports/TASK-63.md`.

## What was decided

The P3 is confirmed and fixed at all five places where this PR writes a week ahead, the lipstick and print dates you named included (point 24). No duration changes in ordinary weeks.

Results at this head: Tester (cloud) gates 7/7, unit 6,493, full smoke 709/709 without a retry; Builder (TUF) gates 7/7, first download 248,501 B (limit 250,000). Three fuzz kinds in the cloud found no `EXECUTION_ERROR` in 52,030 commands on 1,900 accepted saves; 27,858 of them were one to seven weeks before the limit (`carry-over/briefs/p7h-h1-fuzz-4.test.ts.txt`). GitHub CI is running.

## Checks

1. Your reproductions of the P3 at this head, with the lipstick gift and the Peach print, on export and reload and on the detached rows.
2. Do durations in ordinary weeks stay the same?
3. The rest of TASK-60 to TASK-62 only where fix-3 touches it.

The review is read-only on code. You may run unit tests, typecheck, lint and build; no full smoke and no 500-seed guard bot. Report findings with `file:line`, severity, reproduction and fix; say whether normal play reaches it and whether `main` has it too. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.
