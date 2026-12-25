# TASK-46 · Independent G4 review · PR #163 · P6-C C4

| Record | Value |
|---|---|
| Inspected detached HEAD | d0071a2da8b84918e6dafcab3c9227ae8aa4d2ce |
| Tree | a5d269c778130c73ba947c11421e6b0887dae69b |
| Base | c2611a75fe41a795b359fbc83963e7454a068d58 |
| Mailbox read | eb92af998b0774295bd0afa4e4efbd5471fab74f |
| UTC date, model, launch | 2026-12-25 · GPT-6 Codex · T3 Claude on TUF, protocol v1.6 |
| Authority | Plan and spec at 19585e11d2837c2c0eebe1a555486290bcc2b381, Correction 10, both TUF releases and Tân’s approvals in TASK-46 |

## Results

| Check | Evidence |
|---|---|
| 1 · Scope | Four commits, 33 files, +602/−73. Product paths fit C4 and the five additions. The nine existing tests change slot counts, Make, gift inventory/label, Lust and the Money alert as released in 10.4. No CI, dependency, timeout, threshold or simulation change. git diff --check exited 0. |
| 2 · LAW-02 | Command dispatch and pure queries, no direct game writes found. The shop overrides refusal text in finding 4. |
| 3 · Equipment | Eight everyday slots, six more only for NPCs. Filters still match slot and set. Findings 1 and 2 affect the numbers. |
| 4 · Body | Executed with 1, 2, 3 and 9 closed weeks. The display gave no warning, soon, 4 and 10 respectively. Changing the instance cleared the warning. Removal drops the worn row. See finding 6. |
| 5 · Escape | The focused Actions tip, hidden map and open dialog have guards. Hover with focus elsewhere fails by inspection, finding 5. |
| 6 · Giving | Two Lust Potions grouped correctly. After one dose the other refused. Combat 100 matched NO_NEED. Character selection keys the profile, and the heading survives the last gift for focus after tick. |
| 7 · Condoms | No condom first. Removing ID 4 changed the available pair to singleton ID 5. The request checks the selected ID and falls back to empty. Actions reset on NPC/revision change. Both paths check the part and forward the ID. |
| 8 · Shop | Full consumables and disabled shop returned INVENTORY_FULL and NO_SHOP respectively in view and dispatcher. Hospital gating, empty shelf and heading focus traced. Findings 3 and 4. |
| 9 · Gifts | Empty fixture produced no groups and an empty selection. Inventory includes consumables. Storage is preselected when present. A revision change closes the picker. The known storage refusal wording is excluded as agreed. |
| 10–11 · Copy and access | Checked effect signs, text labels, refusal descriptions, keyboard handlers and sizing rules. No graphic copy found. See findings below and limits for layout. |
| 12 · Budget | Both panel components use dynamic imports. TASK-46 reports 232,036 B gzip at head. The earlier Builder part-2 first-download.json records 232,523 B. Both are below 250,000 B. |

## Findings

### 1 · P2 · A fresh piercing borrows another instance’s accumulated effect

`packages/ui/src/EquipmentView.svelte:76,83`, `packages/ui/src/items-view.ts:21-24`. With Mind 80 and a Gem Barbell worn for 16 closed weeks, put a second Gem Barbell in inventory. Both cards pass only the definition ID. The preview shows +5 for the spare. EQUIP_ITEM succeeded and the same piece immediately showed +1. The lookup in `packages/core/src/condition/gear.ts:65-66` finds the old piece by definition.

Pass the instance through inventory, storage and equipped views. Preview the candidate in a temporary worn list using its actual ID and the pure gear functions. Test two copies with different histories.

### 2 · P2 · Worn lines overstate combined effects and removal odds

`packages/ui/src/EquipmentView.svelte:64`, `packages/ui/src/items-view.ts:23-25`. Equip the week-17 Gem Barbell, Gem Buttplug, Dildo and Mouth Gag. Both tested sessions passed live validation. At Mind 80 the four displayed gains were 5, 4, 3 and 2, while gearWeek returned 8. At Mind 20 they totalled 8 arousal and 8 stress versus 7 and 6. The gag’s +1 obedience was absent. With obedience 50 each line also said “may take it off (25%)”. End Week rolls once for the whole group and then chooses one piece (`packages/simulation/src/npc-body-week.ts:31-35,62-64`).

Label standalone effects explicitly. Show the actual combined gearWeek values, including obedience, and show the shared take-off chance once for the group. Test rounding, caps and multiple eligible pieces together.

### 3 · P2 · A double click can buy the next shelf offer

`packages/ui/src/DrugStorePanel.svelte:18-21,26-31`, `packages/ui/src/npc-gift-view.ts:39`. With the seed-42 town fixture, an enabled slum-1 Drug Store and 100 Money, double-click the overlapping area of the first Buy button and its successor. The key remains shelf-0 after splice. Focus moves to the heading but the second pointer click can still hit the updated button. TileManagement.svelte:86 supplies the latest revision. Executing the two successive index-0 actions bought a Nipple Ring and a Mouth Gag and left 90 Money. C4_E07 buys only one shelf offer.

Prevent a repeated pointer click from activating a replacement offer, for example by keeping sold rows in place until the shelf is reopened. Retain keyboard focus on the heading. Test a double click with two distinct affordable offers and assert one debit and one removal.

### 4 · P2 · Robbery text replaces the command refusal

`packages/ui/src/DrugStorePanel.svelte:17,28-32`. Set moneyMilli and robbery.excessMilli to 4000 in week 1. For the 3000 Condom the live session returned “Not enough Money.” from both drugGoods and BUY_DRUG. The button description instead gives only “4 Money is held until the robbery is answered.” The same override applies to shelf offers.

Use good.reason for refusal and the click guard. Include the hold explanation separately in the accessible description so the command’s message survives.

### 5 · P2 · Hovering Actions reverses Escape order

`packages/ui/src/NpcBodyMap.svelte:37-44`, `packages/ui/src/CharacterLifeShell.svelte:106,207`. Pin a region, leave focus in the card, and hover Actions without clicking. CSS opens the tip on hover. Escape looks up only the focused target’s description, dismisses the card, and never reaches the Actions button’s key handler. With the pointer stationary the tip stays visible. C4_E08 explicitly focuses the counter.

Handle Escape for a visible hover or focus tip at the shell level and consume that press before map dismissal. Keep dialog priority. Add the hover-only case with focus still in the card.

### 6 · P3 · Third-week warning promises wear above the cap

`packages/ui/src/npc-body-map-view.ts:29`, `packages/ui/src/npc-descriptions.json` (gearSoon). With wear 80 and two closed weeks of the same piece, the card says “Another week will start to wear this part.” With zero load and harassment, applyWearWeek(part, 0, true, true) returned 80. The gear only prevents rest at or above 74 (`packages/core/src/condition/rules.ts:53-54`).

Keep the approved warning below the cap and describe loss of rest at or above the data-defined cap. Cover 73, 74 and 80.

## Limits

Independent Node 24.22.3 probes exited 0 using town(42), populate with estate-2, the source views, core and dispatcher. An in-memory loader resolved workspace aliases, TypeScript, type imports and JSON. No project files changed. Dependencies were absent, so I did not run Vitest, typecheck, lint, build or browser tests. Pointer hit testing, focus, 44 px targets and 320/375 px overflow were reviewed from source and tests only. The two purchases were executed at command level. Download sizes are supplied evidence. Full smoke and the 500-seed guard bot were excluded by the task.

VERDICT: FAIL
