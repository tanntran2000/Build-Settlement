# P6-C C4 fix-1: six display findings of TASK-46 (PR #163)

**Release:** RED, GREEN and push. You write the tests and the code; there is no draft patch.
**Thread:** the same Builder thread "P6-C C4". **Worktree:** the same (`p6c-c1`), branch `feat/p6c-c4`, on top of `d0071a2da8b84918e6dafcab3c9227ae8aa4d2ce` (tree `a5d269c778130c73ba947c11421e6b0887dae69b`).
**Read first:** `docs/codex-handoff/reports/TASK-46.md` on `docs/codex-handoff`; plan Correction 11 at `eed90b3bb5158751956c5600e83e644ca2ee27d3` on `docs/p7-npc-design`. Correction 11 holds every decision and every new text; where the report proposes something else, Correction 11 wins.
**Authority (Tân, verbatim):** "Duyệt sửa 6 lỗi C4". It covers `packages/ui/src/CharacterLifeShell.svelte` and new expected values in tests that C4 itself added.

## Allowed files

- Product: `packages/ui/src/` `items-view.ts`, `EquipmentView.svelte`, `npc-gift-view.ts`, `DrugStorePanel.svelte`, `NpcBodyMap.svelte`, `CharacterLifeShell.svelte`, `npc-body-map-view.ts`, `npc-descriptions.json` (and `npc-descriptions.ts` only if its type needs the new text).
- Tests: `packages/ui/src/__tests__/npc-gear-view.test.ts`, `npc-gift-view.test.ts`, `tests/e2e/npc-items.spec.ts`.
- Anything else, or a changed assertion in a test that is on `main`, is a HOLD.

## Tests first (names are fixed, the bodies are yours)

Unit, `npc-gear-view.test.ts`:
- **C4_V16** two Gem Barbells, one worn for 16 closed weeks, one in the inventory, Mind 80: the worn one says Arousal +5, the spare +1. Then really send EQUIP_ITEM for the spare: its line still says +1.
- **C4_V17** Gem Barbell (16 closed weeks), Gem Buttplug, Dildo and Mouth Gag worn: `allGearLine` equals the values of `gearWeek` at Mind 80 and at Mind 20, with Obedience +1 and the chance once; at Mind 80 no chance; without a piece null; a Lace Bra alone.
- **C4_V18** the third-week warning at wear 73, 74 and 80.
- Update C4_V01, C4_V02 and C4_V05 to the texts of Correction 11.

Unit, `npc-gift-view.test.ts`:
- **C4_V19** the shelf rows after a purchase: the bought row stays with "Sold", the next row keeps its place and sends the right index to the game (prove it with real BUY_SHELF commands, buying the third, then the first, then the last); after End Week, or with another shelf, the rows are read again.
- **C4_V20** Money held by a robbery: the good's reason is the game's own refusal.

Browser, `npc-items.spec.ts` (1280 and 1600 px as the other tests of that block):
- **C4_E13** a double click on the first shelf offer with enough Money for all: exactly one offer leaves, one debit, the exported game equals one BUY_SHELF.
- **C4_E14** the pointer rests on Actions, the focus is in the pinned body card: the first Escape closes the tip and the card stays; the second closes the card. C4_E08 stays as it is.
- **C4_E15** held Money: the description of a refused Buy button holds both the game's refusal and the held-Money note.
- Update C4_E01 (and only what else fails for this reason) to the new texts.

Measured already, on `d0071a2d` in the cloud: a double click takes the shelf from 4 to 2; Escape with the hovered tip leaves the tip open.

## Steps

1. Tests commit `test: P6-C C4 fix-1 six review findings`. Run the two unit files and record RED (measured numbers, and why each fails).
2. Product change. GREEN for the two unit files, then the nine focused unit files of part 2.
3. Gates 1–7 in order.
4. Normal UI build, then one browser run of `npc-items`, `items`, `npc-body`, `npc-actions` and `npc-sheet`, `--trace off`. No full smoke; the cloud runs it.
5. Commit `fix(ui): six display findings of TASK-46`, push at once.
6. Delivery to `carry-over/p6c-c4-local/delivery/fix-1/` (report, logs, SHA256SUMS), no email, no secret.

Keep it small: no new component, no refactor beyond these files. Your own mistakes in a new test or helper (typing, path, starting state) are yours to correct once without a HOLD. The same finding failing twice after a product fix is a HOLD (AGENTS §4). First download stays below 250,000 B gzip (232,036 B now). If something must be asked of Tân, ask in Vietnamese.
