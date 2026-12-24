# Orchestrator release: P6-C PR C1 (items, state, ruleset 20), RED and GREEN in one turn, new Builder thread "P6-C C1"

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF.

**Binding documents,** on `docs/p7-npc-design`: plan `docs/superpowers/plans/2026-12-24-p6c-adult-items.md` (approved by the owner Tân on 2026-12-24, verbatim: "Duyệt plan, làm C1") with Correction 1 at its end, and spec `docs/superpowers/specs/2026-12-24-p6c-adult-items-design.md` ("Duyệt spec P6-C"). Scope here: Tasks C1.1 and C1.2 only. All NPCs are adult women; texts stay evocative and never graphic; no image is added.

**What C1 does.** 33 new item definitions, storage 10 → 20, worn gear goes back to the inventory first, new empty NPC fields, a weekly Drug Store shelf in the state, ruleset `tile-society-20` with the v19 upgrade. The player can obtain and use none of the new items yet: shop, recipes and effects are C2 and C3.

## Files, under `carry-over/p6c-c1-local/`, both made against main `e83a1512ce24fe08d85aaab5c0a4754d6d46a748`

- `p6c-c1-tests.patch`: tests, fixtures and browser tests. Tree with this patch alone: `89c71ce12f09879d6ffaff66852f76478ee155d7`.
- `p6c-c1-product.patch`: 26 product files, on top of it. Tree with both: `c6a0bbeff5971302e58caa2f79a1b2f2ea0edd6f`.

Decide by Git trees, never by raw file hashes. Apply with `git apply --index`.

Measured in the cloud with the full draft: lint, typecheck, architecture and build exit 0; unit **5,510 of 5,510** in 233 files. The full smoke had 632 of 635 at first; three browser tests still used the old storage size or the old state shape, they are fixed in the patch, and their three files then passed 121 of 121. The full smoke runs again at the exact head, by the cloud Tester. First download about 224 kB gzip (limit 250).

## Steps

1. The old `p7e-e4b` worktree is gone. List the worktrees, then create **one**, `C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1`, on new branch `feat/p6c-c1` from main `e83a1512`, and install with `npm ci`. Leave `feat-city-navigation-windows` and the main checkout alone. Delivery folder: `<T3>/local-drafts/p6c-c1/`.
2. **Step 0:** read both patches against the plan. List every changed existing test, file:line before → after, with its reason: the ruleset 19 → 20 pin; `items.drugShelf` and the seven new condition fields in a full-state comparison; storage 10 → 20; returned gear in the inventory before the storage. Anything outside these four reasons, or outside the C1 allowlist of the plan, is a HOLD.
3. **RED:** apply the tests patch, check the tree, run `npm test` once. Cloud total on main: **430 failed, 5,047 passed (5,477)** in 60 failing files; the new files alone: `adult-items` 17 of 18, `npc-gear-state` 22 of 33, `upgrade-v19` 11 of 11 failed. Fewer tests than GREEN because some run once per item. Typecheck fails here too, as expected.
4. Commit `test: P6-C C1 items, npc gear state and ruleset 20`.
5. **GREEN:** read the product patch critically, apply it, check the tree, run the three new files and then gates 1–7 (unit 5,510). If you find a real gap, add a named test and give the new totals; say why the tree differs.
6. Commit `feat: ruleset 20 with adult items, npc gear state and drug shelf`. **Push at once** after the gates. Never force, never amend a pushed commit.
7. **Do not open the PR.** C1 has 1,331 added and 271 removed lines without fixtures, above the plan's limit of about 1,500, so the owner decides first whether it stays one PR.
8. Then the browser files `items.spec.ts`, `mansion-rooms.spec.ts` and `character-life-navigation.spec.ts` once (121 tests). **No full smoke on TUF.**
9. Report and delivery files into `carry-over/p6c-c1-local/` as before, without email addresses or secrets.

Any other failure is a HOLD; the same problem twice is a HOLD (AGENTS §4). A cut-off because the PC or the T3 app goes offline is not a failed attempt.
