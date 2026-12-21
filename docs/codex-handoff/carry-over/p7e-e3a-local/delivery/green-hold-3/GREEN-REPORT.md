# E3a GREEN r2 — anti-loop HOLD to owner

Progress: r2 steps 1–3 completed. Step 4's required candidate-prepare rerun failed once, before any file write or checkout. This is the second candidate-prepare failure overall, so work stopped under the owner's anti-loop rule. No repair, further attempt, candidate timing, gates, smoke, size measurement or push followed.

## Retained artifact and verification

Commit: 32946978d08775abaab7c7f78ecbf21d258c4e71

Tree: 94f8968bf71bfd3d7ce5ca95e748078d98d964fa

Branch: feat/p7e-e3a-ntr-commands

Diff: 18 files, 585 insertions, 18 deletions; 603 changed lines.

GREEN r1 remains 137/137 focused tests, typecheck exit 0, lint exit 0. No product, test, assertion, threshold or commit change was made for r2.

## r2 EOL clear

The prior HOLD and report were moved to runner/released/HOLD-e3a-timing-eol.txt and green-hold-2/GREEN-REPORT.md as instructed.

The step 2 checks matched: correct HEAD and branch; no content diff; nothing staged. update-index --refresh exited 1 and reported the three expected files as needing update. status still listed exactly those three paths. The authorized checkout of those paths exited 0. The next status was empty; HEAD and tree matched the committed artifact above.

Every command, output and exit code is recorded in runner/e3a-eol-clear.txt.

## Candidate-prepare rerun failure

Required runner invocation:

```text
R run:e3a-timing-candidate-prepare-r2 -- node C:/Users/ADMIN/.t3/local-drafts/p7e-e3a/timing-worktree.cjs candidate C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e3a 32946978d08775abaab7c7f78ecbf21d258c4e71
```

Exit code: 1. Exact relevant stderr:

```text
node:assert:152
  throw new AssertionError(obj);
  ^

AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
+ actual - expected

+ '32946978d08775abaab7c7f78ecbf21d258c4e71'
- '618a0e9372e9496bcb6b5d7858adf40031d12794'

    at Object.<anonymous> (C:\Users\ADMIN\.t3\local-drafts\p7e-e3a\timing-worktree.cjs:42:10)
```

Full command, stdout, stderr, stack and UTC times: runner/e3a-timing-candidate-prepare-r2.txt. The runner wrote runner/HOLD.txt.

Cause: the helper's candidate mode is a one-time transition from base back to candidate. Its first assertion requires HEAD to equal base. r2 correctly requires candidate HEAD in steps 2 and 3, so the mandated rerun cannot pass that assertion. This is different from the EOL-only failure covered by the r2 exception. The failing guard precedes all mutations, preserving the clean candidate state established in step 3.

Doubtful assumption: candidate preparation is resumable/idempotent from candidate HEAD. It is not. A subsequent release can omit that already-completed transition and continue directly with candidate quiet/timing. No helper change or additional transition was attempted here.

## Quiet and timing evidence

Base quiet passed round 1/12: mean 4.8%, peak 8%; ports 4173/4174 free. Candidate quiet was not run. Base timing exited 0, using one cold dispatch, 32 warmups and 200 full END_WEEK dispatch samples per checkpoint, with 100 eligible NPCs. Candidate timing was not run.

| Source | Input | Median ms | p95 ms | Max ms | Cold ms |
|---|---|---:|---:|---:|---:|
| 618a0e93 base | S1 | 20.73605 | 22.78930 | 24.81930 | 40.48470 |
| 618a0e93 base | S12 | 25.99580 | 29.67630 | 33.30240 | 26.80550 |
| 618a0e93 base | B | 25.01580 | 27.56470 | 29.87500 | 28.02120 |
| 32946978 candidate | S1/S12/B | not run | not run | not run | not run |

Base raw samples, result hashes and identical-input files remain in e3a-timing-base.json and its three input companions. The prior complete base hash table remains in green-hold-2/GREEN-REPORT.md.

## Remaining release fields

Gates 1–7: not run. Smoke totals: not run. First-download bytes: not measured. Push: not run. Remote ref: not created or verified by this release. No force push, PR, stash, reset, clean or deletion was performed. No other product path was touched.

Delivery: C:/Users/ADMIN/.t3/local-drafts/p7e-e3a/delivery
