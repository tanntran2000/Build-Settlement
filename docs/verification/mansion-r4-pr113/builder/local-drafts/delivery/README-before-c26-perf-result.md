# MANSION R4 delivery ledger - correction26 candidate ready

## 1. Checkpoint sequencing clarification

Correction26 released the prior perf HOLD for one optimization round. The authorized implementation and proof are complete. No perf acceptance run or commit has occurred in this round. C26-CHECKPOINT-DECISION.md asks whether a local checkpoint may precede measurement: the pinned runner requires clean git status at lines62/247, while the latest instruction says to commit after perf passes. Recommended A is a local checkpoint of the exact candidate, retaining the unchanged runner; B awaits the Orchestrator WIP execution method. No runner/readiness shim or hidden dirty-state suppression was applied. This is not a new numerical perf miss.

Owner Tân, verbatim: "Cho tối ưu 1 vòng". Binding plan binding-plan-30d047a.md SHA2564b54a422e261bef4bb7ea6c8768de21f70d6e0d1f127ce4e69cf6d944b11b95a, verified. Base HEADd258eb88db2ac589423169f1ec18bf3f8b22cb66/tree3764cd9a418584a7c7665a405f79b854a69d98ad; branchfeat/mansion-furniture. Candidate tree1a44a197a11eb2b9a7fc2c1745cfe40b655b6848, no commit, branch switch, worktree, install or saved cache. Exactly3approved product files and their new R4 test changed; patch/snapshots/hashes in c26-candidate.patch,c26-candidate.json,c26-candidate/.

The dispatch-local plan shares room/recipient sums and final deltas by total hobby matches. Shared functional rows are deduplicated against the sleeping room. Integer/bps math retains one final floor after fit+hobby+cap. Live eligibility and the no-training closing variant prevent stale Yard effects at expiry. Player furniture skill totals compile once too. No behavior, value, random draw, saved field or existing assertion change.

## Correction26 verification

- New prepared-plan case RED on d258eb8; missing npcFurniture function. Final focused suite78/78; lint/core/simulation typecheck exit0. Live-eligibility mutation detected and bytes restored.
- Final frozen candidate full unit3680/3680in172files, exit0, R4.4-c26-frozen-unit.txt. This is candidate validation, not an exact committed-head gate. Candidate source hashes remained fixed during this run.
- Every successful End Week on primary/pace/affordability routes plus2perf fixtures:2162state/report digest records. Baseline and final NDJSON files are byte-identical, SHA2568627552ecd52c160c36d974b0836a512c0a065885980fa0c01eec2d4cade656b. c26-final-byte-proof.json records it. The evidence-only command wrapper hashes JSON.stringify(next) and JSON.stringify(report) separately with byte lengths; it does not enter product or benchmark code.
- Primary calibration81d6ae8433193de1cb7402fff56777a653e3465cfb7e6198a12bf4bbe7059739, pace5cc2e4f1019e240308f2c21339f47f4894a0888bab444bd5a3d8b43f7076998e, affordabilitybe2a1c3f4d3d71acecb336c94df9b2dfa11c83bf2c8c2b157c4e63700218b5a4 all keep their full bytes. Calibration18/18, pace6/6 remain green; affordability remains report-only.
- All27frozen pins unchanged. Same pinned runner SHA256c6fc26466a05b7cb752349d8bfa8ff6871407b57d198ee8087abd9e82e62ea90, rule/fixtures untouched. No candidate performance claim yet. The previous0.1525ms belongs to d258eb8, not this candidate.

## Prior committed tasks and measurements

R4.1 commit4a02ab3a2a94f03db610ef287815c76b4c2dcf20,3648unit/170files. R4.2 commit7042a4f0ac1ed7abf2064b046204bd22b0acd758,3667unit/171files. R4.3 commit6991b2c1ae9324ffbc46dec17a47149fa71d11ca,3673unit/172files, keyboard2/2at1280/1600 under correction25. R4.4 scripts commitd258eb88db2ac589423169f1ec18bf3f8b22cb66, scorer8/8 and baseline-green refusal controls mutation-proved. RED/GREEN/full command logs and task patches retained. One old law-fixture timeout was retried alone successfully without a test/timeout edit; both logs preserved.

Previous perf HOLD R4.4-PERF-HOLD.md is historical, released by correction26: Normal pooled median+0.4077ms exceeds0.0421bound; Easy blockmedian2.9253exceeds1.5136bound; isolated0.1525ms both vs0.05. Full raw3072paired/40000isolated samples and numerical replay retained. No post-miss benchmark rerun occurred before the correction26 release. R-026 open.

At d258eb8, bundle mainJS190067+CSS8365=198432bytes; headJS196079+CSS8513=204592,delta6160. Correction25 R4-only acceptance and R-033 remain; budget not raised, no unrelated shrink/code split. New candidate exact-head bundle/gates/smoke/push are pending. No PR or merge. v15 remains, no save upgrade.

Scope/evidence: previous approved-scope-audit.json verifies38files and reconstructs10existing tests/helpers; since d258eb8exactly4correction26files change. Full46correction20substitutions+c21/c22extras retained below. Historical HOLDs, raw output and prior README snapshots are preserved. Local evidence is not G5 docs-branch evidence; Orchestrator must commit final exact-head packet on the WP docs branch before G5. Assigned worktree retained, no cleanup,0bytes reclaimed.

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
