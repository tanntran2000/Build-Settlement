# E2b.2 GREEN r1 — pushed for Tester

**GREEN 340/340; all seven gates and full smoke pass at 1db3bf9ee9ce2e31dcc02e6592f22bd3769692ba.** No PR opened.

Commit **1db3bf9ee9ce2e31dcc02e6592f22bd3769692ba**; tree **0aecea3359d12ab36c4e4bef4ff3d079c5ff44c6**. Base **000cf9744f44da28df01acddae0e29151889d37e**. Remote **refs/heads/feat/p7e-e2b2-ntr-behaviour**.

Builder **gpt-6.1-sol / xhigh**. Owner approvals: “Duyệt gửi GREEN E2b.2” and “Duyệt gửi GREEN r1”. Authorities 86e0793965af5648b532a4d7464c361fee4ebdb7 and 38be4c8d4197ddb36a838f3515f98e9028801f5b.

The implementation adds tier losses, deterministic style/Peek/discovery/cards/gossip, shared post absence/distracted skills, Willing jealousy scaling and independent guard diagnostics. No save shape, dependency, UI, stream position, oracle or out-of-allowlist change.

## Validation

| Check | Actual |
|---|---|
| Focused GREEN | 340/340, 7 files, exit 0; no pending cases |
| Pre-commit typecheck / lint | 0 / 0 |
| Gates 1–7 | 0, 0, 0, 0, 0, 0, 0 |
| Architecture tests | 154/154 |
| Unit gate | 4633 passed in 210 files |
| Full CI=1 smoke | 554 passed; 0 skipped; 0 flaky |
| First download | 208159 B gzip, cap 250,000 B; E2b.1 206,873 B; delta 1286 B |
| Size test suite | {"startTime":"2026-12-19T08:31:07.021Z","duration":22261.612,"expected":11,"skipped":0,"unexpected":0,"flaky":0} |

Every test/gate/timing/push used the shared runner. GREEN used run:e2b2-green because the runner red: kind requires a nonzero child; run: requires the approved successful exit. Commit used the runner message-file argument with the exact approved subject. The seven gates ran in the required order at the committed candidate.

## Quiet and timing

Quiet passed round 1: mean 5%, peak 9%; limits 30/50, both ports clear. Base measured first, then the candidate, with 100 on-route NPCs, cold, 32 warm-ups and 200 samples. Every warmed median is strictly below 50 ms. No timing rerun or timeout change.

| Checkpoint | Build | Cold ms | Median ms | p95 ms | Max ms |
|---|---|---:|---:|---:|---:|
| S1 | base | 49.081 | 20.782 | 23.652 | 26.522 |
| S1 | candidate | 46.596 | 21.639 | 23.723 | 26.877 |
| S12 | base | 29.663 | 26.390 | 29.061 | 30.532 |
| S12 | candidate | 38.971 | 27.050 | 31.507 | 36.807 |
| B | base | 27.400 | 24.975 | 27.397 | 28.741 |
| B | candidate | 26.192 | 25.179 | 28.349 | 30.707 |

| Checkpoint | Identical input SHA-256 | Base result SHA-256 | Candidate result SHA-256 |
|---|---|---|---|
| S1 | fe0e784d48b78b62c879240420664dba3a68d63d0fd80987ca0d430b1a5b00e0 | 3796bd2c318ad1361bf9ff8b65dc2a2b8b1e1d3fd30f07f022b01470731a567e | 3796bd2c318ad1361bf9ff8b65dc2a2b8b1e1d3fd30f07f022b01470731a567e |
| S12 | dd5e5e1e1a39674a2ae0dcb3c0a84def219d977206c75c7b3b03d6b8cc514fd9 | 09f12c50ba7c041cf077e4247b0b0b9f2c728e92be70662acaf688c0d1209c95 | 4dd53d227c8fa0c0429ea4ced4d7a5afa52dbfd3efedc705798eef3c0c5bd767 |
| B | 5e6bfc07cd875e9a1f5aa23fd930957dd2d48e7990d05a679e9b670e4f07881a | af90f99ad520e46b83e773884c8b8714c35c637b3810117416f2977d2cbb0386 | 7f3569e5c1c13ee6b455ee9c0515ce6146d096ebedaa86932ce455101024185a |

The helper asserted identical checkpoint input bytes and stable repeated results within each build. Result hashes across builds change where the new behaviour applies. Oracle SHA-256 before/after both runs: 010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834; committed blob ae891b43371614e912e3f4bac7454bff5266feb3. No recapture.

