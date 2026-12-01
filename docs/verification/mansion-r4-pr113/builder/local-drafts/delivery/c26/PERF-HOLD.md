# Mansion R4.4 correction 26 — HOLD at checkpoint

## 1. Disposition

**HOLD at `9112b09d17d9edc95e788fd7d14ed7afefa0a3b6`.** Both paired and isolated criteria still miss. The one authorized optimization round is exhausted. No further product/test edit, benchmark rerun or push has followed this result. Final gates and smoke have not started. No new round or threshold is proposed here; owner/Orchestrator disposition is pending.

Owner Tân, verbatim: **“Cho tối ưu 1 vòng”**. Correction 26 remains binding: `binding-plan-30d047a.md`, SHA-256 `4b54a422e261bef4bb7ea6c8768de21f70d6e0d1f127ce4e69cf6d944b11b95a`. The later Orchestrator clarification approved a local checkpoint before the unchanged runner; it was a sequencing clarification, not another optimization round or plan change.

## Exact checkpoint

- Branch: `feat/mansion-furniture`.
- Commit: `9112b09d17d9edc95e788fd7d14ed7afefa0a3b6`.
- Message: `perf(simulation): share mansion furniture sums per room`.
- Tree: `1a44a197a11eb2b9a7fc2c1745cfe40b655b6848`, exactly the approved candidate tree.
- Approved candidate patch SHA-256: `90e401edbfb929fd975b9ec5dc344db1494b110f33b11c7769e7d878aae2b0d2`.
- Perf base: `3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9`, tree `2809ad0ecab5d01de194ce1ee618cc97c5558f07`.
- Worktree is clean. Only the three approved product files and their new R4 furniture test changed since `d258eb8`.

## Result — exit 1

All times below are milliseconds. Every statistic requires both pooled and Q87.5 block comparisons to pass. Pooled bound is the minimum of absolute pooled A/A shift and the Q87.5 absolute A/A block bound, exactly as before.

| Difficulty | Statistic | Base pooled | Head pooled | H−B | Pooled bound | Q87.5 candidate block shift | Q87.5 absolute A/A bound | Result |
|---|---|---:|---:|---:|---:|---:|---:|---|
| Normal | median | 49.5594 | 49.9468 | +0.3874 | 0.3222 | 1.6206 | 1.1278 | HOLD: pooled + block |
| Normal | p95 | 82.6878 | 80.3988 | −2.2890 | 1.6243 | 5.4006 | 5.8217 | pass |
| Easy | median | 47.9270 | 48.1356 | +0.2086 | 0.0121 | 0.7162 | 0.4647 | HOLD: pooled + block |
| Easy | p95 | 62.8497 | 62.2473 | −0.6024 | 1.4305 | 3.0140 | 6.0902 | pass |

| Difficulty | Isolated samples | Median | p95 | Minimum | Median limit | Result |
|---|---:|---:|---:|---:|---:|---|
| Normal | 20,000 | 0.0637 | 0.0783 | 0.0600 | 0.05 | HOLD |
| Easy | 20,000 | 0.0656 | 0.0756 | 0.0621 | 0.05 | HOLD |

The medians remain 0.0137 / 0.0156 ms over the limit. Even the minima exceed it. The previous `d258eb8` isolated medians were 0.1525 ms on both difficulties; those are separate measurements, not an additional run in this round.

## Runner and environment

The runner is unchanged, SHA-256 `c6fc26466a05b7cb752349d8bfa8ff6871407b57d198ee8087abd9e82e62ea90`. The rule is unchanged, SHA-256 `86c323d2707249187ded1749d99b0f789c8b5d7686c18441997f83010acc4c36`.

The unchanged 100-NPC full-Mansion v15 fixtures fill every furniture slot:

- Normal: `b6bf70db416d67c1eb6f1b6240ce49b45760273bdb19a5ed6df01cec0a04094f`.
- Easy: `a89defdce79b20884ea09c7b3158374bbb050869fbf99a9171e024e8cbc087b7`.

