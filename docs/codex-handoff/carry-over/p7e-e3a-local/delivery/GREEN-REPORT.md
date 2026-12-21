# E3a GREEN — HOLD at focused verification

Model and effort: gpt-6.1-sol / xhigh.

Progress: step 1 of 9 completed; step 2 implementation and focused verification ran. The first real GREEN failure stopped the release. No retry or repair followed.

## Commit and scope

No GREEN commit exists. HEAD remains 618a0e9372e9496bcb6b5d7858adf40031d12794, tree a1132ace5cf36de7ed63fcad214ec5ec3c6b8628, branch feat/p7e-e3a-ntr-commands.

The implementation adds the four NTR commands, ntrChoose schema and label, dispatcher routes, LetGo guards and weekly filters, and guard generation. Existing E2 resolution remains unchanged. Each command detaches every NPC independently. Frozen RED tests were not edited. Existing edited files retain their BOM/EOL format; GREEN-EDIT.json records their hashes.

## Executed results

| Check | Result | Runner log |
|---|---|---|
| Typecheck | exit 0; Svelte 0 errors, 0 warnings | runner/e3a-green-typecheck.txt |
| Lint | exit 0 | runner/e3a-green-lint.txt |
| Focused | exit 1; 137 tests, 136 passed, 1 failed; 4 files passed, 1 failed | runner/e3a-green.txt |

The 16 LetGo hook tests, 8 schema tests, guard self-tests and guard generated runs passed. The failure is the SELL_NPC departure case in npc-ntr-command.test.ts:257. Its RELEASE_NPC counterpart passed. The underlying rejection code has not been investigated because the release requires HOLD on a real failure.

Exact relevant test output:

```text
 FAIL  packages/simulation/src/__tests__/npc-ntr-command.test.ts > E3A_RF2_R08 SELL_NPC retains the spent AP and never resolves departed NTR
AssertionError: E3A target: departure succeeds after paid NTR choice: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ packages/simulation/src/__tests__/npc-ntr-command.test.ts:257:79
```

```text
 Test Files  1 failed | 4 passed (5)
      Tests  1 failed | 136 passed (137)
   Start at  10:51:30
   Duration  11.45s (transform 3.78s, setup 0ms, import 5.34s, tests 13.47s, environment 1ms)
```

The runner records the full stdout, stderr, command, exit code and UTC times in runner/e3a-green.txt, and generated runner/HOLD.txt. Machine-readable results are in green-vitest.json.

## Diff size

Plain git diff --stat reports 15 tracked files, 105 insertions and 18 deletions. Three untracked allowlist files add 476 lines: npc-ntr-command.ts 76, npc-ntr-command.test.ts 265, npc-ntr-hooks.test.ts 135. Including these, the pending change is 18 files, 581 insertions and 18 deletions: 599 changed lines. This is below the approximate 1,500-line cap. No staging or commit was performed.

```text
 packages/core/src/bonds/rules.ts                   |  2 +-
 .../__tests__/npc-interaction-data.test.ts         | 15 +++++++++
 packages/core/src/interaction/invariants.ts        |  4 +--
 packages/core/src/interaction/types.ts             |  2 +-
 .../src/__tests__/fixtures/p7e-e2-path-diff.ts     |  4 +--
 .../src/__tests__/guard-bot-self.test.ts           | 37 +++++++++++++++++++++-
 .../simulation/src/__tests__/guard-bot.test.ts     |  3 +-
 .../simulation/src/__tests__/guard-bot/commands.ts | 25 ++++++++++++++-
 packages/simulation/src/character-life-command.ts  |  7 +++-
 packages/simulation/src/household-week.ts          |  5 +--
 packages/simulation/src/npc-arcs-week.ts           |  1 +
 packages/simulation/src/npc-bonds-week.ts          |  4 +--
 packages/simulation/src/npc-interaction-command.ts |  3 ++
 packages/simulation/src/npc-interaction-week.ts    |  9 ++++--
 packages/ui/src/report-labels.ts                   |  2 +-
 15 files changed, 105 insertions(+), 18 deletions(-)
```

## Unrun release stages

Quiet rounds: not run. Base/candidate timing table and input/result hashes: not measured. Gates 1–7: not run. Smoke: not run. First-download bytes: not measured. Push: not run; no remote ref was created or verified in this release.

## Delivery

C:/Users/ADMIN/.t3/local-drafts/p7e-e3a/delivery

The accepted RED files remain in red-accepted/. The previous read-command HOLD was released explicitly by T3 Claude and its report is preserved under runner/released/GREEN-REPORT-read-hold.md. No deletion, force operation, PR, stash, reset or clean was performed.
