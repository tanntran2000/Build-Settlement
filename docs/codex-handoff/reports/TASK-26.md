# TASK-26 · Independent G4 review of PR #155 · P7-DESC D2a

- Inspected detached head `27186bccb1d64e316f77042e32812d4b7ce4a89d`, tree `e5a63e957b246ab799d275efb9ba880e2c94ac76`
- Sole parent and comparison base `0f302a91df67a86387c4622d06b5c8dcf6055d7c`
- Mailbox read and rechecked at `f419c4cebc4bc34f66ad8b3404834feb200495f2` · protocol v1.6
- 2026-12-22 UTC · GPT-6 Codex Cloud · launched by T3 Claude on TUF
- Reviewed against plan and spec at `995e5622`, including Tân’s Correction 3, and releases `a3152db8` and `7051af8c`.

## Results

| Check | Independent evidence |
|---|---|
| Scope | Exactly the 8 product and 6 test paths, +526 / −28. No D2b logic, gate or affection-floor change, data, save keys, ruleset, new command, dependency, CI, timeout or threshold change. Diff whitespace check clean. |
| Opening work | Real END_WEEK with controlled hits took six draws for an enabled post, exhaustion during closure, zero staff, a processor without wheat and reassignment after replacement. Zero for recovery during closure, ordered rest, training, pause, cleared post, Encounter absence and skip. After swapping two managers and pausing one building, only the enabled post’s new manager rolled. When the first contract expired with excess stress hits, only the remaining posted NPC rolled. The opening context supplies absence once. |
| Tally | Stopped and Mansion-cancelled events of both kinds had empty sets and zero loads before closure. Resolved harassment recorded one part and zero load. Five Dark Encounters gave five IDs and +3 city Corruption total. Omitting the tally gave identical state and lines. |
| State | Frozen input bytes unchanged across the command matrix. Shared conditions isolated on action and closure. MAX_SAFE_INTEGER work counter and Encounter load each aborted END_WEEK with EXECUTION_ERROR. Expiring perfume and mark removed. Midweek forced action with load 3 and a mark through week 5 replayed identically after serialization. Planning save/load cycles through opening week 11 kept live state valid and the mark disappeared at week 6. |
| Report | Empty case omitted body. Reversed roster with five warnings each produced null first then sorted IDs, with frozen array and rows. Part order follows the fixed list. A synthetic 100-name hit produced one Household group with all 100 names in 823 characters. Letters sorts the empty key first, valid NPC IDs are nonempty, and SoloWeekReport.svelte allows wrapping anywhere. |
| Test integrity | C014, C038, C039, W004 and C15_F1 retain full state comparisons. The forced cases independently index catalog lists with three seeded draws and compute inclusive expiry. W004 adds 2 without a mark. C15_F1 adds 2 and one mark. No existing assertion weakened. See the new W06 coverage gap below. |

### Wear oracle

| Opening wear / worn | Load | Harassment | Closing wear / worn |
|---|---:|---|---|
| 40 / 0 | 0 | none | 38 / 0 |
| 40 / 2 | 0 | elsewhere | 40 / 0 |
| 40 / 0 | 1, 2, 3, 10 | none | 40, 40, 43, 64 / 0 |
| 40 / 0 | 0, 10 | here | 50, 74 / 0 |
| 65 / 0 | 0 | here | 75 / 1 |
| 75 / 2 | 0 | none | 74 / 0 |
| 75 / 0 | 2 each week | none | 75 / 1, 2, 3 (warn), 0 (permanent) |
| Permanent 75 / 0 | 0 or 2 | none | 75 / 0 |
| 99 / 3 | 10 | here | 100 / 0 permanent |

All 9,144 combinations matched an independent formula over wear 0–100, valid permanent floors, worn 0–3, six loads including MAX_SAFE_INTEGER, and three harassment contexts. Load cleared throughout. Five further touched weeks after permanence produced no repeat row.

### Random streams

| Scenario | Existing draws on both revisions | Additional draws at head |
|---|---:|---|
| Ordinary miss / hit | 0 / 0 | harass 6 each |
| Skip | 6 including one closed-week skip | 0 |
| Encounter | 7 | 0 |
| Resolved harassment | 8 | mark 3 |
| Successful intervention against harassment | 6 | harass 6 |
| Forced action then closure | 4 | mark-forced 3, harass 6 |
| Consent / accepted request then closure | 4 / 3 | harass 6 each |

Node 24 in-memory instrumentation recorded seed, salt and generated value in call order before controlled overrides. Ordered trace digests matched after excluding only the three new namespaces, absent in base. Week 2 used the closed week and force sequence 0. The six work positions include the reserved fourth draw.

### Seeded play

| Corruption | Hits / 52,000 NPC-weeks | Mean wear across four eligible parts and all weeks | Highest wear |
|---:|---:|---:|---:|
| 0 | 5,220 | 0.96 | 40 |
| 50 | 7,800 | 1.68 | 48 |
| 100 | 10,392 | 2.71 | 64 |

Seed 42, 100 distinct IDs, 520 consecutive body steps each per setting, fresh start, continuously worked, no other contact or care. Every condition validated each week. Wear stayed low on average. Even at 20% no part reached 75. The report identifies the incident but cannot explain every Stress delta.

## Findings

No P1 or P2. Both P3 observations are nonblocking.

### P3 · W06 can miss an erroneous load before reset

`packages/simulation/src/__tests__/npc-body-week.test.ts:146-151`. The tally assertions check event resolution, and the final load assertion checks clearing. Neither detects an accidental free load on a stopped or cancelled event. In a cloned stopped-event fixture I added 2 hand load immediately after runNtrStep. Both states were identical after runBodyStep. The unmodified implementation correctly left load at zero. Assert all five loads immediately before runBodyStep, expecting only 2 on hand for the resolved hand Encounter in this matrix. Retain the reset assertion.

### P3 · The approved sentence does not quantify Stress

`packages/simulation/src/npc-body-week.ts:45-48` and `:62`. With seed 5, week 2, first guild NPC at field-1, initial Stress 20 and affection/attraction 30, Mind 39 closed at 23 and Mind 60 at 21. Both chose the same hobby and printed “Men bothered Basira Saffronpath at work this week.” The sentence meets D2.2 exactly. For a later approved UI change, keep the single Household sentence and show each affected NPC’s actual clamped Stress contribution in details. A player cannot infer the amount from that sentence alone.

## Limits

Independent Node probes ran directly against source with in-memory TypeScript transformation and import resolution. Completed checks above exited 0. No installed project dependencies, so no independent Vitest, typecheck, build or browser run. Full smoke excluded by task. Long-list evidence covers grouping and CSS inspection, not rendered widths. The long run isolates work exposure and wear, excluding economy, exhaustion downtime and NTR events. It does not establish D2b or D3 balance. No merge authorized.

VERDICT: PASS
