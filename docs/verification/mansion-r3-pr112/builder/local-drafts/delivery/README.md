# Mansion R3 delivery evidence

## Exact-head delivery complete

Branch feat/mansion-needs was pushed to origin and its remote ref resolves to a47773e4ca7f01e3e61f3f33512e227d4e281361. Tree dffc95743124881560bb4133089cd6cb5143d4f0. [Push and remote ref proof](R3.4/regular-push-first.txt)

| Verification | Exact-head result |
|---|---|
| Gates 1–7 | 7 passed |
| Architecture | 154 passed |
| Unit | 3,602 passed in 168 files |
| Full smoke | 456 passed in 38.7m, CI=1, 1 worker |

The gate log records UTC start and end times, exit codes, full command output, host CPU, top processes, free ports 4173/4174 and Windows keep-awake through the smoke run. [Full gate and smoke log](R3.4/exact-head-gates-first.txt) | [Test summary](R3.4/exact-head-gate-summary.json) | [Runner](R3.4/run-exact-head-gates.ps1)

R-026 remains open under Correction 15. The earlier paired miss is recorded with the owner's acceptance for this head. The existing expectation changes and approving corrections follow the task history below.

## Correction 15 delivery

Owner Tân, verbatim, “Chấp nhận, đi tiếp”. Correction 15 releases the HOLD for branch delivery at head a47773e4ca7f01e3e61f3f33512e227d4e281361, tree dffc95743124881560bb4133089cd6cb5143d4f0. Plan SHA-256 91c75740af470efca0c19d11fcd04fc701840541ed00ffa7c04c33d2fe524fc0. [Binding plan](../binding-plan-cce8176.md)

### R-026 — Open

The owner accepts the measured End Week shift at this R3 head. R-026 stays open, the Correction 8 item 3 paired thresholds and isolated median limit of 0.05 ms still apply, and R4 measures against R3's merged head.

The Correction 13 run compared the R2 exact-head 100-NPC v15 fixtures at base ac47c9c with head a47773e. It used 16 alternating blocks, 24 dispatches per side per block and matched A/A. All timings below are in ms. [Full paired result](R3.4/R3-PERF-HOLD.md) | [Raw paired samples](R3.4/perf/measurement-first/raw-paired.ndjson) | [Re-scoring proof](R3.4/perf-raw-proof.txt)

| Difficulty | Metric | Base | Head | Pooled delta / limit | Block Q87.5 delta / limit | Paired rule |
|---|---|---:|---:|---|---|---|
| Normal | Median | 44.5859 | 45.3508 | +0.7649 / 0.0129 | +1.2387 / 0.5205 | Missed pooled and block |
| Normal | p95 | 55.5813 | 60.4137 | +4.8324 / 1.3193 | +3.2053 / 7.4113 | Missed pooled |
| Easy | Median | 44.7145 | 45.1507 | +0.4362 / 0.1223 | +0.7067 / 0.7760 | Missed pooled |
| Easy | p95 | 65.6276 | 67.0098 | +1.3822 / 1.5502 | +5.6774 / 6.9628 | Passed |

The isolated runMansionWeek median passed at 0.0046 ms in each difficulty across 20,000 samples each. In Correction 14 the largest profile shifts sat in shared clone and validation stacks. Inclusive isWorldNpcList time moved +7.1418 ms Normal and −9.8735 ms Easy. Inclusive mansionTerms moved +0.0189 / +0.0209 ms and runMansionWeek +0.0062 / +0.0114 ms, Normal / Easy. The trace proved 116 clone calls with matching ordered payload digests, 400 NPC rows and 300 profile rows validated, and matching crime, robbery and household branches. Stress penalty was zero on both fixtures.

The Normal diagnostic p95 went from 120.4462 to 104.1189 ms. GC overlapped 13/20 and 14/20 slow dispatches, with mean overlap of 3.3849 and 3.0996 ms. Sampled V8 allocation rose from 37.55 to 37.71 MB per dispatch (+0.44%). The Correction 13 Normal p95 increase stays unattributed. [CPU profile and attribution](R3.4/attribution/README.md) | [Normal GC and allocation data](R3.4/attribution/normal-tail-summary.json) | [Same-work proof](R3.4/attribution/work-summary.json)

