# MANSION R4 delivery ledger

Current: correction25 released the keyboard and bundle HOLD. Owner Tân, verbatim: "Duyệt cả hai". Binding plan binding-plan-3d3ab67.md, SHA2560f9689ed7c8a1e3268e3571131c3018cc82e025baf423423cc8cf6338daaaddc, verified before work. The one bounded keyboard round is GREEN at1280/1600 (R4.3-c25-keyboard-round.txt,2passed,exit0). R4-only bundle overshoot is owner-accepted; the 200KB budget is unchanged and R-033 remains open. No unrelated shrinking or code splitting.

Branch feat/mansion-furniture, previous task HEAD7042a4f0ac1ed7abf2064b046204bd22b0acd758/tree a308b7e206130d0bae0ec5373076b6e7d6f09629. R4.3 task checks are in progress before commit. R4.4 measurements/final quiet gates/full smoke/push have not run. No PR or merge. Historical HOLDs/status snapshots are preserved as history, not the current status.

## Task ledger

| Task | RED / controls | Commit | GREEN / current result |
|---|---|---|---|
| R4.1 |R4.1-red.txt:23failed/3codec controls;5mutations detected/restored|4a02ab3a2a94f03db610ef287815c76b4c2dcf20; tree f996f9d0328d6d2c3b22118979c90697001433b3|3648/3648 in170files; lint/core+simulation types exit0|
| R4.2 |R4.2-red.txt:16failed;19training/departure cases;8mutations|7042a4f0ac1ed7abf2064b046204bd22b0acd758; tree a308b7e206130d0bae0ec5373076b6e7d6f09629|3667/3667 in171files; lint/core+simulation types exit0|
| R4.3 |unit/browser REDs; c23 capacity3vs1; c24 regen boundary REDs|pending|6UI unit pass;4mutations detected/restored; c25 keyboard2/2; lint/UI check exit0; first full unit3672pass/1old law timeout, quiet retry pending|
| R4.4 |pending|pending|calibration, predeclared paired/isolated perf, quiet exact-head gates1-7 and full CI=1 smoke pending|

R4.3 root cause: on this Windows Chromium, arrows on a closed native select commit the choice immediately. The trailing Enter opened its popup; the next Tab dismissed the popup while keeping select focus. Minimal real-key reproduction recorded both sequences in R4.3-c25-native-select-diagnosis.json; it distinguishes unchanged select focus from final Move focus. The new chooseFirstOption helper adds an opening Enter, then preserves Home/ArrowDown/Enter and the final Tab/toBeFocused assertions. It is used for destination and Player skill. R4.3-c25-keyboard-change.json proves every assertion line is unchanged. Researcher independently inspected the trace, screenshot, reproduction and existing keyPost helper; interpretation matches, no extra case execution or edits.

Correction24's exact npcCityPostActive forecast fix remains GREEN, capacity assertion1 unchanged. Correction23 workshop setup remains closed and unchanged. Health quote REDs and GREEN cover shipped furniture regen at upkeep due minus1/exact/plus1, using the same wages, weekly inputs, charge and B1 receipt as End Week. All27 sealed unchanged files/pins retain their bytes.

R4.3 first full unit run:3672passed/1timeout in law-fixture.test.ts, guild-charters/Free promise, 5371ms vs unchanged5000ms. No assertion failure. Concurrent lint/UI checks were also running; post-run machine CPU sampled96percent. No test or timeout edit; retain the failed log and retry alone when load permits. This is not a final exact-head gate result.

Owner releases, verbatim: "Duyệt cả 7" (c20), "Duyệt sửa 1 dòng" (c21), "Duyệt sửa 2 fixture" (c22), "Cho sửa thêm 1 vòng" (c23), "Cho làm tiếp" (c24), "Duyệt cả hai" (c25).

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

Assigned worktree and existing main checkout retained; no new worktree, clone, dependency install or cleanup,0bytes reclaimed. This local packet is not G5 evidence; eventual approved exact-head evidence must still be committed on the WP docs branch under AGENTS6 before G5. Only dot/owner merges. A queued message does not release the current anti-loop HOLD.
