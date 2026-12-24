# TASK-37 · Independent G4 review of PR #160 · P6-C C1

| Review metadata | Value |
|---|---|
| Inspected detached head | `dc59bc2e7ab82c5f52279f54d91aefca8d9a5d75` |
| Tree | `bd664c60f6efc1bdd73b5175298b494fd3cde7e1` |
| Base | `e83a1512ce24fe08d85aaab5c0a4754d6d46a748` |
| Mailbox read and rechecked | `e5de065fe3ec78511cb59328f47e8ba3f0e7638c` |
| Date and reviewer | 2026-12-24 UTC · GPT-6 Codex Cloud · launched by T3 Claude on TUF under v1.6 |

| Check | Independent result |
|---|---|
| Scope | Three commits, 26 product paths within C1. Test changes fit the twelve r1 reasons and r2 error checks. No CI, dependency, timeout or threshold change. Applied plan 28615c53 including Correction 1 and the owner’s “Giữ một PR C1”. |
| Data | 15 wearables, 11 consumables and 7 materials match Decision 1. Weekly values, fixed fees and four brews match Decisions 2–3. Existing recipe rows unchanged. Hospital validation gap below. |
| Availability | Ordinary pools exclude all new goods. No new recipe rows or purchase path. File import followed by sale succeeds. |
| LAW-03 and shelf | Ran both revisions for seeds 0–199, weeks 1–10 with Mine and Herb Garden posts. Identical combined digest for world, outside, first Guild NPC and profile (omitting seven new keys), markets and item reports, including 816 finds and 1,104 drops. SHA-256 `530f1e67ae0a0c7008519ae79a57f633628c841ab2ffcd507df547ac62e464cc`. Shelf matched seed and week throughout, using its own drug salt. Steel drops deferred. Stored shelf validation fails below. |
| LAW-06 | For v14–19 life-5-weeks with ten occupied storage places, file, simulated legacy local storage and records loaded in Planning. Record and file results matched, rows unchanged. Report-phase file and local loads refused on both revisions. Raw v19 report records previously reconstructed on base, now fail at city:city through the Planning-only upgrade (session-records.ts:255–258). No newly lost playable checkpoint demonstrated. Midweek refusal, lot, plan and brew covered by C1_P05. |
| LAW-04 | Scalar bounds and pending action restrictions checked. Accepted timers can block End Week. Gear references are unchecked. |
| Returns | Independently checked inventory/storage counts with 14 pieces. 0/0 → 14/0, 45/0 → 50/9, 50/6 → 50/20, 50/7 refused. Two pieces at 49/19 fit exactly. One at 50/20 refused. Source unchanged, valid unique IDs and unchanged next ID on success. Sale/release refuse overflow at npc-acquisition.ts:136–137. Automatic departures including crime use household-week.ts:91–100 and take all gear away on overflow per §9.4. |
| Load optimization | No acceptance or first-error difference found for ordinary data from the optimization alone. Sorted copy, detached city, replay on failure. Without workshops a bad prefix remains bad as rows accumulate. With workshops the old final validation remains. Successful non-workshop lists actually run isItemsState twice at session-records.ts:190,195. |
| Projected hashes | npc-figure retains all five old condition keys. craft-week-replay strips only drugShelf beyond prior projections. p7e-e2-path-diff retains its old condition/strayed removal and adds only the v20 projection. Old digests unchanged. |
| Execution | npm test exit 0, 5,515/5,515 in 233 files. Five focused files 82/82. npm run build exit 0. Vite warned about the large index chunk. |
| Budgets | D306 round trip 712,379 B. Local gzip of HTML + entry JS + CSS 224,639 B. Seed 42, 100 NPCs split equally between estate-2 and house-5, week 101, repeated END_WEEK on the same input, 30 warmups and 100 timed runs, idle median 40.46 ms. A shorter concurrent run measured 68.01 ms with base also over 50 ms under load. |

## Findings

### P1 · Imported conditions can block the next End Week

`packages/core/src/condition/invariants.ts:18–21`, `packages/simulation/src/character-life-command.ts:214–216`