## Correction 14 perf attribution

**Status at Correction 14 — attribution HOLD.** The exact-head CPU profile, GC tail and allocation sample show the largest shifts in shared code. The paired miss from the acceptance run remains open. Worktree head a47773e4ca7f01e3e61f3f33512e227d4e281361 and tree dffc95743124881560bb4133089cd6cb5143d4f0. [Attribution report](R3.4/attribution/README.md) | [R3.4 index](R3.4/README.md) | [Binding plan](../binding-plan-fb57e14.md)

## Correction 13 acceptance record

**Status at Correction 13 — R3.4 performance HOLD.** The approved golden and Suite assertion are committed, and full unit passed. The predeclared paired comparison exceeded its A/A control on both difficulties. Isolated `runMansionWeek` passed on both. [R3.4 HOLD and full result table](R3.4/R3-PERF-HOLD.md)

- Local branch `feat/mansion-needs`, head `a47773e4ca7f01e3e61f3f33512e227d4e281361`, tree `dffc95743124881560bb4133089cd6cb5143d4f0`. Base `ac47c9cb9957e37a8e0cb2466b54fbf79a8c57fb`, tree `1b9a6b1a892f188400379539a1806c31b90dc0d7`.
- Tân, verbatim, “Duyệt cả hai”. Binding plan SHA-256 `b98e1623e4d3b4bdbda2f7003cad03bae75ecb84f06ee49f542758071304640c`. [Correction 13](../binding-plan-86bd6c1.md)
- The exact-head full unit run exited 0 with 3,602 tests in 168 files. Correction 12 calibration remains 18/18 scored cells and 6/6 levy cases. Gates 1–7, full smoke and push are pending the paired-performance HOLD. [Full unit log](R3.4/full-unit-before-perf.txt) | [Calibration](correction-12/calibration-summary.md)

| Task | RED or pre-approval mismatch | Commit | GREEN or recorded outcome |
|---|---|---|---|
| R3.4 approved golden and Suite line | [Three golden mismatches and Suite line at 0a1b254](R3-pre-approval-unit-audit.txt) and [exact approved replay and delta at 5c517bd](correction-12/R3-GOLDEN-HOLD.md) | `a47773e4ca7f01e3e61f3f33512e227d4e281361` | [Full unit at exact head](R3.4/full-unit-before-perf.txt), [exact byte proof](R3.4/approved-byte-proof.txt) |
| R3.4 paired and isolated performance | [Predeclared rule and environment](R3.4/perf-first-environment.txt) | `a47773e4ca7f01e3e61f3f33512e227d4e281361` | [Paired HOLD, isolated PASS](R3.4/R3-PERF-HOLD.md), [raw re-scoring](R3.4/perf-raw-proof.txt) |

## Existing expectation changes

The twelve Correction 11 substitutions are listed in [the exact diff](existing-expectations.diff) and [the byte inventory](../STEP0-byte-inventory.json). The two Correction 13 changes are in [the approval commit diff](R3.4/correction-13-expectations.diff) with the [golden semantic path diff](correction-12/catalog-golden.semantic-diff.json) and [Suite line delta](correction-12/suite-refusal-proposed-delta.json). The exact-head proof checks all fourteen authorized changes, the 121 persistence pins and the original golden generator, timeouts, full comparison and mutation guard. [Scope and hash proof](R3.4/approved-byte-proof.txt)

