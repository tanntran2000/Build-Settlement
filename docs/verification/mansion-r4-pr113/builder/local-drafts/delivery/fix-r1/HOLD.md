# Mansion R4 review fix round 1 — correction28 perf HOLD

## 1. Owner disposition required

HOLD at local commit `8f0e27e3cd1438db90b7509e9c3a0d26f65dfbac`, tree `ec67509af2477b8109bfdc4621877559249e2e76`. Correction28 requires HOLD when any new perf value exceeds correction27's accepted maxima. Both paired median deltas exceed them. No further product/test edit, perf rerun, final gates/full smoke or push follows this result.

Owner Tân's authorization for this fix round, verbatim: **“Sửa cả 10”**. The ten fixes are implemented and committed locally. The remaining decision concerns the measured performance shift.

- **A — Accept these measured values for R4 and release HOLD to exact-head gates/smoke/bundle/push.** This needs an explicit new owner disposition. Existing thresholds remain unchanged and R-026 stays open.
- **B — Authorize one bounded instrumented diagnosis at this checkpoint before deciding whether to accept or optimize. Recommended.** Keep the same fixture, runner and gameplay. The current experiment does not establish a causal reason for the larger paired delta; isolated work improved. No further edit or measurement is authorized by this packet itself.

The recommendation is an engineering judgment, not another threshold or a claim that the paired shift has been explained. A queued message does not release HOLD.

## Measured result

The pinned runner ran once at the clean committed head against `3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9`. Runner SHA256 `c6fc26466a05b7cb752349d8bfa8ff6871407b57d198ee8087abd9e82e62ea90`; unchanged rule SHA256 `86c323d2707249187ded1749d99b0f789c8b5d7686c18441997f83010acc4c36`. Predeclared correction28 comparison is in `perf-predeclared.json`; no values or rule changed after the run.

| Difficulty | Paired base median ms | Head median ms | H−B ms | Accepted maximum ms | Isolated median ms | Accepted maximum ms |
|---|---:|---:|---:|---:|---:|---:|
| Normal |47.4057|48.5593|**+1.1536**|+0.3874|0.0617|0.0637|
| Easy |48.2025|48.6450|**+0.4425**|+0.2086|0.0655|0.0656|

Both isolated medians are within correction27's accepted values, while still above the unchanged original0.05ms threshold. Under the original correction8 paired rule, Normal misses and Easy passes. Both p95 comparisons pass. Under correction28's four accepted maxima, both paired median values miss, so disposition is HOLD. The runner retains exit1 and the correction28 comparison retains exit1.

Raw blocks, all isolated samples, representative reports and full precision are under `perf/`. `raw-verification.txt` exits0 and numerically replays all3072paired samples and40000isolated samples; it is not a benchmark rerun. There were16alternating blocks per difficulty,24samples per side per block;20000isolated samples per difficulty after16000warmups. The100-NPC, fully furnished v15 fixtures retain their pinned bytes. No samples were discarded.

Before measurement the accepted quiet window averaged2.748656percent CPU, max5.086910. The earlier attempted window with a23.27percent spike was rejected before any benchmark began. CPU samples, top processes, free4173/4174ports and keep-awake are in `perf-environment.txt` and `quiet-windows.ndjson`. Keep-awake was released after HOLD.

## Functional evidence and pending delivery

- Candidate full unit: **3688/3688 in174files**, exit0, `full-unit.txt`.
- Candidate browser suite: **10/10** at1280/1600, exit0, `browser-green-round1.txt`, with real Tab/Home/Arrow/Enter inputs and complete state assertions.
- Lint exit0. Full typecheck first exposed two new nullable prop errors; corrected UI check exits0 with0errors/0warnings. No old assertion changed.
- F8/F9 baseline comparison:20records byte-identical to9112b09, comprising12End Week full-state/report digest records and8complete picker models. Mutation probes for F8/F9 detect the intended faults; six F5 browser controls detect three mutations at both widths. See `README.md` for finding → RED → fix → GREEN.
- All27frozen pins unchanged;15paths are within F1–F10; catalog/goldens and existing expectations unchanged (`scope-audit.json`).

These candidate checks were run before the commit, with logs naming9112b09 and its committed tree plus the working candidate. They are not relabeled exact-head final gates. The exact-head gates1–7 and full smoke at8f0e27e remain pending because of this HOLD. Claude's independent461/461 smoke and3680unit result belongs to9112b09.

Read-only observation of the already built candidate UI artifacts: JS197145gzip bytes, CSS8513, total205658; main3c956f7 JS190067+CSS8365=198432; delta7226. `candidate-bundle-observation.json` retains hashes/provenance. No fresh final build was run after HOLD. Correction25's R4-only bundle acceptance and unchanged200000-byte budget remain; R-033 stays open.

No push, PR or merge. Local checkpoint and the assigned worktree are retained for disposition. No new worktree/clone/install/cleanup;0bytes reclaimed.
