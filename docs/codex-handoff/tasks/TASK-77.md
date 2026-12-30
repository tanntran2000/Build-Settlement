# TASK-77 · re-review · PR #172 · P7-G G1, fix-4

- **Kind:** review, the official independent G4 review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/172, branch `feat/camp-rules`.
- **Commit to inspect:** `206a61d1d2a629bf2b2d40ef36a1af7093787264`, tree `e1d58980af0192a549f66c28a359b6a7f415fbbb`. Three commits since your last review (`741ece32`): three product files, one new test file.
- **Base:** `main` `1c407ef5fab1cb376277cdc62371ad4fa2e4dcab`.
- **Binding documents** on `docs/p7-npc-design` at `931143c34d51f8cff55c27531620612ab14a10b2`: the plan, now with point 12 of "Clarifications after G1 Step 0", and the spec v0.3.
- **Owner,** after the HOLD under AGENTS §4, 2026-12-30, verbatim: "Sửa lượt 5 và đặt mốc".
- **Answer to your report:** `reviews/TASK-76.md`; brief `carry-over/briefs/p7g-g1-fix4-tuf.md`.
- **Thread:** resume the thread of TASK-73 to TASK-76 (same PR).
- **Time budget:** 30 min.
- **Output:** `docs/codex-handoff/reports/TASK-77.md`.

## The bar, set by the owner for this PR (plan point 12)

- **Blocks:** a fault that ordinary play can reach, or a fault that loses or damages a save.
- **Does not block:** a fault that needs a save edited by hand and loses no original save. Please still report each one, under its own heading, so that it can be written down for later work.

If you are not sure whether ordinary play can reach a state, say so and what you tried; an open doubt is yours to judge. The verdict stays yours.

## Checks

1. **The three findings of TASK-76.** Say for each: closed, or open with a reproduction. Tests: `packages/simulation/src/__tests__/camp-fix4.test.ts`; 6 of 7 cases failed before the fix.
2. **New limits.** Does ordinary play ever hold a plan beside a captive who has not joined, or with the places of the joined full? Think of an attack whose leader is captured in the week of a warning, of one who joins in that week, of the Report and the Planning phase. Such a state is now refused.
3. **Ordinary play over the whole PR.** Any legal order of commands and weeks that ends in `EXECUTION_ERROR`, a save that does not load again, a lost NPC, item, bond or payment, or a difference from `main` while the camp is switched off.
4. **Scope.** No number, new text, approved expectation, existing test, lockfile or CI file changes in fix-4.

Items closed earlier need no second look unless fix-4 touches them. The verdict covers the whole PR at the commit above.
