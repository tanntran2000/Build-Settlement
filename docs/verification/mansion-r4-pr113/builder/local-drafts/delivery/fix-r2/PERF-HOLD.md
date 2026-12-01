# Mansion R4 review fix round2 — correction30 performance HOLD

## 1. Owner disposition required

**HOLD at local commit `39539437c15fece178b8a20032e6c0cb56d0df97`, tree `f82129b478cffad56f2657a56937f4ca8ce68f07`.** Easy exceeds both correction30 maxima. No further source/test edit, perf rerun, final gates/full smoke/build or push follows this result. The original Comfort setup HOLD in `HOLD.md` was released by correction31 and its bounded round succeeded; it is not the current blocker.

Owner Tân, verbatim: correction30 **“Sửa cả 4”**; correction31 **“Cho sửa thêm”**. All four fixes are implemented, candidate-verified and committed with the full subject. The remaining decision concerns measured performance.

- **A — Accept this recorded Easy shift for R4 and explicitly release HOLD to final gates/smoke/build/push.** Existing thresholds stay unchanged and R-026 stays open. This packet does not grant that acceptance.
- **B — Authorize one bounded diagnosis of the unchanged checkpoint before deciding acceptance or further work. Recommended.** The current experiment does not establish a causal timing explanation. Normal improved while Easy's median and p95 checks missed. Any further edit or run needs explicit owner disposition; no extra round is inferred here.

A queued message never releases HOLD.

## Measurement

Unchanged100-NPC fully furnished v15fixtures, runner and correction8paired rule against main `3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9`. The original isolated limit remains0.05ms. Correction30's four accepted maxima were recorded in `perf-predeclared.json` before the run. No threshold, sample, timeout or rule was changed afterward.

| Difficulty | Base median ms | Head median ms | Paired H−B ms | Accepted maximum ms | Isolated median ms | Accepted maximum ms |
|---|---:|---:|---:|---:|---:|---:|
|Normal|51.7567|51.5842|−0.1725|+1.1536|0.0577|0.0617|
|Easy|44.9290|45.5455|**+0.6165**|+0.4425|**0.0732**|0.0655|

Normal is within correction30's maxima; Easy exceeds paired by0.1740ms and isolated by0.0077ms. Under the original correction8rule Normal passes all paired comparisons; Easy misses both median and p95 comparisons. Both isolated medians remain above the original0.05ms limit. Runner exit1 and correction30 comparison exit1 are retained; these are not relabeled PASS.

| Original paired metric | Normal candidate / bound ms | Easy candidate / bound ms |
|---|---:|---:|
|Pooled median delta|−0.1725 /0.2738|+0.6165 /0.0111|
|Q87.5median block / control bound|1.7696 /1.8113|1.2801 /0.5684|
|Pooled p95 delta|−0.7973 /8.5688|+4.0268 /0.2613|
|Q87.5p95 block / control bound|2.3123 /25.7313|6.8640 /6.0082|

Full precision and raw samples are in `perf/`. There were16alternating blocks per difficulty,24samples per side/block,3072paired samples total;20000isolated samples per difficulty after16000warmups. No samples were removed. `raw-verification.txt` exits0 and recomputes all paired statistics/rule outcomes and40000isolated values; no benchmark rerun.

Runner SHA256 `c6fc26466a05b7cb752349d8bfa8ff6871407b57d198ee8087abd9e82e62ea90`; rule SHA256 `86c323d2707249187ded1749d99b0f789c8b5d7686c18441997f83010acc4c36`. Both fixture hashes are unchanged and recorded before measurement. Copied exact inputs are under `pinned/`. The runner's clean-worktree assertions passed at start/end.

The accepted pre-run quiet window had CPU mean4.277293percent/max5.963078. An earlier window with mean17.527719/max52.432496 was rejected before measurement. CPU/top processes,4173/4174free and keep-awake are in `perf-environment.txt`/`quiet-windows.ndjson`. No other build/test was started during the run. Keep-awake released after HOLD. These observations do not identify the cause of the Easy shift.

## Correctness evidence

- Candidate full unit **3698/3698 in176files**, full typecheck and lint exit0; Svelte0errors/0warnings. Focused review tests15/15.
- Exact Astra Comfort control now passes. Every row is freshly imported through the portable codec. Wages2000, ordinary operating0, earlier disabled house-5Hall2000, Mansion due6000;9,999unpaid2/1,10,000paid5/1,10,001paid5/1. Full receipts in `c31-comfort-receipts.json`. The always-paid mutation fails the unchanged quote/report assertion; source restored byte-identically.
- R2-1's full four-row table passes quote-versus-dispatch, exact wage/completion/retention values and input preservation. All real Character Life WorkshopPanel paths carry the actual session; forecast uses payNpcWages before allocation. Simulation payroll rules are untouched.
- F8 prepares no Player deltas when unfurnished, writes only an actual selected-skill gain, and writes no skill at cap. R2-3 removes only the repeated recipient guard. Four additional diagnostic mutations were detected and restored byte-identically.
- **24behavior records byte-identical** to781cff8:12unfurnished End Week full-state/report digests,8picker models, two fully furnished fixture End Weeks and two full NPC direct-furniture amount lists. Both new representative artifacts also match the prior round's complete bytes/hashes (`representative-equivalence.json`).
- Scope11paths under the four findings; no original assertion removed/loosened, no existing expectation replaced, no catalog/golden/approved fixture change;27frozen pin hashes unchanged.

Candidate checks preceded the commit, with logs naming781cff8and its committed tree plus the working candidate. They are not relabeled final exact-head gates at3953943. No product/test edit followed the commit/perf result.

## Remaining delivery

Final exact-head gates1–7, full CI=1smoke, new bundle build and push remain pending because of HOLD. No round2browser run or new bundle was produced. The most recent completed UI bundle is historical781cff8: JS197146+CSS8513=205659gzip bytes vs main198432; R-033 and the unchanged200000-byte budget remain. No PR or merge.

Assigned worktree and existing main checkout retained for disposition; no new worktree/clone/install/cleanup;0bytes reclaimed. Local commit has the verified full subject `fix(mansion): resolve R4 round-two review findings`; remote remains781cff8.
