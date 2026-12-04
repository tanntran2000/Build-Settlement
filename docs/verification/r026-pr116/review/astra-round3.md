VERDICT: PASS

# R-026 independent code review, round 3

Astra · 2026-12-04 · `perf/r026-end-week`

| Reviewed object | Commit | Tree |
| --- | --- | --- |
| Head | `afcfa575c063930f110f1a918e04097bd1d7745d` | `8a220bcbfdd2a088d12e9ea483dc1fcb6f7454af` |
| Base on main | `e2f4b781cde09950458cf92067aad5e317656b64` | `74af591e4a9567559b543e47b4054546bb145730` |
| Binding WP and design | `4a894cbba253f53d79e0bc0dc5d677303bae76db` | `5433bff573a64e2d4d5ef7772838665ef1df8bac` |

## Findings by severity

| Severity | Result |
| --- | --- |
| P1 · blocks merge | None. The NPC revision-read defect is closed at both entry points. |
| P2 · should fix | None. I found no in-scope stable-data input for which the dispatcher changes the successful state, report, error code or error message. |
| P3 · note | Claude's D7 measurement for this head is pending in the supplied evidence. The earlier performance result belongs to `82baa78`. |

References below use lines at the reviewed head and paths relative to `packages/simulation/src/` unless otherwise indicated.

## Disposition of earlier findings

| Prior finding | Evidence at reviewed head |
| --- | --- |
| Round 2 · NPC command revision reads | The two hunks in the base-to-head `world-npc.ts` diff cover imports and the tail of the city wrapper. The complete exported `executeWorldNpcCommand` at `world-npc.ts:12–58` is byte-identical to base. Line 27 captures the command and line 28 compares the revision. The NPC trio forwards the original command to this export at `character-life-command.ts:73–74`. The exact-name search for `applyWorldNpcCommand` found no occurrence in packages. The Proxy at `__tests__/end-week-checks.test.ts:163–170` returns the current revision on its first two value reads and a stale revision thereafter. The two rows at lines 173–182 each require success, revision + 1 and a caller session equal to its snapshot. This pins the observable base result for both entry points. |
| Round 2 · repeated session inspection | Resolved by the owner's Correction 6, “Duyệt cách A”. The binding scope at `docs/superpowers/plans/2026-12-02-r026-end-week-perf.md:181` covers session data with stable answers. D1 retains the live result at `character-life-command.ts:24`. |
| Round 1 · reordered Planning map | The exported NPC handler still runs the actual-world check after revision and phase at `world-npc.ts:28–30`. The swapped pair fails the template comparison in `packages/core/src/trial/state.ts:91–92`. The regression at `__tests__/end-week-checks.test.ts:131–137` requires the full base `INVALID_STATE` error and unchanged input. |
| Round 1 · split cohort at End Week | The unconditional result check at `tile-trial-apply.ts:192` returns `INVALID_PLAN` with “The action exceeds building capacity or the shared workforce pool.” The city delegate forwards both fields at `world-npc-apply.ts:14–15`. The extra cohort at `__tests__/end-week-checks.test.ts:140–149` pins the code and unchanged input. The moved-body diff confirms the message. |
| Round 1 · shared life record | `character-life-command.ts:114–115` uses the base `runNpcLifeWeek` implementation. Each NPC gets a fresh clone of its life before the stress adjustment at `npc-life-week.ts:17–24`. The regression at `__tests__/end-week-checks.test.ts:152–159` requires closing stress 45 for each NPC and opening stress 50 on the caller's shared record. |

## Dispatcher coverage and error order

