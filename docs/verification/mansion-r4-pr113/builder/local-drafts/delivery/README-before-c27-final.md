# MANSION R4 delivery ledger - correction26 performance HOLD

## 1. Required disposition

HOLD at checkpoint9112b09d17d9edc95e788fd7d14ed7afefa0a3b6, tree1a44a197a11eb2b9a7fc2c1745cfe40b655b6848. The one correction26 optimization round is exhausted; both paired and isolated criteria still miss. See c26/PERF-HOLD.md for full tables/raw paths. No further product/test edit, benchmark rerun, final gates, full smoke or push follows the result. No additional round or threshold change is proposed. Owner/Orchestrator disposition is pending; a queued message does not release this HOLD.

Owner Tân, verbatim: "Cho tối ưu 1 vòng". Binding correction26 plan binding-plan-30d047a.md SHA2564b54a422e261bef4bb7ea6c8768de21f70d6e0d1f127ce4e69cf6d944b11b95a. The Orchestrator later approved Option A checkpoint sequencing as a clarification, not a plan change or another optimization round. C26-CHECKPOINT-DECISION.md is historical and resolved. Commit message: perf(simulation): share mansion furniture sums per room. Approved candidate patch SHA25690e401edbfb929fd975b9ec5dc344db1494b110f33b11c7769e7d878aae2b0d2. Tree matches exactly, worktree clean, branchfeat/mansion-furniture.

## Current performance result

One unchanged pinned-runner acceptance experiment ran at9112b09against base3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9/tree2809ad0ecab5d01de194ce1ee618cc97c5558f07. Runner SHA256c6fc26466a05b7cb752349d8bfa8ff6871407b57d198ee8087abd9e82e62ea90, rule86c323d2707249187ded1749d99b0f789c8b5d7686c18441997f83010acc4c36 and both fixtures unchanged.16alternating blocks per difficulty,24samples per side/block,3072paired samples;20000isolated samples after16000warmups per difficulty. No outliers or samples removed, no rule/threshold change.

| Difficulty | Pooled median H-B / bound ms | Q87.5median block / control bound ms | Isolated median / limit ms | Result |
|---|---|---|---|---|
|Normal|+0.3874 /0.3222|1.6206 /1.1278|0.0637 /0.05|HOLD|
|Easy|+0.2086 /0.0121|0.7162 /0.4647|0.0656 /0.05|HOLD|

Both p95 comparisons pass. Isolated minima0.0600/0.0621also exceed0.05. The previous d258eb8isolated median0.1525ms is a separate historical measurement. New surrounding stage profile includes quote preparation as well as the item/training context, B1 receipt and report assembly; it is not a causal decomposition of H-B. R-026 stays open.

Raw samples/full precision: c26/perf/measurement/. Profile: c26/perf/instrumentation-quiet/. c26/R4.4-perf-paired-isolated.txt exits1. c26/R4.4-c26-raw-verification.txt exits0 and replays all3072paired,40000isolated and512retained profile rows; no benchmark rerun. Environment/quiet windows recorded at c26/: CPU before instrumentation mean2.6516percent/max5.0455; before paired mean2.3501/max3.1007. Ports4173/4174free; keep-awake enabled and released automatically on HOLD. Clean-worktree assertions passed at runner start/end.

## Correction26 behavior proof and tests

The dispatch-local plan shares room/recipient sums and capped final deltas by total hobby match count. Shared functional rows are deduplicated against the sleeping room. Integer/bps math retains one final floor after fit+hobby+cap. Live eligibility plus a precomputed no-training variant prevents stale Yard effects at expiry. Player furniture skill totals compile once. Exactly3approved product files and their new R4 test changed; no saved field/cache, random draw, value, rule or existing assertion change.

- Final frozen candidate full unit3680/3680in172files, exit0 (R4.4-c26-frozen-unit.txt). Focused78/78, lint/core/simulation typecheck exit0. These preceded the checkpoint and match its exact approved tree; final committed-head gates have not run.
- New prepared-plan RED on d258eb8; missing npcFurniture function. Live-eligibility mutation detected by full-NPC equality and source restored. Prior R4.1/R4.2/R4.3 diagnostic mutation proofs are retained.
-2162successful End Week state/report digest records, byte-identical to d258eb8on primary/pace/affordability routes and2real-codec perf fixtures. Baseline/final NDJSON SHA2568627552ecd52c160c36d974b0836a512c0a065885980fa0c01eec2d4cade656b. See c26-final-byte-proof.json and proof-c26.mjs.
- Fresh representative base/head reports and state hashes from the new perf experiment are byte-identical to the previous d258eb8experiment. c26/byte-proof-at-checkpoint.json records their full hashes.
- All27frozen pins remain byte-identical; approved-scope-audit.json verifies38total files in scope and reconstructs10existing tests/helpers. Since d258eb8exactly4correction26files changed. No conditional outside-allowlist file edited. No ruleset bump/save upgrade, tile-society-15 remains.

