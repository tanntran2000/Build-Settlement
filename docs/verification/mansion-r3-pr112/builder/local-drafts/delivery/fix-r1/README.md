# Mansion R3 Astra round 1 fix

## Exact-head delivery complete

Branch feat/mansion-needs was pushed to origin and its remote ref resolves to eda80e703862a8b38eb4936526c9ba82ef7c52bf. Tree 1adada14a1fa96ba494246f04c7297db99fce6db. [Push and remote ref proof](regular-push-first.txt)

| Verification | Exact-head result |
|---|---|
| Gates 1–7 | 7 passed |
| Architecture | 154 passed |
| Unit | 3,614 passed in 169 files |
| Full smoke | 459 passed in 38.7m, CI=1, 1 worker |

The gate log records UTC start and end times, exit codes, full command output, host CPU, top processes, free ports 4173/4174 and Windows keep-awake through the smoke run. The gate-start CPU sample was 3%. The smoke preflight sample was 64%, with Defender, System and background processes among the leaders. The immediate follow-up during the first case recorded 32%, led by the Chromium and Node runner processes. [CPU follow-up](smoke-cpu-followup.txt) [Full gate and smoke log](exact-head-gates-first.txt) | [Test summary](exact-head-gate-summary.json) | [Runner](run-exact-head-gates.ps1)

R-026 remains open under Correction 17. The Correction 16 paired miss is recorded with the owner's acceptance for this head. The Correction 16 RED, GREEN, mutation and exact byte evidence follow the task history below.

**Correction 17 releases the Correction 16 performance HOLD.** Exact-head delivery proceeds at eda80e7.

Owner Tân, verbatim, “Duyệt sửa cả 4”. This is review fix round 1 of 2. Binding plan SHA-256 723b4212ef40036559b8deaa2f9e920c453a841a29dbc865cc4f8ef5afd2f21e. Astra report SHA-256 91c7d907c71d16540d4d467016a7c8027b79fa674565f770d71e3c8d0eb05336. [Binding Correction 16](../../binding-plan-967dc14.md) | [Astra F1–F4](../../astra-review/astra-round1.md)

- Previous accepted head a47773e4ca7f01e3e61f3f33512e227d4e281361. Fix commit eda80e703862a8b38eb4936526c9ba82ef7c52bf, tree 1adada14a1fa96ba494246f04c7297db99fce6db, branch feat/mansion-needs.
- Focused exact-head unit run passed 59 tests. Three F3 browser cases and typecheck passed on the proposed implementation before commit. [Exact-head unit](focused-exact-head.txt) | [F3 browser GREEN](F3-GREEN-first.txt) | [Typecheck](focused-typecheck-first.txt)

| Finding | RED or mutation diagnostic | Fix at eda80e7 | GREEN |
|---|---|---|---|
| F1 · lifelong acceptance in Suite | Original dispatch returned EXECUTION_ERROR after renewal, a second close and a portable round trip. [RED](F1-F2-RED.txt) | Permit a roleless lifelong incumbent during occupancy validation. Exercise both fresh-entry dispatches and the in-Suite staff-role refusal. | Atomic full-state comparison and exact portable round trip. [Unit](focused-exact-head.txt) |
| F2 · one Wife death per acquisition week | Original codec returned success on the second imported death. [RED](F1-F2-RED.txt) | Count every died row before current-offer and earlier/imported proof branches. | Exact duplicate rejection on import and export. Single imported Wife and the sold/released ledger round-trip. [Unit](focused-exact-head.txt) |
| F3 · post-grace Planning targets | At Stress 100 the Information dialog showed Security target 10 instead of 0. Stress 40 and the active-grace cases passed. [Browser RED](F3-RED.txt) | Information uses projected Order targets from the same weekly calculation for a nonzero stress penalty. TileManagement supplies a view copy of the city and keeps the command and storage session on the original city. | Exact equality to dispatch targets, three real browser cases, zero-penalty and city-only controls. [Unit](focused-exact-head.txt) and [browser](F3-GREEN-first.txt) |
| F4 · five dispatch boundaries | Every targeted mutation produced the intended assertion failure. [Mutation runner](probe-f4-mutations.py) | Adds fully staffed unfunded Tavern, funded Tavern plus 79/80 affection, closing-roster count, stress-driven safe Money threshold, and a second seeded fatal close. | [Unit](focused-exact-head.txt) |