The existing frozen helper requires a base input prefix for candidate mode. Measurement reused the same worktree: detach at 000cf974, overlay only the two exact committed measurement-support files with existing line endings, run base, restore those owned overlays from base and switch back clean to the candidate. P7E_E2_INPUT_PREFIX points to e2b2-timing-base.json; all timing environment variables were removed after each command. No merge/rebase or second clone/worktree.

Raw timing and checkpoint inputs: [e2b2-timing-base.json](C:\Users\ADMIN\.t3\local-drafts\p7e-e2b2\delivery/e2b2-timing-base.json), [e2b2-timing.json](C:\Users\ADMIN\.t3\local-drafts\p7e-e2b2\delivery/e2b2-timing.json); preparation/restoration and quiet are recorded in runner/.

## Scope, size and authorized fixes

19 changed paths, all in the approved allowlist. +756 / −33 = **789 changed lines**, including the new 378-line behaviour test. Product 137; guard support 95; tests 492; fixture support 65. Below 1,500; no split.

```text
 packages/core/src/data/npc-ntr.json                |   2 +
 packages/core/src/data/validate.ts                 |   2 +-
 .../core/src/ntr/__tests__/npc-ntr-data.test.ts    |  15 +-
 packages/core/src/ntr/catalog.ts                   |   2 +-
 packages/core/src/ntr/rules.ts                     |  24 +-
 packages/core/src/trial/items.ts                   |   4 +-
 .../src/__tests__/fixtures/p7e-e2-path-diff.ts     |  65 +++-
 .../src/__tests__/guard-bot-self.test.ts           |  70 ++++
 .../simulation/src/__tests__/guard-bot.test.ts     |  11 +
 .../src/__tests__/guard-bot/properties.ts          |  61 +++-
 packages/simulation/src/__tests__/guard-bot/run.ts |  30 +-
 .../simulation/src/__tests__/guard-bot/types.ts    |   4 +
 .../src/__tests__/npc-interaction-simple.test.ts   |   2 +-
 .../src/__tests__/npc-ntr-behaviour.test.ts        | 378 +++++++++++++++++++++
 .../simulation/src/__tests__/npc-ntr-c14.test.ts   |   6 +-
 .../simulation/src/__tests__/npc-ntr-week.test.ts  |  10 +-
 packages/simulation/src/npc-interaction-week.ts    |   9 +-
 packages/simulation/src/npc-ntr-week.ts            |  88 ++++-
 packages/simulation/src/workshop-operation.ts      |   6 +-
 19 files changed, 756 insertions(+), 33 deletions(-)
```

The first GREEN helper failed before any checkout write (relay 855fe4b6); evidence is retained in green-hold-1/ and runner/released/. The r1 Orchestrator helper changed five nested salt literals to concatenation. The separate owner-approved test helper corrected exactly four arithmetic values: management 87→85, distracted management 60→59 in two expectations, wheat 2140→2120. No other test edit was made after accepted RED.

Implementation helper SHA-256 28e7168e9a7b15e82f0e06724e91828de529fb86538474287e04d8bba2a28286; test-fix helper SHA-256 dbe7136269ccf267414f713aa5af70dcb67ee1e90515cf41585aa15dced0366f. Behaviour test normalized SHA-256 204ad35746fd86eef1f5c8b996c602790849024cb79821505b1f314b8d31316a → edb8123a4148eb6ad877de4dc99fa68c46a61ea4341ff8a45beda44cbff664d4. Both scripts preserved line endings. Accepted RED remains in red-accepted/.

## Commands and exact-head logs