## Calibration and earlier task ledger

Calibration artifacts retain full bytes: primary81d6ae8433193de1cb7402fff56777a653e3465cfb7e6198a12bf4bbe7059739, pace5cc2e4f1019e240308f2c21339f47f4894a0888bab444bd5a3d8b43f7076998e, affordabilitybe2a1c3f4d3d71acecb336c94df9b2dfa11c83bf2c8c2b157c4e63700218b5a4. Primary18/18cells,720weeks; Good Normal+4.413476190476, Good Easy+9.864809523810Gold/week; Average/Bad inside ranges. Pace6/6, W12Normal/W6Easy. Report-only no-spend first2/10Money at PlanningW3/W9; purchase route17pieces/46Money atW40for each seed. No retune, all rows/skips/prices/room/slot ids retained in raw JSON and CALIBRATION-TABLES.md.

|Task|Commit|RED and GREEN|
|---|---|---|
|R4.1|4a02ab3a2a94f03db610ef287815c76b4c2dcf20|RED23fail/3codec controls plus later REDs;5mutations; full3648unit/170files|
|R4.2|7042a4f0ac1ed7abf2064b046204bd22b0acd758|RED16fail;19training/departure cases,8mutations; full3667unit/171files|
|R4.3|6991b2c1ae9324ffbc46dec17a47149fa71d11ca|UI/keyboard REDs; capacity1fix; regen boundaries;4mutations; full3673unit/172files; keyboard2/2at1280/1600|
|R4.4 scripts|d258eb88db2ac589423169f1ec18bf3f8b22cb66|scorer RED4fail/4pass(2baseline-green refusal controls), mutation detected; scorer8/8; calibration18/18pace6/6; first perf HOLD|
|R4.4 c26 checkpoint|9112b09d17d9edc95e788fd7d14ed7afefa0a3b6|new RED/mutation; full3680unit/172files; byte-equivalence2162records; perf HOLD, one round exhausted|

An early R4.3 law-fixture timeout was retried alone successfully without a test/timeout edit; both logs retained. Correction25 keyboard root cause and its exact preserved assertions are documented in R4.3-c25-keyboard-change.json, R4.3-c25-keyboard-round.txt and R4.3-c25-native-select-diagnosis.json. Historical HOLDs/READMEs/status snapshots remain history, not current state.

## Remaining delivery

Final quiet gates1-7/full CI=1smoke, checkpoint bundle build and push have not run because perf missed. The last bundle observation belongs to d258eb8: main198432gzipbytes, head204592. It is not relabeled as9112b09. Correction25's R4-only bundle exception and R-033 remain; budget not raised and no unrelated shrink/code split. No PR/merge. Worktree retained for disposition, no new worktree/clone/install/cleanup,0bytes reclaimed. Final G5 evidence still must be committed on the WP docs branch by the Orchestrator before G5.

## Approved existing changes, with diffs

The sealed inventory is ../STEP0-byte-inventory.json SHA256f692c76ca88d13c8c75f9beac5c716fe7363a9102f4ef31a0d04def65f23fcd4. Its8room arrays,16furniture rows, catalog cap5 and46source-line substitutions were approved by correction20. All46 exact substitutions are listed below. The report field is transient training:[]; save fixtures/golden remain unchanged. The original frozen proposal JSON flags remain historical rather than being rewritten after approval. Actual task patches and the final existing-expectation diff record what was applied.

Correction21 extra input, applied without changing assertions:

```diff
-  stock(s).gold = 2500;
+  stock(s).gold = 2600;
```

Correction22 extra setup, both applied with approved after hashes:

```diff
 mansion-command.test.ts before original Maid assignment:
+  inMansion.city.tiles.find(tile => tile.id === 'estate-1')!.building!.level = 2;
+  addRoom(inMansion, 'training-yard');
 mansion-roles.test.ts before original const npc / training assignment:
+  s.city.tiles.find(tile => tile.id === 'estate-1')!.building!.level = 2;
+  const mansion = s.city.society!.mansion;
+  mansion.rooms.push({ id: 'room-' + mansion.nextRoomSeq++, typeId: 'training-yard', level: 1, furniture: [] });
```

