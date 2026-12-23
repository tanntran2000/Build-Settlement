# Orchestrator release fix-1: P7-DESC D3, PR #157, TASK-29, to push in one turn, same Builder thread

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, thread "P7-DESC D3". The D3 brief (`3288b078`) and the order ruling of 2026-12-23 stay in force where this file is silent (no local 500-seed guard bot).

**Why.** Codex Cloud, TASK-29: FAIL, one P2. The item validator accepts a secondary skill on a common work outfit, although rule 6 of the D3 brief excludes it. No shipped item is wrong. Fix-1 also takes two P3 findings about tests. The third P3 (show the weekly cost beside the missing pieces) goes to D5, which rebuilds that display. See `reviews/TASK-29.md`.

## Files in this commit, under `carry-over/p7desc-d3-local/`, both made against `05352b2b`

- `d3-fix1-tests.patch`, three test files: two new D3_I03 cases; the four restyled rare items are pinned as whole records in `recipes-catalog.test.ts`; one comment in `npc-body-balance.test.ts` that says its 20 workers are not a live town.
- `d3-fix1-product.patch`: `packages/core/src/data/validate.ts` only, one line.

Tests patch alone: tree `05ad6c8cf6e5e3d8e9470bef2550cccc513576da`. Both: tree `ff81c5c79ebddecbe87cc125e5d7486ef0f5f124`. Cloud: lint and typecheck exit 0, unit **5,289 of 5,289** in 226 files.

## Steps

1. If smoke-r2 at `05352b2b` is still running, let it finish and keep its result; do not start it again. Collect the timing and balance lines at `05352b2b` as planned: fix-1 changes no game rule, so they stay valid. Then HEAD must be `05352b2b`, content clean. New delivery folder `<T3>/local-drafts/p7desc-d3/delivery-fix1/`.
2. **RED:** apply the tests patch and run `outfits.test.ts`, `recipes-catalog.test.ts` and `npc-body-balance.test.ts`: exactly 2 failed, 66 passed (68). Both failures are D3_I03.
3. **GREEN:** read the product patch critically, apply it, 68 of 68, and typecheck.
4. Commit `fix(core): refuse a secondary skill on common work outfits`. The tree must be `ff81c5c7…`. Do not amend.
5. At the new head: gates 1–7 (unit 5,289), then **push at once**. Never force.
6. After the push: first-download size at the new head. **No full smoke on TUF for fix-1**: the cloud Tester runs the full `CI=1` smoke at the exact head, and the required CI runs it again.
7. Report and delivery files as before, together with part 2 of D3.

**Scripts:** do not run PowerShell with `-ExecutionPolicy Bypass`, also not for one process. If a `.ps1` file is blocked, do that check with a Node script through the shared runner, or report it. The use in part 1 is recorded and needs no redo.

Any other failure is a HOLD. A cut-off because the PC goes offline is not a failed attempt.