| Commands or branch | Base-to-head comparison |
| --- | --- |
| Common entry and refusals | `character-life-command.ts:23–59` preserves fallen-city precedence, malformed-command and LOAD_TRIAL refusals, the society-action guard, unsupported-action handling and invalid-session errors. Repeating the same pure validation on stable session data yields the cached answer. |
| Item, purse, Mansion, acquisition and ANSWER_NOTICE | Every member of the unchanged dispatch tables in `item-command.ts:8`, `purse-command.ts:7`, `mansion-command.ts:10` and `npc-acquisition.ts:12–20` reaches its base handler with the same arguments. `character-life-command.ts:43–47` preserves the field-based distinction between Mansion and society SET_TRAINING. ANSWER_NOTICE still calls its original handler at line 59. |
| ASSIGN_NPC, UNASSIGN_NPC, MOVE_NPC_HOME | Same raw object, exported handler, full-world validation and success/error construction. See `character-life-command.ts:73–74` and `world-npc.ts:12–58`. |
| BUILD, REPLACE, UPGRADE, SET_WORKERS, SET_ENABLED, NEXT_WEEK and END_WEEK | The live guard checks the city, outside and roster at `packages/core/src/character/validate.ts:125–128`. These cover the component predicates at `world-npc.ts:64–67`. For END_WEEK, the intervening wage step at `household-week.ts:23–44` debits only affordable wages, bounds unpaid-week arithmetic and clamps obedience and affection. It preserves the opening city and roster invariants or throws into the same dispatcher catch. The moved tile body retains the command, revision, phase, pending-card and expected-week checks, all messages and the result check. The world delegate preserves the report, post cleanup and error forwarding at `world-npc-apply.ts:11–21`. |
| ENACT_LAW, REPEAL_LAW, CHOOSE_CARD_OPTION, EXTEND_WALL, society SET_TRAINING, CLEAR, SET_RESEARCH, BUILD_DEEP_SHAFT | `character-life-command.ts:52–57,78` preserves eligibility and routes all eight through the same moved tile body. The base-to-head blob diff shows that only its entry signature and redundant full input guard changed. The society and goodsStock guard remains at `tile-trial-apply.ts:12`. |

## Scope, public API and invariants

- **LAW-01 and LAW-08.** The net diff is seven files, 435 insertions and 222 deletions. The five production files are the dispatcher, tile and world wrappers, and their two internal apply modules. The two test files are the new End Week coverage and the Correction 4 dispatcher cases. All seven are allowlisted. CI, configuration, dependencies, fixtures and `.github/` have no diff. The unchanged barrel at `index.ts:1–10` re-exports neither internal module.
- **Public entry points.** `executeTileTrialCommand` retains its base signature, full input guard and error boundary at `tile-trial.ts:5–10`. The internal function retains the cheap presence check and all command and output checks. `executeWorldNpcCityCommand` retains its base signature and checks shape, city, roster and outside before command inspection at `world-npc.ts:61–68`. The full NPC handler and the entire `npc-life-week.ts` file match base, including their signatures and validation order.
- **Test integrity.** The sole modified pre-existing test file retains the two detachment rows and two invalid-output rows. `__tests__/character-life-command.test.ts:317–331` checks exact-once arguments and raw identity, mutates all five nested result components and compares the original session with its snapshot. Lines 348–358 still inject age 17, require the exact execution error and compare the caller's session with its snapshot. Only the city spy target and its expected internal arguments change. The second test file is wholly additive relative to base. No base test was deleted, skipped, weakened or given a longer timeout.
- **LAW-04.** Wage preparation uses replacement records at `household-week.ts:32–44`. NPC commands clone the world at `world-npc.ts:31`. City commands clone the city at `tile-trial-apply.ts:28`, clone the roster before clearing posts and clone outside at `world-npc-apply.ts:18–20`. Player and profiles are cloned at `character-life-command.ts:81–82`. The weekly life and household updates operate on detached records. The final live-session guard at line 157 retains base strictness. I found no new write through to the caller on success or failure.
- **LAW-02 and LAW-03.** The production diff uses simulation-local modules and existing core types and functions. It adds no DOM or UI dependency, clock, random source or change to seeded simulation logic.

## Execution evidence

This verdict covers independent inspection of committed source. The requester reports that Claude observed the two revision regressions fail at `82baa78` and pass with the base NPC file. For `afcfa57`, the Builder reports typecheck exit 0, 1,428 simulation tests passed, local gates 1–7 exit 0 with 3,716 unit tests, and 469 smoke tests passed. I did not rerun these checks or the benchmark. The review produced only the requested external verdict.

## Git commands run

