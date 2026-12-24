# P6-C C1 — BUILDER CHECKS PASS

Head: dc59bc2e7ab82c5f52279f54d91aefca8d9a5d75
Final tested tree: bd664c60f6efc1bdd73b5175298b494fd3cde7e1
Base: e83a1512ce24fe08d85aaab5c0a4754d6d46a748
Tests-only commit/tree: debbec7a3d80ed9732bb28023437d25f917d2999 / 89c71ce12f09879d6ffaff66852f76478ee155d7
Original product commit/tree: c6a9bdcc132d392311dd26d6cabece584087ce83 / c6a0bbeff5971302e58caa2f79a1b2f2ea0edd6f
Fix1 is the third commit (see fix-commit.json).
Tester: Codex Builder on TanTran-TUFLaptop
UTC: 2026-12-24T02:48:15.133Z
Branch: feat/p6c-c1

Owner decisions: “Duyệt plan, làm C1”; “Duyệt spec P6-C”; “Giữ một PR C1”. The size decision is resolved: keep one C1 PR. The Builder does not open it.

All gates 1–7 passed in order at the final head; feat/p6c-c1 was pushed immediately after gate 7 and its remote head was verified. Only the three released browser files ran once, after push. There is no PR or merge.

## Exact-head R2 checks

| Run | Command | Exit | Duration |
|---|---|---:|---:|
| fix1-targeted-r2 | npx vitest run packages/persistence/src/__tests__/item-records.test.ts packages/persistence/src/__tests__/upgrade-v18.test.ts --reporter=verbose | 0 | 3.83 s |
| gate-1-r2 | git diff --check origin/main...HEAD | 0 | 0.263 s |
| gate-2-r2 | npm run lint | 0 | 8.838 s |
| gate-3-r2 | npm run typecheck | 0 | 19.734 s |
| gate-4-r2 | npm run check:architecture | 0 | 4.248 s |
| gate-5-r2 | npm run test:architecture | 0 | 17.687 s |
| gate-6-r2 | npm test | 0 | 114.751 s |
| gate-7-r2 | npm run build | 0 | 14.435 s |
| push-r2 | git push -u origin HEAD:refs/heads/feat/p6c-c1 | 0 | 4.473 s |
| browser-r2 | npm run test:smoke -- tests/e2e/items.spec.ts tests/e2e/mansion-rooms.spec.ts tests/e2e/character-life-navigation.spec.ts | 0 | 294.393 s |

## Measured results

fix1-targeted-r2:
P7DESC_D306_SAVE_SIZE_BYTES=712379
 ✓ packages/persistence/src/__tests__/upgrade-v18.test.ts > D306 round trips the exact U011 100-NPC workload with maximal condition and fourteen worn pieces below 1 MiB 962ms
 Test Files  2 passed (2)
      Tests  20 passed (20)

gate-1-r2:


gate-2-r2:


gate-3-r2:


gate-4-r2:


gate-5-r2:
ℹ tests 154
ℹ pass 154
ℹ fail 0
ℹ duration_ms 17304.4962

gate-6-r2:
 Test Files  233 passed (233)
      Tests  5515 passed (5515)

gate-7-r2:


push-r2:


browser-r2:
  105 passed (4.8m)

RED was measured once: 428 failed, 5049 passed (5477), 57 failing files. R2 accepts the difference from the cloud's 430/5047 and 60 files. The three new files had the released 17/18, 22/33 and 11/11 failures. Initial targeted GREEN: 62/62. Fix1 targeted item-records and upgrade-v18: 20/20, including all five C1_P06 error-reference rows. D306 was 962 ms in that targeted run; save size 712379 bytes, under the unchanged 1048576-byte cap. The timeout remains 5000 ms.

Production initial download, independently gzipped actual HTML/static JS/linked CSS: 224646 bytes (limit 250000). Details and asset hashes are in first-download.json when available; built-index-html.txt is the raw build entry. Dynamic imports are excluded.

Browser collection discrepancy: the exact three requested paths collect 105 tests in this checkout, while the briefs cite 121. The command and complete output are preserved in browser-r2.txt; no filter, skip, retry, project, timeout or test was changed to alter that count. The measured browser result above is the one reported.

## Scope and history

The original test and product trees matched the supplied patches. R2 fix1 changes two allowed files and produces bd664c60f6efc1bdd73b5175298b494fd3cde7e1. It removes repeated whole-item-list scans on successful loads; rejected states retain the first bad-row reference by replaying row placement. No existing assertion, timeout, save-size cap, accepted state, error or worker setting was changed. R2 expressly states C1_P06 needs no RED because it protects existing behavior; the prior D306 timeout is the measured regression.

HOLD 1 was the Orchestrator's incomplete Step 0 reason list, resolved by R1. HOLD 2 was correct: gate 6 at c6a9bdcc had 5509 passed and D306 timed out. R2 identifies the product cause and releases fix1. Both HOLDs are preserved in their folders and are not failed Builder repair attempts. Evidence-script repair: 1/1 used before R1 (review.cjs JSON fragments). No further script failure. Test-fixture repair: 0/1 used. No product edits beyond the supplied three patches.

C1 adds 33 definitions, empty NPC condition state and a weekly shelf, storage 20, inventory-first atomic gear return and the v19 → v20 upgrade. New items remain unavailable through current recipes, market, weekly finds and shop commands. Step 0 records all changed existing tests and the twelve released reasons. Correction 1 is applied.

No PR, merge, force, amend, stash, reset, clean, execution-policy bypass, extra worktree, dependency install, full smoke or 500-seed guard run was performed during R2. Ordinary fixed guard tests remain part of npm test. Secret scan covers all added source lines. No trace.zip or email address is in this packet; all files are below 5 MB. SHA256SUMS.txt was read back with sha256sum -c. UTF-8 owner quotes and arrows were checked after writing. Commit messages are UTF-8, LF, no BOM.

Main checkout and feat-city-navigation-windows remain untouched. p6c-c1 is retained with its install and build outputs for review. No deletion; storage reclaimed 0 bytes. This local delivery is for the Orchestrator to commit as §6 evidence on the docs branch. Cloud full smoke and independent Codex Cloud G4 review remain with the Orchestrator's workflow.

Next action (under 2 minutes): open this README, then hand the exact pushed head and this packet to the cloud Tester and Reviewer.
