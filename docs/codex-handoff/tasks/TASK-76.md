# TASK-76 · re-review · PR #172 · P7-G G1, fix-3

- **Kind:** review, the official independent G4 review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/172, branch `feat/camp-rules`.
- **Commit to inspect:** `741ece32a33613302c2be2ae1fc986f88bbe946e`, tree `0a9a2fbab34ab9ccadc6a22c0c07e017da35e46d`. Four commits since your last review (`9b7267f2`): four product files, one new test file.
- **Base:** `main` `1c407ef5fab1cb376277cdc62371ad4fa2e4dcab`.
- **Binding documents** on `docs/p7-npc-design` at `80306865be2fab67fe18050d43464dab4afb8f2a`: the plan, now with point 11 of "Clarifications after G1 Step 0", and the spec v0.3.
- **Owner,** after the HOLD under AGENTS §4, 2026-12-30, verbatim: "Cho sửa lượt 4 G1".
- **Answer to your report:** `reviews/TASK-75.md`; brief `carry-over/briefs/p7g-g1-fix3-tuf.md`.
- **Thread:** resume the thread of TASK-73 to TASK-75 (same PR).
- **Time budget:** 30 min.
- **Output:** `docs/codex-handoff/reports/TASK-76.md`.

## Checks

1. **The two findings of TASK-75.** Say for each: closed, or open with a reproduction. Tests: `packages/simulation/src/__tests__/camp-fix3.test.ts`; 5 of 7 cases failed before the fix.
2. **Bonds as one list.** Is there a state that real play reaches and that `hasCampBondProof` now refuses? Think of a bond with somebody who left, two captives bonded with each other, a resident at the limit of bonds while a friend is held, lovers of whom one or both are held, a captive who died or was sold. Does the store give the same answer as the file, also for upgraded records?
3. **Order of refusals.** `REFUSAL_OPEN` stands after the checks of the command itself and before the action points. Is any camp command still able to end in `EXECUTION_ERROR` from a valid session, with any open question (refusal, scene, notice, confrontation, robbery, meeting, crisis card)?
4. **Other lists that join on return.** Anything else a held row carries (gear, lanes, household, contract, letters) that is checked alone and could clash with the city when she comes back.
5. **Scope.** No number, new text, approved expectation, existing test, lockfile or CI file changes in fix-3.

Please report every finding you see in one pass, also those older than fix-3. Items closed earlier need no second look unless fix-3 touches them. The verdict covers the whole PR at the commit above.
