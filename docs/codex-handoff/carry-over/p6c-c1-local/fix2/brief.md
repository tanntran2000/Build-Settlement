# Orchestrator release fix-2: P6-C C1, PR #160, after TASK-37 FAIL, same Builder thread "P6-C C1"

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF. The C1 brief stays in force where this file is silent.

**Why.** TASK-37 found one P1, four P2 and one P3, all with save files changed by hand (`reports/TASK-37.md`, my review `reviews/TASK-37.md`). Fix-2 repairs five; one P2 needs no change. These are defects in the Orchestrator's code, not Builder defects. Basis: plan Correction 2 on `docs/p7-npc-design` at `435c6ba8ee92e6f5ee3253ba67af486e07a8469f`. The owner added two product files to C1, verbatim: "Duyệt thêm 2 file" (`npc-body-week.ts`, `world/npc.ts`).

## Files, under `carry-over/p6c-c1-local/`, made against head `dc59bc2e`

- `p6c-c1-fix2-tests.patch`: four test files, new tests and rows only, no existing assertion changes. Tree alone: `b28d658d0be6a4ffa215a01d6edcc1df98c76761`.
- `p6c-c1-fix2-product.patch`: six product files. Tree with both: `c9975d0874be9349ab0720d5241069e3dddad7e5`.

Cloud at that tree: lint, typecheck, architecture exit 0; unit **5,530 of 5,530** in 233 files.

## Steps

1. HEAD must be `dc59bc2e7ab82c5f52279f54d91aefca8d9a5d75`, content clean, remote head the same.
2. **RED:** apply the tests patch, check the tree, run `npc-condition-data.test.ts`, `npc-gear-state.test.ts`, `adult-items.test.ts` and `upgrade-v19.test.ts`: exactly **14 failed** (D109 one row, C1_S07, C1_I09, C1_P07 nine rows, C1_P09, C1_P10). C1_P08 passes on both: it guards that a full old storage of ten still loads.
3. **GREEN:** read the product patch critically against Correction 2, apply it, the same four files pass.
4. One commit, no amend: `fix: refuse impossible ruleset 20 state and end potion effects`. The tree must be `c9975d08…`. If you add a test for a real gap, name it and give the new totals.
5. Gates 1–7 at the new head (unit 5,530), then **push at once**. Never force. No browser run and no full smoke on TUF: the cloud Tester runs the full smoke at the exact head.
6. Report and delivery files as before, without email addresses or secrets.

Any other failure is a HOLD.
