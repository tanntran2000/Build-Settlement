# Mansion R4 — Astra round1 fix delivery, correction29

Current status: **complete-pushed**. Tested HEAD `781cff895bc0b5aa82571a995e1e41963fc372bb`, tree `ec67509af2477b8109bfdc4621877559249e2e76`, branch `feat/mansion-furniture`; clean worktree. Pushed `feat/mansion-furniture` to origin; remote verified equal to the tested head. `final/push.txt` exits0. No PR or merge. Builder/tester: Codex, gpt-6.1-sol xhigh;2026-11-30 UTC.

Owner Tân, verbatim: correction28 **“Sửa cả 10”**; correction29 **“Chấp nhận, đi tiếp”**. Latest binding plan `../../binding-plan-41b9267.md`, SHA256 `9651fdcbf1b2b7fe97b3ce6d1ae08f7f26d5152e3cbb43309db38dbfe9a28819`. Prior plan `../../binding-plan-baef18a.md` SHA256 `b1624955737eef75e32ea67d506298e39d23847f3208bea2aa8dd2e4d31618eb`; Astra round1 review `../../astra-review/astra-round1.md` SHA256 `82375e754592bf066d41f7dd5f04ad699f02e0efe56d78d3733abaaff2604c96`.

## Reword and performance disposition

The local unpushed commit `8f0e27e3cd1438db90b7509e9c3a0d26f65dfbac` had subject `fix(mansion):`. Correction29 reworded it via a UTF-8 message file to `781cff895bc0b5aa82571a995e1e41963fc372bb`, subject **`fix(mansion): resolve R4 round-one review findings`**. Both commits have exactly tree `ec67509af2477b8109bfdc4621877559249e2e76`. `reword-identity.json` and `reword-c29.txt` record both identities, actual subject text and exit0. No product/test change accompanied the reword.

The performance HOLD in `HOLD.md` is historical and **released by correction29**. That original file and `perf-disposition.json` retain their bytes and original verdicts. The owner accepts the measured values at8f0e27e for R4; no threshold changes, no perf rerun, no further optimization. R-026 stays open. The same source tree is tested below at the reworded head.

| Difficulty | Paired median H−B ms | Isolated median ms | Disposition |
|---|---:|---:|---|
|Normal|+1.1536|0.0617|Recorded shift accepted by correction29|
|Easy|+0.4425|0.0655|Recorded shift accepted by correction29|

The unchanged original correction8 paired rule misses Normal and passes Easy; both p95 comparisons pass. Isolated medians remain above the original0.05ms limit. These measurements are not relabeled PASS. Original runner exit1 and correction28 comparison exit1 remain in `perf-run.txt`/`perf-comparison.txt`. `raw-verification.txt` exits0, replaying3072paired and40000isolated samples without running a benchmark. All raw values, full precision, fixtures, runner and rule are retained under `perf/` and `pinned/`; predeclared inputs are in `perf-predeclared.json`.

## Exact-head gates and full smoke

Gates1–7 ran in order at `781cff895bc0b5aa82571a995e1e41963fc372bb`/`ec67509af2477b8109bfdc4621877559249e2e76`, followed by full smoke with CI=1 set in the same shell. Every log has command, full output, UTC start/end, tested HEAD/tree and exit0. No filter, retry, worker, timeout, threshold or assertion change was made for the final run.

| Gate | Command | Result | Full output |
|---|---|---|---|
|1|`git diff --check origin/main...HEAD`|PASS|[gate1](final/gate-1-diff.txt)|
|2|`npm run lint`|PASS|[gate2](final/gate-2-lint.txt)|
|3|`npm run typecheck`|PASS|[gate3](final/gate-3-typecheck.txt)|
|4|`npm run check:architecture`|PASS|[gate4](final/gate-4-architecture.txt)|
|5|`npm run test:architecture`|PASS|[gate5](final/gate-5-architecture-tests.txt)|
|6|`npm test`|3688/3688in174files|[gate6](final/gate-6-unit.txt)|
|7|`npm run build`|PASS|[gate7](final/gate-7-build.txt)|
|Smoke|`CI=1 npm run test:smoke`|469/469, one worker, no retries|[full smoke](final/full-smoke.txt)|

