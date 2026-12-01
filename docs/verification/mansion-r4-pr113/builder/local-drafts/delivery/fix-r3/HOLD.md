# Mansion R4 R3-1 — HOLD at gate 3 after correction 35

## 1. Owner decision required

**Recommendation A:** authorize exactly one guard line in the existing six-scenario parity test at packages/ui/src/__tests__/crafting-view.test.ts:299. The unapplied exact delta is R3-1-typecheck-guard-proposal.json:

```diff
 const before = JSON.stringify(s), forecast = view.workshopForecast(s.city, s.npcs, tileId);
+if (!forecast) throw Error('Parity fixture did not produce a forecast');
```

Keep every existing assertion, expected value, fixture input and product byte unchanged. This adds one existing UI test file outside the approved three-path R3-1 diff; owner authorization is required. If approved, rerun the required checks on the updated committed head, retaining this failed run. No perf rerun, timeout, skip, retry, threshold or tuning change.

**B:** retain HOLD and request an independently reviewed alternative to the optional forecast contract before any edit.

No proposal is applied. Correction 35 item 3 keeps correction 34 item 3 binding: any further setup/product/gate/smoke failure is HOLD with no further attempt. Builder stopped at gate 3 and has made no fix or rerun. A queued message never releases HOLD.

## Stopped identity

HEAD e0271d9fd63ce0b7963c3870bf2892fa8b20183b; tree 39dc4d3311dcbcb6e267ca401408dd96446058d8; parent 39539437c15fece178b8a20032e6c0cb56d0df97. Branch feat/mansion-furniture, clean. Subject: fix(mansion): keep the Workshop panel usable when its forecast is unavailable. Local commit exists; it is not pushed. No PR or merge.

Owner (Tân), verbatim: “Sửa thêm 1 vòng”, “Duyệt sửa test”, “Duyệt 1 dòng”. Binding correction 35 plan SHA-256 0c93a0baf6dabfffb87f56e64f1b329c748b3c338cac4daba9d47fbd0fa4692b and proposal SHA-256 513a9124d6239b7570bdad207a2b43519fac5e260d6c051113926cd3bfaf7774 were verified. Only that one approved message substitution was applied this turn. No additional test/product edit followed.

## Completed proof

- Qualified RED at 3953943: two controls pass; row 2 throws the payroll safe-arithmetic error during real WorkshopPanel rendering (red-c34.txt).
- GREEN: all 3/3 pass, exit 0 (green-c35.txt). Row 2 passes its exact unavailable text/reason, full atomic EXECUTION_ERROR value, Silver order, three enabled buttons and original-input JSON comparison.
- Mutation: replacing the unavailable catch with re-throw fails row 2, controls pass; source restored byte-identically (mutation-rethrow.txt, mutation-result.json).
- Full unit candidate before commit: 3,701/3,701 in 177 files, exit 0 (full-unit-candidate.txt). This log records the parent committed head with candidate edits; it is not relabeled as an exact-head gate.
- Correct subject, exact three-path diff and all 27 frozen pins verified. No existing tracked test changed, no core/simulation change.

## Exact-head gate failure

Gate 1 git diff --check origin/main...HEAD exits 0. Gate 2 npm run lint exits 0. Gate 3 npm run typecheck exits 1. Full output, command, UTC, HEAD/tree and exit are in final/gate-3-typecheck.txt.

Core, simulation, persistence and content typechecks complete before the UI check. svelte-check reports two errors and no warnings in one existing test file:
```text
packages/ui/src/__tests__/crafting-view.test.ts:304:98
Error: 'forecast' is possibly 'undefined'.
packages/ui/src/__tests__/crafting-view.test.ts:305:74
Error: 'forecast' is possibly 'undefined'.
```

workshopForecast now truthfully returns an unavailable result when projection fails. The existing parity test reads forecast.capacity twice without first narrowing that optional result. All six runtime scenarios passed the full unit run, but typecheck requires an explicit availability check. Proposal A guards the expected available fixture result; no assertion or expected value is removed, loosened or replaced.

Gates 4–7, exact-head unit gate, build, full smoke and fresh bundle were not run after HOLD. No push. No perf run. No claim of a passing final gate set.

## Machine record and evidence

Ports 4173/4174 free, top processes and CPU recorded in final/gates-environment.txt. Accepted quiet CPU mean 2.4915986579572946%, max 4.4038160145252743%. Keep-awake enabled at 2026-12-01T00:40:40Z, released at 00:42:40Z after HOLD. No parallel build/test/perf workload was started.

Current state: README.md, status.json, DELIVERY.json, checkpoint.json and final/gate-summary.json. Historical HOLD-before-c34.md and HOLD-before-gate3.md preserve both released setup HOLDs; the before-c34/before-c35 archives and original logs remain unchanged. Candidate source and commit are preserved. Current root, final and wip-c34 SHA256SUMS.txt use LF and include nested manifests. Historical archived manifest bytes are preserved.

Assigned worktree retained for review. No new environment, clone, dependency install or cleanup; zero bytes reclaimed.
