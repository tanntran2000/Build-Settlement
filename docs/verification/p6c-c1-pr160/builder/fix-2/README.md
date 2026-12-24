# P6-C C1 fix-2 — BUILDER CHECKS PASS

PR: https://github.com/tanntran2000/Build-Settlement/pull/160
Head: 6250e5155c6e822dec4c1ad733cd4b60fa58f44b
Tested final tree: c9975d0874be9349ab0720d5241069e3dddad7e5
Tests-only tree: b28d658d0be6a4ffa215a01d6edcc1df98c76761
Base head: dc59bc2e7ab82c5f52279f54d91aefca8d9a5d75
Base tree: bd664c60f6efc1bdd73b5175298b494fd3cde7e1
Branch: feat/p6c-c1
Tester: Codex Builder on TanTran-TUFLaptop
UTC: 2026-12-24T03:19:44.936Z

Authority: brief 935a71f829e473af475fdbbc30a3748b92625c98; plan Correction 2 at 435c6ba8ee92e6f5ee3253ba67af486e07a8469f. Owner: “Duyệt thêm 2 file” (npc-body-week.ts and world/npc.ts); size decision: “Giữ một PR C1”. Original approvals: “Duyệt plan, làm C1” and “Duyệt spec P6-C”.

Gates 1–7 passed in order at the new head. feat/p6c-c1 was pushed immediately after gate 7, and the remote head was verified. The existing PR #160 was linked to this thread again after push. No new PR, merge or browser run.

## Results — RED → GREEN

| Run | Command | Exit | Duration |
|---|---|---:|---:|
| red-fix2 | npx vitest run packages/core/src/condition/__tests__/npc-condition-data.test.ts packages/core/src/condition/__tests__/npc-gear-state.test.ts packages/core/src/trial/__tests__/adult-items.test.ts packages/persistence/src/__tests__/upgrade-v19.test.ts --reporter=verbose | 1 | 3.283 s |
| green-fix2 | npx vitest run packages/core/src/condition/__tests__/npc-condition-data.test.ts packages/core/src/condition/__tests__/npc-gear-state.test.ts packages/core/src/trial/__tests__/adult-items.test.ts packages/persistence/src/__tests__/upgrade-v19.test.ts --reporter=verbose | 0 | 3.224 s |
| gate-1-fix2 | git diff --check origin/main...HEAD | 0 | 0.169 s |
| gate-2-fix2 | npm run lint | 0 | 8.37 s |
| gate-3-fix2 | npm run typecheck | 0 | 19.78 s |
| gate-4-fix2 | npm run check:architecture | 0 | 3.886 s |
| gate-5-fix2 | npm run test:architecture | 0 | 16.358 s |
| gate-6-fix2 | npm test | 0 | 110.323 s |
| gate-7-fix2 | npm run build | 0 | 13.864 s |
| push-fix2 | git push -u origin HEAD:refs/heads/feat/p6c-c1 | 0 | 3.977 s |

red-fix2:
 Test Files  4 failed (4)
      Tests  14 failed | 128 passed (142)

green-fix2:
 Test Files  4 passed (4)
      Tests  142 passed (142)

gate-1-fix2:


gate-2-fix2:


gate-3-fix2:


gate-4-fix2:


gate-5-fix2:
ℹ tests 154
ℹ pass 154
ℹ fail 0
ℹ duration_ms 15982.134

gate-6-fix2:
 Test Files  233 passed (233)
      Tests  5530 passed (5530)

gate-7-fix2:


push-fix2:


RED: exactly fourteen named failures and 128 passed (142) in four files; expected groups D109 ×1, C1_S07 ×1, C1_I09 ×1, C1_P07 ×9, C1_P09 ×1, C1_P10 ×1. C1_P08 passes on RED and GREEN. Full names are in red-audit.json. GREEN is 142/142. The exact-head complete unit total is recorded above. No full-suite timeout was retried or limit changed.

## Scope and review disposition

One new commit, no amend: fix: refuse impossible ruleset 20 state and end potion effects. Commit message was written and read as UTF-8, LF, no BOM. Four existing test files gain rows/tests only; no existing assertion changed. Six product files change, including the two files explicitly added by the owner. Applied trees match the supplied patches. No extra product edits or tests.

Effects now clear expired pheromone/berserker timers and loveGain at End Week, as Correction 2 directs; C3 retains affection reversal, Berserker stress and report effects. Legacy conversion rejects the 33 v20 definitions, storage above ten, and pending condoms before conversion, including file and record paths; ten stored items still load. Shelves require catalog price, rising rarity and permitted rarity counts. Gear ids must be issued below nextItemId. Hospital lists hold potions. Successful item lists avoid the redundant final validation.

TASK-37's current-v20 ownership/sale observation intentionally has no change, under the Orchestrator's ruling: edited saves may contain structurally valid future goods. C2 owns actual owner/slot/item matching while counting gear weeks. This packet is Builder evidence, not a new independent G4 verdict. TASK-38 re-review and cloud Tester full smoke remain with the Orchestrator. No claim is made that remote CI or independent review is already green.

First-download HTML + static entry JS + linked CSS measurement, if available: 225144 bytes gzip (limit 250000); method, raw index and asset hashes are in first-download.json and built-index-html.txt. No browser or full smoke and no 500-seed guard run on TUF. Ordinary fixed guard tests remain part of npm test.

Repairs for this run: test-fixture 0/1; evidence-script 0/1. No repair was needed. No force, amend, stash, reset, clean, execution-policy bypass, deletion, new worktree or dependency install. Main checkout and feat-city-navigation-windows remain untouched; p6c-c1 with its install and build output is retained for review. Storage reclaimed: 0 bytes.

All delivery files are under 5 MB, without email addresses or trace.zip. SHA256SUMS.txt was read back with sha256sum -c. UTF-8 owner quotes and arrows are verified after writing. For §6, the Orchestrator commits this packet on the docs branch before G5.

Next action (under 2 minutes): open this README and hand the exact pushed head plus this packet to the cloud Tester and TASK-38 Reviewer.
