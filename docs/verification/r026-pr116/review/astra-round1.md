VERDICT: FAIL

# R-026 independent review, round 1

Astra · 2026-12-03 · `perf/r026-end-week`

| Reviewed object | Commit | Tree |
| --- | --- | --- |
| Base | `e2f4b781cde09950458cf92067aad5e317656b64` | `74af591e4a9567559b543e47b4054546bb145730` |
| Head | `bcb602ca56a86553c4fca1528745dcc436d0d048` | `184ab91ce840f16dccf9c7ed79dd6b6526fcd72d` |
| Binding WP and design | `1653aeb541e0c25a1e9c7b9be4c8756b2b7a6a0d` | `84094f446b7c3b40bf128d8f30c74c01a0b3a452` |

The three P1 findings below violate the WP's same-result or same-error requirement. They are source traces from the committed objects. All three use ordinary data records and current command revisions. The third uses an in-memory session with a shared reference. Paths below are relative to the repository root. Line numbers refer to head unless marked base.

## P1 — NPC commands skip the actual city's Planning checks

**Input and result.** Start with the three-NPC Planning fixture from `packages/simulation/src/__tests__/end-week-checks.test.ts:90`. Swap the first two entries of `city.tiles`, leaving their contents intact. Dispatch `UNASSIGN_NPC` for `npc_w1_guild_0` with the current revision. Base returns `INVALID_STATE`. Head returns success, increments the revision and retains the reordered map. The same missing guard affects `ASSIGN_NPC` and `MOVE_NPC_HOME` before their NPC-specific checks.

**Evidence.** Base `packages/simulation/src/world-npc.ts:30` calls `isNpcWorldSessionState` after the command, revision and report-phase checks. That validator passes the actual city into `isWorldSessionState`, which requires its Planning map to match the template tile by tile and verifies acquisition replay. See `packages/core/src/world/npc.ts:89`, `packages/core/src/world/session.ts:39` and `packages/core/src/trial/state.ts:92,107`. The live-session validator checks the actual city with `isTileTrialState` and pairs a fresh city with the original outside world at `packages/core/src/character/validate.ts:125–128`. The reordered map therefore passes both the initial and final live checks. Head calls the internal NPC handler at `packages/simulation/src/character-life-command.ts:72–73`. It goes straight from revision and phase to the clone at `packages/simulation/src/world-npc-apply.ts:25–28` and succeeds at lines 50–52. Restore the actual-city Planning constraints at their original precedence on this path.

## P1 — End Week changes a reachable INVALID_PLAN to EXECUTION_ERROR

**Input and result.** Start with the funded seed-42 session at `packages/simulation/src/__tests__/end-week-checks.test.ts:22`. Transfer one of the 100 residents of `weekly_middle` into a second cohort with a distinct ID and otherwise identical attributes. Issue `END_WEEK` with the current week and revision. Both versions accept the opening population of 99 + 1. Base returns `INVALID_PLAN`. Head returns `EXECUTION_ERROR`. Both discard the failed result.

**Evidence.** The initial cohort is defined at `packages/core/src/trial/society.ts:56`. The tile validator sums every cohort before comparing with society population at `packages/core/src/trial/state.ts:27–33`. Weekly resolution assigns the entire closing society population to `weekly_middle` alone at `packages/simulation/src/tile-trial-week.ts:113`, leaving the second cohort's one resident in place. The closing sum exceeds society population by one. Base `packages/simulation/src/tile-trial.ts:191` returns the capacity/workforce `INVALID_PLAN` for this invalid result. Head passes `false` at `packages/simulation/src/character-life-command.ts:74–76` and bypasses that return at `packages/simulation/src/tile-trial-apply.ts:192`. The final full validation still catches the mismatch at `packages/simulation/src/character-life-command.ts:156–158`, with a different error code and message. D5 was implemented as written. This input shows why the final check alone cannot meet the WP's error-parity requirement.

## P1 — Two NPCs sharing a life record receive the weekly update twice

**Input and result.** Use the three-NPC fixture above, with its unposted hall residents. Set the first NPC's life stress to 50 and give the second NPC a reference to that same life object. Issue a current `END_WEEK`. Base returns closing stress 45 for each of those two NPCs. Head returns 40 for each. The caller's shared life remains at 50 in both versions.

