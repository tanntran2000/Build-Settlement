# MANSION R4 delivery - correction27

Current disposition: complete-pushed. Tested head `9112b09d17d9edc95e788fd7d14ed7afefa0a3b6`, tree `1a44a197a11eb2b9a7fc2c1745cfe40b655b6848`, base `3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9` (base tree `2809ad0ecab5d01de194ce1ee618cc97c5558f07`). Branch `feat/mansion-furniture`, clean worktree. Builder/tester: Codex, gpt-6.1-sol xhigh. Date: 2026-11-30 UTC. No PR; no merge. Pushed `feat/mansion-furniture` to origin. `final/push.txt` exits0; `final/remote-verification.json` verifies the remote branch equals the tested head.

## Owner decisions and binding plan

Owner Tân, verbatim: correction20 "Duyệt cả 7"; correction21 "Duyệt sửa 1 dòng"; correction22 "Duyệt sửa 2 fixture"; correction23 "Cho sửa thêm 1 vòng"; correction24 "Cho làm tiếp"; correction25 "Duyệt cả hai"; correction26 "Cho tối ưu 1 vòng"; correction27 "Chấp nhận, đi tiếp". The later checkpoint clarification says "Dùng checkpoint local, giữ nguyên runner"; that checkpoint is already the tested head above. No additional measurement followed correction27.

Latest binding plan: `../binding-plan-9f883a2.md`, SHA256 `c1a112c93abd8607025618fe4064a4acf4bd36804c94bd1bdfee4663f739bcef`. Correction27 accepts the recorded performance shift for R4. Thresholds are unchanged and R-026 stays open. Correction25 accepts the bundle overshoot for R4 only; the budget is unchanged and R-033 stays open. Earlier HOLDs, READMEs and status files are retained as history. `final/status.json`, `final/gate-summary.json` and `DELIVERY.json` describe the current delivery.

## Exact-head gates and full smoke

The seven gates ran in the required order at the exact committed head/tree, followed by full smoke with CI=1 set in the same shell. No test, assertion, timeout, threshold, filter or worker setting was changed for these runs. Every command log has UTC start/end, full output, exit code and HEAD/tree. All eight commands exited0.

| Gate | Command | Result | Full log |
|---|---|---|---|
|1|`git diff --check origin/main...HEAD`|PASS|[gate1](final/gate-1-diff.txt)|
|2|`npm run lint`|PASS|[gate2](final/gate-2-lint.txt)|
|3|`npm run typecheck`|PASS|[gate3](final/gate-3-typecheck.txt)|
|4|`npm run check:architecture`|PASS|[gate4](final/gate-4-architecture.txt)|
|5|`npm run test:architecture`|PASS|[gate5](final/gate-5-architecture-tests.txt)|
|6|`npm test`|3680/3680 in172files|[gate6](final/gate-6-unit.txt)|
|7|`npm run build`|PASS|[gate7](final/gate-7-build.txt)|
|Smoke|`CI=1 npm run test:smoke`|461/461, one worker, no retries|[full smoke](final/full-smoke.txt)|

Quiet resource windows: before gates mean3.2583percent/max6.0305; before full smoke mean5.5452/max7.4950. CPU samples and top processes, ports4173/4174free, keep-awake PID/state and source/fixture pins are recorded in `final/gates-environment.txt`, `final/smoke-environment.txt`, `final/quiet-windows.ndjson` and `final/keep-awake-r4-output.txt`. The source was clean at every gate and at runner completion. No unrelated workload was stopped by the Builder. Raw Playwright artifacts are retained under `final/smoke-artifacts/` including the1280/1600 Furnish/Training Yard captures.

## Calibration and behavior proof

Primary calibration: Good/Average/Bad × Normal/Easy × seeds2026-2028 ×40weeks, all18cells PASS (720weeks). Good Normal net+4.413476190476Gold/week (minimum+2.0); Good Easy+9.864809523810 (minimum+6.0). Average Normal range-0.855285714286 to+0.144714285714 is inside[-1,1]; Average Easy2.968761904762 to3.968761904762 is inside[2,4]. Bad first unpaid NormalW9 is inside[8,12]; EasyW18 inside[18,22]. All existing needs/roles/Comfort/room targets retain their rules. No retune.

