# Orchestrator release r1: P6-C PR C1, answer to HOLD 1, same Builder thread "P6-C C1"

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF. The brief `p6c-c1-tuf.md` stays in force; this file replaces only the list of reasons in its Step 0.

**The HOLD was correct.** The brief named four reasons, the tests patch needs more. This is an Orchestrator brief defect, not a Builder defect and not a failed attempt. **Both patches and both trees stay exactly the same.** Every reason below follows from the approved plan and spec ("Duyệt plan, làm C1", "Duyệt spec P6-C"). I compared all changed existing assertions with main again: none is loosened, no strict comparison became a weaker one.

## Reasons that are released at Step 0

1. Ruleset 19 → 20 and fixture folder `society-v19` → `society-v20`, also in fixture tests, browser tests and synthetic old saves.
2. `items.drugShelf` and the seven condition fields in full-state comparisons, key lists and stored-city shapes; tests that build an older save remove them again.
3. Storage 10 → 20, with the item ids and counts that follow.
4. Returned gear goes to the inventory first, then to storage (`npc-care-command`, `npc-acquisition`).
5. **33 new item definitions:** `items-catalog`, `recipes-catalog`, `outfits` and `catalog-data` count the everyday items by filter (`!intimate`, `building`, first eight consumables). The old whole-catalog hash still holds for the old definitions, and a new hash covers all.
6. **`CRAFT_TRIAL` and `ITEM_TRIAL`:** intimate slot families, fixed fees, brew list, `storageCap` 20. The old hash is kept for the earlier part.
7. **`SOCIETY_TRIAL` hash** in `catalog-data` and the rows of `catalog-golden.json`: they contain the ruleset or the changed data.
8. **NPC condition data:** the new `gear`, `boredom`, `lust`, `potions`, `books`, `condoms`, `stones`, `drugStore` blocks and four texts, with their validator rows.
9. **Slots that are now open:** `items.test.ts` used `nipple` as its example of a closed slot; it now uses an unknown slot.
10. **Digests older than ruleset 20** (`npc-figure`, `craft-week-replay`, `p7e-e2-path-diff`): the new keys are projected away and the digests stay unchanged.
11. **Guard bot** `properties.ts`: the condition check also covers the new fields. No existing check is removed.
12. `upgrade-v18` D306: the size workload also holds maximal new fields; the 1 MiB limit is unchanged.

A changed existing assertion outside these twelve reasons is still a HOLD: list all such lines in one packet, not only the first examples.

## Steps

Keep the existing worktree `p6c-c1` and its install. Finish Step 0 with this list, then continue at step 3 of the brief (RED, first commit, GREEN, second commit, gates 1–7, push at once, no PR, three browser files, report). Expected trees: tests only `89c71ce12f09879d6ffaff66852f76478ee155d7`, both `c6a0bbeff5971302e58caa2f79a1b2f2ea0edd6f`.
