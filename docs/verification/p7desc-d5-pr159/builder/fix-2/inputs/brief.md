# Orchestrator release fix-2: P7-DESC D5, PR #159, after TASK-35 FAIL, to push in one turn, same Builder thread

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, thread "P7-DESC D5". The D5 brief and fix-1 stay in force where this file is silent.

**Why.** TASK-35 is FAIL at `dc11363f` with one P2 and one P3 (`reports/TASK-35.md`, my review `reviews/TASK-35.md`): Escape does not close a card when the focus is outside the map, and one text assertion accepts another build. Both are the Orchestrator's defects, not Builder defects.

## Files in this commit, under `carry-over/p7desc-d5-local/`, both made against `dc11363f`

- `d5-fix2-tests.patch`: `npc-descriptions.test.ts` (D5_T07 stricter) and `npc-body.spec.ts` (D5_E13 new).
- `d5-fix2-product.patch`: `NpcBodyMap.svelte` only.

Tests patch alone: tree `86179a124733eef6ce4a689b29202601218a3283`. Both: tree `f7d81886841cc2d31be973ce89f6d6540f5b6aeb`. Decide by Git trees, never by raw file hashes. Cloud at that tree: lint and typecheck exit 0; `npc-body`, `npc-ntr` and `npc-bonds` browser files 125 of 125. The full unit suite (5,388 expected) and full smoke (635 expected) were running at this release; I tell you only if one fails.

## Steps

1. HEAD must be `dc11363fbbfd994d4691e1bed2bd714276c48a5b`, content clean, remote head the same. New delivery folder `<T3>/local-drafts/p7desc-d5/fix2/`.
2. **RED:** apply the tests patch, build, and run `tests/e2e/npc-body.spec.ts`: exactly 1 failed (D5_E13), 19 passed (20). `npc-descriptions.test.ts` already passes 12 of 12: D5_T07 is only stricter.
3. **GREEN:** read the product patch critically, apply it, build, 20 of 20.
4. Commit `fix(ui): close the body card with Escape from anywhere on the page` as a third commit. The tree must be `f7d81886…`. Do not amend.
5. At the new head: gates 1–7 (unit 5,388), then **push at once**. Never force.
6. After the push: the first-download size. **No full smoke on TUF for fix-2.**
7. Report and delivery files as before, without email addresses or secrets.

Any other failure is a HOLD. A cut-off because the PC goes offline is not a failed attempt.