Repository reads used the named Git objects. Both prior verdicts were read separately from the specified external drafts. The exact-name grep for the removed NPC helper exited 1 (no match). The remaining Git commands exited 0.

```powershell
git show 4a894cb:docs/superpowers/plans/2026-12-02-r026-end-week-perf.md
git show 4a894cb:docs/superpowers/specs/2026-12-02-r026-end-week-perf-design.md
git diff --stat e2f4b78 afcfa57
git show -s --format='%H %T %P' e2f4b78 10dbaf5 84c0b73 bcb602c 82baa78 afcfa57 4a894cb
git diff e2f4b78 afcfa57 -- packages/simulation/src/world-npc.ts packages/simulation/src/character-life-command.ts packages/simulation/src/__tests__/character-life-command.test.ts
git diff e2f4b78:packages/simulation/src/tile-trial.ts afcfa57:packages/simulation/src/tile-trial-apply.ts
git grep -n '^' afcfa57 -- packages/simulation/src/world-npc-apply.ts packages/simulation/src/tile-trial.ts packages/simulation/src/household-week.ts
git grep -n '^' afcfa57 -- packages/simulation/src/character-life-command.ts
git grep -n '^' afcfa57 -- packages/simulation/src/__tests__/end-week-checks.test.ts
git show afcfa57:packages/core/src/world/npc-household.ts
git show afcfa57:packages/core/src/character/validate.ts
git show afcfa57:packages/core/src/world/npc.ts
git show afcfa57:packages/simulation/src/character-life-command.ts
git show afcfa57:packages/simulation/src/world-npc.ts
git show afcfa57:packages/core/src/domain/canonical-state.ts
git show afcfa57:packages/core/src/trial/state.ts
git show afcfa57:packages/core/src/mansion/invariants.ts
git grep -n -E 'COMMAND_TYPES|isAcquisitionCommand|^  [A-Z_]+:' afcfa57 -- packages/simulation/src/item-command.ts packages/simulation/src/purse-command.ts packages/simulation/src/mansion-command.ts packages/simulation/src/npc-acquisition.ts
git grep -n -E 'applyWorldNpcCommand|world-npc-apply|tile-trial-apply' afcfa57 -- packages/simulation/src
git diff --exit-code e2f4b78 afcfa57 -- packages/simulation/src/index.ts packages/simulation/src/npc-life-week.ts
git diff --check e2f4b78 afcfa57
git show afcfa57:packages/core/src/world/arrays.ts
git show afcfa57:packages/core/src/mansion/rules.ts
git grep -n -E 'trialSafe|structuredClone|isTileTrialState\(next\)|STALE_COMMAND|WEEK_MISMATCH' afcfa57 -- packages/simulation/src/tile-trial-apply.ts packages/simulation/src/tile-trial-week.ts
git show afcfa57:packages/simulation/src/index.ts
git show afcfa57:packages/simulation/src/npc-life-week.ts
git diff 82baa78 afcfa57 --stat
git grep -n -E 'toHaveBeenCalledExactlyOnceWith|toBe\(raw\)|tampered|age = 17|toEqual\(before\)|toEqual\(executionError\)' afcfa57 -- packages/simulation/src/__tests__/character-life-command.test.ts
git diff e2f4b78 afcfa57 -- packages/simulation/src/world-npc.ts
git grep -n -A4 'trialSafe' afcfa57 -- packages/simulation/src/workshop-operation.ts
git show afcfa57:packages/simulation/src/__tests__/end-week-checks.test.ts
git grep -n -w 'applyWorldNpcCommand' afcfa57 -- packages
git grep -n -E 'executeWorldNpcCommand|executeWorldNpcCityCommand|runNpcLifeWeek|isLiveCharacterLifeSessionState\(next\)' afcfa57 -- packages/simulation/src/world-npc.ts packages/simulation/src/npc-life-week.ts packages/simulation/src/character-life-command.ts
git diff --name-only e2f4b78 afcfa57
git grep -n -E 'Correction 5|Correction 6|Finding 2 is a scope' 4a894cb -- docs/superpowers/plans/2026-12-02-r026-end-week-perf.md
```
