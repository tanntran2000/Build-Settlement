# TASK-29 · Independent G4 review of PR #157 · P7-DESC D3

| Review record | Value |
|---|---|
| Inspected detached | 05352b2b1365ad6ae1a0426a5416c96447a9879c |
| Tree | 8ca5866e667464f442f28464d43aa5975064affd |
| Parent and base | 9b821f2b10ff5bc981df5609d19ffb99906e62fa |
| Mailbox read and refreshed | e664d1a77960f7850bb31593e01b68e6cac1e4d5, descendant of 4de188a6ca105a842e6c9eed5183f5959aefd477 |
| Reviewer | GPT-6 Codex Cloud, 2026-12-23 UTC, launched by T3 Claude on TUF, protocol v1.6 |
| Authority | Plan and v0.2 spec at 995e5622, D3 release at 3288b078, owner Tân |

| Check | Independent result |
|---|---|
| Scope | One commit, 46 paths, +1,210 / −139. All 16 product paths allowed, 30 test and fixture paths. No D4/D5, save key, ruleset, CI, dependency, timeout or threshold change. |
| Catalog | All 30 NPC outfits and 12 new upgrades match Decision 9. Compared old definitions after removing approved style and stat differences, and all 47 prior recipes. One malformed definition passed validation, see P2. |
| Work | Posts match §7.1 across 16 building types. Weekly context and workshop roster resolve the assigned tile. Totals and both preview calculations use that post, forecast uses the selected workshop. Production, craft, order and market consume those skills. Mansion training and valuation read base skills. No Player change. |
| Exposure and weekly effects | 80 legal equipment/basic combinations × Mind 39/40/59/60 × ordinary/lifelong = 640 matches. Compared numeric deltas with signed zero normalized. Report tests cover all four labels. |
| Scent | 288 matches across Mind 39/40/59/60/79/80, five-part sums 124/125/249/250, permanent flag, lewd flag and three perfume states. |
| SET_BASIC | Independently checked unchanged input for bad piece, stale revision, absent id, pending refusal, no change and report phase. Removed ids are unknown. The live roster has no separate dead status. Health 0 and letGo were both accepted in valid retained records. Letting go ends the partnership, and Decision 10 imposes no partnership gate. Full inventory tests passed. |
| Actions | 48 direct completions across three tiers, two actions, forced/accepted, music match and roleplay on/off matched independently calculated deltas. Refusals leave completion pending. |
| Save and replay | Serialized and reloaded v19 with rare-top worn and rare-set stored, executed END_WEEK and NEXT_WEEK, serialized and reloaded again. Historical replay tests passed. |
| Local checks | git diff --check exit 0. Targeted Vitest run with 3 workers, 552/552 in 15 files, exit 0, 48.21 s. Covered catalogs, outfits, commands, body, consent, views, craft, law, NTR, horny rule and replay. Independent Node/TypeScript probes completed, including the negative validator probe below. |

## Independent expectations

| Group | Main / secondary | Posts |
|---|---|---|
| Field | management / negotiation | farm, processor, sheep pasture, herb garden |
| Labour | technical / management | logging, mine, quarry |
| Craft | technical / negotiation | workshop, weaver, smithy |
| Trade | negotiation / management | town market, town hall |
| Guard | combat / technical | watch house, military barracks |
| Care | medical / management | hospital, drug store |
| Lewd | neither | no skill, exposure 3 |

Each row covers common, rare and epic at 15,000 / 45,000 / 120,000 milli. Common omits secondary. Six new series upgrade at the Smithy with one prior set and one wool or silk respectively. Casual top, bottom and shoes have comfort 1/2/3 and beauty 2/5/10 by tier, exposure zero except epic top and bottom at one. Each total divides by three and rounds down.

| Coverage | Base exposure | Missing-piece effect |
|---|---|---|
| Set or top + bottom | highest worn | underlying rags irrelevant |
| Incomplete with rags | 2 | shoes do not cover |
| One of top/bottom without rags | 3 | dressed only partially |
| Neither without rags or set | 4 | naked replaces both underwear penalties |

Add one for no bra, cap four. Perfume wins, then permanent or mean ≥50, then Mind ≥80 or lewd with Mind ≥60, then mean <25, else neutral. At zero Corruption ordinary rags give 20%, alluring lewd 35%. At 100 alluring naked gives 50%. The six harassment draws stay in place. Straying precedes harassment, then wear, summed outfit effects clamped once per affected stat, then expiry. Lifelong trust −2 and affection −1 apply once even with both pieces absent. The report emits one exposed row per affected NPC.