Money pace6/6 PASS, first15Money atW12Normal/W6Easy. Report-only affordability, Good Normal5percent levy, three seeds: no-spend first2Money atPlanningW3 and10Money atW9; purchase route17pieces and46000milliMoney spent byW40 per seed. Prices, skips/reasons, room/slot ids and every row are retained. See [row-level calibration tables](CALIBRATION-TABLES.md).

| Artifact | SHA256 |
|---|---|
|`calibration-r4.json`|`81d6ae8433193de1cb7402fff56777a653e3465cfb7e6198a12bf4bbe7059739`|
|`money-pace-r4.json`|`5cc2e4f1019e240308f2c21339f47f4894a0888bab444bd5a3d8b43f7076998e`|
|`affordability-r4.json`|`be2a1c3f4d3d71acecb336c94df9b2dfa11c83bf2c8c2b157c4e63700218b5a4`|

The correction26 optimization produces2162successful End Week full-state/report digest records byte-identical to d258eb8 across primary/pace/affordability routes and both real-codec perf fixtures. `c26-baseline-end-week.ndjson` and `c26-final-end-week.ndjson` share SHA256 `8627552ecd52c160c36d974b0836a512c0a065885980fa0c01eec2d4cade656b`. All three calibration JSONs also retain their exact full bytes after optimization. `proof-c26.mjs`, `c26-final-byte-proof.json` and `c26/byte-proof-at-checkpoint.json` record replay attribution/full hashes. The accepted R3 calibration economic projection is preserved in `calibration-r3-r4-byte-diff.json`; no other generated golden/digest was replaced.

## Performance - accepted exception, criteria remain unchanged

One pinned-runner experiment at9112b09 versus3c956f7 used the100-NPC full-Mansion v15 fixtures with every ordinary furniture slot filled (decision5A), real-codec round trips,16alternating blocks per difficulty and24samples per side/block,3072paired raw samples total. Isolated measurements retain20000samples per difficulty after16000warmups. No samples/outliers were removed. The script's clean-worktree assertions passed at start/end. No further optimization or perf rerun followed correction27.

| Difficulty | Pooled median H-B / control bound ms | Q87.5median block / bound ms | Isolated median / limit ms | Disposition |
|---|---|---|---|---|
|Normal|+0.3874 /0.3222|1.6206 /1.1278|0.0637 /0.05|Miss, accepted for R4 by correction27|
|Easy|+0.2086 /0.0121|0.7162 /0.4647|0.0656 /0.05|Miss, accepted for R4 by correction27|

Both paired p95 comparisons pass. Full precision/raw samples: `c26/perf/measurement/`; separate surrounding-stage profile: `c26/perf/instrumentation-quiet/` (not a causal H-B decomposition). The acceptance runner log `c26/R4.4-perf-paired-isolated.txt` retains exit1. The numerical replay `c26/R4.4-c26-raw-verification.txt` exits0 and verifies all3072paired,40000isolated and512retained profile records. These results are not relabeled PASS. R-026 stays open.

Pinned runner SHA256 `c6fc26466a05b7cb752349d8bfa8ff6871407b57d198ee8087abd9e82e62ea90`; predeclared unchanged rule `86c323d2707249187ded1749d99b0f789c8b5d7686c18441997f83010acc4c36`; Normal fixture `b6bf70db416d67c1eb6f1b6240ce49b45760273bdb19a5ed6df01cec0a04094f`; Easy fixture `a89defdce79b20884ea09c7b3158374bbb050869fbf99a9171e024e8cbc087b7`. Accepted-run quiet CPU mean2.3501percent/max3.1007 before paired; profile mean2.6516/max5.0455. Historical d258eb8 measurements are retained separately.

## Exact-head bundle

Both source versions use the same installed build tools and Nodev24.19.0, zlib1.3.2.1-motley-3246f1b, `gzipSync` default options, JS+CSS only. Base sources were read directly from git; no extra checkout/clone/install. [Full file hashes and methods](final/bundle-main-head.json), [comparison log](final/bundle-comparison.txt).