No other existing expected value/hash/fixture change was applied. Every current changed existing test is in approved-existing-test-diff.patch. Raw original/proposed files and replay attribution for the released HOLDs remain retained.

### Correction20 substitution 1: packages/core/src/data/mansion.json:715

Reason: Correction19 item1/2 price

```diff
-      "priceMoneyMilli": 1000,
+      "priceMoneyMilli": 10000,
```

### Correction20 substitution 2: packages/core/src/data/mansion.json:725

Reason: Correction19 item1/2 price

```diff
-      "priceMoneyMilli": 1000,
+      "priceMoneyMilli": 2000,
```

### Correction20 substitution 3: packages/core/src/data/mansion.json:742

Reason: Correction19 item1/2 price

```diff
-      "priceMoneyMilli": 1000,
+      "priceMoneyMilli": 4000,
```

### Correction20 substitution 4: packages/core/src/data/mansion.json:751

Reason: Correction19 item2 amount

```diff
-          "amount": -1
+          "amount": -2
```

### Correction20 substitution 5: packages/core/src/data/mansion.json:758

Reason: Correction19 item1/2 price

```diff
-      "priceMoneyMilli": 1000,
+      "priceMoneyMilli": 6000,
```

### Correction20 substitution 6: packages/core/src/data/mansion.json:768

Reason: Correction19 item2 amount

```diff
-          "amount": -1
+          "amount": -2
```

### Correction20 substitution 7: packages/core/src/data/mansion.json:780

Reason: Correction19 item1/2 price

```diff
-      "priceMoneyMilli": 1000,
+      "priceMoneyMilli": 8000,
```

### Correction20 substitution 8: packages/core/src/data/mansion.json:790

Reason: Correction19 item2 amount

```diff
-          "amount": 1
+          "amount": 2
```

### Correction20 substitution 9: packages/core/src/data/mansion.json:795

Reason: Correction19 item2 amount

```diff
-          "amount": 1
+          "amount": 2
```

### Correction20 substitution 10: packages/core/src/data/mansion.json:802

Reason: Correction19 item1/2 price

```diff
-      "priceMoneyMilli": 1000,
+      "priceMoneyMilli": 4000,
```

### Correction20 substitution 11: packages/core/src/data/mansion.json:823

Reason: Correction19 item1/2 price

```diff
-      "priceMoneyMilli": 1000,
+      "priceMoneyMilli": 6000,
```

### Correction20 substitution 12: packages/core/src/data/mansion.json:837

Reason: Correction19 item2 amount

```diff
-          "amount": 1
+          "amount": 2
```

### Correction20 substitution 13: packages/core/src/data/mansion.json:844

Reason: Correction19 item1/2 price

```diff
-      "priceMoneyMilli": 1000,
+      "priceMoneyMilli": 6000,
```

### Correction20 substitution 14: packages/core/src/data/mansion.json:853

Reason: Correction19 item2 amount

```diff
-          "amount": 1
+          "amount": 2
```

### Correction20 substitution 15: packages/core/src/data/mansion.json:865

Reason: Correction19 item1/2 price

```diff
-      "priceMoneyMilli": 1000,
+      "priceMoneyMilli": 4000,
```

### Correction20 substitution 16: packages/core/src/data/mansion.json:886

Reason: Correction19 item1/2 price

```diff
-      "priceMoneyMilli": 1000,
+      "priceMoneyMilli": 2000,
```

### Correction20 substitution 17: packages/core/src/data/mansion.json:903

Reason: Correction19 item1/2 price

```diff
-      "priceMoneyMilli": 1000,
+      "priceMoneyMilli": 4000,
```

### Correction20 substitution 18: packages/core/src/data/mansion.json:924

Reason: Correction19 item1/2 price

```diff
-      "priceMoneyMilli": 1000,
+      "priceMoneyMilli": 2000,
```

### Correction20 substitution 19: packages/core/src/data/mansion.json:940

Reason: Correction19 item1/2 price

```diff
-      "priceMoneyMilli": 1000,
+      "priceMoneyMilli": 2000,
```

### Correction20 substitution 20: packages/core/src/data/mansion.json:956

Reason: Correction19 item1/2 price

```diff
-      "priceMoneyMilli": 1000,
+      "priceMoneyMilli": 2000,
```

### Correction20 substitution 21: packages/core/src/data/mansion.json:972

Reason: Correction19 item1/2 price

