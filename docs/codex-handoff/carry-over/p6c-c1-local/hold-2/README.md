# P6-C C1 — HOLD

Head: c6a9bdcc132d392311dd26d6cabece584087ce83
Tested tree: c6a0bbeff5971302e58caa2f79a1b2f2ea0edd6f
Tests-only commit/tree: debbec7a3d80ed9732bb28023437d25f917d2999 / 89c71ce12f09879d6ffaff66852f76478ee155d7
Base: e83a1512ce24fe08d85aaab5c0a4754d6d46a748
Tester: Codex Builder on TanTran-TUFLaptop
UTC: 2026-12-24T02:31:17.390Z
Branch: feat/p6c-c1

Gate 6: upgrade-v18.test.ts:157 D306 timed out in 5000ms; 5509 passed and 1 failed (5510). Full-suite timeout requires HOLD; no retry, build, push or browser run.

Owner approvals quoted in the plan: “Duyệt plan, làm C1” and “Duyệt spec P6-C”. R1 releases twelve Step 0 reasons. HOLD 1 was an Orchestrator brief defect and does not count as a failed attempt.

| Run | Command | Exit | Duration |
|---|---|---:|---:|
| install | npm ci | 0 | 7.045 s |
| red-r1 | npm test | 1 | 109.927 s |
| red-typecheck-r1 | npm run typecheck | 2 | 3.737 s |
| green-targeted-r1 | npx vitest run packages/core/src/trial/__tests__/adult-items.test.ts packages/core/src/condition/__tests__/npc-gear-state.test.ts packages/persistence/src/__tests__/upgrade-v19.test.ts | 0 | 2.934 s |
| gate-1-r1 | git diff --check origin/main...HEAD | 0 | 0.175 s |
| gate-2-r1 | npm run lint | 0 | 9.195 s |
| gate-3-r1 | npm run typecheck | 0 | 19.88 s |
| gate-4-r1 | npm run check:architecture | 0 | 3.992 s |
| gate-5-r1 | npm run test:architecture | 0 | 16.649 s |
| gate-6-r1 | npm test | 1 | 112.415 s |

## Measured results

install:


red-r1:
 Test Files  57 failed | 176 passed (233)
      Tests  428 failed | 5049 passed (5477)

red-typecheck-r1:


green-targeted-r1:
 Test Files  3 passed (3)
      Tests  62 passed (62)

gate-1-r1:


gate-2-r1:


gate-3-r1:


gate-4-r1:


gate-5-r1:
ℹ tests 154
ℹ pass 154
ℹ fail 0
ℹ duration_ms 16240.5219

gate-6-r1:
P7DESC_D306_SAVE_SIZE_BYTES=712379
 Test Files  1 failed | 232 passed (233)
      Tests  1 failed | 5509 passed (5510)

RED was run once: 428 failed and 5049 passed (5477), 57 failing files. These differ from the cloud reference 430/5047 and 60 files; the three new-file failure counts match 17/18, 22/33 and 11/11. No RED timeout or unhandled error. Both measured logs and this discrepancy are preserved. GREEN targeted is 62/62; exact-head complete unit total is recorded above.

Production initial download: not measured because gate 7/build was not reached. D306 timed out in the full suite; no isolated re-run was attempted. The unchanged test budget is 5000 ms and the unchanged save-size limit is 1 MiB. No extra 500-seed guard run or full browser smoke was run on TUF. The ordinary fixed guard tests remain part of npm test.

## Scope and delivery

33 definitions, new empty condition state and shelf, storage 20, atomic inventory-first gear return and v19 → v20 upgrade are covered. New items remain unavailable through recipes, market, weekly finds or shop commands in C1. Correction 1 is applied. No product or test-fixture repair was required. Evidence-script repair allowance 1/1 was consumed before R1 by review.cjs JSON-fragment parsing; no further script failure occurred. Commit messages were written and read as UTF-8, LF, no BOM.

Both commits and Git trees match the supplied patches. Gates 1–5 passed in order at the feature head. Gate 6 failed with the single D306 timeout. Gate 7, push and the three browser files were not run. Both commits remain local on feat/p6c-c1. No completion or cloud success is claimed. Secret-pattern scan is in secret-scan.json. There is no PR and no merge. The owner decides the PR boundary because the patch exceeds about 1500 changed lines excluding fixtures. Cloud Tester full smoke and independent Codex Cloud G4 review remain outside this Builder delivery. This local folder is for the Orchestrator to commit on the docs branch before G5; it is not itself committed §6 evidence.

Retained environments: main checkout and feat-city-navigation-windows untouched; p6c-c1 kept with its install and build outputs for resumption/review. No deletion; storage reclaimed 0 bytes. No stash, reset, clean, force, amend, execution-policy bypass or trace.zip copied.

Next action (under 2 minutes): read the D306 failure in gate-6-r1.txt and issue an Orchestrator release for the timing/environment assumption. The doubtful assumption is that the maximal 100-NPC/14-piece D306 workload fits its existing 5000 ms timeout while the full suite runs on TUF. No timeout, assertion, threshold or worker setting was changed.
