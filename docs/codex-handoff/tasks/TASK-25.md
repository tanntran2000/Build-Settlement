# TASK-25 · re-review · PR #154 · P7-DESC D1c fix-1 (figure catalog accepts plain data only)

- **Kind:** review (re-review of TASK-24) under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/154, branch `feat/p7desc-d1c-figure`.
- **Commit to inspect:** `2d606fadaad33a3de147bddddb2e682a2e7ff289`, tree `a0bd194524911a4f59c968ebda958ca21c7bade8`. It is the PR head: one new commit on `3d6e032922eb8ea468fe1ad7c29f1b36b1f8a99c`.
- **Base:** `main` `3bd5b84cf37014a1f41f80f71c6d64d154655430`.
- **Binding documents:** as in TASK-24, plus the release `carry-over/briefs/p7desc-d1c-fix1-tuf.md` and the review `reviews/TASK-24.md`, both at `2c6b287c`.
- **Thread:** resume `6b2a417d-c3cc-83ec-aad6-64c519e9a09a`.
- **Time budget:** 20 min.
- **Output:** `docs/codex-handoff/reports/TASK-25.md`.

## Context

Both TASK-24 findings are confirmed. Claude wrote the fix as a trial patch and the Builder committed it unchanged. It uses the existing helpers `ntrObject`, `ntrMap`, `hasWeeklyKeys` and `readDenseArray`. Claude's trial at the same content: 38 new cases failed before the fix and pass after it; unit 5,052 / 5,052. Claude's official gates and full cloud smoke at this head are running.

## Checks

1. **Scope.** `3d6e0329..2d606fad` changes two files, +70 / −6. No released assertion, number, message of D1C06 or generated value changed.
2. **Finding 1.** The hidden slim build is refused, with body mass and with waist out of range.
3. **Finding 2.** Repeat your own mutations at all 16 objects, 19 ranges and the root's `figure`: getters, symbols, hidden extras, ordinary extras, inherited entries, unusual prototypes. Each one gives a `CatalogError`, and no getter runs.
4. **No regression.** The shipped catalog and every other catalog still validate, and the generator output equals `3d6e0329`.
5. **Tests.** D1C07 to D1C10 are not vacuous.

The review is read-only on code. You may run unit tests, typecheck, lint and build in the cloud; do not run the full smoke. Report P1/P2/P3 findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.
