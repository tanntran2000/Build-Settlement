# P7-E E2a C14 — HOLD: timing quiet check exhausted

## 1. Environment HOLD; one fresh quiet phase needs release

The fixes are committed and the targeted suite passes **213/213**. The shared runner then completed all **12** configured quiet rounds without a qualifying sample and exited **1**. Final samples **[37,16,13,0,0]**, mean **13.2%**, maximum **37%** exceed the unchanged **mean<=10% /max<=15%** limits. Ports4173/4174 were free in every round. No timing, gate, smoke, size measurement or push followed. This is an environment HOLD, not a product/test failure.

**A — Recommended:** Orchestrator releases one new phase **quiet:e2a-c14-timing-quiet-r2**, at unchanged head **c193d314f9c03c854d1d1f10d9296b952f863578**, same18paths, same10/15limits,12rounds/300secondinterval. Preserve the failed quiet log and HOLD by hash-verified copy before removing the explicitly released marker. If the fresh quiet qualifies, continue the already-approved timing, fresh pre-gate quiet, gates1–7, fullCI1smoke, size and normal push. No source, assertion, timeout, threshold or scope change is requested.

**B:** retain HOLD. The current phase is exhausted; the standing tooling retry exception does not authorize bypassing a completed quiet gate. No automatic second phase was started.

The user answered **"I’ll close heavy apps and keep it idle"** before the final scheduled sample. Its last two values were0; a read-only post-failure check confirms **0 Game processes**. This does not turn the failed round into a pass, and the earlier idle acknowledgement is not a release after the runner wrote HOLD. No repeated request to close the apps is needed; a process release is sufficient. The current runner HOLD and exact output are preserved.

[Full quiet log](runner/e2a-c14-timing-quiet.txt), [active HOLD](runner/HOLD.txt), [structured result with all18post-failure source hashes](C14-QUIET-RESULTS.json), [raw per-round CSV](C14-QUIET-SAMPLES.csv). No new CPU sample/test/measurement was run after the failure; only metadata and byte guards were read.

## Head, tree, scope and commit

Builder **gpt-6.1-sol /xhigh**. Owner Tân,2026-12-18, verbatim: **"Sửa cả 5, Astra lần 2 (Recommended)"**. Binding C14 is738b17a62d6013281a4849b236f491a9b520bc27, with the approved18-path scope note **77594aadc44e6e3a640b14bbe536b46e9abe709f**. The fixture-only follow-up release authorizes exactly two old mock-helper lines49/51; they were applied with all assertions and the0.999999fallback unchanged.

- **Head:** c193d314f9c03c854d1d1f10d9296b952f863578
- **Tree:** 274795d22491d62886f135b426f5f7fa67074b8e
- **Base:** e762c9d0ca3025347f17b38caba02ae9addec0d8
- **Branch:** feat/p7e-e2a-ntr-week
- **New commit:** `fix(core): address P7-E E2a Astra round 1 findings` —7files,242insertions,11deletions.
- **Cumulative diff:**18files,1205insertions,12deletions, all in the approved allowlist.

The commit follows the passing targeted retry and precedes timing because the existing timing harness requires an exact committed candidate SHA. The shared runner's commit phase wrote tested-head.json. Normal authorized git add cleared the old stat-only flags without a refresh, checkout, configuration change or source normalization. All18working bytes remain identical to the targeted candidate before and after commit and after the entire quiet phase; raw committed blobs are hashed separately from CRLF checkout bytes. Both current `git diff --quiet` and `git diff --cached --quiet` exit0.

