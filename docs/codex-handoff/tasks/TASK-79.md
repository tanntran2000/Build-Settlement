# TASK-79 · re-review · PR #174 · P7-G G2, fix-1

- **Kind:** review, the official independent G4 review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/174, branch `feat/camp-home`.
- **Commit to inspect:** `8b6494043fb988815bfc6645bf9ebe1829a91fc8`, tree `4999de4d0eb09265e55d73308b0d5d708161b3d6`. Two commits (`c0f220f3` tests, `8b649404` fix) since your last review (`7302a6bf`).
- **Base:** `main` `e7391919c1433bbe0f2f6e55b4f3d56c31b1d022`.
- **Tester at this head (cloud):** gates 1 to 7 exit 0, 7,019 unit tests in 297 files, first download 249,051 B (limit 250,000 B). The full browser smoke is running and is not claimed here.
- **Binding documents** on `docs/p7-npc-design` at `f6ead8a86dfb1a8b51622014fe6e803be764e10f`: the plan, now with point 11 of "Clarifications after G2 Step 0", and the spec v0.4.
- **Owner,** 2026-12-31, verbatim: "Duyệt sửa G2 và đặt mốc".
- **Answer to your report:** `reviews/TASK-78.md`; brief `carry-over/briefs/p7g-g2-fix1-tuf.md`.
- **Thread:** resume the thread of TASK-78 (same PR).
- **Time budget:** 30 min.
- **Output:** `docs/codex-handoff/reports/TASK-79.md`.

## The bar, set by the owner for this PR (plan point 11)

- **Blocks:** a fault that ordinary play can reach once the camp is active, or a fault that loses or damages a save.
- **Does not block:** a fault that needs a save edited by hand and loses no original save. Please still report each one, under its own heading, so that it can be written down for later work.

If you are not sure whether ordinary play can reach a state, say so and what you tried. The verdict stays yours.

## Checks

1. **The eight findings of TASK-78.** Say for each: closed, or open with a reproduction. Tests: `camp-home-fix1.test.ts`, `camp-ntr-view.test.ts`; 13 cases failed before the fix.
2. **New limits of the save.** Does ordinary play ever hold a state that is now refused: a returned NPC and the leader's lane through capture, execution, jail, ransom, a successor and a second kidnap; the NPC who leads an attack beside training, a bed, a scene or a refusal?
3. **The discharge in her history.** Every way a bed is lost, a second discharge in one week, a full history, a reload between the discharge and the letter, and an NPC who is taken or leaves before the letter.
4. **The whole PR in ordinary play.** Any legal order of commands and weeks that ends in `EXECUTION_ERROR`, a week that cannot be closed, a save that does not load again, a lost NPC, item, bond or payment, or a difference from `main` while the camp is switched off.
5. **Content limits,** as in check 8 of TASK-78, over every text and view a call or a meeting reaches.
6. **Scope.** Only the files, texts and tests of plan point 11 change; no number, dependency or CI file.

The verdict covers the whole PR at the commit above. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.
