# R4 Step 0 Research — pins, calibration and performance

Read-only findings at HEAD `3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9`, tree `2809ad0ecab5d01de194ce1ee618cc97c5558f07`. Binding plan SHA-256 `9a9b96484cc4f3a398c7cea90aeb3c6340abc09b01e0cb62e87213acb8dd9cc4`; binding spec `b9c9cdd81e018def94c03cbfc186398df5cb8c25c3e2dd663a0602469d86af76`. No test, build, calibration or performance execution; no repository edits. Current worktree has no CodeGraph and codebase-memory reports it unindexed, so all findings below use primary source reads and literal searches.

## 8. Existing bytes and hash rule

The approved hash exception in binding-plan lines 559–563 is narrow: only newly added v15 fields, with a projection reproducing the old literal, no other test/value/assertion/timeout changes. R4 has no new saved field. An upkeep/furniture economic change cannot use this exception. Unknown generated output must be deferred and reviewed; no fabricated after-digest and no automatic golden regeneration authorization.

### Static upkeep substitutions

All eight `packages/core/src/data/mansion.json` room entries have `"upkeepMilli": [\n        0,\n        100,\n        200\n      ]`; exact after-fragment is `"upkeepMilli": [\n        0,\n        200,\n        400\n      ]` (preserve actual file newline convention when applying). Keys: master-suite line50, maids-quarters119, guard-quarters183, training-yard247, vault308, bedroom371, dungeon427, throne-room513. Verify source line numbers in the final parent inventory; these start lines came from the current catalog search and may shift on edit.

`packages/simulation/src/__tests__/mansion-week.test.ts` existing substitutions, exact source fragments:

| Line | Before | After |
|---|---|---|
| 84 | `it.each([[2835, true, 0], [2834, false, 1834]] as const)` | `it.each([[2970, true, 0], [2969, false, 1969]] as const)` |
| 85 | `('charges the entire 2835 milli short-Comfort upkeep at %i or leaves the Mansion debit at zero', (gold, paid, after) => {` | `('charges the entire 2970 milli short-Comfort upkeep at %i or leaves the Mansion debit at zero', (gold, paid, after) => {` |
| 91 | `  expect(r.report?.mansion).toStrictEqual(report(paid ? 3 : 2, 4, 2835, paid));` | `  expect(r.report?.mansion).toStrictEqual(report(paid ? 3 : 2, 4, 2970, paid));` |
| 92 | `  expect(r.report?.householdUpkeep).toStrictEqual(paid ? { paidMilli: 2835, unpaidMilli: 1000 } : { paidMilli: 1000, unpaidMilli: 2835 });` | `  expect(r.report?.householdUpkeep).toStrictEqual(paid ? { paidMilli: 2970, unpaidMilli: 1000 } : { paidMilli: 1000, unpaidMilli: 2970 });` |
| 100 | `  expect(end(s).report?.mansion).toStrictEqual(report(3, 1, 1890, true));` | `  expect(end(s).report?.mansion).toStrictEqual(report(3, 1, 1980, true));` |
| 265 | `    expect(result.mansion).toStrictEqual(report(0, 0, 2000 + 100 * (level - 1), true, 2 * (level - 1)));` | `    expect(result.mansion).toStrictEqual(report(0, 0, 2000 + 200 * (level - 1), true, 2 * (level - 1)));` |
| 278 | `  expect(result.mansion).toStrictEqual(report(0, 0, 2100, false));` | `  expect(result.mansion).toStrictEqual(report(0, 0, 2200, false));` |
| 282 | `  expect(funded.mansion).toStrictEqual(report(0, 0, 2100, true, 2));` | `  expect(funded.mansion).toStrictEqual(report(0, 0, 2200, true, 2));` |

Derivation: `(2000 + 200) × .9 × 1.5 = 2970`; funded no-shortfall `(2000 + 200) × .9 = 1980`. The 1000-milli Hall upkeep is unchanged; in the failed case 2969−1000=1969. The theft/robbery test's line279 closing Gold911 stays byte-identical because both old/new Mansion charges are refused at that first input. No execution claim: later RED/GREEN must confirm all exact outcomes and HOLD on any further difference.

`packages/ui/src/__tests__/mansion-roles-view.test.ts`:

| Line | Before | After |
|---|---|---|
|72|`    { label: 'Master Suite · Level 2 (room-1)', value: '0.1 Gold' },`|`    { label: 'Master Suite · Level 2 (room-1)', value: '0.2 Gold' },`|
|73|`    { label: 'Throne Room · Level 3 (room-2)', value: '0.2 Gold' },`|`    { label: 'Throne Room · Level 3 (room-2)', value: '0.4 Gold' },`|
|74|`    { label: 'Total due', value: '6.3 Gold' },`|`    { label: 'Total due', value: '6.6 Gold' },`|

