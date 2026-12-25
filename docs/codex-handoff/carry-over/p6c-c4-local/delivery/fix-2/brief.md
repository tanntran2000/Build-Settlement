# P6-C C4 fix-2: two findings of TASK-47 (PR #163)

**Release:** RED, GREEN and push. Same Builder thread "P6-C C4", same worktree, on top of `0af216d54d085cdbd114dfedc3a895fd422be8cc` (tree `81c1c26251317edb4ceb01d0a7105c86363f14a0`).
**Read first:** `reports/TASK-47.md` at `df699462`; plan Correction 12 at `4dc5d170d28516fc7023619469a6f443410e615f` on `docs/p7-npc-design`. Correction 12 wins over the fixes that the report suggests.
**Authority (Tân, verbatim, asked under AGENTS §4):** "Duyệt sửa lượt 2 C4".
**Allowed files:** product `packages/ui/src/items-view.ts`, `packages/ui/src/npc-gift-view.ts`; tests `packages/ui/src/__tests__/npc-gear-view.test.ts`, `npc-gift-view.test.ts`, `tests/e2e/npc-items.spec.ts`. Anything else is a HOLD.

## Tests first

1. The texts of the chance in C4_V01, C4_V02, C4_V17 and C4_E01 (and only what else fails for this reason) become "about 25%".
2. **C4_V21**, unit: the case of the report. Two week-one town games with seeds 42 and 109, Drug Store on slum-1, all four offers bought in each with real commands. The kept rows of the first game give an empty shelf in the second and still four "Sold" rows in the first.
3. **C4_E17**, browser: a game of one seed with all offers bought is open in the shop; another save of another seed with an empty shelf is loaded through the game's own load. The shop then shows "The shelf is empty. Return after End Week." and no "Sold". If the existing helpers cannot load a second save inside one page without a new helper file, say so in the report and leave E17 out; C4_V21 is then the proof.

## Steps

RED for the two unit files and E17; test commit; product change; GREEN; the nine focused unit files; gates 1–7; one browser run of `npc-items` and `items` (`--trace off`); commit `fix(ui): two findings of TASK-47`; push at once. A push that stops on the network may be repeated with the same command without a HOLD, then check the remote head. Delivery to `carry-over/p6c-c4-local/delivery/fix-2/`, without browser result folders.
