# TASK-31 · Official independent G4 review · PR #158 · P7-DESC D4

- Inspected detached at `1178bfef180ea08cff769d62b10ebd4f2aca35d5`, tree `673a6444a08356176082abdb60d4d208529118a3`
- Parent and base `238da0e74dd0e2854265969c37d5a853b8b60cd7`
- Mailbox read and refreshed at `e569f707dfbfe4b014936adf6c74f91c1feb1b28`, descendant of `f9a56b0adb8e1159e271226aea9cfd4a45e9fbed`
- 2026-12-23 UTC · GPT-6 Codex Cloud · launched by T3 Claude on TUF · protocol v1.6
- Reviewed against plan and spec v0.2 at `d9f5373d`, brief at `b2fedd67`, r1 and r2. Owner decision “Tăng đẹp bộ Lewd” checked against Correction 4.

## Results

| Check | Independent evidence |
|---|---|
| Scope | One commit, 25 paths +561/−33. Ten approved product files, tests and guard inputs only. No D5 controls, notice, ruleset, save key, dependency, CI or budget edits. |
| Catalog | I/II/III common/rare/epic cost 3/8/15 Money. Fresh/Rose common/rare cost 5/8. Two green leaves then red then purple, fees 1/2/4. Both shops. Upgrade validator preserves the consumable family. Market and finds filter wearables, materials filter by category. Player use rejects care. |
| Refusals | 72 additional missing or malformed field probes across the three commands including constructor, toString and __proto__. All refused with identical JSON. Exact keys precede revision and phase in live planning flow. Target refusal precedes shop/item use. Surgery checks shop, repeat patient, capacity, need, funds. Removed IDs cannot match. NTR let-go leaves a household member eligible for care under Decision 10. |
| Week and posts | Seed 42, two residents, skill 85. Comparing working vs surgery, Farm closing wheat with zero opening wheat was 140 vs 0, Town Hall authority target 53 vs 50. Drug Store with three queued brews forecast 3 vs 1 and delivered 3 vs 1. All three regained post skills at W+1. Shared worked set excludes patients from everyday harassment. Planned events still resolve (S06). |
| Departures | Sale/release remove the record and return gear. S05 explicitly permits immediate same-week reuse after sale. The live roster count in Decision 10 explains this. Death cleanup removes the record and settles equipment at character-life-command.ts:133–141. No durable slot survives into W+1. |
| Capacity | After first surgery and reload, removing the other building, reducing its staff or increasing level without restaffing gave HOSPITAL_FULL at the remaining shop. Zero Herbs gave NO_SHOP. Adding another eligible building increases the count. No Money waiver found. Shared supplies are double-counted below. |
| Determinism and saves | No new gameplay RNG. Surgery intentionally skips ineligible post and harassment rolls with private salts. No shift found in shared draws. D4_P04 passed the 50-seed stock/lot digest. v18 upgrade tests include midweek refusal, auction withdrawal and End Week. |
| Screen | Render tests verified separate lists, five buy buttons, no Player Use on care, hold descriptions. Prices use catalog milli. TileManagement.svelte:106 forwards plain failure text. Native buttons and wrapping rows, Enter and insufficient Money covered in the added e2e source. See limits. |

### Independent treatment and sale calculations

| Treatment at wear w | Nonpermanent | Permanent |
|---|---|---|
| I | max(0,w−10) | max(75,w−10), stays permanent |
| II | max(0,w−20) | max(75,w−20), stays permanent |
| III | max(0,w−35) | max(0,w−35), clears |
| Surgery | 0 | 0, clears |

All 808 helper comparisons matched for w=0…100, both flags and four treatments. Permanent below 75 is invalid in a save. Worn resets below 75, load survives. Unchanged ointment outcomes refuse NO_NEED. One ointment per part per week, one surgery per patient per week, 20 Money and +10 Stress capped at 100. Separate limits survive reload. Perfume replaces the previous scent through W+3.

| Mean wear | Pleasant | Neutral / Alluring | Heavy |
|---|---:|---:|---:|
| [0,25) | 7560 | 7200 | 6840 |
| [25,50) | 7182 | 6840 | 6498 |
| [50,75) | 6653 | 6336 | 6019 |
| [75,100] | 6048 | 5760 | 5472 |