```diff
-      "priceMoneyMilli": 1000,
+      "priceMoneyMilli": 2000,
```

### Correction20 substitution 22: packages/core/src/data/mansion.json:988

Reason: Correction19 item1/2 price

```diff
-      "priceMoneyMilli": 1000,
+      "priceMoneyMilli": 4000,
```

### Correction20 substitution 23: packages/core/src/data/mansion.json:997

Reason: Correction19 item2 amount

```diff
-          "amount": 1
+          "amount": 2
```

### Correction20 substitution 24: packages/simulation/src/__tests__/mansion-week.test.ts:84

Reason: Correction19 room upkeep; full assertion retained

```diff
-it.each([[2835, true, 0], [2834, false, 1834]] as const)
+it.each([[2970, true, 0], [2969, false, 1969]] as const)
```

### Correction20 substitution 25: packages/simulation/src/__tests__/mansion-week.test.ts:85

Reason: Correction19 room upkeep; full assertion retained

```diff
-('charges the entire 2835 milli short-Comfort upkeep at %i or leaves the Mansion debit at zero', (gold, paid, after) => {
+('charges the entire 2970 milli short-Comfort upkeep at %i or leaves the Mansion debit at zero', (gold, paid, after) => {
```

### Correction20 substitution 26: packages/simulation/src/__tests__/mansion-week.test.ts:91

Reason: Correction19 room upkeep; full assertion retained

```diff
-  expect(r.report?.mansion).toStrictEqual(report(paid ? 3 : 2, 4, 2835, paid));
+  expect(r.report?.mansion).toStrictEqual(report(paid ? 3 : 2, 4, 2970, paid));
```

### Correction20 substitution 27: packages/simulation/src/__tests__/mansion-week.test.ts:92

Reason: Correction19 room upkeep; full assertion retained

```diff
-  expect(r.report?.householdUpkeep).toStrictEqual(paid ? { paidMilli: 2835, unpaidMilli: 1000 } : { paidMilli: 1000, unpaidMilli: 2835 });
+  expect(r.report?.householdUpkeep).toStrictEqual(paid ? { paidMilli: 2970, unpaidMilli: 1000 } : { paidMilli: 1000, unpaidMilli: 2970 });
```

### Correction20 substitution 28: packages/simulation/src/__tests__/mansion-week.test.ts:100

Reason: Correction19 room upkeep; full assertion retained

```diff
-  expect(end(s).report?.mansion).toStrictEqual(report(3, 1, 1890, true));
+  expect(end(s).report?.mansion).toStrictEqual(report(3, 1, 1980, true));
```

### Correction20 substitution 29: packages/simulation/src/__tests__/mansion-week.test.ts:265

Reason: Correction19 room upkeep; full assertion retained

```diff
-    expect(result.mansion).toStrictEqual(report(0, 0, 2000 + 100 * (level - 1), true, 2 * (level - 1)));
+    expect(result.mansion).toStrictEqual(report(0, 0, 2000 + 200 * (level - 1), true, 2 * (level - 1)));
```

### Correction20 substitution 30: packages/simulation/src/__tests__/mansion-week.test.ts:278

Reason: Correction19 room upkeep; full assertion retained

```diff
-  expect(result.mansion).toStrictEqual(report(0, 0, 2100, false));
+  expect(result.mansion).toStrictEqual(report(0, 0, 2200, false));
```

### Correction20 substitution 31: packages/simulation/src/__tests__/mansion-week.test.ts:282

Reason: Correction19 room upkeep; full assertion retained

```diff
-  expect(funded.mansion).toStrictEqual(report(0, 0, 2100, true, 2));
+  expect(funded.mansion).toStrictEqual(report(0, 0, 2200, true, 2));
```

### Correction20 substitution 32: packages/ui/src/__tests__/mansion-roles-view.test.ts:72

Reason: Correction19 room upkeep; full ledger equality retained

```diff
-    { label: 'Master Suite · Level 2 (room-1)', value: '0.1 Gold' },
+    { label: 'Master Suite · Level 2 (room-1)', value: '0.2 Gold' },
```

### Correction20 substitution 33: packages/ui/src/__tests__/mansion-roles-view.test.ts:73

Reason: Correction19 room upkeep; full ledger equality retained

```diff
-    { label: 'Throne Room · Level 3 (room-2)', value: '0.2 Gold' },
+    { label: 'Throne Room · Level 3 (room-2)', value: '0.4 Gold' },
```

### Correction20 substitution 34: packages/ui/src/__tests__/mansion-roles-view.test.ts:74