No existing test pins a placeholder furniture price or effect amount; the catalog tests pin ids/slots/beds, validate bad entries and inject catalog extensions. Add full-value correction19 catalog tests, do not replace a weaker old assertion with another weaker assertion.

### Report-shape additions (upkeep values unchanged)

Decision7 adds trailing `training: []` to the complete known Mansion reports. Exact substring replacement for one-line reports is `graceActive: true }` → `graceActive: true, training: [] }`; preserve all other fields. These are existing expectation changes, not golden changes:

- `packages/simulation/src/__tests__/character-life-command.test.ts:58` (one whole-result expected report).
- `packages/simulation/src/__tests__/npc-life-week.test.ts:229` (historical whole-report comparison).
- `packages/simulation/src/__tests__/npc-acquisition.test.ts:115` (serialized whole-report comparison).
- `packages/simulation/src/__tests__/mansion-week.test.ts:47` (shared exact report helper; thus all that file's `report(...)` calls get the field).
- `packages/simulation/src/__tests__/mansion-needs-week.test.ts:18,24,149,163,191`: exact line fragments `    lust: 0, lustRequirement: 1, lustPoints: 0, graceActive: true,` → `    lust: 0, lustRequirement: 1, lustPoints: 0, graceActive: true, training: [],` at18/149; line24 same but `false`; line163 `lustPoints: 2`; line191 `lustPoints: 7`. Their upkeep2000/9000 values stay unchanged because the underlying rooms stay level1.
- `tests/e2e/character-life-navigation.helpers.ts:645` currently ends parsed Mansion data with `      graceActive: needsParts[8] === 'active',`; append `      training: [],` only if the UI report keeps no training text. If R4 displays training, this helper must parse the actual training rendering and the exact after-bytes must be approved; do not pretend an observed nonempty list is empty.

`packages/core/src/mansion/__tests__/needs.test.ts` asserts the needs helper's own report, not `MansionWeekReport`: all its report expectations stay byte-identical.

### Steward and other upkeep pins kept byte-identical

- `packages/ui/src/__tests__/mansion-roles-view.test.ts:42,43,60`: neutral building2Gold, total2Gold and `Comfort 0 / 0 · Upkeep 2 Gold paid · Authority +0` row.
- `packages/ui/src/__tests__/mansion-needs-view.test.ts:20,21,30`: Household upkeep3Gold and Mansion2Gold. Existing four-row full array stays exact if training is folded into the existing Mansion row only when nonempty, or omitted from the letter.
- `tests/e2e/mansion-roles.spec.ts:44,48`: total3Gold and `Comfort 0 / 2 · Upkeep 3 Gold paid · Authority +0`, because its Maids' Quarters is level1 with no furniture.
- `tests/e2e/mansion-needs.spec.ts:19`: starter Mansion2Gold.
- `packages/simulation/src/__tests__/mansion-intimate-roles.test.ts:197`: Accountant/Wife upkeep equality remains unchanged.
- `packages/simulation/src/__tests__/difficulty-week.test.ts:12`: building Mansion2000 is not room upkeep. No room upgrade, no R4 price input.
- All other building upkeep pins (Hospital, Gold operations, Hall, etc.) stay exact. R4 must not retune shared building values.

### Persisted fixtures and digests

All ten `packages/persistence/src/__tests__/fixtures/society-v15/*.json` were parsed statically. Every one has only master-suite1 and throne-room1 with empty furniture, and no nonnull NPC training or Player trainingSkill. They store state, not transient reports. Preserve complete bytes and these SHA-256 values:

| File | Before = intended after |
|---|---|
|life-5-weeks.json|`cff71067c373f1629747110e9d62ca3d9c918f588977a486c7e46140acee4e55`|
|life-crime-death.json|`71e08b2fb544240d55340526d978ae7bce8902f25e7738352536d90bf1766d50`|
|life-crime-raid.json|`d563e8b5473b90be9b51b91e27812603d2d982e651c46b66a773c9b429e0e76d`|
|life-crime-robbery.json|`d0c8ae045635e93df86bee6d8dfdb68656f532972a43ecfd98b637db84401118`|
|life-crime-wound.json|`153aa449c52599a4341bc4ad518e097b139c26607b55b775c80cd62e8b6f93e0`|
|life-demand-card.json|`46aecac82e637192df65dd2596044e7ae0cc57835ffc6910877769da6641c62d`|
|life-laws.json|`7c5f2936e2fe3ae664620e8b19879a973dc53625e416c94cc1966ac7d20f806c`|
|life-new-game.json|`b680de258594f395620d700c2f8d1a67c7ce680efbd7a367001f1067f1b413dc`|
|life-rebellion-last-week.json|`9ab00825aef3f8496eb5c9e56eb87b1c5a24898e9b01a7ff9d0993ccfc794a21`|
|new-game.json|`07ff7dc737f6fbaf482b556833a564850cbf2653b3b5f9638b50668c7b008d3b`|

Older v1–v14 fixture blobs and the upgrade behavior stay byte-identical. R4 alters no shape or defaults. `npc-generator.test.ts:24–27,211` digest literals stay unchanged: no generator change is authorized. `craft-week.test.ts:24–26` whole-city digests and `items-week.test.ts:156–158` report digest are city-only and stay unchanged. No automatic hash exception applies to an unexpected failure.

`packages/simulation/src/__tests__/fixtures/catalog-golden.json`: current measured file SHA-256 `2c3283692ee64aa66910c6687050f24e6fa5dc7c9b7e30b1f33069f83d42fbf1`. Intended after: byte-identical. Primary evidence: generator `make-catalog-golden.ts:10–66` only starter rooms, never furniture, training, room building/upgrading; serialized output is persisted state, not Mansion report. Full replay comparisons and Hospital-upkeep mutation guard `catalog-golden.test.ts:7–30` keep their exact bytes and timeout20000. Later replay must prove identical; any difference requires HOLD with old/new bytes, hashes, semantic path diff and attribution.

### Accepted calibration artifacts (deferred after-bytes)

Original `C:/Users/Admin/.t3/local-drafts/mansion-r3/delivery/correction-12/calibration-retune-2.json` exists, 1,708,766 bytes; measured SHA-256 `40859627bb07771471c31e65e0cd11a57c6b60581629b08aedc0d5dd309f8cc0`. Contains720 rows,18 cells. R4 output is expected to change with the new report field and runner columns/purchases; exact after-bytes/digest cannot exist before implementation/run. Do not replace or rewrite this historical R3 artifact. Save a separate R4 result, report before→after semantic path diff, raw JSON, SHA and row-level comparison; HOLD for owner for any nonapproved value or pin change. Git evidence pointer (docs branch): `docs/verification/mansion-r3-pr112/builder/LOCAL-ONLY-ARTIFACTS.txt:210`; `builder/local-drafts/delivery/SHA256SUMS.txt:312`; independent replay `review/astra-review/astra-round2.md:48`; round3 confirmation47. Payload was intentionally local-only due size, so git show of that JSON is unavailable; this is not missing evidence authority.

All R1–R3 historical evidence, old calibration tables, hashes and manifests remain byte-identical. Add R4 records separately.

## 10. Calibration design and fixed acceptance

Source: `scripts/mansion-calibration.ts:7–9` seeds2026/2027/2028 × Normal/Easy × Good/Average/Bad;129–163 route720 weeks;83–85 mean uses weeks20–40 and `netPer100`/`grossPer100` divided by1000. Need preserve and label this existing per100-resident normalization when reporting `netGold`; do not silently substitute raw closing-Gold differences.

Current source103 checks Good Normal4–6/Easy9–11. Correction19 replaces it with exact proposed line:

`      if (netGold === null || netGold < (difficulty === 'normal' ? 2 : 6)) misses.push('net-gold');`

No new upper bound. Average source111 remains Normal−1..+1/Easy+2..+4 inclusive. Bad source115 remains first-unpaid8..12/18..22, literal first-zero separately report-only (correction11 item7A). Source104 Good Normal gross20..30 remains; existing room deadlines, Comfort, role deadlines, needs and complete-route checks101,105–118 remain.

Add per-week columns under mansion: room id/type/level/upkeep per room; buildingUpkeepMilli; roomUpkeepMilli; upkeep factors; purchased furniture ids with per-piece Money debit and resident/Player effect totals; training `{id,skill,before,after,gain}`; Money before/after each purchase, total furniture spent/resale received; slot use/cap. Keep existing complete report and route command log.

Affordability source166–182 currently runs Good5% levy for both difficulties and reports first15Money targets10–15/5–8. Preserve that pace diagnostic. Add report-only `first2MoneyWeek`, `first10MoneyWeek`, and `piecesBoughtByWeek40` for each seed's Good Normal5% levy city, computed from a clearly recorded pre-purchase balance so buying a 2Money piece cannot falsely delay first10Money availability. Must distinguish a no-spend affordability control from actual spending route, or log cumulative earned Money and pre-purchase balance explicitly. A deterministic proposed purchase script (e.g. cheapest fitting unique piece when affordable in catalog order) needs declared ordering, room destination, limit handling and raw command log before execution; do not choose purchases after seeing results.

Important scope: planWeek36–79 never calls UPGRADE_ROOM. It upgrades only the Mansion building at milestone30, so all route rooms remain level1. The new upkeep values alone do not move this old route's Gold balance. Report this limitation; do not claim it calibrates upgraded-room carrying costs. An extra upgraded-room stress scenario is an owner scope decision if desired. R4 may extend furniture/training route without retuning correction19 values. A miss at any fixed target → HOLD with18-row table, no autonomous retune of approved values.

Tests `packages/simulation/src/__tests__/mansion-calibration.test.ts:11–31` synthetic rows remain compatible economically (Good5000/10000 are above new floor). Add RED boundary tests1999/2000 Normal and5999/6000 Easy, Average exact bounds and report-only affordability nonfailure. Existing exact diagnostic lists at42–44,54–55 stay unless an explicitly new diagnostic applies. This test does not run the 40week simulation; it tests the scorer only.

## 11. Performance design

Binding correction8 item3 lines619, correction19 item6: base must be merged R3 `3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9`; not R2 `ac47c9c`. No threshold inherited from R3 owner acceptance. R-026 remains open.

Primary existing runner on `origin/docs/mansion-design`: `docs/verification/mansion-r3-pr112/builder/local-drafts/delivery/fix-r1/perf/measure-mansion-week.mjs`; rule sibling `f3-rule.mjs`. R4 should adapt as new evidence script, never overwrite R3 evidence. Runner base constant must change from ac47c9c to3c956f7; fixture assertions remain100NPCs,30Mansion residents, all8roles, every room type, every nonbed furniture slot filled, real v15 codec accepted identically by base and candidate. Existing R2/R3 fixture hashes are Normal `b6bf70db416d67c1eb6f1b6240ce49b45760273bdb19a5ed6df01cec0a04094f`, Easy `a89defdce79b20884ea09c7b3158374bbb050869fbf99a9171e024e8cbc087b7`; they are local-only payloads, recover from existing mansion-r3 delivery runner fixtures, validate before use. If trainee data is added, it's a newly pinned fixture requiring exact raw bytes, hashes and proof both codecs accept it.

Predeclare script rule before executing:16alternating blocks/difficulty ×24dispatches/side/block with interleaved matched A/A, warm32base+32head, nearest-rank pooled median and p95 and same statistic per block. For metric m:

`pooled(H−B) <= min(abs(pooled(A2−A1)), Q87.5(abs(block(A2−A1))))` AND `Q87.5(block(H−B)) <= Q87.5(abs(block(A2−A1)))`.

Both median/p95 must pass both difficulties. Negative shift passes; a single worst block cannot raise tolerance. 24dispatches makes p95 second-largest rather than maximum. Retain all per-dispatch raw samples and per-block summaries, fixture/base/head/tree/output hashes. Isolated runMansionWeek warm16000, timed20000, median ≤0.05ms separately Normal/Easy; predeclare R4 reset of every touched NPC skill/emotion/needs/sexExp, Player skill/regen/training and report, because old runner resets only R3 fields and would otherwise time saturated/mutated states. Also instrument opening quote, funding receipt, terms rebuild, report assembly, furniture aggregation and training outside that isolated function. Quiet machine and head verification per gates. Paired miss → owner HOLD, not another threshold or automatic attribution acceptance. No benchmark was executed in Step0.

## Additional cross-cutting findings

- `SET_TRAINING` already routes Academy cohort training (`society-life.test.ts:13`, `society-plots.test.ts:13`); R4's `{npcId,skill}` must be discriminated while preserving `{target}` semantics. Negative/ambiguous payloads require exact refusal tests.
- Existing weekly NPC skill invariance: `npc-life-week.test.ts:114–123` full `character` unchanged; item context skill behavior133–142. Actual existing simulation never grows NPC skills; skill input tests in `item-effects.test.ts:20–113`, `craft-week.test.ts:76–85,182–186`, `world-npc.test.ts:31–43` remain byte-identical for no training/furniture. Source `npc-life-week.ts:24` changes only life stress from posting/resting, not skills. Generator sets initial skills at `npc-generator.ts:101–102`; static generator pins untouched.
- New tests must use shipped correction19 catalog values and exact equality, including serialized before/after on refusal, diagnostic mutation probe, real-codec overlimit furniture/trainees, final-floor/cap boundaries and untrained controls. No RED was run this turn.
