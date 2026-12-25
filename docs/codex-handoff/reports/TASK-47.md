# TASK-47 · Independent G4 re-review · PR #163 · P6-C C4 fix-1 and fix-1b

| Record | Value |
|---|---|
| Inspected detached HEAD | 0af216d54d085cdbd114dfedc3a895fd422be8cc |
| Tree | 81c1c26251317edb4ceb01d0a7105c86363f14a0 |
| Previous review | d0071a2da8b84918e6dafcab3c9227ae8aa4d2ce |
| Base | c2611a75fe41a795b359fbc83963e7454a068d58 |
| Mailbox read | 459013f1639caee336d366de3676add84f499dd2 |
| UTC date, model, launch | 2026-12-25 · GPT-6 Codex · T3 Claude on TUF, resumed TASK-46 thread under v1.6 |
| Authority | Correction 11 at eed90b3bb5158751956c5600e83e644ca2ee27d3, TASK-46 report and review, both fix releases. Tân approved “Duyệt sửa 6 lỗi C4”. |

## Results

| Check | Independent evidence |
|---|---|
| Scope | Fetched PR ref and tree match. Four follow-up commits, eight allowed product files and three tests absent from main. No changes to assertions from main in this round. Both diff checks against main and TASK-46 exited 0. The fetched head resolves the remote uncertainty in the Builder ledger. |
| F1 · Instance identity | Mind 80, 16 closed weeks. Worn Gem Barbell +5, spare and stored copies +1 each. CLAIM_STORED_ITEM and EQUIP_ITEM succeeded. Both replacements kept +1. The three EquipmentView call sites pass instances. |
| F2 · Combined effects | Empty group returned null. Lace Bra alone gave Light stress +1 and Dark no change. With the four pieces from C4_V17, Mind 20/39 gave 7 arousal and 6 stress, 40/59 gave 7 and 0, 60/80 gave 8 and 0. All included +1 obedience. Worn lines say Alone and omit the shared roll. The displayed probability still differs from End Week in finding 1. |
| F3 · Shelf | Executed all 24 orders on each of two shelves, including equal first and second offers. All 192 purchases matched the intended index, debit and Sold positions. An intervening fixed purchase preserved rows. Other tile, changed shelf and End Week reset projections. Source guards repeated pointer clicks and sold keyboard activations, counts unsold rows and focuses the heading after tick. A loaded save can retain stale rows in finding 2. |
| F4 · Held Money | With 23 Money and 4 held, buying Maiden Pearl left 8. The row reason was Sold and the 40 Money row returned “Not enough Money.” DrugStorePanel.svelte:20,35–41 excludes Sold from the note and keeps the refusal in the same accessible description. |
| F5 · Escape | By inspection, shell capture checks a rendered tip regardless of focus or hover, yields to open dialogs and returns when the counter is absent in report phase. The map checks visible tips, prevented events, hidden views and dialogs. It restores dot focus only when focus was inside the card. C4_E08 and E14 exercise the two trigger paths. |
| F6 · Wear | Executed week-three and week-four projections at wear 73, 74 and 80. Only 73 used the upcoming wear text. All three showed four weeks without rest in week four. Regions without a corresponding piece had no warning. |
| Wider PR | Reviewed the changes against the original C4 scope and TASK-46 evidence. No additional simulation, save, dependency, CI or threshold changes. TASK-47 reports 232,338 B gzip against 250,000 B. |

## Findings

### 1 · P2 · F2 uses obedience before the weekly adjustment

`packages/ui/src/items-view.ts:26,34` calls takeOffPercent on the opening NPC. In `packages/simulation/src/npc-body-week.ts:35,117–122,62`, the outfit, gear and boredom deltas have already changed obedience when the roll occurs. A Mouth Gag alone is sufficient to cross a rounding boundary.

**Reproduction.** Use the acquisition fixture town(109), populate with estate-2, week 2, fresh condition, default basics, Mind 20 and only a Mouth Gag equipped on npc_w1_guild_0. Set food to 1,000,000 and Money to 100,000 milli. Execute END_WEEK twice from separate copies differing only in obedience.

| Opening obedience | Display | Obedience at roll | Actual threshold | Result for the same draw 0.24161234870553017 |
|---|---|---|---|---|
| 49 | 25% | 50 | 25% | Removed |
| 50 | 25% | 51 | 24% | Kept |

Both commands succeeded. The second run also reproduced directly in runBodyStep. C4_V01 and C4_V17 pin 25% at opening obedience 50 with the gag. They verify the approved example but miss the ordering in plan Decision 8. The discrepancy concerns the requested actual roll, even with no other change during the week.

**Suggested fix.** Share the pure pre-roll obedience calculation with the preview, including clamping and outfit effects. Use the candidate piece for the standalone preview and the whole set for the combined line. Add the paired End Week case and reconcile the 25% example and test expectations with the owner before changing them. Keep the simulation outcome unchanged.

### 2 · P3 · F3 carries sold offers across a checkpoint load

`packages/ui/src/DrugStorePanel.svelte:14–16,26` retains lastShelf. `packages/ui/src/npc-gift-view.ts:32–38` accepts it if week, tile and unsold offer values match. Two empty shelves always match. Loading increments uiEpoch in `packages/ui/src/TileManagement.svelte:231`, but `packages/ui/src/InsideCity.svelte:60–64` keys only the acquisition panel. The city stays mounted while hidden.

**Reproduction.** In two week-one town fixtures with seeds 42 and 109, enable the Drug Store at slum-1, give the Player 100 Money and buy all four offers in each. Keep the seed-42 shop selected on Buy and load the seed-109 checkpoint. prepareCharacterLifeLoad succeeded. Passing the retained rows to drugGoods displayed Nipple Ring, Mouth Gag, Maiden Pearl and Silk Panties as Sold in the new world. Its actual purchases were Buttplug, Lace Panties, Dildo and Gem Barbell. A fresh projection returned an empty list. Only the displayed history is wrong. The saved shelf and Money remain correct.

**Suggested fix.** Reset the shop presentation on the existing load epoch, for example by keying PotionPanel on selectedId and uiEpoch in InsideCity with scope approval. Keep ordinary purchases on the same epoch. Test a cross-save load with identical remaining offers and different sold histories.

## Limits

Independent Node 24.22.3 probes on the pinned source exited 0 for the paired End Week comparison, item and wear checks, shelf permutations and checkpoint projection. An in-memory loader resolved workspace aliases, TypeScript type imports and JSON. No product files changed. Dependencies were absent, so I did not rerun Vitest, typecheck, lint, build or browser tests. Focus, pointer timing, Escape and component lifetime were checked in source and supplied tests. The checkpoint probe executed the load and view helpers without mounting Svelte. The reported 5,734 unit tests, 666 smoke cases and download size are supplied evidence. Full smoke and the 500-seed guard bot were excluded by the task.

VERDICT: FAIL
