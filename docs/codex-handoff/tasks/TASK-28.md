# TASK-28 · re-review · PR #156 · P7-DESC D2b fix-1 (warning of a cancelled event)

- **Kind:** review (re-review of TASK-27) under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/156, branch `feat/p7desc-d2b-horny-rule`.
- **Commit to inspect:** `e9be2678ff0b19583b7d41624100e419aa991ba5`, tree `d416b77031a0d9967ad5642798bb8e6cf267e396`. It is the PR head: one new commit on `0c57d0d6a260e349d98b7c181cab8458d9656001`.
- **Base:** `main` `3e628b3e88464cf55ec9478abfb1e091379ca79b`.
- **Binding documents:** as in TASK-27, plus the release `carry-over/briefs/p7desc-d2b-fix1-tuf.md` (`ca898bb2`) and the review `reviews/TASK-27.md` (`b65b056b`).
- **Thread:** resume `6b2a87b2-61e8-83ec-b595-39f9d9b79111`.
- **Time budget:** 20 min.
- **Output:** `docs/codex-handoff/reports/TASK-28.md`.

## Context

- **P2-1 (stale warning)** is confirmed and fixed. Claude wrote the fix as a trial patch and the Builder committed it unchanged. Two cases failed before it and pass after it; unit 5,149 / 5,149 in the trial.
- **P2-2 (End Week above 50 ms)** is not confirmed as a defect of this PR. On one idle machine, with your script and both revisions in turn, the medians are: `main` 25.41 / 25.40 and 25.03 / 24.94 ms, D2b 24.80 / 26.43 and 25.23 / 25.84 ms (ordinary / neglected). Raw files: `carry-over/p7desc-d2b-local/cloud-timing/`. On TUF, the evidence machine of the plan, D2b has 28.5 / 28.5 ms. In your container `main` itself passed 50 ms in one of two runs. If you disagree, please argue from paired numbers or a profile of these passes, not from absolute times in that container.
- The 500-seed guard bot (seeds 1000 to 1499, 104 weeks, both difficulties) finished in the cloud on this tree in four parts: 1,000 runs, 1,103,936 steps, all exit 0, no P1 to P6 failure.
- Claude's official gates and full cloud smoke at this head are running.

## Checks

1. **Scope.** `0c57d0d6..e9be2678` changes `npc-interaction-week.ts` and `npc-horny-week.test.ts` only.
2. **Finding.** Repeat both of your reproductions. The warning is gone exactly when the plan is cancelled by the final route check.
3. **No over-reach.** Kept: rows of resolved events of the same NPC, tier-up and other rows, warnings of other NPCs, and the warning beside a stray whose plan survives. The report field `ntr` is absent when nothing is left, and the "nothing to report" path stays right. `planned` and `choice` are still cleared together in every case in which they were before.
4. **Same defect elsewhere.** Is there another path in End Week where a row announces something that a later step of the same End Week cancels?
5. **Tests.** The new and the extended D2_Y10 cases are not vacuous.

The review is read-only on code. You may run unit tests, typecheck, lint and build in the cloud; do not run the full smoke or the 500-seed guard bot. Report P1/P2/P3 findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.
