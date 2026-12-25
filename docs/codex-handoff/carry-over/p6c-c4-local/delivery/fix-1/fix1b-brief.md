# P6-C C4 fix-1b: no held-Money note on a sold offer (PR #163)

**Release:** RED, GREEN and push. Same Builder thread "P6-C C4", same worktree, on top of `7fb69833105a69a6965524c606439101d90bd6fd` (tree `f4054953c706d1f3f121b53da93155c8246d33fa`).
**Why:** the Tester read fix-1 and tried it in a browser: the six findings are gone. One new defect came with them. While robbers hold Money, a sold shelf offer that costs more than the free Money says "Sold 4 Money is held until the robbery is answered.", which reads as a price. The note explains a refusal for Money (Correction 11.6), so it does not belong to a sold offer.
**Authority:** inside fix-1 (Tân, verbatim: "Duyệt sửa 6 lỗi C4"), same files, no new file, no assertion of `main`.

1. `packages/ui/src/DrugStorePanel.svelte`: `heldNote` gives no note for a sold offer. One line.
2. Test **C4_E16** in `tests/e2e/npc-items.spec.ts`: 23 Money, 4 of it held, buy the shelf offer that costs 15 (seed 42: Maiden Pearl). Its button then has the accessible description exactly "Sold"; a shelf offer of 40 Money still says "Not enough Money. 4 Money is held until the robbery is answered."
3. RED for C4_E16 first (one browser run with `-g C4_E16` on the normal build), then the change, GREEN.
4. Gates 1–7. Browser: `npc-items` only. Commit tests and product (two commits), push at once.
5. Delivery for fix-1 and fix-1b together in `carry-over/p6c-c4-local/delivery/fix-1/`.
