# Mansion R4 — PR #113 CI smoke race, correction 37

**Status: DELIVERED.** Tested HEAD `4f0c3935e365ab8d3f4ab607bb9719e170807fc7`, tree `70adfdb9233a7a4ea8381561082d9aed982a8306`, parent `0163ec5840a641beeeb32b4529195204845ef83f`, branch `feat/mansion-furniture`; subject `test(mansion): wait for the local save before reload`. Builder Codex gpt-6.1-sol xhigh. UTC logs, 2026-12-01. Worktree clean. PR [#113](https://github.com/tanntran2000/Build-Settlement/pull/113) is not edited or merged.

Owner (Tân), verbatim: **“Tải artifact trước”**, then **“Duyệt sửa 1 dòng”**. Infrastructure release: **“Chạy lại khi máy rảnh”**. [Release scope and unchanged quiet rule](rerun/release.json). Binding plan `C:/Users/Admin/.t3/local-drafts/mansion-r4/binding-plan-7ac90cf.md`, SHA-256 `ce63b7ce882b3160d52f220f4f12b8385ff2d41cc3cf47909cea327c99956d48`.

## Artifact → cause → one-line change

Required quality-gate run 46563989393 at 0163ec5 reported 467/469 smoke. The two furniture cases (1280/1600) timed out at Continue after reload. Builder inspected the Orchestrator's downloaded playwright-failure artifact before editing and copied both raw error contexts and trace.zip files under ci-artifact/. The contexts show Continue disabled and No local checkpoint. [Source/copy hashes](ci-artifact-inventory.json), [trace action attribution](trace-attribution.json).

The 1280 trace reload starts **2.707 ms** after the Save click returns; 1600 starts **2.288 ms** later. saveLocally awaits saveLocalCharacterLife before setting the completion status (TileManagement.svelte:229–236); character-life.spec.ts:281 already waits for the same exact status. The test raced asynchronous persistence. No product change is required.

Exactly one line was inserted after Save locally and before reload:

```ts
await expect(page.getByRole('region', { name: 'Planning checkpoints', exact: true }).getByRole('status')).toHaveText('Saved in this browser.');
```

[Exact committed diff](one-line.patch), [byte-preservation ledger](one-line-change.json), [commit output](commit.txt), [checkpoint](checkpoint.json). Removing this inserted line restores the original file bytes. No other test, product, timeout, retry, skip, catalog, fixture, ruleset or save change.

## Single-spec and exact-head gates

[Single-spec log](single-spec.txt): `CI=1 npm run test:smoke -- tests/e2e/mansion-furniture.spec.ts`, project-equivalent full spec with the standard regression prebuild, **10/10 pass**, exit 0, including real keyboard paths and reload/Continue at both 1280/1600. It ran before commit at parent HEAD with this one candidate line; its header is retained and is not relabeled exact-head. [Retained artifacts](single-spec-artifacts/).

|Order|Command|Exit|Full output|
|---:|---|---:|---|
|1|`git diff --check origin/main...HEAD`|0|[gate-1-diff.txt](rerun/gate-1-diff.txt)|
|2|`npm run lint`|0|[gate-2-lint.txt](rerun/gate-2-lint.txt)|
|3|`npm run typecheck`|0|[gate-3-typecheck.txt](rerun/gate-3-typecheck.txt)|
|4|`npm run check:architecture`|0|[gate-4-architecture.txt](rerun/gate-4-architecture.txt)|
|5|`npm run test:architecture`|0|[gate-5-architecture-tests.txt](rerun/gate-5-architecture-tests.txt)|
|6|`npm test`|0|[gate-6-unit.txt](rerun/gate-6-unit.txt)|
|7|`npm run build`|0|[gate-7-build.txt](rerun/gate-7-build.txt)|
|8|`set CI=1&& npm run test:smoke`|0|[full-smoke.txt](rerun/full-smoke.txt)|

**Exact-head unit: 3,701/3,701 in 177 files. Full CI=1 smoke: 469/469, first run, 48.4m.** No new timeout, skip, worker or retry setting. Every gate/smoke log records command, complete output, UTC start/end, HEAD/tree and exit. [Summary](rerun/gate-summary.json).

[Gates readiness](rerun/gates-environment.txt), [smoke readiness](rerun/smoke-environment.txt), [CPU windows](rerun/quiet-windows.ndjson) and [keep-awake lifecycle](rerun/keep-awake-r4-output.txt) retain CPU samples, top processes and ports 4173/4174 free before execution. Keep-awake released after completion. Readiness records were taken at five-minute intervals under the same mean <=10% / max <=15% five-sample rule, with both ports free. The cumulative waiting budget was 60 minutes across gate/smoke readiness; validation runtime is not waiting time. No parallel build/test/perf workload was started. Retained full-suite artifacts are under rerun/smoke-artifacts/; transient .playwright-artifacts-* files are excluded.

## Unchanged bundle and push

The exact quiet records used to start validation were:

|Phase|Record start UTC|CPU mean|CPU max|Ports 4173/4174|Full record|
|---|---|---:|---:|---|---|
|gates|2026-12-01T06:32:19.6259107Z|7.250821%|13.478679%|Free|[gates-record-03.txt](rerun/gates-record-03.txt)|
|smoke|2026-12-01T06:57:13.4194457Z|6.394042%|8.817498%|Free|[smoke-record-05.txt](rerun/smoke-record-05.txt)|

Gate 7's fresh production build differs from the prior 0163ec5 ledger only in the embedded short Git SHA (7 to 8 characters): JS **197294** gzip bytes, CSS **8513**, total **205807**. CSS is byte-identical. Normalizing the single current JS build-SHA literal to the old literal reproduces the retained prior JS SHA-256 exactly; raw JS grows 1 byte and gzip grows 2 bytes. No application payload or product source changed. [Fresh ledger](rerun/bundle-main-head.json), [unchanged comparison](rerun/bundle-unchanged.json). R-033 and the unchanged 200,000-byte budget retain the prior R4 acceptance; no bundle work. No perf rerun; R-026 unchanged.

Regular fast-forward push completed from `0163ec5840a641beeeb32b4529195204845ef83f` to `4f0c3935e365ab8d3f4ab607bb9719e170807fc7`. Remote independently verified. [Push output](rerun/push.txt), [remote verification](rerun/remote-verification.json).

The push triggers PR #113's required CI. This packet records completed local results; it does not claim the new required CI or independent review has passed. PR title/body/settings/reviews and merge are untouched. Claude Tester and Astra round 5 remain the next independent checks under correction 37.

The metadata helper initially compared Windows backslashes with Git POSIX paths after the successful commit; it stopped before generating the gate helpers. Direct git show/numstat independently confirmed exactly one added line. Only evidence path handling was normalized; no spec, commit or gate was retried. [Bookkeeping record](metadata-path-normalization.json). All accepted test/gate runs above have their actual outputs and exits.

Root SHA256SUMS.txt covers this full packet including nested rerun/SHA256SUMS.txt and prior final/SHA256SUMS.txt. Current manifests use LF; text evidence is UTF-8 with exact owner quotes. Source CI zip/context hashes are preserved. The earlier infrastructure HOLD run remains unchanged under final/; before-rerun archives preserve its README/status/manifests. This rerun uses the same head, with no source, test, config, timeout, retry or commit change. Assigned worktree and existing main checkout retained for review; no new environment, install or cleanup, zero bytes reclaimed. Any new CI/review failure requires owner HOLD; a queued message never releases it.

## Correction 37, verbatim

> ### Correction 37 (R4 PR #113 required CI smoke failure, 2026-12-01)
>
> Owner (Tân), verbatim: "Tải artifact trước", then "Duyệt sửa 1 dòng". PR #113 at `0163ec5` (Astra round 4 PASS, Claude Tester and Builder gates 1–7 and `CI=1` smoke 469/469 on Windows) failed the required `quality-gate` (run 46563989393): smoke 467/469; `tests/e2e/mansion-furniture.spec.ts:14` failed at 1280 and 1600 because, after "Save locally", the test reloads at line 56 and "Continue" stays disabled. The CI artifact `playwright-failure` shows "No local checkpoint" after the reload, and the trace starts the reload 2.7 ms after the Save click returns. `saveLocally` (`packages/ui/src/TileManagement.svelte:229–236`) awaits the asynchronous local save before showing "Saved in this browser.", so the test raced the save; the product is unchanged and correct. Other specs wait for that status before reloading (`tests/e2e/character-life.spec.ts:281`).
>
> 1. Insert exactly one line in `tests/e2e/mansion-furniture.spec.ts`, after the "Save locally" click and before `page.reload()` (lines 55–56): `await expect(page.getByRole('region', { name: 'Planning checkpoints', exact: true }).getByRole('status')).toHaveText('Saved in this browser.');`. If that line must split the existing statement line 56 to sit between the click and the reload, keep every other token as it is. No product, timeout, retry or other test change.
> 2. Commit as `test(mansion): wait for the local save before reload`, then quiet-machine gates 1–7 and the full `CI=1` smoke at the new exact head, bundle unchanged, regular push (fast-forward from `0163ec5`). The PR's required CI re-runs on the push.
> 3. Then Claude Tester at the new head and Astra round 5 limited to this diff. Any setup, gate, smoke, CI or review failure is a HOLD for the owner; no further attempt.