**Evidence.** The roster validator checks NPC life by value and enforces unique character IDs, names and posts at `packages/core/src/world/npc.ts:65–85`. It accepts two distinct adult NPCs sharing a life record. Base clones the roster at `packages/simulation/src/world-npc.ts:75` and then independently clones each life at `packages/simulation/src/npc-life-week.ts:17` via base `packages/simulation/src/character-life-command.ts:112`. Head's roster clone at `packages/simulation/src/world-npc-apply.ts:67` detaches the caller but preserves shared references within the roster. Head passes it directly to the loop at `packages/simulation/src/character-life-command.ts:113` and `packages/simulation/src/npc-life-week.ts:24–32`. Each unposted NPC subtracts five from the same object. See `packages/core/src/mansion/rules.ts:24–25` and `packages/core/src/data/npc-life.json:65`. Distinct life records can also share a nested history object, which matters when `recordNpcLifeEvent` writes it. Preserve per-NPC independence for the mutable parts of life that can be shared. A saved JSON fixture cannot exercise this reference pattern.

## Other review checks

| Check | Result of source inspection |
| --- | --- |
| Scope, LAW-01 and LAW-08 | Eight changed files, all on the allowlist including Correction 4. The diff is confined to simulation and its two test files. The package export map exposes the root at `packages/simulation/package.json:14`. Its barrel at `packages/simulation/src/index.ts:1–10` exports neither new module nor `applyNpcLifeWeek`. The latter is used by the dispatcher and by the existing copying wrapper. No CI, config, dependency, fixture or .github changes. |
| D1 and dispatcher coverage | `packages/simulation/src/character-life-command.ts:23–61` reuses the initial live result throughout. Fallen city still wins before raw command inspection. Item, purse, Mansion, acquisition and ANSWER_NOTICE keep their handlers, including the distinction between the two SET_TRAINING forms. Malformed, LOAD_TRIAL and unsupported command returns retain their positions. BUILD, REPLACE, UPGRADE, SET_WORKERS, SET_ENABLED, NEXT_WEEK and the eight society actions use the internal city path with the result check enabled at line 77. The NPC trio and END_WEEK have the differences above. |
| D4 and D5 | `packages/simulation/src/tile-trial-apply.ts:12` preserves the society/goodsStock INVALID_STATE and its message. Deleting goodsStock from the dispatcher input reaches the earlier world-session INVALID_STATE because the live tile guard requires that key (`packages/core/src/trial/state.ts:16,112–113`). The copied Tile Trial body retains the command checks and the INVALID_PLAN return at line 192 when enabled. The only dispatcher Tile Trial call that disables it is END_WEEK. |
| Public entry points | The signatures of executeTileTrialCommand, executeWorldNpcCommand, executeWorldNpcCityCommand and runNpcLifeWeek match base. The public tile and world-city wrappers retain their full input guards and enable the tile result check (`packages/simulation/src/tile-trial.ts:5–10`, `packages/simulation/src/world-npc.ts:35–43`). The public NPC wrapper checks shape/city, command fields, STALE_COMMAND, FORBIDDEN, then full-session INVALID_STATE at lines 14–30. Its internal handler repeats the field/revision/phase checks. Public runNpcLifeWeek still copies each NPC shell and deep-clones each life before weekly writes (`packages/simulation/src/npc-life-week.ts:16–18`). |
| Caller ownership and early exits, LAW-04 | Entry refusals precede writes. Wage preparation uses copy-on-write (`packages/simulation/src/household-week.ts:17–44`). NPC actions mutate a cloned world, and city actions clone city, NPCs and outside (`packages/simulation/src/world-npc-apply.ts:25–53,63–70`, `packages/simulation/src/tile-trial-apply.ts:28,106–108`). WEEK_MISMATCH exits before the weekly solver. A failed delegate returns at `packages/simulation/src/character-life-command.ts:78`. Post events and weekly events target the detached roster, including counter and recent-history assignments at `packages/simulation/src/npc-life-week.ts:8–13`. Player and profiles are cloned at dispatcher line 81. Household processing reads the opening roster and writes the detached closing roster. Later exceptions and final rejection discard this work. I found no write through to the input session. The third finding concerns sharing inside the returned roster. |
| Commit bcb602c | The sole changed line is `packages/simulation/src/world-npc.ts:42`. The guards are on lines 38 and 41. The new call constructs a shallow object from the same three validated field references. The assertion on outside is erased. No runtime check was added or removed. The object construction itself does run, so “type-only” describes the purpose and validation effect, rather than identical emitted JavaScript. |
| Existing assertions | The diff in `packages/simulation/src/__tests__/character-life-command.test.ts:9–10,317–331,348–357` retargets exactly two parametrized pairs. The public namespace stays available to the parity helper. Exact-once arguments, raw identity, mutation of nested output, equality of the original input, injected age 17 and exact EXECUTION_ERROR are all preserved. No case was removed, skipped, relaxed or given a longer timeout. |
| New assertions | `packages/simulation/src/__tests__/end-week-checks.test.ts:37,45,53,64,73,80` covers the six Task 1 cases, including the corrected fallen-city fixture. Lines 96–110 assert a three-NPC roster and 15 − 3 = 12 clones. Lines 112–129 assert unchanged input after success and WEEK_MISMATCH and exercise the public week function's life copy using an actual stress change. |
| LAW-02 and LAW-03 | The changed simulation code adds no DOM or UI import, random source or clock. The traced return values above still violate byte parity with base. |

