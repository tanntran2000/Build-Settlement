# Mansion R4 — correction 37 CI test race fix, operational HOLD

**HOLD before full smoke:** one-line fix committed, single spec 10/10 and gates 1–7 pass. The machine never reached an accepted quiet window after build, so the runner stopped and full smoke was not started. No push, PR edit or merge.

Owner (Tân), verbatim: **“Tải artifact trước”**, then **“Duyệt sửa 1 dòng”**.

HEAD `4f0c3935e365ab8d3f4ab607bb9719e170807fc7`; tree `70adfdb9233a7a4ea8381561082d9aed982a8306`; parent `0163ec5840a641beeeb32b4529195204845ef83f`; branch feat/mansion-furniture, clean. Subject: `test(mansion): wait for the local save before reload`.

[HOLD — numbered owner options](HOLD.md), [checkpoint](checkpoint.json), [exact one-line diff](one-line.patch), [original-byte ledger](one-line-change.json), [commit log](commit.txt).

## Artifact → cause → change → completed verification

PR #113 required quality-gate run 46563989393 at 0163ec5 had smoke 467/469; the two failing furniture cases were at 1280/1600. Builder read the Orchestrator's downloaded artifact before editing and preserved both trace.zip/error-context.md pairs. [Copy inventory and SHA-256](ci-artifact-inventory.json), [timing attribution](trace-attribution.json). Continue is disabled with No local checkpoint. Reload begins 2.707 ms / 2.288 ms after Save click completion. The product awaits asynchronous persistence before showing Saved in this browser.; the test lacked that wait.

Only this line was inserted after Save locally and before reload:
```ts
await expect(page.getByRole('region', { name: 'Planning checkpoints', exact: true }).getByRole('status')).toHaveText('Saved in this browser.');
```

Removing it restores the original spec bytes. No product, other test, timeout, retry, skip, catalog, ruleset or save change.

[Single-spec output](single-spec.txt): **10/10 pass**, exit 0, with real keyboard paths at 1280/1600 and the two reload/Continue cases. Standard command: `CI=1 npm run test:smoke -- tests/e2e/mansion-furniture.spec.ts`, including normal regression prebuild. It ran before commit at parent HEAD with candidate edits. [Retained single-spec artifacts](single-spec-artifacts/).

|Exact-head gate|Exit|Complete output|
|---|---:|---|
|1 — git diff --check origin/main...HEAD|0|[Log](final/gate-1-diff.txt)|
|2 — npm run lint|0|[Log](final/gate-2-lint.txt)|
|3 — npm run typecheck|0|[Log](final/gate-3-typecheck.txt)|
|4 — npm run check:architecture|0|[Log](final/gate-4-architecture.txt)|
|5 — npm run test:architecture|0|[Log](final/gate-5-architecture-tests.txt)|
|6 — npm test|0|[Log](final/gate-6-unit.txt) — 3,701/3,701 in 177 files|
|7 — npm run build|0|[Log](final/gate-7-build.txt)|
|Full CI=1 smoke|Not started — HOLD|[Readiness failure](final/infrastructure-error.txt)|

Every gate log records command, full output, UTC, HEAD/tree and exit. [Summary/status](final/gate-summary.json). No perf rerun.

## Readiness HOLD and bundle bytes

All 12 full-smoke readiness windows failed the unchanged quiet criteria. Last CPU mean **50.6353%**, max **62.0052%**. [CPU windows](final/quiet-windows.ndjson), [gates environment](final/gates-environment.txt), [smoke preflight environment](final/smoke-environment.txt), [post-HOLD CPU/top processes](final/hold-environment.txt). Ports 4173/4174 were free at the preflights. [Keep-awake](final/keep-awake-r4-output.txt) was released after HOLD. Full-smoke command was never launched; there is no full-smoke.txt. No validation rerun, push or PR action followed.

Fresh build: **197,294 JS + 8,513 CSS = 205,807 gzip bytes**. Prior parent: **197,292 + 8,513 = 205,805**. Only embedded short Git SHA changes, from 7-character 0163ec5 to 8-character 4f0c3935. Normalizing that single literal reproduces the prior complete JS SHA-256 exactly; CSS matches raw bytes. [Proof and old/new values](final/bundle-sha-attribution.json), [fresh ledger](final/bundle-main-head.json). No application payload change; raw JS +1 byte / gzip +2 bytes of build identification. Budget and R-033 remain unchanged.

The Windows/POSIX path comparison stop was evidence bookkeeping after a successful one-line commit; [journal](metadata-path-normalization.json) documents it. No spec/commit/gate retry occurred. The initial strict bundle-equality assumption was corrected by the read-only full-hash attribution above. No result is relabeled as a passing full smoke.

[Status](status.json) retains 27 unchanged frozen pins. Current LF SHA256SUMS.txt covers all records including final/SHA256SUMS.txt and raw CI zip/context files. Strict UTF-8/exact owner quotes verified. Local clean commit retained, remote still parent 0163ec5, no PR edit/merge. No new worktree/clone/install/cleanup; zero bytes reclaimed.

## Correction 37, verbatim

> ### Correction 37 (R4 PR #113 required CI smoke failure, 2026-12-01)
>
> Owner (Tân), verbatim: "Tải artifact trước", then "Duyệt sửa 1 dòng". PR #113 at `0163ec5` (Astra round 4 PASS, Claude Tester and Builder gates 1–7 and `CI=1` smoke 469/469 on Windows) failed the required `quality-gate` (run 46563989393): smoke 467/469; `tests/e2e/mansion-furniture.spec.ts:14` failed at 1280 and 1600 because, after "Save locally", the test reloads at line 56 and "Continue" stays disabled. The CI artifact `playwright-failure` shows "No local checkpoint" after the reload, and the trace starts the reload 2.7 ms after the Save click returns. `saveLocally` (`packages/ui/src/TileManagement.svelte:229–236`) awaits the asynchronous local save before showing "Saved in this browser.", so the test raced the save; the product is unchanged and correct. Other specs wait for that status before reloading (`tests/e2e/character-life.spec.ts:281`).
>
> 1. Insert exactly one line in `tests/e2e/mansion-furniture.spec.ts`, after the "Save locally" click and before `page.reload()` (lines 55–56): `await expect(page.getByRole('region', { name: 'Planning checkpoints', exact: true }).getByRole('status')).toHaveText('Saved in this browser.');`. If that line must split the existing statement line 56 to sit between the click and the reload, keep every other token as it is. No product, timeout, retry or other test change.
> 2. Commit as `test(mansion): wait for the local save before reload`, then quiet-machine gates 1–7 and the full `CI=1` smoke at the new exact head, bundle unchanged, regular push (fast-forward from `0163ec5`). The PR's required CI re-runs on the push.
> 3. Then Claude Tester at the new head and Astra round 5 limited to this diff. Any setup, gate, smoke, CI or review failure is a HOLD for the owner; no further attempt.