F4 mutation evidence covers [funding](F4-mutation-unfunded-tavern-retry.txt), [79/80 affection](F4-mutation-affection-first.txt), [closing roster count](F4-mutation-closing-count-first.txt), [closing Security for safe Money](F4-mutation-safe-money-first.txt), and [the second fatal result](F4-mutation-second-fatal-first.txt). The first probe launcher selected no test because of CMD quoting. The retry called Vitest directly with the test name as an argv entry and verified the intended diff. Every probe restored its source bytes. The first focused unit run exposed an incorrect test fixture destination that had no beds. The rerun uses a seeded Bedroom and also checks admission from the Hall. [First focused log](focused-unit-first.txt) | [Corrected focused log](focused-unit-retry.txt)

There are zero changed existing expectations in Correction 16. F1–F4 add cases and F4 adds two fixture-helper imports. All twelve Correction 11 substitutions, both Correction 13 blob hashes, 121 persistence pins and the Mansion catalog were checked. [Scope proof](scope-proof-raw.txt) | [Exact test additions and items above](correction-16-test-additions.diff) | [Earlier approved expectation record](../README.md)

## R-026 — Open

Owner Tân, verbatim, “Chấp nhận, đi tiếp”. Correction 17 accepts the measured End Week shift at eda80e703862a8b38eb4936526c9ba82ef7c52bf on Correction 15 terms. R-026 stays open. The Correction 8 item 3 rule and the 0.05 ms isolated median limit remain in effect. The table below preserves the Correction 16 paired result. Normal missed pooled and block median, and Easy missed pooled median and p95. Normal p95 and both isolated medians passed. [Binding Correction 17](../../binding-plan-9533d96.md) · Plan SHA-256 5f49d8c4be3aa5434ff63b6714fe2cca4a7d2f2ac7b51b1246207a4bf4526900.

F2 adds a check to the roster proof called on the Wife-save path, so this round reran the rule even though the exact Normal and Easy benchmark output digests matched Correction 13. The same 100-NPC full-Mansion v15 fixtures, base ac47c9cb9957e37a8e0cb2466b54fbf79a8c57fb, 16 AB/BA blocks and 24 dispatches per side were used, with the original rule and runner hashes recorded before measurement. Times are milliseconds. [Environment and commands](perf-first-environment.txt) | [Original rule](perf/f3-rule.mjs) | [Full statistics](perf/measurement-first/measurement-summary.json) | [Raw paired samples](perf/measurement-first/raw-paired.ndjson) | [Raw sample verification](perf-raw-proof.txt)

| Difficulty | Metric | Base | Head | Pooled delta / limit | Block Q87.5 delta / limit | Result |
|---|---|---:|---:|---|---|---|
| Normal | median | 45.2828 | 45.8528 | +0.5700 / 0.0007 | +0.9254 / 0.7232 | Missed pooled, block |
| Normal | p95 | 65.8300 | 66.9207 | +1.0907 / 2.2160 | +5.3784 / 5.5524 | Passed |
| Easy | median | 45.0112 | 45.2416 | +0.2304 / 0.1783 | +0.4812 / 1.6356 | Missed pooled |
| Easy | p95 | 60.6452 | 66.6626 | +6.0174 / 4.0468 | +2.9412 / 4.2831 | Missed pooled |

- Normal: median 0.0046 ms, p95 0.0054 ms, 20,000 samples, limit 0.05 ms, pass.
- Easy: median 0.0041 ms, p95 0.0043 ms, 20,000 samples, limit 0.05 ms, pass.

[Normal isolated raw ns](perf/measurement-first/normal-isolated-raw-ns.json) | [Easy isolated raw ns](perf/measurement-first/easy-isolated-raw-ns.json) | [Instrumentation statistics](perf/instrumentation-first/outside-summary.json) | [SHA-256 index](SHA256SUMS.txt)
