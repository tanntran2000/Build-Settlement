# MANSION R4 delivery ledger - performance HOLD

## 1. Owner decision

Current HOLD: correction8 paired rule and isolated runMansionWeek limit miss at exact head. See R4.4-PERF-HOLD.md for full numbers and options. Recommended A is one bounded optimization round in the existing furniture effect path with all behavior, catalog values, assertions, fixture bytes and acceptance rules preserved. B retains HOLD for Orchestrator/Reviewer diagnosis. No post-miss product edit, benchmark rerun, final gates, full smoke or push. A queued message does not release this HOLD.

## Exact head and accepted decisions

Branch feat/mansion-furniture. HEAD d258eb88db2ac589423169f1ec18bf3f8b22cb66, tree3764cd9a418584a7c7665a405f79b854a69d98ad. Base3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9, tree2809ad0ecab5d01de194ce1ee618cc97c5558f07. Assigned worktree remains C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01 and is clean.

Binding correction25: binding-plan-3d3ab67.md SHA2560f9689ed7c8a1e3268e3571131c3018cc82e025baf423423cc8cf6338daaaddc, verified before work. Owner Tân, verbatim: "Duyệt cả hai". The keyboard HOLD is CLOSED by its one approved round,2/2at1280/1600. Bundle overshoot is ACCEPTED for R4 only; the 200KB budget is unchanged, no unrelated shrinking/code splitting, R-033 open. R-026 stays open. Historical HOLD files/status snapshots are immutable history, not the current state.

## Task ledger

| Task | RED / diagnostic controls | Commit / tree | GREEN / current result |
|---|---|---|---|
|R4.1|R4.1-red.txt:23failed/3codec controls; Pen/zero-growth REDs;5mutations detected/restored|4a02ab3a2a94f03db610ef287815c76b4c2dcf20 / f996f9d0328d6d2c3b22118979c90697001433b3|3648/3648in170files; lint/core+simulation types exit0|
|R4.2|R4.2-red.txt:16failed;19training/departure cases;8mutations|7042a4f0ac1ed7abf2064b046204bd22b0acd758 / a308b7e206130d0bae0ec5373076b6e7d6f09629|3667/3667in171files; lint/core+simulation types exit0|
|R4.3|unit/browser REDs; c23capacity3vs1; c24regen boundary REDs;4mutations|6991b2c1ae9324ffbc46dec17a47149fa71d11ca / 26e6c5a69cc6673d1137e8b4520e9422dc3fd92c|full unit3673/3673in172files; c25keyboard2/2; lint/UI check exit0|
|R4.4|calibration-red.txt4failed/4pass(2new refusal controls); guard-removal mutation detected2fail|d258eb88db2ac589423169f1ec18bf3f8b22cb66 / 3764cd9a418584a7c7665a405f79b854a69d98ad|scorer8/8; calibration18/18; pace6/6; affordability report-only; paired/isolated HOLD; final gates/smoke/push not run|

R4.4 commit records scorer/diagnostic scripts, not gate completion. No PR or merge. No ruleset bump or save upgrade: tile-society-15 remains, portable codec accepts/round-trips the same fixture bytes. Real-codec damaged-state cases and pending-renewal controls are covered in the R4.1/R4.2 tests.

## Calibration, bundle and perf

CALIBRATION-TABLES.md has all18cells and hashes. Good Normal net+4.413476190476 Gold/week vs floor2; Easy+9.864809523810 vs floor6. Average/Bad keep their ranges and prior checks.720raw weekly rows, no retune. The approved R4 output is3,968,316bytes, SHA25681d6ae8433193de1cb7402fff56777a653e3465cfb7e6198a12bf4bbe7059739. Its economic/legacy projection equals R3's accepted40859627bb07771471c31e65e0cd11a57c6b60581629b08aedc0d5dd309f8cc0 exactly; approved new paths and full before/after hashes are in calibration-r3-r4-byte-diff.json.

