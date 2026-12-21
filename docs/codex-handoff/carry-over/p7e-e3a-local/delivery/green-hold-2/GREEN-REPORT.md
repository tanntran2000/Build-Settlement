# E3a GREEN r1 — HOLD at candidate timing preparation

Model and effort: gpt-6.1-sol / xhigh.

Progress: GREEN and steps 3–4 completed. Step 5 completed the base measurement, then stopped on candidate preparation. No candidate timing, gates, smoke, size measurement or push followed.

## Commit

- Commit: 32946978d08775abaab7c7f78ecbf21d258c4e71
- Tree: 94f8968bf71bfd3d7ce5ca95e748078d98d964fa
- Branch: feat/p7e-e3a-ntr-commands
- Base: 618a0e9372e9496bcb6b5d7858adf40031d12794
- Base tree: a1132ace5cf36de7ed63fcad214ec5ec3c6b8628

The shared runner committed exactly the 18 allowlist paths and verified a clean worktree immediately after the commit. Diff: 18 files, 585 insertions, 18 deletions; 603 changed lines, below the approximate 1,500-line cap.

## GREEN r1

The supplied e3a-testfix-r1.cjs was copied byte-exact from 41862c03. SHA-256: 4B4149A094D2E7A271420D44DE3DBAC1B18C7CA160622160DBEF7BBBCC4E09E1. It applied once and changed only the released SELL fixture setup. The test's LF-normalized post-hash is 7be64389d4e4c492b0466f3809c082430f4fc7263f99f80b956a8bfc7f2bd11f.

| Check | Actual result | Evidence |
|---|---|---|
| Typecheck | exit 0; Svelte 0 errors, 0 warnings | runner/e3a-green-typecheck-r1.txt |
| Lint | exit 0 | runner/e3a-green-lint-r1.txt |
| Focused | exit 0; 137 passed / 137, 5 files passed | runner/e3a-green-r1.txt, green-vitest-r1.json |
| Commit | exit 0 | runner/e3a-commit.txt |

The SELL_NPC regression now passes. No product change was made for r1.

## Quiet and timing

Base quiet passed in round 1/12: CPU samples 8, 1, 5, 5, 5%; mean 4.8%, peak 8%; no listeners on 4173/4174. Candidate quiet was not run.

Base timing exited 0. All rows use full END_WEEK dispatch with 100 eligible NPCs, one cold dispatch, 32 warmups and 200 samples. All base medians are strictly below 50 ms. The frozen oracle remained unchanged. Candidate inputs were prepared from these base input files but candidate timing was not run.

| Source | Input | Median ms | p95 ms | Max ms | Cold ms |
|---|---|---:|---:|---:|---:|
| 618a0e93 base | S1 | 20.73605 | 22.78930 | 24.81930 | 40.48470 |
| 618a0e93 base | S12 | 25.99580 | 29.67630 | 33.30240 | 26.80550 |
| 618a0e93 base | B | 25.01580 | 27.56470 | 29.87500 | 28.02120 |
| 32946978 candidate | S1/S12/B | not run | not run | not run | not run |

| Input | Input SHA-256 | Base result SHA-256 |
|---|---|---|
| S1 | fe0e784d48b78b62c879240420664dba3a68d63d0fd80987ca0d430b1a5b00e0 | 3796bd2c318ad1361bf9ff8b65dc2a2b8b1e1d3fd30f07f022b01470731a567e |
| S12 | 6785fc12317eb107663bc329e2f25cb0f597dd8cd27870599c1d19838f9f8f46 | f77407b830bbd928373ed9e4927e14b3d06e4d18cd657bdb959f2c9d2defdc72 |
| B | 5e6bfc07cd875e9a1f5aa23fd930957dd2d48e7990d05a679e9b670e4f07881a | 7f3569e5c1c13ee6b455ee9c0515ce6146d096ebedaa86932ce455101024185a |

Raw data and input files: e3a-timing-base.json and its .S1-input.json, .S12-input.json and .B-input.json companions. The base run log is runner/e3a-timing-base.txt.

## Failure and retained state

My timing-worktree.cjs reused the approved E2b.2 switch-to-base/support-overlay/return-to-candidate method, with an additional exact working-byte snapshot so the candidate files retain their original BOM/EOL. The return switched back to the candidate branch and restored the saved bytes. Its final clean-worktree assertion failed because Git reported the three new LF files as modified.

Command: node C:/Users/ADMIN/.t3/local-drafts/p7e-e3a/timing-worktree.cjs candidate C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e3a 32946978d08775abaab7c7f78ecbf21d258c4e71

Exit code: 1. Exact relevant stderr:

```text
Previous HEAD position was 618a0e93 Merge pull request #146 from tanntran2000/feat/p7e-e2b2-ntr-behaviour
Switched to branch 'feat/p7e-e3a-ntr-commands'
node:assert:152
  throw new AssertionError(obj);
  ^

AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
+ actual - expected

+ ' M packages/simulation/src/__tests__/npc-ntr-command.test.ts\n' +
+   ' M packages/simulation/src/__tests__/npc-ntr-hooks.test.ts\n' +
+   ' M packages/simulation/src/npc-ntr-command.ts\n'
- ''

    at Object.<anonymous> (C:\Users\ADMIN\.t3\local-drafts\p7e-e3a\timing-worktree.cjs:56:10)
```

The complete stdout, stderr and runner stack are in runner/e3a-timing-candidate-prepare.txt. The runner wrote HOLD.txt. No retry or repair followed.

A read-only handback snapshot still reports those three modified paths; git diff --stat prints no content diff and warns that LF will be replaced by CRLF the next time Git touches each file. This points to an EOL/index status issue in my helper's restore step. It has not been repaired or bypassed. HEAD and branch are back at the candidate, and the exact pre-measurement bytes remain recoverable in timing-worktree-context.json.

## Remaining requested release fields

Gates 1–7: not run. Smoke totals: not run. First-download bytes: not measured. Push: not run. Remote ref: not created or verified by this release. No PR, force operation, stash, reset or clean was used. No explicit file deletion or cleanup was performed; the approved timing method switched committed trees within the existing worktree.

Delivery: C:/Users/ADMIN/.t3/local-drafts/p7e-e3a/delivery

Previous HOLD evidence is preserved under green-hold-1/ and runner/released/. The current runner HOLD and all raw evidence are retained for the Orchestrator.