Use acquisition-fixture town(42), populate one estate-2 resident, align player.actions.week and shelf to week 2. Independently set pheromoneUntil to 2, berserkUntil to 2, or doses.love to 2 with loveGain 1. Each JSON checkpoint passes deserializeCharacterLifeSave. Dispatch END_WEEK with the current revision and week. All three return EXECUTION_ERROR. The control advances. The new week makes the remaining values invalid and C1 has no settlement step.

Reject unsupported active effects at the C1 playable import boundary until settlement ships, or authorize expiry handling before final validation. Keep Decision 4 shape tests and add import-to-End-Week tests. Coordinate with the maximal-state serialization fixture.

### P2 · Legacy upgrades accept impossible old inventories

`packages/persistence/src/upgrade-v19.ts:14–20`, `packages/persistence/src/upgrade-v18.ts:34–38`

Use generator-v18.json occupiedV18.midweek. Separately add mouth-gag as inventory ID 1 with nextItemId 2, add materials.steel = 1, or fill storage with eleven common-ring entries IDs 1–11 expiring week 9 and nextItemId 12. Base rejected all three files. Head loaded all three. The unmodified control loaded on both. The upgrade adds a shelf and validates against the expanded catalog and cap without first enforcing the source rules.

Validate the pre-20 item vocabulary and ten-place cap before conversion, including detached items and workshop outputs. Keep the old pending-action shape frozen as well. Test old-format failures and unchanged source bytes.

### P2 · Current imports can supply and monetize deferred goods

`packages/core/src/trial/items.ts:132–153,205–207`, `packages/simulation/src/item-command.ts:113–115`

In the same one-resident Planning setup, put an enabled level-1 Town Market on spec-2. Add inventory [{id:1,defId:"mouth-gag"}] with nextItemId 2. Import as v20 and run SELL_ITEM for ID 1. Both succeed and the purse gains 1,500 milli. The market filter only governs offers.

Gate ownership of deferred definitions across playable file and record imports until C3, covering inventory, consumables, materials, storage, equipped and ready outputs. Keep shelf offers separate. The approved D306 fixture intentionally serializes future gear, so preserve structural round trips and enforce availability when admitting a playable checkpoint.

### P2 · Impossible shelf combinations and prices survive import

`packages/core/src/trial/items.ts:139,171`

Replace the four offers with copies of the epic offer, or change the first common price to zero. Both files load. The check accepts any pool member at any nonnegative safe price. Neither shelf can be drawn, even allowing purchased offers to be removed.

Check catalog price and rarity order/counts. At the city boundary verify the stored offers form an ordered subsequence of drawDrugShelf(worldSeed, week), preserving the allowed empty and shortened cases.

### P2 · Gear history can refer to an item never issued

`packages/core/src/condition/invariants.ts:22–23`, `packages/core/src/world/npc.ts:81`

With nextItemId 1 and no items, set the resident's gear.mouth to {itemId:1,weeks:9}. File import and End Week both succeed. The next newly issued item can inherit that ID. Positive integers alone cannot establish wear history.

At session validation reject unissued IDs and impossible slot identities. Allow the same-week removal window required by the plan. Before applying any future bonus, match owner, slot and actual worn ID, and reset history after a closed week without that piece.

### P3 · Hospital lists can authorize paper goods

`packages/core/src/data/validate.ts:1008,1043,1726`

Append book to CRAFT_TRIAL.brews and add fixed make-book using two paper, feeMilli 1000 and workshops ["hospital"]. validateRecipes accepts it. Separately add water to drugStore.hospital and validateNpcCondition accepts it because water is in always. Shipped values are correct.

Validate both lists against the approved potion IDs independently of mutable routing data. Add negative tests that change the list as well as the recipe.

## Limits

No full smoke or 500-seed bot per task. GitHub Quality Gate CI run 51495702070 was still in progress at last check. Local storage used injected dependencies. Departure paths were traced and covered by the unit suite, with the capacity matrix exercised directly on the shared helper. Timing is a local sample. The import probes use edited saves and do not demonstrate an ordinary fresh-game source for the new items. No product edits or merge.

VERDICT: FAIL