Date affection is floor(5 × hobby factor × roleplay factor) + floor(beauty / 5) before the stat cap. Successful forced dates also complete the date before existing force consequences. Date/Intimacy consent additions are 0/0 normally, 5/5 alluring, 0/5 lewd alone and 10/15 together before clamping. Only accepted Intimacy adds 2 from pre-action alluring scent. Basic toggles cannot generate a gain. Ordinary outfits can be swapped for action benefits and changed back before weekly settlement, consistent with the two specified sampling times.

## Step 0 and determinism

| Release rows | Result |
|---|---|
| 1–3 | Counts and hashes follow the data. Four restyled rare items lose their dedicated whole-record historical pin. The full catalog hash still pins current values. See P3. |
| 4–5 | Farm supplies the required group. Parsed all six v19 fixture diffs. Only markets changed, plus inventory in life-5-weeks and life-laws. |
| 6 | The mock removes exactly the 18 new ids and 12 upgrades, retaining old order and updated old definitions. The moved craft digest and assertions remain. Market still draws once per offer and finds still select once on a successful rarity draw. The mock deliberately excludes live pool selection from these digests. Current market fixtures and unmocked craft tests cover the new data. No moved draw found. |
| 7–8 | Guard command coverage increases to 53. Exposure-zero work clothing isolates old rates. None of the 200 starting seeds had Mind ≥80. The old scent-independence assertion conflicts with D3 and is superseded. Hit bounds, wear bounds and rate targets remain. |
| 9 | Independently checked seed 82 has no Steward Set and 84 does. The purchase and farm assertions remain. |

## D3.4 paired experiment

| Corruption | Off work without harassment | With harassment | Increase in percentage points |
|---|---:|---:|---:|
| 0 | 7,305 | 7,708 | 3.3583 |
| 50 | 7,305 | 7,817 | 4.2667 |
| 100 | 7,305 | 7,917 | 5.1000 |

My in-memory script cloned each starting cohort for paired runs, seeds 0–9, 20 NPCs in rags, 60 weeks, authority 50. Each arm counted 12,000 NPC-weeks after life and body steps. The exposed arm used the opening working ids and the control used an empty set. The default meets the five-point limit. Corruption 100 is informational. See the fixture limitation below.

## Findings

### P2 · Common work sets accept a secondary skill

`packages/core/src/data/validate.ts:929,944–951` accepts an optional secondary skill on every wearable, forbids it on casual/lewd outfits and requires it above common for work. Release rule 6 explicitly excludes it on common work sets. I added `secondaryStat: 'medical'` to `definitions['common-craft-set']` in an in-memory copy of items.json. `validateItems` returned normally. The shipped common bonus is zero, so this is a validation defect with no current skill inflation. Reject a defined secondaryStat for common NPC work outfits at `items.json#common-craft-set.secondaryStat` and add this mutation to D3_I03. Leave other wearables unchanged.

### P3 · The balance cohort cannot represent a live town

`packages/simulation/src/__tests__/npc-body-balance.test.ts:34–41` assigns every NPC to field-1. `packages/core/src/world/npc.ts:98–99` rejects duplicate posts. Even with the action log aligned to the week, zero of ten starting sessions passed live validation. The isolated stress calculation uses post presence, so this does not invalidate the arithmetic above. Use distinct eligible posts and adequate beds or explicitly model independent workers and add a valid-session check of the worked-id handoff.

### P3 · The historical item check now misses unrelated edits

`packages/core/src/__tests__/recipes-catalog.test.ts:26–29` excludes four complete records and checks only style and main skill there. Change rare-top's price and refresh the current catalog digest. The historical assertion no longer detects that drift. Pin the four projected records with only approved fields omitted, or pin their complete new definitions separately.

### P3 · Equipment hides a weekly relationship cost

`packages/ui/src/items-view.ts:44–48` and `packages/ui/src/EquipmentView.svelte:60–62` show exposure and missing pieces. Remove panties alone from a lifelong servant in a work set. Exposure stays zero but she loses trust and affection at close. Show the weekly deltas from outfitWeek beside the flags. Keeping the bra on weakly dominates removal for risk and stress. Work, casual and lewd serve different goals, but all three lewd tiers have identical direct effects, so upgrading buys no extra effect. Make parity clear without altering approved values.

## Limits

No full smoke or 500-seed guard run per TASK-29. No independent full suite, build, timing, browser or hosted CI rerun. UI conclusions come from source and view tests. Balance measures the isolated life/body calculation. The report is the only publication. The pinned workspace stayed at base and one detached checkout was reused for the mailbox.

VERDICT: FAIL