[Commit log](runner/e2a-c14-review-fixes.txt), [all18filesystem pins](SOURCE-SNAPSHOT-C14.json), [raw committed blob proof and diff stat](COMMITTED-SOURCE-C14.json). The [open PR142](https://github.com/tanntran2000/Build-Settlement/pull/142) was read after the HOLD and still has remote head **1018fdfba6c8beb37ebc1d03a5410bc9bf44fd1c**. The new c193d314 commit is **local/unpushed**. No PR edit or merge.

## Accepted RED, passing targeted retry and unchanged oracle

| Run | Product source | Result | Command UTC | Exit |
|---|---|---|---|---:|
|C14 RED r1|unchanged1018fdf|13intendedfailures,14passingcontrols,27total|07:14:45.962–07:14:50.487|1(expected)|
|Legacy mutation proof|unchanged1018fdf; test-local mutation only|one selected test fails exact frozen legacy trace; normal pin passes|07:15:13.833–07:15:17.868|1(expected)|
|C14 GREEN r1|uncommitted fix candidate|212pass/1fail; all27newC14cases pass; old skip-double gap|07:22:05.184–07:27:00.582|1|
|C14 GREEN r2|candidate bytes identical to committedc193d314|**213/213pass**, nofailed/pendingcase|07:33:21.027–07:38:04.785|**0**|

The retry changed only the two explicitly released skip-recognition helper lines. It did not change any assertion, product code, timeout or other test. The first failure, before/after values and exact approved helper edit remain in [C14-MISSED-PIN.json](C14-MISSED-PIN.json) and [historical HOLD report](GREEN-REPORT-C14-SKIP-FIXTURE-HOLD.md).

All27C14cases pass, covering dispatcher decline/input immutability, both roster storage orders at the final-Corruption threshold, exact skip thresholds and event-free absence, harassment mirror, kind-specific part validation, load-then-END_WEEK recovery,12malformed-save rejection controls, valid plan round-trip and the frozen legacy RNG calls/outputs. P3expected constants come from raw committed e762c9d primitive source, not the candidate; caller source identity and a reverted test-local mutation prove the pin. The original NTR planning-salt assertion stays exact. [Accepted RED report](C14-RED-REPORT.md), [normal main samples and source hashes](c14-legacy-main-samples.json), [mutation JSON](c14-legacy-mutation-r1.json), [targeted retry JSON](c14-green-r2.json), [full retry log](runner/e2a-c14-green-r2.txt).

All four complete no-route byte comparisons pass against the once-captured oracle. Its current SHA-256 remains **010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834**. The original100-NPC/60-week deterministic replay passed with its unchanged600000ms timeout; this is not a50ms tick measurement. No fixture/golden was regenerated or rewritten. RED test file SHA remains **50c17f305f407da3b7edef0b6fa0d9e3c3ef80abcc06b7f92606a600016b0c03**.

## Implemented changes

1. A successful request response that closes the route gate clears the owned NPC's planned/choice fields before validation; the decline applies its normal affection/sadness effects and preserves the input.
2. The sorted roster resolves/settles every outcome before the planning pass uses final city Corruption. Warning order and stored roster order remain deterministic.
3. One shared pure ntrPostAbsent predicate uses draw1of the scheduled ntr-skip stream and existing Corrupted25%/letGo35% values, works with planned=null, and mirrors absence into real plans. E2bpost/distracted behavior remains outside this change.
4. The pure invariant rejects a planned part incompatible with its event kind. The JSON loader probes only the incompatible known part on its decoded copy, validates every other field, then drops the plan/choice. No body act is invented; malformed unrelated data stays rejected; source save bytes are preserved.
5. The new test file independently pins representative legacy factory calls and outputs during a real active-event dispatch, with an actual mutation detection proof.

Ownership follows R-038: request handling already clones each NPC before a new write; the NTR step receives independently owned closing records and adds no full-session clone; JSON.parse owns each decoded recovery record. Original BOMs/EOLs remain, including the two CRLF product files. No new dependency, catalog, save key, timeout, public text or out-of-scope path.

## Exact quiet failure and all rounds

Phase start **2026-12-18T07:39:19.830Z**; failure **08:36:17.936Z**. All12PowerShell sample commands exited0; the phase exits1 because none meets the CPU requirement. The command is the unchanged shared-runner five-sample CIM check, with300secondwaits between rounds. Full commands/stdout/stderr and UTC times are in the raw log. No app was forcibly terminated.

```text
STDOUT:
{"samples":[37,16,13,0,0],"listeners":[]}
Exit code: 0
UTC end: 2026-12-18T08:36:17.928Z
PASS: Five valid CPU samples: 37, 16, 13, 0, 0
Round 12/12: quiet=false; mean 13.2 % (<= 10), max 37 % (<= 15), ports 4173/4174 listeners 0
FAIL: Machine quiet within 12 round(s)

HOLD: AssertionError [ERR_ASSERTION]: Machine quiet within 12 round(s)
    at check (C:\Users\Admin\.t3\local-drafts\_shared\haven-run.cjs:51:74)
    at Object.<anonymous> (C:\Users\Admin\.t3\local-drafts\_shared\haven-run.cjs:107:5)
UTC: 2026-12-18T08:36:17.936Z
```

| Round | Samples (%) | Mean % | Max % | Result |
|---:|---|---:|---:|---|
| 1 | 25, 77, 64, 52, 50 | 53.6 | 77 | busy |
| 2 | 74, 31, 40, 39, 45 | 45.8 | 74 | busy |
| 3 | 15, 22, 22, 69, 100 | 45.6 | 100 | busy |
| 4 | 11, 11, 28, 47, 77 | 34.8 | 77 | busy |
| 5 | 33, 18, 22, 11, 79 | 32.6 | 79 | busy |
| 6 | 37, 42, 48, 38, 93 | 51.6 | 93 | busy |
| 7 | 62, 25, 21, 45, 28 | 36.2 | 62 | busy |
| 8 | 33, 31, 17, 25, 22 | 25.6 | 33 | busy |
| 9 | 27, 55, 64, 95, 53 | 58.8 | 95 | busy |
| 10 | 79, 46, 72, 56, 58 | 62.2 | 79 | busy |
| 11 | 28, 18, 36, 14, 64 | 32 | 64 | busy |
| 12 | 37, 16, 13, 0, 0 | 13.2 | 37 | busy |

## Remaining verification at c193d314

| Item | Current result |
|---|---|
|Targeted E2a suite|213/213pass before commit; identical committed/tested18file bytes proven|
|Candidate timing, cold/warm median/p95/max|**UNRUN**; quiet gate failed, so no50msbudget conclusion|
|Gates1–7|**UNRUN at c193d314**|
|FullCI=1smoke|**UNRUN at c193d314**; noPlaywright rerun or failure-copy needed yet|
|First-download size and delta|**UNRUN at c193d314**, cap250000B unchanged|
|Push/remote confirmation ofc193d314|**UNRUN**; PRread stillshows1018fdf|

The earlier actual e762 size capture is203470Bgzip; installed package manifests, lock hash and the existing measurement algorithm still match. [C14-SIZE-BASE-IDENTITY.json](C14-SIZE-BASE-IDENTITY.json) supports reusing that actual base build without any checkout; the new head still needs its build/measurement. Historical1018fdf results4501unit/154architecture/554smoke and205963Bhead/+2493Bdelta remain history and do not validate c193d314. No old candidate timing is substituted for this changed product code.

## Tooling history and retained evidence

The released inline Python failure made no product change and was replaced by apply_patch. Within the standing one-retry tooling rule, three harmless read/documentation commands each failed before execution or file write and were corrected once with matching byte guards: PowerShell foreach formatting syntax (exit1->0,14pre-editpins), root-only plugin-manifest lookup changed to the existing UI-first resolver (exit1->0,18pins), and a smart-apostrophe documentation string corrected with safe delimiters (exit1->0,18pins). Nonblocking optional-log/glob read diagnostics were also corrected; no test rerun followed those probes. Both attempts and outcomes are retained in C14-GREEN-PROGRESS.json, C14-SIZE-BASE-IDENTITY.json and STATUS history. No second failure of the same corrected command occurred. The current quiet failure is a completed environment gate, not one of those pre-execution tooling faults.

The failed targeted r1 and prior released HOLDs remain preserved in their archive folders. Current runner/HOLD.txt is **e2a-c14-timing-quiet** and remains in place. No source/test edit or runtime retry followed it. Documentation only is updated after the HOLD. No refresh/checkout/reset/stash/clean, wrapper, forced push, PR edit or merge. Assigned worktree retained; reclaimed storage **0B**. README, STATUS, final audit, execution ledger and recursive SHA256SUMS are refreshed; every evidence file except the checksum manifest itself is included.
