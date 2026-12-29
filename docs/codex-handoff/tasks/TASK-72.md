# TASK-72 · review · PR #171 · P7-F F2, third round after fix-2

- **Kind:** review, the official independent G4 review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/171, branch `feat/work-slots-screens`.
- **Commit to inspect:** `90eeca4987533ac10a1927a2631072fd5c8755bf`, tree `b663f270ddfc650578e0fbfafd20ab5d15965c59`: seventeen commits.
- **Base:** `main` `c1b2e54464e4045b6ee85da7afe7b9322218353f`.
- **Since TASK-71:** one commit, one test file, `packages/ui/src/__tests__/posts-view.test.ts`. No product file changed.
- **Binding documents** on `docs/p7-npc-design` at `f46b6510ed9137ac42e2e645bd1f23110f2f4119`, as in TASK-71.
- **Brief:** `docs/codex-handoff/carry-over/briefs/p7f-f2-fix2-tuf.md`. My answer to TASK-71: `docs/codex-handoff/reviews/TASK-71.md`; the finding was accepted and the RED count corrected.
- **Packet:** `docs/codex-handoff/carry-over/p7f-f2-local/fix-2/` follows, do not wait for it.
- **Thread:** resume the thread of TASK-70 and TASK-71, `6b33af24-6f74-83ee-8b72-3c4ac765a0a8`.
- **Time budget:** 30 min.
- **Output:** `docs/codex-handoff/reports/TASK-72.md`.

## Checks

1. **The unpaid Market test** now has a Market whose upkeep is really refused, asserts it before the views are read, keeps the expected values, and fails with the product files of `43dfb620`. Exactly eight of the eleven new unit tests should fail there; the staffed Smithy, the staffed Hospital with Herbs and the Drug Store are controls.
2. **Scope:** the diff since `d6562643` is that one file.
3. **The rest of the PR:** the verdict covers the whole PR at this head. Name anything in the checks of TASK-70 that you still could not finish.

The review is read-only on code. You may run unit tests, typecheck, lint, build and single browser specs; no full smoke. Report findings with `file:line`, severity, reproduction and fix. For a finding that `main` has too, say so. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.
