# Mansion R4 — review fix round 2, final delivery

Pre-final RED, mutation, behavior and perf records are in the [complete round-2 packet](../README.md); filenames from those phases below resolve against that parent folder. Final gate, smoke and bundle links resolve within this folder.


**Status: DELIVERED — required checks passed and regular push verified.** Tested HEAD `39539437c15fece178b8a20032e6c0cb56d0df97`, tree `f82129b478cffad56f2657a56937f4ca8ce68f07`, branch `feat/mansion-furniture`; full subject `fix(mansion): resolve R4 round-two review findings`. Parent `781cff895bc0b5aa82571a995e1e41963fc372bb`. All final checks below ran at this exact clean head. This turn changed only local evidence; no source or test edit and no performance rerun. No PR or merge.

Owner Tân, verbatim: **“Sửa cả 4”** (correction 30), **“Cho sửa thêm”** (correction 31), **“Chấp nhận, đi tiếp”** (correction 32). Binding plan: `C:/Users/Admin/.t3/local-drafts/mansion-r4/binding-plan-fbeadc2.md`, SHA-256 `8d8ae69096392246e8201c7e5c23d29e0a0183f019ee62988643ecabd0e21023`. Builder: Codex, gpt-6.1-sol xhigh; 2026-11-30 UTC.

Historical setup and perf HOLD records retain their original bytes in `HOLD.md` and `PERF-HOLD.md`. Their releases are corrections 31 and 32 respectively. `README-before-c32.md`, `DELIVERY-before-c32.json` and `SHA256SUMS-before-c32.txt` preserve the immediately preceding packet. The current result is this README, `DELIVERY.json`, and ``.

## Final exact-head gates

|Order|Command|Exit|Full log|
|---:|---|---:|---|
|1|`git diff --check origin/main...HEAD`|0|[gate-1-diff.txt](gate-1-diff.txt)|
|2|`npm run lint`|0|[gate-2-lint.txt](gate-2-lint.txt)|
|3|`npm run typecheck`|0|[gate-3-typecheck.txt](gate-3-typecheck.txt)|
|4|`npm run check:architecture`|0|[gate-4-architecture.txt](gate-4-architecture.txt)|
|5|`npm run test:architecture`|0|[gate-5-architecture-tests.txt](gate-5-architecture-tests.txt)|
|6|`npm test`|0|[gate-6-unit.txt](gate-6-unit.txt)|
|7|`npm run build`|0|[gate-7-build.txt](gate-7-build.txt)|
|8|`set CI=1&& npm run test:smoke`|0|[full-smoke.txt](full-smoke.txt)|

Unit: **3,698/3,698 in 176 files**. Full smoke: **469/469**, first run, duration **40.0m**. The smoke shell set `CI=1` before invoking the unmodified full script. No new skip, timeout or retry setting. Every log records command, complete output, UTC start/end, HEAD, tree and exit. [Machine-readable summary](gate-summary.json).

Machine readiness is recorded separately before gates and smoke: [gates environment](gates-environment.txt), [smoke environment](smoke-environment.txt), [accepted CPU windows](quiet-windows.ndjson), [keep-awake lifecycle](keep-awake-r4-output.txt). Both ports 4173/4174 were free before execution. CPU samples and top processes are retained. Gates ran in order; no parallel build/test/perf workload was started. Keep-awake released after the full suite. Retained Playwright artifacts are copied under `smoke-artifacts/` without transient `.playwright-artifacts-*` files.

## Finding → RED → fix → GREEN

| Item | RED/control at781cff8 | Change | GREEN/proof |
|---|---|---|---|
|R2-1 workshop after wages|`red-return-fixture-fixed.txt`: opening Gold1999/1000000controls pass;2000/2001quote1instead of0|CharacterLifeCity passes its actual session through InsideCity, PotionPanel and WorkshopPanel. The real Life panel requires that session; forecast calls payNpcWages, then allocator with opening city and buildItemWeekContext, and uses opening roster/equipment for capacity. Payroll simulation is unchanged.|All four rows pass exact quote, wages, completed/retained orders and input preservation. `green-round1.txt`, `full-unit.txt`. No-wage mutation yields2fail/2controls and sources restore byte-identically.|
|F8 Player unfurnished path|`red.txt`: five chosen-skill cases show five prepared zeros instead of no deltas|Empty furniture prepares an empty Player vector. Unfurnished training computes only the chosen clamped gain and skips assignments when already at cap. Furnished behavior stays in its existing loop.|All five skills checked at30and100 with exact setter counts, full skills and training report. Separate preparation and unchanged-write mutations detected.24record baseline proof and full unit pass.|
|R2-2 Comfort boundary|`red.txt` proves old5999/6000/6001inputs all paid; two failed setup attempts are retained in old HOLD|Correction31 exact control: canonical order, Maid, Cooking Tools in room-1, zero classes/bound/cohorts[0]; disable each non-estate building in place, including house-5.9999/10000/10001fresh imports; original two assertions retained, independent funding and receipt assertions added.|`c31-comfort-green.txt` exit0. Always-paid mutation exits1 on quote5/1vs2/1. Receipts captured in `c31-comfort-receipts.json`/`c31-receipt-audit-file-url.txt`.|
|R2-3 direct recipient guard|`red.txt`: remote Yard trainee's training getter read twice instead of once|Delete only the second guard after selecting an eligible own/shared row or Accountant Pen fallback.|Exact full amounts and one read pass. Reinserted-guard mutation detected/restored. Both fully furnished perf-fixture direct amount lists and End Weeks match781cff8.|

