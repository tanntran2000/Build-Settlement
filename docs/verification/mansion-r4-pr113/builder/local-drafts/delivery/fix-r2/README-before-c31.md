# Mansion R4 — Astra round2 WIP HOLD packet

**Current status: HOLD, unfinished.** See [HOLD and owner options](HOLD.md). Owner Tân's current authorization, verbatim: **“Sửa cả 4”**. Fix round2 of2 under AGENTS.md §4. No product change or commit has been made; the Comfort case still fails after two setup-fix attempts, so work stopped immediately.

Base/HEAD `781cff895bc0b5aa82571a995e1e41963fc372bb`, committed tree `ec67509af2477b8109bfdc4621877559249e2e76`, branch `feat/mansion-furniture`. `WIP-inventory.json`, `existing-test-wip.patch` and `wip/` preserve the three changed test files with hashes. The HEAD tree is not a WIP tree. No existing assertion is deleted or loosened, no existing expected value is replaced, and no catalog/golden/approved pin changes. All27frozen pins remain unchanged (`scope-audit.json`).

Binding plan `../../binding-plan-09b1d81.md`, SHA256 `93e6a8011033b3874ff8f2f954c988ca24c7dac4dfc6a14d7b4c053568937c12`; review `../../astra-review/astra-round2.md`, SHA256 `ffa0d1a33be962990c82f1c835970d0343a52e46c7fe1b2648a432c2b836f77d`. Both were read and hash-verified before work. Builder: Codex, gpt-6.1-sol xhigh;2026-11-30 UTC.

## Finding → RED → fix → GREEN

| Item | Recorded RED/control | Implementation/GREEN |
|---|---|---|
|R2-1 post-wage workshop|`red-return-fixture-fixed.txt`: four opening balances via real training/return and codec;1,999/1,000,000controls pass,2,000/2,001quote1instead of0.|Pending; no product edit.|
|F8 Player skip|`red.txt`: all five chosen-skill cases fail on five prepared zeros versus empty deltas; setter/report assertions are present for30and100.|Pending; no behavior proof or mutation yet.|
|R2-2 real Comfort boundary|`red.txt` proves old inputs all paid. `comfort-boundary-control.txt` rejects reordered map. `comfort-boundary-valid-map.txt` passes codec but all rows unpaid; second setup fix fails.|HOLD; no further attempt. Assertions remain exact and unchanged.|
|R2-3 duplicate reader guard|`red.txt`: training getter is read2times instead of1; full expected amounts asserted.|Pending; no guard removal or proof yet.|

Every command log includes UTC start/end, command, exit, HEAD and committed tree. Filtered Comfort diagnostics have4nonselected tests reported as skipped by Vitest; no source skip was added and no full-suite PASS is claimed. The initial combined RED was11failed/4passed, with two R2-1 controls blocked by a newly generated robbery notice. The fixture was then corrected before the valid R2-1 RED/control table. The complete history remains in the logs.

## Anti-loop failure

The final Comfort fixture imports successfully. At9,999/10,000/10,001milli Gold, the existing quote agrees with dispatch, but dispatch returns2/1unpaid in every case. The independent new assertion requires `[[false,2,1],[true,5,1],[true,5,1]]`; actual is `[[false,2,1],[false,2,1],[false,2,1]]`. Both original assertions compare quote versus report and preserve input bytes; neither was altered. This case has not reached GREEN. The first setup-fix attempt's map order was invalid under the portable codec; the second restored order but still missed the required transition. No further test, replay or source fix followed HOLD.

Only the Markdown Astra reports are available in the review folder; the independently passing Comfort fixture's executable source is absent. No causal account of the second fixture's funding is claimed. HOLD.md offers a bounded setup-diagnosis/fix round as the recommendation, with existing assertions/rules/timeouts intact.

## Pending delivery

No new perf, final gate suite, full smoke or bundle build. No commit, push, PR or merge. No values or thresholds retuned. Prior accepted measurements at781cff8's source tree remain historical: paired+1.1536/+0.4425ms and isolated0.0617/0.0655ms; bundle205659gzip bytes. Correction30's required new perf and all subsequent work remain pending.

This packet's SHA256SUMS.txt covers every file except itself. UTF-8, exact Vietnamese owner quote, — and → are checked by `seal.py`. The old round1packet and manifest are retained unchanged; this nested sibling packet records the current WIP and HOLD separately. Assigned worktree and existing main checkout retained for owner disposition; no environment creation/install/server/cleanup,0bytes reclaimed. Any eventual G5 packet still needs the Orchestrator's docs-branch publication under AGENTS6.