| Gzip bytes | main3c956f7 | head9112b09 | Delta |
|---|---:|---:|---:|
|JS|190067|196640|+6573|
|CSS|8365|8513|+148|
|Total|198432|205153|+6721|

The total exceeds the unchanged200000-byte budget. Correction25 accepts this overshoot for R4 only, R-033 stays open. No unrelated panel shrink or code split was attempted.

## Task → RED → commit → GREEN

| Task | RED / diagnostic proof | Commit | GREEN |
|---|---|---|---|
|R4.1|`R4.1-red.txt`23fail/3codec controls; later pen/zero-growth REDs;5detected mutation probes in `R4.1-mutation-results.json`|`4a02ab3a2a94f03db610ef287815c76b4c2dcf20` - feat(simulation): mansion furniture|`R4.1-final-unit.txt`,3648unit/170files|
|R4.2|`R4.2-red.txt`16fail;19training/departure cases,8detected mutation probes in `R4.2-mutation-results.json`|`7042a4f0ac1ed7abf2064b046204bd22b0acd758` - feat(simulation): mansion training yard|`R4.2-final-unit.txt`,3667unit/171files|
|R4.3|`R4.3-unit-red.txt`, corrected-fixture and capacity1 RED retained; UI/keyboard REDs;4detected mutation probes|`6991b2c1ae9324ffbc46dec17a47149fa71d11ca` - feat(ui): furnish panel and training yard|`R4.3-final-unit-retry-alone.txt`,3673unit/172files; keyboard2/2at1280/1600|
|R4.4 scripts|`R4.4-calibration-red.txt`4fail/4pass including2baseline-green refusal controls; mutation proves diagnostics|`d258eb88db2ac589423169f1ec18bf3f8b22cb66` - test: calibrate mansion furniture and training|scorer8/8; calibration18/18, pace6/6; historical first perf HOLD|
|R4.4 c26 optimization|`R4.4-c26-red.txt`missing prepared plan; live-eligibility mutation caught by full-NPC equality|`9112b09d17d9edc95e788fd7d14ed7afefa0a3b6` - perf(simulation): share mansion furniture sums per room|exact-head gates1-7,3680unit/172files,461smoke;2162byte-identical End Weeks; perf accepted by correction27|

Each RED log records command/UTC/exit/HEAD/tree at3c956f7 or the prior task head. Imported over-limit beds, slots and trainees, and pending-renewal states use the real portable codec. Controls and mutation sources are retained and restored byte-identically. Correction24's capacity1 assertion remains. An early R4.3 law-fixture timeout was rerun alone successfully with no assertion/timeout change; both outputs remain. The correction25 keyboard root cause (native select transition) and bounded round are in `R4.3-c25-keyboard-change.json`, `R4.3-c25-native-select-diagnosis.json` and `R4.3-c25-keyboard-round.txt`; real Tab/Home/Arrow/Enter and full state/focus assertions are retained.

## Scope and retained environments

`approved-scope-audit.json` verifies38changed files,10existing tests/helpers reconstructed from approved fragments and all27frozen pins byte-identical. The46correction20 substitutions and correction21/22 extra setup diffs follow below. The correction26 checkpoint changes exactly3approved product files plus its new R4 test. No conditional outside-allowlist file was edited. No ruleset bump/save upgrade; `tile-society-15` remains.

`final/pre-push-sensitive-literal-scan.json` records a bounded added-lines credential-pattern scan with0matches; it is not a comprehensive security audit. Assigned worktree and the existing main checkout are retained. No new worktree, clone, dependency install or cleanup;0bytes reclaimed. Independent Astra review and the eventual G5 docs-branch evidence publication remain with the Orchestrator. This delivery creates no PR or merge.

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

Assigned worktree and existing main checkout retained; no new worktree, clone, dependency install or cleanup,0bytes reclaimed. This local packet is not G5 evidence; eventual approved exact-head evidence must still be committed on the WP docs branch under AGENTS6 before G5. Only dot/owner merges. The historical performance HOLD was released by correction27; no further optimization or perf rerun followed that release.
