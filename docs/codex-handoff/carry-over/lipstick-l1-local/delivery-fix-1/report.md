# Lipstick L1 fix-1 — TASK-54 / PR #165

Builder fix complete and pushed: [PR #165](https://github.com/tanntran2000/Build-Settlement/pull/165). Gates 1–7 passed at the exact head. Independent re-review remains with the Orchestrator (TASK-55). No browser/full smoke, merge, new file in the repository or worktree was created.

## Revisions and authority

| Revision | SHA |
|---|---|
| Base | `66b0f15760b4c7b9213cdfcb8b28f4cacf1d97a7` |
| Base tree | `0aa7bc3110ef9f65646b4f3c6932ec9c939ccb07` |
| Tested/pushed head | `225725f566c70895d34c0b9946b9d6f06d609c2c` |
| Tested tree | `cb5e16ff1369cd556a11811a68cb3cf8c4dbe954` |
| test: findings of TASK-54 | `9f367b16cb5967ae3f10ca1ec2eb7585e002ad3f` |
| fix: limit how long prints and lipstick last | `89a23a2aafbd83ca5fd108f1b2a19065d8dbc4e7` |
| test: preserve the print region literal type | `225725f566c70895d34c0b9946b9d6f06d609c2c` |

Authority: TASK-54 at `4e3eab05`, the Orchestrator's [response](orchestrator-review.txt), Decisions 3–4 of [plan 576ca86d](authority.txt). Owner approval, verbatim: **“Duyệt kế hoạch son môi”**; **“Duyệt file và test L1”**. All changes stay within the eight fix-1 paths.

## Fix and test evidence

| Finding | Change / proof |
|---|---|
| P2 duration | Prints satisfy `0 ≤ untilWeek − W < printWeeks`; worn lipstick satisfies the same comparison with `weeks`. Product reads default/Peach/Strawberry durations from NPC_LIPSTICK. |
| P3 detached rows | Before returning current rows, Lord prints are rechecked at city week beside the scene check; an expired print with action week W−1 throws `characters:player` and leaves source rows equal. |
| P3 golden | Test restored byte-for-byte from main `49a29409`. Golden JSON unchanged. Even `GENERATE_LIPSTICK_GOLDEN=1` now passes 4/4 without writing: [hash proof](golden-flag-proof.json). |
| P3 type | Historical guard narrows to `Omit<PlayerCharacter, 'prints' | 'scene'>`; exact expectTypeOf assertion fails on RED and passes on GREEN. No new cast. |
| Oracle | Guard-bot condition oracle independently checks print 1/2 and wear 4/2 durations, without calling the product function for either upper limit. |

Added 36 edge cases: Lord print, NPC print and worn lipstick × normal/override colour × last-valid/first-invalid week × core/Import/detached rows. Cherry/Peach prints and Cherry/Strawberry wear are covered. A separate case checks the stale action clock and preserved rows; one checks the precise historical type. Existing assertions, thresholds and timeouts are unchanged. No test starting state needed correction.

| Run | Counts / result | Exit | Log |
|---|---|---|---|
| RED at 9f367b16 | 64 total; 45 pass; 19 fail; 18 too-long routes + stale-clock row refusal fail | 1 | [RED](red.txt), [JSON](red.json) |
| RED typecheck | Exact historical type assertion fails TS2344 | 2 | [typecheck](red-typecheck.txt) |
| GREEN focused | 129 total; 129 pass; 0 fail; five files | 0 | [GREEN](green.txt), [JSON](green.json) |
| GREEN typecheck | Historical Omit assertion compiles | 0 | [typecheck](green-typecheck.txt) |
| Golden with former write flag | 4/4; identical bytes before/after | 0 | [flag run](golden-flag.txt) |
| Exact-head full unit | 6024 total; 6024 pass; 0 fail; 432 files; 0 pending | 0 | [unit](gate-6.txt), [JSON](gate-6.json) |

## Exact-head gates and push

Each command ran in order at `225725f566c70895d34c0b9946b9d6f06d609c2c` / `cb5e16ff1369cd556a11811a68cb3cf8c4dbe954`, from a clean worktree. UTC start/end, full output and exits are in [gates.txt](gates.txt) and each log; metadata in [gates-results.json](gates-results.json).

| Gate | Command | Exit | Log |
|---|---|---|---|
| 1 | `git diff --check origin/main...HEAD` | 0 | [gate 1](gate-1.txt) |
| 2 | `npm run lint` | 0 | [gate 2](gate-2.txt) |
| 3 | `npm run typecheck` | 0 | [gate 3](gate-3.txt) |
| 4 | `npm run check:architecture` | 0 | [gate 4](gate-4.txt) |
| 5 | `npm run test:architecture` | 0 | [gate 5](gate-5.txt) |
| 6 | `npm test -- --reporter=default --reporter=json --outputFile=C:/Users/ADMIN/.t3/local-drafts/lipstick-l1/delivery-fix-1/gate-6.json` | 0 | [gate 6](gate-6.txt) |
| 7 | `npm run build` | 0 | [gate 7](gate-7.txt) |

Push ran immediately after gate 7 and the remote head was checked: [push.txt](push.txt), [push-verification.json](push-verification.json). Local worktree is clean. PR checks at handoff are in [pr-status.json](pr-status.json); no wait or review result is implied by the local gates.

## Scope and delivery

- `packages/core/src/condition/invariants.ts`
- `packages/core/src/lipstick/__tests__/invariants.test.ts`
- `packages/core/src/lipstick/invariants.ts`
- `packages/persistence/src/__tests__/upgrade-v20.test.ts`
- `packages/persistence/src/session-records.ts`
- `packages/persistence/src/upgrade-v20.ts`
- `packages/simulation/src/__tests__/catalog-golden.test.ts`
- `packages/simulation/src/__tests__/guard-bot/properties.ts`

[scope-audit.json](scope-audit.json): no outside path, BOM/EOF delta, golden JSON change or change to either retained branch. The restored golden test equals main exactly. [fix-1.patch](fix-1.patch) is the complete patch against the supplied base. No product number, rule or scene text was added. All NPCs remain adult women. One permitted test-typing correction followed the first gate-3 failure: the new core array now retains the hand literal type, with the same data and assertions. [Attempt-1 gate-3 output](attempt-1-gate-3.txt) is preserved; all seven gates were restarted at the corrected commit. No product fix failed, and no HOLD or unanswered rule question remains.

Execution environment retained: `C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1`, for the Tester handoff. `feat/lipstick-l1` and `feat/end-week-speed` remain at their original refs; no storage reclaimed. Delivery stays in the assigned local-drafts folder for the Orchestrator to publish on the docs branch.
