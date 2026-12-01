from pathlib import Path
p=Path(__file__).parent
p.joinpath('README.md').write_text('''# Mansion R4 — review fix round2, performance HOLD

**Current status: HOLD under correction30 perf maxima.** Local checkpoint `39539437c15fece178b8a20032e6c0cb56d0df97`, tree `f82129b478cffad56f2657a56937f4ca8ce68f07`; parent/base `781cff895bc0b5aa82571a995e1e41963fc372bb`, tree `ec67509af2477b8109bfdc4621877559249e2e76`. Branch `feat/mansion-furniture`, clean. Full subject verified: `fix(mansion): resolve R4 round-two review findings`. Not pushed; no PR or merge. See [current HOLD and owner options](PERF-HOLD.md).

Owner Tân, verbatim: **“Sửa cả 4”** (correction30) and **“Cho sửa thêm”** (correction31). Latest plan `../../binding-plan-6dde375.md`, SHA256 `7298d6ac399b8e86ad87b16a1ee926240c098b9fa4b258ca6dc8ca47de174df0`; correction30 plan `../../binding-plan-09b1d81.md`, SHA256 `93e6a8011033b3874ff8f2f954c988ca24c7dac4dfc6a14d7b4c053568937c12`. Review `../../astra-review/astra-round2.md`, SHA256 `ffa0d1a33be962990c82f1c835970d0343a52e46c7fe1b2648a432c2b836f77d`; exact control `../../astra-review/astra-round2-comfort-control.md`, SHA256 `3edd7823626183b721330ad4412eb80b2c03d75b53ca9c2bfb9e118420f6f09b`. Inputs read and hashes verified. Builder: Codex, gpt-6.1-sol xhigh;2026-11-30 UTC.

The old setup HOLD in `HOLD.md` (SHA256 `8ece4585aa79df7f2238104907e9af1534760f5741866efc127a6da70d80112e`) retains its original bytes. Correction31 released it for one bounded round. That round succeeded with the exact Astra fixture and diagnostic always-paid mutation. The current blocker is the later Easy performance measurement, not the Comfort setup. No source/test edit or benchmark rerun followed the current HOLD.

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

## Performance — current HOLD

One unchanged pinned run against3c956f7at3953943. Full input hashes/rule/maxima predeclared in `perf-predeclared.json`; raw samples and all precision under `perf/`. Runner/rule/fixtures copied exactly under `pinned/`. No sample discarded, no rerun after miss. Runner exit1 and correction30 comparison exit1 remain in `perf-run.txt`/`perf-comparison.txt`.

| Difficulty | Paired median H−B / maximum ms | Isolated median / maximum ms | Correction30 |
|---|---|---|---|
|Normal|−0.1725 /+1.1536|0.0577 /0.0617|Within accepted maxima|
|Easy|**+0.6165 /+0.4425**|**0.0732 /0.0655**|**HOLD**|

Normal passes the original correction8paired comparisons. Easy misses pooled and block median and p95 comparisons; full table in `PERF-HOLD.md`. Both isolated medians still exceed the unchanged original0.05ms limit. These are not relabeled PASS. `raw-verification.txt` exits0 and replays3072paired and40000isolated samples without executing a benchmark. No causal timing explanation is claimed. R-026 stays open.

Before measurement, accepted CPU mean4.277293percent/max5.963078; the earlier high-spike window was rejected. CPU/top processes,4173/4174free and keep-awake captured in `perf-environment.txt` and `quiet-windows.ndjson`. No other build/test was started during measurement. Keep-awake released after HOLD.

## Pending delivery and preserved history

Final exact-head gates1–7, full CI=1smoke, new bundle and push remain pending. No new browser or bundle build in this round. Historical781cff8bundle:197146JS+8513CSS=205659gzip bytes vs main198432; not relabeled3953943. R-033 and the unchanged200000-byte budget remain. No PR or merge. Remote remains781cff8;3953943is a local unpushed checkpoint.

`README-before-c31.md`, `DELIVERY-before-c31.json`, original `WIP-inventory.json`, `scope-audit.json`, `wip/`, original `seal.py` and `HOLD.md` describe the earlier setup HOLD. Current state is this README, `PERF-HOLD.md`, `DELIVERY.json`, `checkpoint.json` and `status.json`. This packet has its own current SHA256SUMS.txt and strict UTF-8 verification; parent/round1packets retain their history. Later G5 evidence still needs the Orchestrator's docs-branch publication under AGENTS6.

Assigned worktree and existing main checkout retained for owner disposition; no new worktree/clone/install/server/cleanup;0bytes reclaimed. A queued message never releases HOLD.
''',encoding='utf-8',newline='\n')