Reason: Correction19 room upkeep; full ledger equality retained

```diff
-    { label: 'Total due', value: '6.3 Gold' },
+    { label: 'Total due', value: '6.6 Gold' },
```

### Correction20 substitution 35: packages/simulation/src/__tests__/character-life-command.test.ts:58

Reason: Decision7 report shape only; existing values unchanged

```diff
-    return { ...r, next, report: { ...r.report, before: { ...r.report.before, gold: beforeGold }, household, mansion: { comfortSupply: 0, comfortNeed: 0, upkeepMilli: 2000, upkeepPaid: true, authority: 0, stress: stress, arousal: { before: 0, after: 0 }, lust: 0, lustRequirement: 1, lustPoints: 0, graceActive: true }, purse: { levyPercent: 0, levyDueMilli: 0, levyPaidMilli: 0, donationsMilli: 0, donationGoldMilli: 0, moneyAfterMilli: 0 } } };
+    return { ...r, next, report: { ...r.report, before: { ...r.report.before, gold: beforeGold }, household, mansion: { comfortSupply: 0, comfortNeed: 0, upkeepMilli: 2000, upkeepPaid: true, authority: 0, stress: stress, arousal: { before: 0, after: 0 }, lust: 0, lustRequirement: 1, lustPoints: 0, graceActive: true, training: [] }, purse: { levyPercent: 0, levyDueMilli: 0, levyPaidMilli: 0, donationsMilli: 0, donationGoldMilli: 0, moneyAfterMilli: 0 } } };
```

### Correction20 substitution 36: packages/simulation/src/__tests__/npc-life-week.test.ts:229

Reason: Decision7 report shape only; existing values unchanged

```diff
-      report: { ...old.report, mansion: { comfortSupply: 0, comfortNeed: 0, upkeepMilli: 2000, upkeepPaid: true, authority: 0, stress: { before: 20, after: 19 }, arousal: { before: 0, after: 0 }, lust: 0, lustRequirement: 1, lustPoints: 0, graceActive: true }, purse: { levyPercent: 0, levyDueMilli: 0, levyPaidMilli: 0, donationsMilli: 0, donationGoldMilli: 0, moneyAfterMilli: 0 } } };
+      report: { ...old.report, mansion: { comfortSupply: 0, comfortNeed: 0, upkeepMilli: 2000, upkeepPaid: true, authority: 0, stress: { before: 20, after: 19 }, arousal: { before: 0, after: 0 }, lust: 0, lustRequirement: 1, lustPoints: 0, graceActive: true, training: [] }, purse: { levyPercent: 0, levyDueMilli: 0, levyPaidMilli: 0, donationsMilli: 0, donationGoldMilli: 0, moneyAfterMilli: 0 } } };
```

### Correction20 substitution 37: packages/simulation/src/__tests__/npc-acquisition.test.ts:115

Reason: Decision7 report shape only; existing values unchanged

```diff
-    expect(JSON.stringify(result.report)).toBe(JSON.stringify({ ...baseline.report, mansion: { comfortSupply: 0, comfortNeed: 0, upkeepMilli: 2000, upkeepPaid: true, authority: 0, stress: { before: 20, after: 19 }, arousal: { before: 0, after: 0 }, lust: 0, lustRequirement: 1, lustPoints: 0, graceActive: true }, purse: { levyPercent: 0, levyDueMilli: 0, levyPaidMilli: 0, donationsMilli: 0, donationGoldMilli: 0, moneyAfterMilli: 0 } }));
+    expect(JSON.stringify(result.report)).toBe(JSON.stringify({ ...baseline.report, mansion: { comfortSupply: 0, comfortNeed: 0, upkeepMilli: 2000, upkeepPaid: true, authority: 0, stress: { before: 20, after: 19 }, arousal: { before: 0, after: 0 }, lust: 0, lustRequirement: 1, lustPoints: 0, graceActive: true, training: [] }, purse: { levyPercent: 0, levyDueMilli: 0, levyPaidMilli: 0, donationsMilli: 0, donationGoldMilli: 0, moneyAfterMilli: 0 } }));
```

### Correction20 substitution 38: packages/simulation/src/__tests__/mansion-week.test.ts:47

Reason: Decision7 report shape only; existing values unchanged

