# E3b GREEN release — complete

Model and effort: gpt-6.1-sol / xhigh.

## Tested artifact and scope

Commit: 349a776e90b6136dc47260a60622b38cb4d74518

Tree: df062e6d5118213d96fb3c999c4e23c7f9d64862

Branch and verified remote ref: refs/heads/feat/p7e-e3b-ntr-consent-body

Remote SHA: 349a776e90b6136dc47260a60622b38cb4d74518

Base: 2fdff2207835a671d79148fab1f1e50530054825, tree 94f8968bf71bfd3d7ce5ca95e748078d98d964fa.

The release implements the approved E3b tier consent terms; keyed Corrupted refusal with saved seq; the shared Player body append and extras; Brothel Date and optional pending venue replay; date history template/validator; and guard date-venue generation. Voluntary, forced and request completion share the body writer; overflow rolls back the detached transaction. Existing per-NPC copies are retained for R-038.

All eight accepted RED files matched the released LF-normalized hashes at preflight. No test assertion changed after RED. Product/support changes are limited to the other seven paths in the 15-path allowlist. The final commit contains exactly those 15 paths: 365 insertions, 27 deletions, 392 changed lines. There are no new product/test files, new dependencies, tuning values, save keys beyond the approved optional venue, body shape changes or salt suffixes.

## Actual verification

| Check | Result | Evidence |
|---|---|---|
| Precommit typecheck | exit 0; Svelte 0 errors, 0 warnings | runner/e3b-green-typecheck.txt |
| Precommit lint | exit 0 | runner/e3b-green-lint.txt |
| Precommit focused GREEN | 306/306 passed, 7 files; exit 0 | runner/e3b-green.txt, green-vitest.json |
| Gate 1: diff check | exit 0 | runner/e3b-gates.txt |
| Gate 2: lint | exit 0 | runner/e3b-gates.txt |
| Gate 3: typecheck | exit 0 | runner/e3b-gates.txt |
| Gate 4: architecture scan | PASS, exit 0 | runner/e3b-gates.txt |
| Gate 5: architecture tests | 154/154 passed, exit 0 | runner/e3b-gates.txt |
| Gate 6: full suite | 4,794/4,794 passed, 212 files; exit 0 | runner/e3b-gates.txt |
| Gate 7: build | exit 0 | runner/e3b-gates.txt |
| CI=1 full smoke | 554/554 passed, one worker, no retries; 25.3 minutes; exit 0 | runner/e3b-smoke.txt |
| First-download specification | 11/11 passed, 0 skipped/flaky/unexpected; exit 0 | runner/e3b-size.txt |
| Regular push and remote verification | both exit 0, remote equals tested HEAD | runner/e3b-push.txt |

The focused GREEN run preceded the commit, as directed. The gates and full smoke then ran at the committed HEAD above and verified a clean worktree. Before pushing, the shared runner required seven passing gate exits and the passing full-smoke exit from that exact HEAD.

First-download gzip: **209,620 B**, below the 250,000 B cap, with 40,380 B headroom. The E3a measurement was 209,134 B, so the increase is 486 B. Measured initial files: assets/index-Cxqd0Vgf.js and assets/index-DoJjWli4.css.

The build's informational chunk-size warning and Node color-environment warnings did not change exits. No timeout, threshold or retry setting was changed.

## Quiet and timing

Base quiet passed round 1/12: samples 19,1,0,0,15%; mean 7.0%, peak 19%, no listeners on 4173/4174. Candidate quiet passed round 1/12: samples 15,10,2,3,0%; mean 6.0%, peak 15%, no listeners.

The base transition and candidate transition each ran exactly once, with no rerun or EOL recovery. The candidate checkout produced its own working EOL; no LF snapshot was written back. The transition state is recorded in timing-worktree-context.json.

Base timing and candidate timing both exited 0 on their first measured runs. Every warmed full-dispatch median is strictly under 50 ms. Each row uses 100 eligible NPCs, one cold full END_WEEK dispatch, 32 warmups and 200 measured samples. Cloning, validation, logging and output hashing remain outside the timer. The cap applies to warmed medians; cold values are reported separately.