The generic city/roster forecast signature remains compatible for city-only callers; every actual Character Life WorkshopPanel receives the required full session. No alternative wage calculation or mutable projection was added. Command rules and dispatcher payroll order stay unchanged.

## Exact Comfort receipts

All amounts are milli Gold. Each row uses a fresh portable-codec import, full End Week dispatch, quote/report equality and unchanged input JSON. The earlier Hall is disabled house-5at canonical index34, Mansion index73, later Hall index74. Home upkeep still charges disabled NPC-bed buildings. Tax, goods/law income, farm Gold, training spend, luxury imports and theft are all asserted zero; crime event null.

| Opening | Wages | Operating | Earlier Hall paid | Gold at Mansion | Mansion due / paid | Later Hall paid | Closing | Comfort |
|---:|---:|---:|---:|---:|---|---:|---:|---|
|9999|2000|0|2000|5999|6000 /0|2000|3999|2 /1 unpaid|
|10000|2000|0|2000|6000|6000 /6000|0|0|5 /1 paid|
|10001|2000|0|2000|6001|6000 /6000|0|1|5 /1 paid|

`c31-receipt-audit.mjs` uses the provided control's three receipt-audit rows, without a threshold search, and asserts against actual aggregate household upkeep and closing inventory. The test also asserts those receipts. The initial audit loader used WindowsC:imports without a file URL; that tooling error was corrected once (`c31-receipt-audit-file-url.txt` exits0). Earlier Vitest runs did not expose console.info output; the separate audit retains the complete JSON rows. The setup GREEN and mutation success were already established before the artifact-loader correction.

## Candidate verification and unchanged behavior

`green-round1.txt`:15/15focused tests, exit0. `full-unit.txt`: **3698/3698 in176files**, exit0. `types.txt`: full typecheck exit0, Svelte0errors/0warnings. `lint.txt`: exit0. These candidate checks preceded the commit; their logs name781cff8and its committed tree with the working candidate. They are not relabeled final exact-head gates at3953943.

`c31-mutation.json` plus `mutation-results.json` document five detected probes: always-paid Comfort, Player preparation, unrelated/capped skill writes, repeated recipient guard, and omitted wage opening. Every source was restored byte-identically. No assertion/time limit/threshold was weakened. The focused Comfort commands report4nonselected cases skipped by the CLI filter; no source skip was added and they are not full-suite runs.

`proof-behavior.mjs` reads baseline changed modules from Git781cff8and compares to candidate modules. `proof-baseline.json` and `proof-working.json` have identical complete bytes, SHA256 `88deb9b97886ab64f921d9f9be3b308e9eace185ca5f253acfd2d7876faf29f6`:12unfurnished End Week state/report digest records across2seeds×2difficulties×3weeks,8complete picker models, two fully furnished fixture End Weeks and two full100-NPC direct furniture amount lists. Total24records. `behavior-equivalence.json` records the equality. Both new representative report/state-hash artifacts also equal round1's full bytes (`representative-equivalence.json`). No save field/cache, random draw, ruleset or upgrade changed.

## Scope and commit

`audit.py`/`scope-audit-current.json` verify11paths under the four items, all original assert lines retained and the round1test suffix after Comfort unchanged. The corrected Comfort setup and additional receipts are authorized by correction31. No existing expected value is replaced, and no catalog/golden/approved fixture change was made; all27frozen pins retain their raw hashes. `current.patch` and `committed.patch` preserve the complete source change, including the two new tests. `checkpoint.json` and `commit.txt` name the actual full subject and identity. Worktree clean at commit and runner start/end.

Historical setup failures remain in `red.txt`, `comfort-boundary-control.txt`, `comfort-boundary-valid-map.txt` and `HOLD.md`: first map reordering was codec-invalid; the second setup added an enabled level2Hospital, introducing2000ordinary operating upkeep beyond the exact control. Home upkeep for house-5applies even while disabled; changing its enabled flag does not remove that home charge. Correction31 replaced that setup with Astra's exact control. The initial R2-1 fixture generated a pending robbery before the return week; moving the test's purse funding after return yielded the valid2fail/2control-pass RED. No invalid setup output is claimed as behavioral proof.

