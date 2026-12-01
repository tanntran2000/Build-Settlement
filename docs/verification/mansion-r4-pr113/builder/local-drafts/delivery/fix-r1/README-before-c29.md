# Mansion R4 — Astra round1 fix packet

**Current status: HOLD under correction28.** Local head `8f0e27e3cd1438db90b7509e9c3a0d26f65dfbac`, tree `ec67509af2477b8109bfdc4621877559249e2e76`; fix base `9112b09d17d9edc95e788fd7d14ed7afefa0a3b6`, tree `1a44a197a11eb2b9a7fc2c1745cfe40b655b6848`. Branch `feat/mansion-furniture`. No PR or merge; this checkpoint has not been pushed. See [HOLD and owner options](HOLD.md).

Builder: Codex, gpt-6.1-sol xhigh;2026-11-30 UTC. Owner Tân, verbatim: **“Sửa cả 10”**. Binding plan `../../binding-plan-baef18a.md`, SHA256 `b1624955737eef75e32ea67d506298e39d23847f3208bea2aa8dd2e4d31618eb`. Astra review `../../astra-review/astra-round1.md`, SHA256 `82375e754592bf066d41f7dd5f04ad699f02e0efe56d78d3733abaaff2604c96`. Both hashes verified before editing. This is review fix round1 of2. Earlier corrections and accepted values were not retuned.

## Finding → RED → fix → GREEN

All RED/controls logs record command, UTC, exit and9112b09HEAD/tree. The final committed patch is `review-fixes.patch`; the commit log is `commit.txt`, message `fix(mansion): resolve R4 round-one review findings`.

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

## Performance HOLD

See `HOLD.md`, `perf-predeclared.json`, `perf-disposition.json`, `perf-run.txt` and raw `perf/`. One unchanged pinned experiment at the clean commit; no rerun after miss. The four emitted medians compare to correction28's predeclared maxima at the runner's0.0001ms precision. This representation avoids floating subtraction artifacts and does not change any threshold. Original runner/rule verdicts and exit1 remain intact. The copied files under `pinned/` retain original hashes, including the100-NPC fully furnished real-codec v15fixtures.

| Difficulty | Paired delta / accepted maximum ms | Isolated / accepted maximum ms | Disposition |
|---|---|---|---|
|Normal|+1.1536 /+0.3874|0.0617 /0.0637|HOLD|
|Easy|+0.4425 /+0.2086|0.0655 /0.0656|HOLD|

Raw numerical verification exits0,3072paired and40000isolated samples; no new benchmark. Representative reports and base state hashes are unchanged versus9112b09; only each head's stateSha256 differs. `perf-representative-diff.json` includes old/new full artifact bytes/hashes and semantic paths. Attribution to the intended F1 recipient fix is an inference from the changed paths and tests; the representative format contains no full NPC state, so this packet does not claim a replayed per-NPC path diff or causal timing explanation. R-026 remains open.

Quiet-window CPU mean2.748656percent/max5.086910. CPU/top processes,4173/4174free and keep-awake are recorded in `perf-environment.txt`; keep-awake released after HOLD. No other build/test ran during measurement.

## Bundle and remaining delivery

`candidate-bundle-observation.json`/`bundle-observation.txt` read the already built candidate artifacts without building or testing after HOLD: JS197145gzip bytes +CSS8513=205658, versus main198432, delta7226. Provenance is the pre-commit candidate build `ui-build-green.txt`; this is not relabeled final exact-head gate7. Budget remains200000, correction25's R4-only exception stands and R-033 remains open.

Final exact-head gates1–7, full CI=1smoke, final bundle build and push are **pending due to HOLD**. The earlier Tester/Builder3680unit and461smoke results belong to9112b09. No PR/merge. Assigned worktree and existing main checkout retained for disposition; no new worktree/clone/install/cleanup;0bytes reclaimed. Later G5 evidence still belongs on the WP docs branch before G5 under AGENTS6.

This folder has its own SHA256SUMS.txt covering every file except itself, with strict UTF-8 checks and preserved Vietnamese owner quote/—/→. The parent delivery packet/manifest describes the historical9112b09delivery; this round is a new nested evidence packet, not a replacement of its old logs.
