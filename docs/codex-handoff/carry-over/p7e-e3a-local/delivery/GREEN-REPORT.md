# E3a GREEN release — complete

Model and effort: gpt-6.1-sol / xhigh.

## Artifact

Commit: 32946978d08775abaab7c7f78ecbf21d258c4e71

Tree: 94f8968bf71bfd3d7ce5ca95e748078d98d964fa

Branch and remote ref: refs/heads/feat/p7e-e3a-ntr-commands

Verified remote SHA: 32946978d08775abaab7c7f78ecbf21d258c4e71

Base: 618a0e9372e9496bcb6b5d7858adf40031d12794, tree a1132ace5cf36de7ed63fcad214ec5ec3c6b8628.

The four NTR commands, paid ntrChoose log/schema/label, complete LetGo guards and weekly filters, and guard generation are implemented. Existing E2 Intervene/Peek resolution is reused. The commit changes exactly the 18 approved paths: 585 insertions and 18 deletions, 603 changed lines, below the approximate 1,500-line cap.

## Verification

| Check | Actual result | Evidence |
|---|---|---|
| GREEN typecheck r1 | exit 0; Svelte 0 errors and 0 warnings | runner/e3a-green-typecheck-r1.txt |
| GREEN lint r1 | exit 0 | runner/e3a-green-lint-r1.txt |
| Focused GREEN r1 | 137/137 passed, 5 files; exit 0 | runner/e3a-green-r1.txt, green-vitest-r1.json |
| Gate 1: diff check | exit 0 | runner/e3a-gates.txt |
| Gate 2: lint | exit 0 | runner/e3a-gates.txt |
| Gate 3: typecheck | exit 0 | runner/e3a-gates.txt |
| Gate 4: architecture scan | PASS, exit 0 | runner/e3a-gates.txt |
| Gate 5: architecture tests | 154/154 passed, exit 0 | runner/e3a-gates.txt |
| Gate 6: full tests | 4,724/4,724 passed, 212 files; exit 0 | runner/e3a-gates.txt |
| Gate 7: build | exit 0 | runner/e3a-gates.txt |
| CI=1 full smoke | 554/554 passed, no retries; 25.7 minutes; exit 0 | runner/e3a-smoke.txt |
| First-download specification | 11/11 passed, 0 skipped/flaky/unexpected; exit 0 | runner/e3a-size.txt |
| Regular push and remote verification | both exit 0, remote equals tested HEAD | runner/e3a-push.txt |

The gates and smoke runner checked the exact tested HEAD and a clean worktree. The push runner required all seven passing gate exits and the passing smoke exit from this same HEAD before pushing.

First download: **209,134 B gzip**, cap 250,000 B; headroom 40,866 B. Compared with recorded E2b.2 208,218 B, the increase is 916 B. The measured first-download files are assets/index-CecL8Jai.js and assets/index-DoJjWli4.css.

Build emitted its existing informational chunk-size warning; all required commands exited 0. No threshold or timeout was changed.

## Quiet and full-dispatch timing

Both measurements passed on the first attempt. Base quiet passed round 1/12, CPU mean 4.8%, peak 8%. Candidate quiet passed round 1/12, CPU mean 2.4%, peak 8%. Both found ports 4173/4174 free. No timing rerun was needed.

Every row uses 100 eligible NPCs, one cold full END_WEEK dispatch, 32 warmups and 200 measured samples. Base and candidate S1/S12/B input bytes match exactly. Every warmed median is strictly under 50 ms.

| Run | Input | Median ms | p95 ms | Max ms | Cold ms |
|---|---|---:|---:|---:|---:|
| Base | S1 | 20.73605 | 22.78930 | 24.81930 | 40.48470 |
| Candidate | S1 | 20.23135 | 22.43110 | 24.65180 | 40.89060 |
| Base | S12 | 25.99580 | 29.67630 | 33.30240 | 26.80550 |
| Candidate | S12 | 26.19725 | 29.69570 | 32.39240 | 34.80070 |
| Base | B | 25.01580 | 27.56470 | 29.87500 | 28.02120 |
| Candidate | B | 24.45990 | 27.35020 | 28.15520 | 24.56520 |

Full input/result SHA-256 tables, quiet samples and methodology are in TIMING.md. Raw samples and six checkpoint input files are retained alongside e3a-timing-base.json and e3a-timing.json. The frozen oracle remained SHA-256 010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834 before and after both runs.

S1/S12 result hashes match between base and candidate. B includes LetGo NPCs and its result differs under the approved weekly filters. Every repeated result within each checkpoint/run is byte-identical.

## Diff stat

```text
 packages/core/src/bonds/rules.ts                   |   2 +-
 .../__tests__/npc-interaction-data.test.ts         |  15 ++
 packages/core/src/interaction/invariants.ts        |   4 +-
 packages/core/src/interaction/types.ts             |   2 +-
 .../src/__tests__/fixtures/p7e-e2-path-diff.ts     |   4 +-
 .../src/__tests__/guard-bot-self.test.ts           |  37 ++-
 .../simulation/src/__tests__/guard-bot.test.ts     |   3 +-
 .../simulation/src/__tests__/guard-bot/commands.ts |  25 +-
 .../src/__tests__/npc-ntr-command.test.ts          | 269 +++++++++++++++++++++
 .../src/__tests__/npc-ntr-hooks.test.ts            | 135 +++++++++++
 packages/simulation/src/character-life-command.ts  |   7 +-
 packages/simulation/src/household-week.ts          |   5 +-
 packages/simulation/src/npc-arcs-week.ts           |   1 +
 packages/simulation/src/npc-bonds-week.ts          |   4 +-
 packages/simulation/src/npc-interaction-command.ts |   3 +
 packages/simulation/src/npc-interaction-week.ts    |   9 +-
 packages/simulation/src/npc-ntr-command.ts         |  76 ++++++
 packages/ui/src/report-labels.ts                   |   2 +-
 18 files changed, 585 insertions(+), 18 deletions(-)
```

## Release history and environment

The r1 supplied script fixed only the SELL fixture input by building its required Slave Market. Its verified script SHA-256 was 4B4149A094D2E7A271420D44DE3DBAC1B18C7CA160622160DBEF7BBBCC4E09E1. No assertion or expected value changed. The resulting test's LF-normalized SHA-256 is 7be64389d4e4c492b0466f3809c082430f4fc7263f99f80b956a8bfc7f2bd11f.

r2 cleared EOL-only status through the authorized three-path checkout. Its log is runner/e3a-eol-clear.txt. Owner-approved r3 skipped the completed one-time candidate transition. timing-worktree.cjs was not run in r3 and must not be rerun from the candidate. No product, test or helper file changed in r3.

Historical RED and HOLD evidence is preserved in red-accepted/, green-hold-1/, green-hold-2/, green-hold-3/ and runner/released/. These historical failures were explicitly released; the final release evidence is the passing exact-head gates/smoke/size/push logs listed above.

Worktree retained at C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e3a for Tester review and the next separately released stage. No cleanup or deletion was performed; storage reclaimed during this GREEN release: 0 B. Other checkouts and the earlier E2b.2 drafts were not changed. No stash, reset, clean, force push, merge or PR was performed.

## Delivery and relay

C:/Users/ADMIN/.t3/local-drafts/p7e-e3a/delivery

T3 Claude can relay p7e-e3a/ to docs/codex-handoff under carry-over/p7e-e3a-local/, add/overwrite only. Builder work stops here; the Orchestrator handles the Tester pass and later PR.