One paired/isolated acceptance experiment ran in this round: 16 alternating blocks per difficulty, 24 dispatches per side per block, 3,072 timed paired samples; 16,000 isolated warmups and 20,000 isolated samples per difficulty. No sample or outlier was removed. Reset logic, quantiles and thresholds were not altered. Base and candidate use the real portable codec and exact fixture round trips.

Background execution avoided a continuously active foreground logger. CPU mean before instrumentation was 2.6516% (max 5.0455%); before paired execution 2.3501% (max 3.1007%). Ports 4173/4174 were free. Environment logs record UTC, HEAD/tree, CPU/top processes, keep-awake and pre-run hashes. Keep-awake was released automatically at HOLD.

`R4.4-c26-raw-verification.txt` exits 0 and reconstructs all paired, isolated and profile statistics from raw samples. It is a numerical replay, not a benchmark rerun. Raw samples and full precision are under `perf/measurement/`; profile rows are under `perf/instrumentation-quiet/`.

## Surrounding head-only profile

These are separately instrumented stage medians, not a causal decomposition of H−B.

| Difficulty / scenario | Opening quote | Closing terms | Item + training context | B1 receipt | Report assembly |
|---|---:|---:|---:|---:|---:|
| Normal, reuse | 0.2023 | 0.0183 | 0.0095 | 0.0004 | 0.0010 |
| Normal, rebuild | 0.1774 | 0.1913 | 0.0109 | 0.0004 | 0.0009 |
| Easy, reuse | 0.1752 | 0.0169 | 0.0103 | 0.0003 | 0.0010 |
| Easy, rebuild | 0.1775 | 0.1958 | 0.0052 | 0.0003 | 0.0009 |

Preparing shared deltas adds work to quote preparation while removing repeated work from the weekly recipient pass. The isolated interval excludes quote preparation; the paired experiment includes the full dispatch. Both acceptance rules still fail, so no completion claim is made from the isolated improvement.

## Behavior and checks preserved

- Final candidate full unit: **3,680/3,680 tests in 172 files**, exit 0. Focused suite: 78/78. Lint/core/simulation typecheck pass. These preceded the checkpoint and are tied to its exact candidate tree; final gates at the committed head have not run.
- New prepared-plan test recorded RED on `d258eb8`. Live-training eligibility mutation was detected by full-NPC equality, then source restored byte-identically.
- **2,162 End Week state/report digest records are byte-identical to `d258eb8`**, across primary, pace, affordability routes and both perf fixtures. Digest-file SHA-256: `8627552ecd52c160c36d974b0836a512c0a065885980fa0c01eec2d4cade656b`.
- The fresh perf representative files are also byte-identical to the previous `d258eb8` experiment: reports and both base/head state digests agree.
- Calibration outputs retain their complete bytes: primary `81d6ae8433193de1cb7402fff56777a653e3465cfb7e6198a12bf4bbe7059739`; pace `5cc2e4f1019e240308f2c21339f47f4894a0888bab444bd5a3d8b43f7076998e`; affordability `be2a1c3f4d3d71acecb336c94df9b2dfa11c83bf2c8c2b157c4e63700218b5a4`.
- Calibration remains 18/18 cells / 720 weeks; Good Normal +4.413476190476, Good Easy +9.864809523810 Gold/week; Average/Bad inside their ranges. Pace 6/6. Affordability remains report-only: no-spend first 2/10 Money in Planning weeks 3/9; purchase route 17 pieces / 46 Money by week 40 for each seed.
- Correction 19–25 values, rounding, recipients, training duration, codec behavior and all 27 frozen pins remain unchanged. No saved field/cache, random draw, ruleset bump or save upgrade.

No final gates 1–7, full `CI=1` smoke, or bundle rebuild at `9112b09` followed the miss. Previous bundle values belong to `d258eb8` and are not relabeled as this checkpoint's measurements. Correction 25's R4-only exception and R-033 remain; R-026 remains open. The checkpoint is local, not pushed. No PR or merge. Worktree and evidence are retained; a queued message does not release this HOLD.