Money pace6/6passes, W12Normal/W6Easy, byte-identical to accepted R3 SHA2565cc2e4f1019e240308f2c21339f47f4894a0888bab444bd5a3d8b43f7076998e. Affordability has two Good Normal5percent levy routes for3seeds40weeks: no-spend first2/10Money Planning weeks3/9; purchase route17pieces/46000milli byW40, all skips/reasons/prices/room/slot ids preserved. The 0percent economic routes and room-upgrade policy are unchanged. No conditional outside-allowlist file edited.

bundle-main-head.json: main JS190067+CSS8365=198432gzipbytes; head JS196079+CSS8513=204592; delta6160. Same installed build tools; base source loaded immutably from Git with no checkout/clone/source mutation. Correction25 accepts this R4-only overshoot; no budget reinterpretation.

Perf: one uninstrumented paired/isolated acceptance experiment,3072paired samples and40000isolated samples, against base3c956f7. Normal pooled median H-B+0.4077ms >0.0421bound; Easy Q87.5median block shift2.9253ms >1.5136bound. p95comparisons pass. Isolated median0.1525ms both difficulties >0.05limit. R4.4-perf-paired-isolated.txt exit1. No samples/outliers removed and no threshold changes. Raw replay R4.4-perf-raw-verification.txt exits0 and reproduces every statistic; it does not rerun the benchmark.

Quiet windows before accepted instrumentation and paired execution mean5.6114percent/max12.4570 and mean4.4671/max6.2200. Ports4173/4174free; CPU/top processes, keep-awake and pre-run SHA256s recorded. Earlier nonquiet exploratory profile is retained and explicitly excluded from acceptance. Keep-awake released automatically at HOLD. Fixture bytes match R3, both base/head use real portable codec; isolated resets prove all R4-mutated fields restored. Surrounding profile/raw rows retained separately; no inner-loop percentage attribution is claimed.

## R4.3 keyboard root cause and rerun

On Windows Chromium, arrows on a closed select commit the choice; trailing Enter opened its native popup, so the next Tab dismissed it while keeping select focus. Minimal real-key reproduction distinguishes that sequence from opening Enter/Home/ArrowDown/Enter/Tab, which focuses Move. Researcher independently verified trace/screenshot/reproduction and the existing keyPost helper. The new chooseFirstOption helper is used for destination and Player skill. Every assertion line is unchanged (R4.3-c25-keyboard-change.json); no programmatic focus/selectOption/timeout change. R4.3-c25-keyboard-round.txt records2pass,exit0, screenshots/traces retained.

The c24npcCityPostActive forecast fix remains exact, capacity1unchanged. c23workshop setup is closed, unchanged. Health quote tests cover shipped furniture regen at upkeep due-1/exact/+1 using the same wages, weekly inputs and B1 receipt as End Week. Four UI mutation probes detected/restored.

First R4.3 full unit run had3672pass/1old law-fixture timeout at5371ms vs unchanged5000ms under load. Full-suite retry alone passed3673/3673without a test or timeout edit; both logs retained. This is not a final exact-head unit gate for d258eb8. R4.4 targeted scorer8/8is separately recorded. Final gates1-7and full CI=1smoke at d258eb8are not run due the perf HOLD.

Scope: approved-scope-audit.json reconstructs10existing test/helper files from exact approved replacements, verifies38changed files in scope and all27frozen pins byte-identical. Full existing-test diff: approved-existing-test-diff.patch. All46correction20substitutions plus c21/c22extras remain listed below. R4.4 only appends6new scorer cases; existing assertions untouched.

Owner release decisions, verbatim: "Duyệt cả 7"(c20), "Duyệt sửa 1 dòng"(c21), "Duyệt sửa 2 fixture"(c22), "Cho sửa thêm 1 vòng"(c23), "Cho làm tiếp"(c24), "Duyệt cả hai"(c25).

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