| Existing expectation | Approved change | Approval |
|---|---|---|
| character-life-command.test.ts:55 | Full parity for the two early paid closes. Stress transitions 20 → 19 and 19 → 18. Extend report and the next Player oracle. | Correction 11 |
| npc-life-week.test.ts:226 | Full no-NPC report and state equality at W1 with the paid starter Suite. | Correction 11 |
| npc-acquisition.test.ts:115 | Full no-household report equality at the paid W1 close. | Correction 11 |
| mansion-week.test.ts:47 | Shared whole report oracle; paid first week 20 → 19 and unpaid 20 → 20. | Correction 11 |
| mansion-command.test.ts:138 | R3 reopens the two move entry points to an active loaded Concubine. | Correction 11 |
| mansion-command.test.ts:148 | Open eligibility and both commands. Keep real codec and compare the full successful result plus unchanged input bytes. | Correction 11 |
| mansion-roles.test.ts:48 | The Wife ID is supported and promotion is gated. | Correction 11 |
| mansion-roles.test.ts:54 | Preserve the exact unknown-role diagnostic and keep raw command validation coverage while replacing the obsolete Wife refusal. | Correction 11 |
| mansion-roles-view.test.ts:27 | Append exact promotion options. Keep all six existing rows and the capped staff result. | Correction 11 |
| character-life-navigation.helpers.ts:619 | Parse exact user-visible R3 row under decision 1A. Keep R2 text matching and the full expect(actual).toEqual(baseReport) assertion. | Correction 11 |
| life-5-weeks.json:1 | Exact trial projection approved in Correction 11. | Correction 11 |
| life-laws.json:1 | Exact trial projection approved in Correction 11. | Correction 11 |
| catalog-golden.json | Exact 60-week golden. The parent replay matched the approved after-file SHA-256. | Correction 13 item 1 |
| mansion-view.test.ts:30 | Exact Master Suite refusal copy. | Correction 13 item 2 |

[SHA-256 index](SHA256SUMS.txt)

## Historical evidence at Correction 12

**Status at Correction 12 — golden HOLD.** Approvals for the regenerated golden and the exact Master Suite assertion are recorded in one packet. [Current HOLD](correction-12/R3-GOLDEN-HOLD.md)

- Local branch `feat/mansion-needs`, head `5c517bd42dd8403cbaefd4480d4aeb601aa8c85e`, tree `f837426217a47e311ace84833bffe62dbf2c1536`. Correction parent `0a1b25429b101bfc79c33daf3830d97aec92868b`.
- Tân, verbatim, “B: lệch mục tiêu”. Plan SHA-256 `02ee5594a026479138f9aa77050aa96994ecabc98a3018eee5be1a2ea7d5b55c`. [Binding correction 12](../binding-plan-ea9582c.md)

| Correction 12 work | Candidate or commit | Evidence |
|---|---|---|
| Stress offsets targets before drift, Crime reads drifted Security | `d205bdf419ae36bf09e4fa6e0f751c5e850d06f1` | [RED at 0a1b254](correction-12/RED.txt), [first GREEN](correction-12/GREEN.txt), [179 focused passes at calibrated head](correction-12/GREEN-calibrated.txt) |
| Recalibrate based on the existing Catalog | `5c517bd42dd8403cbaefd4480d4aeb601aa8c85e` | [All 18 rows and six levy results](correction-12/calibration-summary.md), [retune 2 input and tested tree](correction-12/retune-2-input.txt), [final calibration run](correction-12/calibration-retune-2.txt), [final money pace run](correction-12/money-pace-retune-2.txt) |
| Replay, trace differences and preserve pending tracked bytes | `5c517bd42dd8403cbaefd4480d4aeb601aa8c85e` | [Candidate and control replay evidence](correction-12/golden-replay-and-proof.txt), [semantic diff](correction-12/catalog-golden.semantic-diff.json), [scope proof](correction-12/scope-proof.txt) |

The original twelve authorized existing-file substitutions still reproduce the committed bytes. The tracked golden and line 30 of the Suite test stay at their baseline bytes pending the owner. Correction 12 scope ends at this HOLD, with R3.4 outstanding. [Existing expectation diffs](existing-expectations.diff) · [SHA-256 index](SHA256SUMS.txt)

## Historical evidence through Correction 11


**HOLD** under correction 11. [Owner decisions and exact-byte evidence](R3-GOLDEN-HOLD.md)

