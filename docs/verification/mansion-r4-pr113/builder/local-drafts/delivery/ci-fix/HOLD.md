# Mansion R4 CI fix — HOLD before full smoke

## 1. Owner decision required

**Recommendation A:** pause or wait for outside workloads, then release one operational validation round at the unchanged local head 4f0c3935e365ab8d3f4ab607bb9719e170807fc7: fresh quiet-machine record, gates 1–7 and full CI=1 smoke, then regular push if all pass. No source/test edit, new timeout, retry or perf run. Preserve the completed logs below.

**B:** keep Builder HOLD and have the Orchestrator/Tester take over the remaining quiet-machine validation.

No option has been applied. Correction 37 requires HOLD on setup/gate/smoke/CI/review failure with no further attempt. The runner stopped when no quiet resource window was available before full smoke. No smoke case ran, and no repeat validation or push followed. A queued message never releases HOLD.

## Identity and authorization

Owner (Tân), verbatim: “Tải artifact trước”, then “Duyệt sửa 1 dòng”. Binding plan SHA-256 ce63b7ce882b3160d52f220f4f12b8385ff2d41cc3cf47909cea327c99956d48, verified before editing.

Local HEAD 4f0c3935e365ab8d3f4ab607bb9719e170807fc7; tree 70adfdb9233a7a4ea8381561082d9aed982a8306; parent 0163ec5840a641beeeb32b4529195204845ef83f. Clean branch feat/mansion-furniture. Subject: test(mansion): wait for the local save before reload. The commit contains exactly one added line in tests/e2e/mansion-furniture.spec.ts and no deletion. No product, other test, timeout, retry or skip changed.

## Artifact-first diagnosis and completed checks

Both supplied CI error contexts and raw trace.zip files were inspected and copied before editing. They show Continue disabled and No local checkpoint. Reload starts 2.707 ms after Save click completion at 1280 and 2.288 ms at 1600. saveLocally awaits persistence before its exact success status. The approved assertion waits for that status before reload. Raw copies/hashes and action timing are retained in ci-artifact/, ci-artifact-inventory.json and trace-attribution.json.

Single spec: 10/10 pass, exit 0, both widths, including reload/Continue (single-spec.txt). This ran before commit at the parent committed identity with the one-line candidate; the header is not relabeled final HEAD.

At the new exact head, gates 1–7 all exit 0. Gate 6 has 3,701/3,701 unit tests in 177 files. Gate logs retain full command, output, UTC start/end, HEAD/tree and exit.

## Quiet-machine stop

The initial gates readiness check accepted a quiet window. After build, none of the 12 recorded full-smoke readiness windows met the unchanged operational quiet criteria. The last window, 2026-12-01T03:55:46.3990581Z, has CPU mean 50.635303231916716%, max 62.005166453721912%.

Runner state: HOLD-infrastructure, exit 1, message “Quiet resource window unavailable; no acceptance threshold changed.” See final/status.json, final/infrastructure-error.txt and final/quiet-windows.ndjson. No full-smoke command was launched and no full-smoke.txt exists. No repeated quiet-machine run followed the HOLD. Keep-awake released at 03:55:50Z. Ports/top-process evidence before gates/smoke and a post-HOLD CPU/top-process snapshot are retained.

## Bundle attribution — no application change

Fresh build: JS 197,294 gzip bytes, CSS 8,513, total 205,807. Prior 0163ec5: JS 197,292, CSS 8,513, total 205,805.

The sole JS difference is embedded __BUILD_SHA__: old literal 0163ec5 (7 characters), current 4f0c3935 (8). It occurs once. Replacing just this current literal with the old one makes the entire JS SHA-256 exactly match the prior retained digest:
795371421ac46d386a3683ec21460178d988d228179494b446595e5566dbec0d.
CSS is byte-identical. Thus raw JS grows 1 byte and gzip grows 2 bytes only because of build identification. No build configuration or payload change is proposed. Read-only proof: final/bundle-sha-attribution.json; fresh ledger: final/bundle-main-head.json. No rebuild or perf rerun was used for this attribution. The 200,000-byte budget and R-033 acceptance remain unchanged.

## Preserved state

Remote remains 0163ec5840a641beeeb32b4529195204845ef83f. Local commit is unpushed. PR #113 was not edited, merged or otherwise modified. No new CI run is claimed. All 27 frozen pins remain byte-identical.

A metadata helper compared a Windows path with a Git POSIX path after the successful commit. Direct Git diff/numstat confirmed the exact one-line change, and only evidence path handling was corrected; no spec/commit/gate was retried. A preliminary bundle equality check exposed the build-SHA byte difference; the read-only normalization above fully attributes it. Both are documented as bookkeeping, not passing test evidence.

Current root/final LF manifests cover all evidence, raw CI artifacts, single-spec artifacts, logs and nested manifest. Worktree retained for review; no new environment, dependency install or cleanup, zero bytes reclaimed.