```diff
-  ({ comfortSupply, comfortNeed, upkeepMilli, upkeepPaid, authority, stress: { before: 20, after: upkeepPaid ? 19 : 20 }, arousal: { before: 0, after: 0 }, lust: 0, lustRequirement: 1, lustPoints: 0, graceActive: true });
+  ({ comfortSupply, comfortNeed, upkeepMilli, upkeepPaid, authority, stress: { before: 20, after: upkeepPaid ? 19 : 20 }, arousal: { before: 0, after: 0 }, lust: 0, lustRequirement: 1, lustPoints: 0, graceActive: true, training: [] });
```

### Correction20 substitution 39: packages/simulation/src/__tests__/mansion-needs-week.test.ts:18

Reason: Decision7 report shape only; all numeric fields unchanged

```diff
-    lust: 0, lustRequirement: 1, lustPoints: 0, graceActive: true,
+    lust: 0, lustRequirement: 1, lustPoints: 0, graceActive: true, training: [],
```

### Correction20 substitution 40: packages/simulation/src/__tests__/mansion-needs-week.test.ts:24

Reason: Decision7 report shape only; all numeric fields unchanged

```diff
-    lust: 0, lustRequirement: 1, lustPoints: 0, graceActive: false,
+    lust: 0, lustRequirement: 1, lustPoints: 0, graceActive: false, training: [],
```

### Correction20 substitution 41: packages/simulation/src/__tests__/mansion-needs-week.test.ts:149

Reason: Decision7 report shape only; all numeric fields unchanged

```diff
-    lust: 0, lustRequirement: 1, lustPoints: 0, graceActive: true,
+    lust: 0, lustRequirement: 1, lustPoints: 0, graceActive: true, training: [],
```

### Correction20 substitution 42: packages/simulation/src/__tests__/mansion-needs-week.test.ts:163

Reason: Decision7 report shape only; all numeric fields unchanged

```diff
-    lust: 0, lustRequirement: 1, lustPoints: 2, graceActive: true,
+    lust: 0, lustRequirement: 1, lustPoints: 2, graceActive: true, training: [],
```

### Correction20 substitution 43: packages/simulation/src/__tests__/mansion-needs-week.test.ts:191

Reason: Decision7 report shape only; all numeric fields unchanged

```diff
-    lust: 0, lustRequirement: 1, lustPoints: 7, graceActive: true,
+    lust: 0, lustRequirement: 1, lustPoints: 7, graceActive: true, training: [],
```

### Correction20 substitution 44: tests/e2e/character-life-navigation.helpers.ts:645

Reason: Known empty-training legacy scenarios only; preserve complete report comparison

```diff
-      graceActive: needsParts[8] === 'active',
+      graceActive: needsParts[8] === 'active',
+      training: [],
```

### Correction20 substitution 45: tests/e2e/character-life-navigation.helpers.ts:634

Reason: Explicitly restrict helper to empty-training reports; never silently use it to check a nonempty report

```diff
-    actual.mansion = {
+    expect(expected.mansion!.training).toEqual([]);
+    actual.mansion = {
```

### Correction20 substitution 46: scripts/mansion-calibration.ts:103

Reason: Correction19 Good lower bound; preserve Average/Bad rules and diagnostics

```diff
-      if (!within(netGold, difficulty === 'normal' ? 4 : 9, difficulty === 'normal' ? 6 : 11)) misses.push('net-gold');
+      if (netGold === null || netGold < (difficulty === 'normal' ? 2 : 6)) misses.push('net-gold');
```

## Artifact and environment notes

Full command/UTC/exit/HEAD/tree logs are retained. Mutation sources were restored byte-identically. The first R4.1 mutation filter matched no tests due quoted command handling; it was retried with unambiguous single-word filters, and only detected probes count as proof. Two PowerShell console transcripts were losslessly transcoded from UTF16 to UTF8, with original raw bytes in .bin and hashes in R4.2-encoding-conversions.json; individual authoritative test logs were UTF8 from the logger.

R4.1-committed.patch and R4.2-committed.patch preserve task commits. Old WIP patches, proposal-only virtual GREEN logs and frozen HOLD status files are historical, never substituted for actual task GREEN. New R4.3 tests and raw browser RED traces/error contexts are copied in named subfolders. SHA256SUMS.txt covers every delivery file except itself, LF-only. All text evidence is strict UTF8 and owner quotes/—/→ preserved.

Assigned worktree and existing main checkout retained; no new worktree, clone, dependency install or cleanup,0bytes reclaimed. This local packet is not G5 evidence; eventual approved exact-head evidence must still be committed on the WP docs branch under AGENTS6 before G5. Only dot/owner merges. A queued message does not release the current performance HOLD.