`final/gate-summary.json` records all eight exits/hashes. CPU mean/max before gates: 2.333586%/4.522676%; before smoke: 2.418875%/4.274904%. Full CPU samples/top processes,4173/4174free and keep-awake state/PID appear in `final/gates-environment.txt`, `final/smoke-environment.txt` and `final/quiet-windows.ndjson`. Keep-awake released after checks. The source was asserted clean before each stage and at completion. `final/smoke-artifacts/` retains raw test artifacts, including the1280/1600Mansion captures.

## Exact-head bundle

Gate7 produced the head artifacts. Base3c956f7assets were built earlier directly from Git sources using the same installed tools, without another checkout/clone/install. Compression: Nodev24.19.0, zlib1.3.2.1-motley-3246f1b, gzipSync default options, JS+CSS only. See `final/bundle-main-head.json` for all asset hashes/bytes and `final/bundle-comparison.txt` for command/output/exit0.

| Gzip bytes | main3c956f7 | tested head | Delta |
|---|---:|---:|---:|
|JS|190067|197146|+7079|
|CSS|8365|8513|+148|
|Total|198432|205659|+7227|

The unchanged budget is200000bytes. Correction25 accepts the R4-only overshoot; R-033 stays open. No unrelated bundle shrink or code split. The earlier `candidate-bundle-observation.json` stays labeled as a pre-commit candidate observation.

## Finding → RED → fix → GREEN

All RED/controls logs record command, UTC, exit and9112b09HEAD/tree. The final source patch is `review-fixes.patch`. The original `commit.txt` recorded the truncated subject `fix(mansion):`; `reword-c29.txt` and `reword-identity.json` record the correction29 reword to the complete subject with the same tree.

| Finding | RED/control | Implementation | GREEN/proof |
|---|---|---|---|
|F1 Vault recipients|`unit-red-fixtures-corrected.txt`: unrelated Management/Joy/Obedience/Nutrition changes the complete NPC|Compile a separate Pen-only remote Accountant contribution, while keeping the whole room's structural totals once. Both direct and prepared paths use it.|New simulation test checks full NPC equality, all13prepared deltas and exact structural/Accountant totals. `unit-green-round2.txt`; full unit pass.|
|F2 household Comfort|Same RED log: panel2/1, End Week5/1 at the funding boundary|Pass the real session into MansionPanel. Shared detached projection uses wages, item context, levy inputs and actual runTileTrialWeek funding receipt. Only Comfort chooses projected paid/plain; live robbery quotes keep decision-time inputs.|New view test uses real codec and compares to dispatched End Week at−1/0/+1 treasury offsets, retaining source bytes. Full unit pass.|
|F3 workshop forecast|Same RED log: capacity3 instead of1 after the Hall trainee returns exhausted|Both roster-based operation context and capacity equipment lookup require npcCityPostActive and life.working, matching End Week.|Real training/End Week/Next Week route plus codec; returning exhausted manager capacity1. Full unit pass.|
|F4 unavailable health projection|Same RED log: safe-arithmetic throw during healthLine|Shared projection catches unavailable resolution. Health line says `Regen unavailable this week`; End Week keeps its existing atomic EXECUTION_ERROR.|MAX_SAFE_INTEGER Gold save round-trips through real codec; exact health line, exact refusal and unchanged source bytes. Full unit pass.|
|F5 missing browser cases|`browser-F5-baseline-controls.txt`:6/6baseline-green controls; `F5-mutation-browser.txt`:6/6fail under deliberate clear/slot-count/reason mutations|Append three cases at1280/1600: clear Player training; three extra Single Beds plus two ordinary pieces and rendered counts; held-Money reason plus4999/5000Buy boundary.|`browser-green-round1.txt`:10/10including original two cases. Real preceding-control Tab and native keys, full state assertions. Mutation/RED traces retained.|
|F6 destination refusal|`unit-red-fixtures-corrected.txt`: same-room move returns BED_IN_USE|Validate missing/same destination before the occupied-bed transfer check.|Codec-valid occupied Bedroom, exact INVALID_COMMAND for same/missing and BED_IN_USE for a real transfer, serialized input unchanged. Full unit pass.|
|F7 Sell overflow|Same RED log: sale-specific disabled reason absent|Compute sellReason from safe Money credit headroom; keep the free Move reason separate. Render sale-specific explanation on Sell.|Real-codec MAX_SAFE_INTEGER−refund and one milli above; exact reason, Move available, dispatcher sale result matches. Full unit pass.|
|F8 unfurnished work|Same RED log: empty compile visits the sentinel recipient|Empty compilation returns zero lookup without roster preparation; runMansionWeek skips furniture application for an empty plan. Room/training work stays in the same path.|Hope-write counter0, exact state/report equality, baseline digest proof20records. `mutation-F8.txt` catches restored roster preparation; source restored.|
|F9 picker scans|Same RED log:51filter scans instead of1|Count used/limit once, share trainingCandidateRefusal with command, skip candidate model without a Yard.|Exact option equality with command and full picker baseline equality. `mutation-F9.txt` catches repeated scans; source restored.|
|F10 destination drafts|`browser-red-utf8.txt`: following Armchair has room-2 instead of empty destination, both widths|Successful Move/Sell clears destination drafts; the following piece requires a new choice.|Both1280/1600cases pass with exact empty select, disabled Move and full state equality.|