## Performance — owner acceptance under correction 32

No new measurement was run after the release. The original raw samples, failed runner exits, pinned rule and fixtures remain unchanged in `perf/`, `pinned/`, `perf-run.txt`, `perf-comparison.txt` and `PERF-HOLD.md`.

|Difficulty|Paired median H−B, ms|Isolated median, ms|Disposition|
|---|---:|---:|---|
|Normal|−0.1725|0.0577|Accepted for R4 by owner|
|Easy|+0.6165|0.0732|Accepted for R4 by owner|

Original thresholds retain their bytes. Normal meets the original paired rule; Easy misses its original median and p95 comparisons; both isolated medians exceed 0.05 ms. These misses are recorded as an accepted R4 exception, not a passing measurement or a new threshold. R-026 stays open. Raw numeric replay previously verified 3,072 paired and 40,000 isolated samples without running the benchmark again; representative End Week artifacts remain byte-identical to round 1.

Binding correction 32, verbatim:

> ### Correction 32 (R4 fix round 2 perf HOLD, 2026-11-30)
>
> Owner (Tân), verbatim: "Chấp nhận, đi tiếp". Fix round 2 (corrections 30 and 31) is committed locally at `39539437c15fece178b8a20032e6c0cb56d0df97` (tree `f82129b478cffad56f2657a56937f4ca8ce68f07`; 3,698 unit in 176 files; the Comfort test reproduces Astra's 9,999 / 10,000 / 10,001 milli boundary and fails under an always-paid probe). The re-run (`delivery/fix-r2/PERF-HOLD.md`, SHA-256 `4d97792ed14af492acfc78bd441a3babb2c9d0bb6131241b88ca66606cad73b7`) gave, against `3c956f7`: Normal paired median −0.1725 ms and isolated `runMansionWeek` median 0.0577 ms (both at or below the correction 29 values); Easy paired median +0.6165 ms and isolated 0.0732 ms (above the correction 29 values +0.4425 / 0.0655 ms; under the correction 8 rule Easy misses its median and p95 comparisons). The End Week changes in this round (F8 Player path, R2-3 repeated guard) only remove work; the two difficulties moved in opposite directions.
>
> 1. The owner accepts these measured values for R4. No threshold changes; R-026 records them, notes that the "at or below the last accepted values" rule of corrections 28 and 30 is tighter than the measured run-to-run noise, and stays open for the perf WP.
> 2. R4 proceeds at `3953943`: quiet-machine gates 1–7 and `CI=1` full smoke at the exact head, bundle JS/CSS gzip against `3c956f7`, regular push of `feat/mansion-furniture`, no PR. Then Claude Tester and Astra round 3. Fix rounds under AGENTS.md §4 are used up: an Astra round 3 FAIL is a HOLD for the owner.

## Bundle against main 3c956f7

Fresh exact-head gate 7 build; default `node:zlib gzipSync` with the same installed build tools for both sources. Source/base asset hashes, Node/zlib versions, raw bytes and gzip bytes are in [bundle comparison](bundle-main-head.json) and its [full output](bundle-comparison.txt).

|Build|JS gzip bytes|CSS gzip bytes|Total gzip bytes|
|---|---:|---:|---:|
|Main `3c956f7`|190067|8365|198432|
|HEAD `3953943`|197278|8513|205791|
|Delta|+7211|+148|+7359|

The 200,000-byte budget is unchanged. Correction 25 accepts R4's overshoot only; R-033 remains open. No unrelated panel shrinking or code splitting was done.

## Push and handoff

Regular fast-forward push completed from `781cff895bc0b5aa82571a995e1e41963fc372bb` to `39539437c15fece178b8a20032e6c0cb56d0df97`. The remote branch was independently verified with `git ls-remote`. See [push log](push.txt) and [remote verification](remote-verification.json).

No PR was opened and nothing was merged. Claude Tester and Astra round 3 are the next independent checks under correction 32. Any gate/smoke failure would have caused immediate HOLD; none occurred. Fix rounds under AGENTS.md §4 are exhausted; a later Astra FAIL requires the owner.

Both manifests are current: `SHA256SUMS.txt` covers final evidence and raw artifacts; parent `SHA256SUMS.txt` covers the complete fix-r2 packet including that nested manifest. Text evidence is strict UTF-8, with exact Vietnamese quotes verified. [UTF-8 audit](utf8-audit.json). No source/catalog/golden/fixture/approved expectation changed in this final turn; the four fixes' scope audit preserves all 27 frozen pins. Later G5 evidence publication on the Orchestrator's docs branch remains governed by AGENTS.md §6; no PR or G5 request is made here.

Assigned worktree and existing main checkout retained for review and owner disposition. No new environment, clone, dependency install or cleanup; 0 bytes reclaimed. A queued message never releases a HOLD.
