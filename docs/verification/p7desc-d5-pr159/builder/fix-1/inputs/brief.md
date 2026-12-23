# Orchestrator release fix-1: P7-DESC D5, PR #159, after TASK-34 FAIL, to push in one turn, same Builder thread

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, thread "P7-DESC D5". The D5 brief stays in force where this file is silent.

**Why.** TASK-34 is FAIL at `bce10e6d` with three P2 and two P3 (`reports/TASK-34.md`, my review `reviews/TASK-34.md`). All five are correct. Fix-1 repairs four; the slow care buttons (P3) need a rules file outside the D5 list and come later. These are defects in the Orchestrator's product code and tests, not Builder defects. The basis for the changed wording is spec §12, "names what she really wears", written out as plan Correction 8 on `docs/p7-npc-design` at `c838e6736ee5d46cd1d70576ebc202c4eeb5db50`.

## Files in this commit, under `carry-over/p7desc-d5-local/`, both made against `bce10e6d`

- `d5-fix1-tests.patch`: `npc-descriptions.test.ts` (D5_T03, T05 and T07 changed, D5_T12 new) and `npc-body.spec.ts` (one more check in D5_E02; D5_E11 and D5_E12 new).
- `d5-fix1-product.patch`: `core/src/character/describe.ts`, `NpcBodyMap.svelte`, `TileManagement.svelte`, `npc-descriptions.json`, `npc-descriptions.ts`. All five are already in the PR.

Tests patch alone: tree `bf9d291edecd45e64fa0fc172931c3162a44a7b4`. Both: tree `7e6b294bd633d5d71adf9edc7d974d0ebefd22d1`. Decide by Git trees, never by raw file hashes. Cloud at that tree: lint, typecheck, architecture and build exit 0; unit **5,388 of 5,388** in 230 files; `npc-body.spec.ts` 19 of 19. The full cloud smoke (634 expected) was still running at this release; I tell you only if it fails.

## Steps

1. Part 2 of D5 has arrived and is complete (632 of 632). HEAD must be `bce10e6dbb77e3893feb7c399ecb62361588b2f3`, content clean, remote head the same. New delivery folder `<T3>/local-drafts/p7desc-d5/fix1/`.
2. **RED:** apply the tests patch and run `npc-descriptions.test.ts`: exactly 4 failed, 8 passed (12): D5_T03, T05, T07 and T12. In the browser file only D5_E11 and D5_E12 fail on the old product code (measured in the cloud); you need not repeat that.
3. **GREEN:** read the product patch critically, apply it, 12 of 12.
4. Commit `fix(ui): body map preview, worn clothes and marked skin texts` as a second commit. The tree must be `7e6b294b…`. Do not amend. If you add a test for a real gap, name it and give the new totals.
5. At the new head: gates 1–7 (unit 5,388), then **push at once**. Never force.
6. After the push: `npc-body.spec.ts` once in the browser (19 tests) and the first-download size. **No full smoke on TUF for fix-1**: the cloud Tester runs it at the exact head, and the required CI runs it again.
7. Report and delivery files as before, without email addresses or secrets.

Any other failure is a HOLD. A cut-off because the PC goes offline is not a failed attempt.