**Execution evidence.** The requester supplied Claude Tester's D7 result with matching sampled hashes and Normal/Easy medians of 44.92 → 25.27 ms and 67.49 → 39.07 ms respectively. The requester also supplied Builder gates 1–7 at exit 0, 3,711 unit tests and 469 smoke passes. Those figures apply to the reported runs. This independent review used Git objects only for repository inspection and inferred the counterexample outcomes from source. It did not execute them.

## Git commands run

The WP was read first. Commands below use the requested worktree only as the Git object database entry point. The lookup of `packages/core/src/testing/npcs.ts` exited 1 because that path does not exist at head. The subsequent Git grep located the fixture in `packages/core/src/__tests__/helpers/npcs.ts`. All other listed Git commands succeeded.

```powershell
git show 1653aeb541e0c25a1e9c7b9be4c8756b2b7a6a0d:docs/superpowers/plans/2026-12-02-r026-end-week-perf.md
git show 1653aeb:docs/superpowers/specs/2026-12-02-r026-end-week-perf-design.md
git show -s --format="%H %T %P" e2f4b78 10dbaf5 84c0b73 bcb602c
git diff --stat e2f4b78 bcb602c
git diff --color-moved e2f4b78 bcb602c -- packages/simulation/src/character-life-command.ts packages/simulation/src/npc-life-week.ts packages/simulation/src/__tests__
git grep -n "^" bcb602c -- packages/simulation/src/world-npc.ts packages/simulation/src/world-npc-apply.ts packages/simulation/src/npc-life-week.ts
git diff --color-moved e2f4b78:packages/simulation/src/tile-trial.ts bcb602c:packages/simulation/src/tile-trial-apply.ts
git diff --color-moved e2f4b78:packages/simulation/src/world-npc.ts bcb602c:packages/simulation/src/world-npc-apply.ts
git grep -n -E 'function isLiveCharacterLifeSessionState|function isWorldNpcList|function isWorldSessionState|function isTileTrialState|npc-life-week|world-npc-apply|tile-trial-apply' bcb602c -- packages/core/src packages/simulation/src
git show bcb602c:packages/core/src/character/validate.ts
git show bcb602c:packages/core/src/world/npc.ts
git show bcb602c:packages/core/src/world/session.ts
git show bcb602c:packages/simulation/src/character-life-command.ts
git show bcb602c:packages/simulation/src/tile-trial.ts
git show --format=fuller bcb602c -- packages/simulation/src/world-npc.ts
git show bcb602c:packages/simulation/src/index.ts
git show bcb602c:packages/simulation/src/household-week.ts
git show bcb602c:packages/core/src/trial/state.ts
git show bcb602c:packages/core/src/world/npc-life.ts
git show bcb602c:packages/simulation/src/tile-trial-week.ts
git show bcb602c:packages/core/src/domain/canonical-state.ts
git show bcb602c:packages/core/src/world/npc-household.ts
git grep -n -E "cohorts|isTileTrialState|isTileTrialPlanningState|weekly_middle" bcb602c -- packages/simulation/src packages/core/src/trial/immigration.ts ':(exclude)**/__tests__/**'
git grep -n -E 'isAcquisitionReplay|function isMansionState|function isSocietyState' bcb602c -- packages/core/src
git grep -n -E 'structuredClone|END_WEEK|runTileTrialWeek|WEEK_MISMATCH' bcb602c -- packages/simulation/src/tile-trial-apply.ts
git grep -n -E 'stressRest|arousalDivisor' bcb602c -- packages/core/src/data/npc-life.json
git show bcb602c:packages/core/src/testing/npcs.ts
git grep -n "export .*withNpcs" bcb602c -- packages/core
git show bcb602c:packages/simulation/src/tile-trial-immigration.ts
git show bcb602c:packages/core/src/mansion/invariants.ts
git show bcb602c:packages/core/src/trial/acquisition-replay.ts
git grep -n -E 'isLiveCharacterLifeSessionState\(next\)|applyNpcLifeWeek|payNpcWages|return result|recordNpcLifeEvent|structuredClone' bcb602c -- packages/simulation/src/character-life-command.ts
git grep -n -E 'isNpcWorldSessionState|if \(!isTileTrialState\(next\)\)|runNpcLifeWeek|isLiveCharacterLifeSessionState\(next\)' e2f4b78 -- packages/simulation/src/world-npc.ts packages/simulation/src/tile-trial.ts packages/simulation/src/character-life-command.ts
git grep -n -E 'weekly_middle|createPopulationCohort' bcb602c -- packages/core/src/domain/population.ts packages/core/src/trial/society.ts packages/core/src/trial/factory.ts packages/core/src/trial/initial.ts
git show bcb602c:packages/core/src/__tests__/helpers/npcs.ts
git show bcb602c:packages/simulation/src/mansion-week.ts
git grep -n -E 'isTileTrialPlanningState|tiles.length !==|entry.value.id|cohort.count|societyPopulation\(s.society\) !==|isAcquisitionReplay\(raw\)|hasTileKeys' bcb602c -- packages/core/src/trial/state.ts
git grep -n -E 'return hasWeeklyKeys\(raw|isTileTrialPlanningState\(raw.city\)|isWorldSessionState\(\{ city: createSocietyState\(\)|isWorldNpcList\(raw.npcs|isNpcLife\(npc.life' bcb602c -- packages/core/src/world/npc.ts packages/core/src/world/session.ts packages/core/src/character/validate.ts
git grep -n -E 'hasWeeklyKeys\(raw|const history|return !!recent|stressRest|lustBase' bcb602c -- packages/core/src/world/npc-life.ts packages/core/src/data/npc-life.json
git diff 84c0b73 bcb602c --stat
git grep -n -E 'CMD|COMMAND_TYPES|isAcquisitionCommand' bcb602c -- packages/simulation/src/item-command.ts packages/simulation/src/purse-command.ts packages/simulation/src/mansion-command.ts packages/simulation/src/npc-acquisition.ts
git grep -n -E 'CalledExactlyOnceWith|toBe\(raw\)|tampered|age = 17|toEqual\(before\)|toEqual\(executionError\)' bcb602c -- packages/simulation/src/__tests__/character-life-command.test.ts
git grep -n -E 'function npcCityPostActive|npcCityPostActive =|postTileId: null' bcb602c -- packages/core/src/world packages/core/src/mansion
git show bcb602c:packages/core/src/domain/population.ts
git grep -n -E 'isLiveCharacterLifeSessionState|isCharacterLifeSessionState|UNASSIGN_NPC|invalid.*map' e2f4b78 -- packages/simulation/src/__tests__/character-life-command.test.ts
git diff --check e2f4b78 bcb602c
git grep -n -E 'export function|structuredClone' e2f4b78 -- packages/simulation/src/npc-life-week.ts packages/simulation/src/world-npc.ts packages/simulation/src/tile-trial.ts
git grep -n -E 'isAcquisitionCommand|const fields|: \[' bcb602c -- packages/simulation/src/npc-acquisition.ts
git show bcb602c:packages/simulation/src/workshop-operation.ts
git grep -n -A3 'function npcCityPostActive' bcb602c -- packages/core/src/mansion/rules.ts
git grep -n -E 'isLiveCharacterLifeSessionState\(s\)|Report-phase|phase' bcb602c -- packages/simulation/src/__tests__/character-life-command.test.ts
git grep -n -E 'function createCharacterLifeSession|createNpcWorldSession' bcb602c -- packages/core/src/character
git grep -n -E 'function session|^it\(|^it.each|POST_TASK1_END_WEEK_CLONES' bcb602c -- packages/simulation/src/__tests__/end-week-checks.test.ts
git grep -n -E 'cohort|initial' bcb602c -- packages/core/src/trial/society.ts
git grep -n -E 'acquisition|next = |type ===' bcb602c -- packages/simulation/src/tile-trial-apply.ts
git grep -n -E 'export|apply' bcb602c -- packages/simulation/src/index.ts packages/simulation/package.json
git show -s --format="%H %T" 1653aeb541e0c25a1e9c7b9be4c8756b2b7a6a0d
git grep -n -A22 'function acquisitionWeekReport' bcb602c -- packages/simulation/src/npc-acquisition.ts
git show bcb602c:packages/simulation/package.json
git show bcb602c:packages/core/src/trial/society.ts
```