| Phase | Child exit(s) | UTC start → end |
|---|---|---|
| [e2b2-implement-green-r1](C:\Users\ADMIN\.t3\local-drafts\p7e-e2b2\delivery/runner/e2b2-implement-green-r1.txt) | 0 | 2026-12-19T07:55:55.166Z → 2026-12-19T07:55:55.574Z |
| [e2b2-green-testfix-r1](C:\Users\ADMIN\.t3\local-drafts\p7e-e2b2\delivery/runner/e2b2-green-testfix-r1.txt) | 0 | 2026-12-19T07:56:00.366Z → 2026-12-19T07:56:00.432Z |
| [e2b2-green-typecheck](C:\Users\ADMIN\.t3\local-drafts\p7e-e2b2\delivery/runner/e2b2-green-typecheck.txt) | 0 | 2026-12-19T07:56:04.243Z → 2026-12-19T07:56:25.821Z |
| [e2b2-green-lint](C:\Users\ADMIN\.t3\local-drafts\p7e-e2b2\delivery/runner/e2b2-green-lint.txt) | 0 | 2026-12-19T07:56:45.833Z → 2026-12-19T07:56:55.682Z |
| [e2b2-green](C:\Users\ADMIN\.t3\local-drafts\p7e-e2b2\delivery/runner/e2b2-green.txt) | 0 | 2026-12-19T07:57:03.964Z → 2026-12-19T07:58:22.200Z |
| [e2b2-commit](C:\Users\ADMIN\.t3\local-drafts\p7e-e2b2\delivery/runner/e2b2-commit.txt) | 0, 0 | 2026-12-19T07:58:35.278Z → 2026-12-19T07:58:35.763Z |
| [e2b2-timing-base-prepare](C:\Users\ADMIN\.t3\local-drafts\p7e-e2b2\delivery/runner/e2b2-timing-base-prepare.txt) | 0 | 2026-12-19T07:58:45.495Z → 2026-12-19T07:58:45.948Z |
| [e2b2-quiet](C:\Users\ADMIN\.t3\local-drafts\p7e-e2b2\delivery/runner/e2b2-quiet.txt) | 0 | 2026-12-19T07:58:49.804Z → 2026-12-19T07:58:57.639Z |
| [e2b2-timing-base](C:\Users\ADMIN\.t3\local-drafts\p7e-e2b2\delivery/runner/e2b2-timing-base.txt) | 0 | 2026-12-19T07:59:07.407Z → 2026-12-19T07:59:32.337Z |
| [e2b2-timing-candidate-restore](C:\Users\ADMIN\.t3\local-drafts\p7e-e2b2\delivery/runner/e2b2-timing-candidate-restore.txt) | 0 | 2026-12-19T07:59:39.945Z → 2026-12-19T07:59:40.299Z |
| [e2b2-timing](C:\Users\ADMIN\.t3\local-drafts\p7e-e2b2\delivery/runner/e2b2-timing.txt) | 0 | 2026-12-19T07:59:47.432Z → 2026-12-19T08:00:12.099Z |
| [e2b2-gates](C:\Users\ADMIN\.t3\local-drafts\p7e-e2b2\delivery/runner/e2b2-gates.txt) | 0, 0, 0, 0, 0, 0, 0 | 2026-12-19T08:00:23.632Z → 2026-12-19T08:03:05.953Z |
| [e2b2-smoke](C:\Users\ADMIN\.t3\local-drafts\p7e-e2b2\delivery/runner/e2b2-smoke.txt) | 0 | 2026-12-19T08:03:32.479Z → 2026-12-19T08:30:57.834Z |
| [e2b2-size](C:\Users\ADMIN\.t3\local-drafts\p7e-e2b2\delivery/runner/e2b2-size.txt) | 0 | 2026-12-19T08:31:05.705Z → 2026-12-19T08:31:29.317Z |
| [e2b2-push](C:\Users\ADMIN\.t3\local-drafts\p7e-e2b2\delivery/runner/e2b2-push.txt) | 0, 0 | 2026-12-19T08:31:43.105Z → 2026-12-19T08:31:48.150Z |

All 340 GREEN case outcomes are in GREEN-RESULTS.json; raw Vitest JSON is green-vitest-r1.json. The patch is GREEN.patch. First-download annotations and all results are retained in first-download.json and its full runner log.

## Delivery

Remote verification returned: 1db3bf9ee9ce2e31dcc02e6592f22bd3769692ba	refs/heads/feat/p7e-e2b2-ntr-behaviour. Push was regular, never force. No PR or evidence branch was opened. W remains clean at the pushed commit for Tester; no cleanup, 0 bytes reclaimed.

T3 Claude on TUF relays p7e-e2b2/ to docs/codex-handoff/carry-over/p7e-e2b2-local/ add/overwrite only, preserving Orchestrator redfix-r2.cjs and redfix-r3.cjs. Consult LOCAL-ONLY-ARTIFACTS.txt for any file over 5 MB; exclude those payloads from relay. Active SHA256SUMS manifests cover every file except themselves; historical manifests retain their original meaning.

Next action (under two minutes): T3 Claude relays this folder and the Orchestrator starts the Tester pass at 1db3bf9ee9ce2e31dcc02e6592f22bd3769692ba.