## Checks and scope

`full-unit.txt`: **3688/3688tests in174files**, exit0. `browser-green-round1.txt`: **10/10**, exit0. `lint.txt`: exit0. `types.txt` initially found two nullable props in the new session handoff; the caller guard was corrected, and `types-ui-fixed.txt` exits0 with0errors/0warnings. These were candidate checks before committing, not exact-head final gates at8f0e27e.

No existing assertion, catalog value, golden, approved expectation or fixture was changed. `audit.py`/`scope-audit.json` verify15paths confined to F1–F10, the original browser file as a byte-for-text prefix followed only by new cases, and all27frozen pin hashes. `mansion-projection.ts` is new only to share the F2/F4 closing allocation. CharacterLifeCity, TileManagement and MansionPanel changes pass the actual session inputs for F2; they add no feature outside that finding. No conditional Step0 file was touched. Ruleset/save shape remains tile-society-15; no saved cache/field or RNG change.

`behavior-equivalence.json`, `proof-baseline.json`, `proof-working.json` and `proof-no-furniture.mjs` prove F8/F9 no behavior change on two seeds×two difficulties:12unfurnished End Week state/report digests and8full picker models,20records with identical full artifact bytes. Baseline modules come from Git9112b09. The initial evidence loader lacked the testing/npcs export; its path mapping was fixed before the successful proof. `mutation-results.json` describes F8/F9 deliberate faults and restored SHA256 values. `F5-mutation-originals.json` holds the three pre-probe component sources; the mutation changes only clear/slot-count/reason and all were restored before the green build and commit.

Setup history is retained: initial unit RED had new-fixture errors (two hobbies required, beds must be in a Bedroom, Smithy needs Iron); `unit-red-fixtures-corrected.txt` then records the eight intended behavioral failures before product fixes. The initial browser attempt was interrupted after detecting damaged non-ASCII literals; it is not claimed as RED. Correct UTF-8 browser RED and traces are retained. The first held-Money browser control tried to Tab to a disabled Single Bed; its predecessor was corrected to Furnish, with assertions/timeouts unchanged. The new F4 assertion's dispatcher message was corrected to the actual existing diagnostic after health rendering passed; no production error message was changed. No failure is omitted or relabeled a pass.


## Retained evidence and environments

All original REDs, setup corrections, mutation probes, candidate checks and the released performance HOLD remain as history. `README-before-c29.md`, `DELIVERY-before-c29.json`, original `status.json` and original `utf8-verification.json` describe that earlier checkpoint. The authoritative current state is this README, `DELIVERY.json`, `correction29-disposition.json` and `final/status.json`. No historical result is relabeled as a final-head run. The parent delivery packet describes9112b09; this nested packet independently records the review fix.

Source scope remains15paths under F1–F10; no existing assertion/catalog/golden/save fixture change and all27frozen pins retain raw hashes (`scope-audit.json`). No ruleset/save upgrade, saved cache/field or random draw. The previous calibration artifacts and row-level results remain unchanged in the parent delivery:18/18cells, Good Normal+4.413476190476Gold/week and Good Easy+9.864809523810, Average/Bad inside ranges. This message-only release did not rerun calibration or performance.

The assigned worktree and existing main checkout remain for Claude Tester/Astra round2 handoff; no new worktree/clone/install/cleanup;0bytes reclaimed. No PR/merge. Independent review and later G5 docs-branch evidence publication remain with the Orchestrator under AGENTS6. `SHA256SUMS.txt` covers every file in this fix packet except itself; `final/utf8-verification.json` records strict UTF-8 verification and exact Vietnamese owner quotes.