| Run | Input | Median ms | p95 ms | Max ms | Cold ms |
|---|---|---:|---:|---:|---:|
| Base | S1 | 20.99040 | 23.56850 | 26.22580 | 51.98100 |
| Base | S12 | 27.04950 | 30.88220 | 32.78650 | 28.95630 |
| Base | B | 25.70935 | 28.95490 | 32.23280 | 25.62850 |
| Candidate | S1 | 21.54540 | 24.03290 | 27.28300 | 45.74520 |
| Candidate | S12 | 28.86235 | 34.99260 | 39.48770 | 39.12980 |
| Candidate | B | 25.74025 | 28.55500 | 29.65970 | 31.55490 |

| Input | Identical input SHA-256 | Base result SHA-256 | Candidate result SHA-256 |
|---|---|---|---|
| S1 | fe0e784d48b78b62c879240420664dba3a68d63d0fd80987ca0d430b1a5b00e0 | 3796bd2c318ad1361bf9ff8b65dc2a2b8b1e1d3fd30f07f022b01470731a567e | 3796bd2c318ad1361bf9ff8b65dc2a2b8b1e1d3fd30f07f022b01470731a567e |
| S12 | 6785fc12317eb107663bc329e2f25cb0f597dd8cd27870599c1d19838f9f8f46 | f77407b830bbd928373ed9e4927e14b3d06e4d18cd657bdb959f2c9d2defdc72 | f77407b830bbd928373ed9e4927e14b3d06e4d18cd657bdb959f2c9d2defdc72 |
| B | 5e6bfc07cd875e9a1f5aa23fd930957dd2d48e7990d05a679e9b670e4f07881a | 738748c71dbb888bb0da8cda8ce53788c67ad595e58ca466281acbebf6744547 | 738748c71dbb888bb0da8cda8ce53788c67ad595e58ca466281acbebf6744547 |

All three input bytes and result hashes match between base and candidate. Every repeated result within each checkpoint/run has its single recorded result hash. The frozen oracle remained SHA-256 010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834 before and after both measurements.

TIMING.md has the methodology and full table. e3b-timing-base.json, e3b-timing.json and their six input companions retain the raw samples and exact checkpoints. Evidence: runner/e3b-timing-base-prepare.txt, e3b-quiet-base.txt, e3b-timing-base.txt, e3b-timing-candidate-prepare.txt, e3b-quiet-candidate.txt and e3b-timing.txt. No timing rerun was used.

## Diff stat

```text
 packages/core/src/data/npc-interaction.json        |   2 +-
 packages/core/src/data/validate.ts                 |   6 +-
 .../__tests__/npc-interaction-data.test.ts         |  21 +-
 packages/core/src/interaction/invariants.ts        |   4 +-
 packages/core/src/interaction/rules.ts             |   6 +-
 packages/core/src/interaction/types.ts             |   2 +-
 .../src/__tests__/fixtures/p7e-e2-path-diff.ts     |   4 +-
 .../src/__tests__/guard-bot-self.test.ts           |  15 ++
 .../simulation/src/__tests__/guard-bot/commands.ts |   9 +-
 .../src/__tests__/npc-interaction-consent.test.ts  |  12 +
 .../src/__tests__/npc-interaction-week.test.ts     |   2 +-
 .../simulation/src/__tests__/npc-ntr-c14.test.ts   |   1 +
 .../src/__tests__/npc-ntr-command.test.ts          |  12 +
 .../simulation/src/__tests__/npc-ntr-hooks.test.ts | 252 ++++++++++++++++++++-
 packages/simulation/src/npc-interaction-command.ts |  44 ++--
 15 files changed, 365 insertions(+), 27 deletions(-)
```

## Retained evidence and environment

Accepted RED evidence is preserved in red-accepted/. The earlier setup HOLD is preserved in setup-hold-1/ and runner/released/; it was released by 99bf20eb, and the oracle repair passed before baseline/RED. The accepted RED had 236/236 baseline, then 306 total tests: 58 intended failures and 248 protected passes. The final GREEN makes all 306 pass.

This GREEN release had no failure, repair, test edit or transition rerun. No stash, reset, clean, deletion, branch/worktree removal, force push, merge or PR was performed. Storage reclaimed during GREEN: 0 B.

The worktree C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e3b is retained for Tester review and any separately released next stage. Existing main, city and E3a checkouts and drafts were not changed. No new auxiliary environment was created during GREEN.

## Delivery and relay

C:/Users/ADMIN/.t3/local-drafts/p7e-e3b/delivery

T3 Claude can relay p7e-e3b/ to docs/codex-handoff under carry-over/p7e-e3b-local/, add/overwrite only. Builder work ends here; the Orchestrator handles Tester review and any later PR.