For value 12000, round once after multiplying 7200 by level and scent. Table includes theoretical combinations. Tested every five-part sum 0…500 at Mind 0/80 with no perfume, Fresh and Rose. All 3,006 agreed with the scent-first formula, including fractional boundaries. The best sale is 63% of value before treatment costs. Buying at value then treating and selling loses Gold. Purchases and lot generation still use unchanged npcValueMilli.

### Step 0 and execution

| Brief rows | Diff review |
|---|---|
| 1–3 | Both hashes refreshed, exact consumable list extended, counts 59→62 and 50→52, second fixed recipe and four rejection cases. |
| 4 | Beauty 2/5/10, unchanged comfort and exposure, Date effects 0/+1/+2. |
| 5–6 | Rested price 7200→7560 and generated sale ×0.95 follow D4.2. New D4_P02 conflicts with check 7 below. |
| 7 | Exact command set 53→56, guard generation and readiness extended. No rate, threshold, timeout or existing assertion weakened. |
| r1/r2 | Additional S06/S07 and A03/A05 coverage. S07 directly seeds Rose for RED compatibility, departure assertions retained. |

At the inspected head, git diff --check exited 0. Two focused Vitest runs with the locked dependencies exited 0, 775/775 in 16 files (care, catalogs, crafting, outfits, acquisition, consent and pricing) and 217/217 in four files (upgrade-v18, guard self-test and week-related filters). Independent in-memory Vite probes for the tables, commands, capacity, posts and actual sale exited 0. The probes measured outcomes independently of the released expectations.

## Findings

### P2 · Perfume increases the actual payout contrary to TASK-31 check 7

`packages/core/src/world/npc-price.ts:22`, `packages/core/src/condition/rules.ts:35`, `packages/core/src/world/__tests__/npc-generator.test.ts:218`.

Set all five parts to 60 on generateNpc(42,1,'slave-market',0), resident in estate-2 with an enabled slave market. From identical starts sell directly, or BUY_CARE at a staffed Hospital, APPLY_CARE with null part, then SELL_NPC. Settlement Gold gains in milli were **6521 / 7207 Fresh / 6864 Rose**. At value 12000 the equivalent figures are 6019 / 6653 / 6336. Passing false excludes clothing only. Both perfumes override Heavy.

This blocks the explicit review criterion. Plan clarification 5 excludes clothes only, spec §6 prioritizes perfume, and D4_P02 explicitly expects 6653. Resolve the rule with the owner before changing that expectation. To enforce check 7, compute sale scent from a perfume-free view without mutating the NPC and test identical actual payouts for both perfumes and no perfume, including naturally Pleasant and Heavy cases.

### P2 · Two Hospitals count the same Herbs toward surgery capacity

`packages/simulation/src/npc-care-command.ts:17–22,53–56`, `packages/simulation/src/workshop-operation.ts:110–113`.

In town(42) with two estate-2 residents at hand wear 80, place enabled level-1 Hospitals in service-1 and service-2, two workers each, 40 common luminaries, ample Gold, exactly 1000 milli Herbs and no Herb production. Operate at service-1, save/load, operate on the second patient at service-2, then End Week without further changes. Both succeeded, purse 100000→60000, but hospitalsIdle contained service-2. The same Herbs qualified both shops. This grants extra capacity even though both procedures cost Money.

The individual shop check matches BUY_POTION as requested. The inconsistency arises when summing those individual checks as simultaneous operating capacity. For surgery use a single shared supply allocation consistent with the workshop projection, retaining the selected-shop conditions. Test 1000 vs 2000 Herbs and partial upkeep after reload. If independent shop eligibility alone defines capacity, document that exception explicitly. Separately, preventing reuse after departure would require changing Decision 10 and S05.

## Limits

No full smoke or 500-seed guard run per task. Screen review used source and rendered unit tests. No live 320 px measurement or keyboard run. Death and new construction were traced in source, capacity changes used state fixtures. No exhaustive RNG trace, auction strategy search or full CI rerun. This is a review only.

VERDICT: FAIL