- Worktree branch `feat/mansion-needs`, candidate `0a1b25429b101bfc79c33daf3830d97aec92868b`, tree `13e9ab5fc2e4abd0d12ed1569c26ee8ea75744b3`. Base `ac47c9cb9957e37a8e0cb2466b54fbf79a8c57fb`, tree `1b9a6b1a892f188400379539a1806c31b90dc0d7`.
- [Correction 11 plan](../binding-plan-5add92f.md) SHA-256 `7ac50d1d0a470471fd3eec7b1d6673e18fdcba4210e11a528e463baf5ac19efa`. Owner Tân, verbatim, “Giao R3 Step 0” and “Duyệt cả 7 theo A”.
- Ruleset `tile-society-15`. Change scope is the R3 plan, the approved §13 wiring, and twelve exact substitutions. The deferred golden and the additional UI literal remain committed at their original bytes. [Scope proof](R3-scope-proof.txt) · [Exact approved diffs](existing-expectations.diff)

| Task | RED at parent | Commit | GREEN and verification |
|---|---|---|---|
| R3.1 Player needs and timed Order penalty | [RED at ac47c9c](R3.1-RED.txt) | `f4fb51462ab698ef69e551815f6d9b366e289bd4` | [183 tests, 9 files](R3.1-GREEN.txt) and [core/simulation typecheck](R3.1-typecheck.txt). Both early fixture tests reproduce the exact approved bytes. |
| R3.2 Intimate roles, room effects, regen and Wife save | [RED at f4fb514](R3.2-RED.txt) | `1dbe2f9acb86f474fc3e81a0cf6c556435d318cc` | [158 tests, 12 files](R3.2-GREEN.txt) including portable codec reload for pending servant roles and the custom Wife identity. [WIFE_GATE mutation](R3.2-diagnostic-mutation.txt) caught the exact trailing-copy mutation. |
| R3.3 Needs panel and calibration | [Unit RED at 1dbe2f9](R3.3-RED-unit.txt) and [browser RED at 1dbe2f9](R3.3-RED-browser.txt) | `0a1b25429b101bfc79c33daf3830d97aec92868b` | [108 focused tests, 8 files](R3.3-calibrated-GREEN-confirmed.txt), [14 focused browser cases at trial settings](R3.3-GREEN-browser.txt), [4 calibrated browser cases](R3.3-calibrated-GREEN-browser.txt), [typecheck](R3.3-typecheck-retry.txt), [seeded calibration and levy exact-head confirmation](R3-calibration-exact-tree.txt). [Scorer mutation](R3.3-diagnostic-mutation.txt) caught the removed exact Good diagnostic. |
| R3.4 final gates and performance | Pending golden and UI byte approval | — | Neither paired End Week nor the isolated median has been measured on R3. Final gates, full smoke and push await the approved head. |

The pre-approval full unit run at `0a1b254` returned exit 1 with **3,593 passed, 4 failed** in 168 files. Failures are the three 60-week comparisons and the original Suite refusal copy at line 30. This run records the approval blockers. [Complete unit output](R3-pre-approval-unit-audit.txt)

The calibration result repeats byte for byte on the candidate commit. Good first role milestones are W8 and W20, with maximum stress 3 in W9–40. Bad first reaches stress 40 at W12. There are 18 scored cells and six passing pace cases. The Average route keeps its W16 Maids' Quarters and recruits one intimate-role resident using ordinary commands. The Good route buys a third resident at W8 and retains the R2 Maid and Accountant. Retune 2 sets Concubine relief to 5 stress and 65 Arousal. [Full calibration table](calibration-summary.md)

The original static scorer import passed Vitest and failed TypeScript's package root check. The new test now loads the same CLI at runtime. The existing review assertions remain exact. On the R3.2 first focused run, the new full household expectation omitted the existing +1 obedience gain, and the Concubine source refusal was behind the cap check. The final test expects obedience 64, and the source requirement precedes the Concubine cap. [First focused log](R3.2-GREEN-first.txt)

The baseline archive checkout form carried CRLF. Exact replay was checked against the LF Git blob, and the old bytes included here come from that blob. The runtime replay was deterministic across independent repetitions and uses the existing generator. [Replay command and hashes](R3-golden-candidate-replay.txt) · [Semantic proof](R3-golden-semantic-proof.txt)

The worktree stays at its local candidate branch. The primary checkout on D: remains outside this task. A reproducible baseline source snapshot for paired work remains in the temporary directory recorded in [R3-base-source-path.txt](R3-base-source-path.txt). Storage reclaimed is 0 bytes.

[SHA-256 index](SHA256SUMS.txt)

