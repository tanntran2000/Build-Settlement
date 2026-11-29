# R3.4 paired-performance HOLD

Correction 13 requires HOLD when either difficulty exceeds the Correction 8 item 3 paired rule. Normal misses the pooled median, the block median and the pooled p95. Easy misses the pooled median. The paired and isolated command exited 1 and the candidate-stage instrumentation command exited 0.

- Branch `feat/mansion-needs`, head `a47773e4ca7f01e3e61f3f33512e227d4e281361`, tree `dffc95743124881560bb4133089cd6cb5143d4f0`, parent `5c517bd42dd8403cbaefd4480d4aeb601aa8c85e`.
- Base `ac47c9cb9957e37a8e0cb2466b54fbf79a8c57fb`, tree `1b9a6b1a892f188400379539a1806c31b90dc0d7`. Candidate and base decoded the same original R2 v15 fixtures, with 100 NPCs and a full Mansion. [Normal fixture](perf/fixtures/normal-full-mansion-v15.json) | [Easy fixture](perf/fixtures/easy-full-mansion-v15.json)
- Owner Tân, verbatim, “Duyệt cả hai”. The single R3.4 commit applies the two approved expectations. Full unit passed at that head, 3,602 tests in 168 files. [Correction 13](../../binding-plan-86bd6c1.md) | [Exact byte proof](approved-byte-proof.txt) | [Full unit log](full-unit-before-perf.txt)

## End Week paired result

All values are milliseconds. Each difficulty used 16 alternating AB/BA blocks, a matched A/A control, and 24 dispatches per side per block, yielding 384 samples per side per difficulty. The exact R2 rule uses pooled nearest-rank median and p95. Their candidate deltas must fit within the smaller of the absolute pooled A/A delta and Q87.5 of the absolute A/A block deltas. The signed candidate Q87.5 block delta must also fit the corresponding absolute A/A block bound. [Predeclared rule](perf/f3-rule.mjs) | [Runner](perf/measure-mansion-week.mjs)

| Difficulty | Metric | Base | Head | Pooled delta | Pooled A/A limit | Block Q87.5 delta | Block A/A limit | Result |
|---|---|---:|---:|---:|---:|---:|---:|---|
| Normal | median | 44.5859 | 45.3508 | +0.7649 | 0.0129 | +1.2387 | 0.5205 | FAIL pooled, block |
| Normal | p95 | 55.5813 | 60.4137 | +4.8324 | 1.3193 | +3.2053 | 7.4113 | FAIL pooled |
| Easy | median | 44.7145 | 45.1507 | +0.4362 | 0.1223 | +0.7067 | 0.7760 | FAIL pooled |
| Easy | p95 | 65.6276 | 67.0098 | +1.3822 | 1.5502 | +5.6774 | 6.9628 | PASS |

Ports 4173 and 4174 were free. The CPU samples were 1% before the run and 2% after it. The wrapper held keep-awake through the end of instrumentation. The environment log captures the top processes, pre-run hashes, both commands, exit codes and timestamps. [Environment log](perf-first-environment.txt) | [Raw paired samples](perf/measurement-first/raw-paired.ndjson) | [Full statistics](perf/measurement-first/measurement-summary.json) | [Recomputed results](perf-raw-proof.txt)

## Isolated `runMansionWeek`

| Difficulty | Median (ms) | p95 (ms) | Median limit (ms) | Samples | Result |
|---|---:|---:|---:|---:|---|
| Normal | 0.0046 | 0.0049 | 0.0500 | 20,000 | PASS |
| Easy | 0.0046 | 0.0047 | 0.0500 | 20,000 | PASS |

[Normal raw samples in ns](perf/measurement-first/normal-isolated-raw-ns.json) | [Easy raw samples in ns](perf/measurement-first/easy-isolated-raw-ns.json)

## Candidate stage diagnostics

Medians are in milliseconds, with 128 samples per scenario. Rebuild starts from the same corresponding R2 fixture with one valid Hall renewal departure. The measurements describe candidate stages outside `runMansionWeek`. [Stage statistics](perf/instrumentation-first/outside-summary.json) | [Normal reuse](perf/instrumentation-first/normal-reuse-outside-raw-ns.json) | [Normal rebuild](perf/instrumentation-first/normal-rebuilt-outside-raw-ns.json) | [Easy reuse](perf/instrumentation-first/easy-reuse-outside-raw-ns.json) | [Easy rebuild](perf/instrumentation-first/easy-rebuilt-outside-raw-ns.json)

| Difficulty | Closing terms | Opening quote | Early funding | Crime resolution | B1 receipt | Closing terms check/build | Report assembly |
|---|---|---:|---:|---:|---:|---:|---:|
| Normal | Reuse | 0.0689 | 0.0054 | 0.0017 | 0.0004 | 0.0142 | 0.0008 |
| Normal | Rebuild | 0.0628 | 0.0040 | 0.0018 | 0.0003 | 0.0707 | 0.0008 |
| Easy | Reuse | 0.0662 | 0.0059 | 0.0025 | 0.0003 | 0.0150 | 0.0007 |
| Easy | Rebuild | 0.0650 | 0.0038 | 0.0030 | 0.0003 | 0.0716 | 0.0007 |

## Delivery status

The worktree is clean at the local candidate commit. The recorded paired failure is the threshold decision for this round. Gates 1–7, full smoke and the branch push are pending the owner's HOLD decision. [Delivery README](../README.md) | [SHA-256 index](../SHA256SUMS.txt)
