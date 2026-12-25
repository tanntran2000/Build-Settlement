# Orchestrator release: P6-C PR C4, part 2 (Task C4.2), thread "P6-C C4"

This adds to `p6c-c4-tuf.md`; its rules stay in force except where this text says otherwise.

**Owner approval (Tân, 2026-12-25), verbatim:** "Duyệt thêm 4 file", given to the question whether part 2 may change `CharacterLifeCharacters.svelte`, `CharacterLifeCity.svelte`, `lazy-panel.ts` and `WorkshopPanel.svelte`. This and the answer about `describe.ts` are recorded in the plan as Correction 10, on `docs/p7-npc-design` at `e034a0bc9bdb14d826324447ddef56a7a6578c6c`.

**Part 2 is released.** Start it after part 1 is committed, on the same branch `feat/p6c-c4`, in the same thread. If part 1 is still running, finish and push that first.

1. **RED:** `p6c-c42-tests.patch`, tree `f39659662424b83788d0ce476f11f76f20429c66`. Run these 9 files in `packages/ui/src/__tests__`: `crafting-view`, `npc-actions-view`, `npc-gift-view`, `items-view`, `npc-gear-view`, `care-items`, `npc-sheet-view`, `mansion-review-r3`, `npc-body-map-view`. Measured: **2 failed, 339 passed (341)**, and `npc-gift-view.test.ts` cannot load. The two are the Smithy group name and "reads actual storage identity for Gift".
2. **Settle the three known browser failures** listed in the first brief, in the test files `npc-items.spec.ts`, `items.spec.ts` and `npc-sheet.spec.ts`. They may go into the RED commit. Then the tree differs from the one above; give the new one.
3. Commit `test: P6-C C4.2 potions, books, condoms and drug store`.
4. **GREEN:** read `p6c-c42-product.patch` critically, apply it, run the 9 files (**348 of 348**), then gates 1–7. Expected unit total: 5,727 in 239 files (calculated: 5,720 plus the seven new tests). With only the draft patches applied the tree is `6fb00d11b1629eb32abc588155fda2f2c7f4f98b`.
5. **Allowed here, unlike the first brief:** one short browser run on TUF of `npc-items`, `items` and `npc-sheet` only, to check point 2, with the normal UI build made first and `--trace off`. No full smoke.
6. Commit `feat(ui): potions, books, condoms and drug store` and push at once.

**Please look hard at these places in the draft:** the focus after a button disappears (gift panel, shelf); the condom choice when the chosen condom is used or sold; the refusal shown for Mouth with a gag on; one Escape for one layer in `NpcBodyMap.svelte`; and whether every button shows the game's own refusal text. Add a named test for any gap.
