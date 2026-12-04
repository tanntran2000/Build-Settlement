VERDICT: FAIL

# R-026 independent review, round 2

Astra, 2026-12-04. All three round-1 P1s close at the reviewed head. Two separate input-parity findings block approval under the binding WP. Both require a live JavaScript Proxy whose response changes on repeated inspection. I found no different result for an ordinary, stable data session and command, including the three round-1 inputs.

| Evidence | Git object |
| --- | --- |
| Reviewed branch and head | `perf/r026-end-week` at `82baa781242bbeb0f746b34d3ff03aebdccca50d` |
| Reviewed tree | `c7af942eba3e8c7200d3b075a2f0255a4c2f3e51` |
| Base and tree | `e2f4b781cde09950458cf92067aad5e317656b64` / `74af591e4a9567559b543e47b4054546bb145730` |
| Binding WP and design | `1fcf2fdd62d901b45f63a417cc5de0d83d563325`, including Corrections 4 and 5 |
| Implementation ancestry, oldest first | `10dbaf5`, `84c0b73`, `bcb602c`, `82baa78` |

The findings are source traces from Git objects. Simulation paths below are relative to `packages/simulation/src/`. References identify head lines unless marked base.

## P1 — The exported NPC handler can reject an unassignment that succeeds on base

Use the valid three-NPC Planning fixture from `__tests__/end-week-checks.test.ts:89`, with its original tile order. Dispatch `UNASSIGN_NPC` for its first NPC. Wrap the command in a Proxy that forwards all operations except reads of `expectedRevision`. On its first two value reads it returns the current revision. On its third it returns −1. The session and command target stay unchanged. The repository already uses this kind of changing field read in a simulation transaction test at `__tests__/society-command-transaction.test.ts:142–150`.

- **Base succeeds.** The dispatcher reads the type from its descriptor. Base `world-npc.ts:27` reads the revision once when spreading the command, and line 28 compares the second read. Both are current. The valid world passes line 30. Lines 54–56 clear the post and return the incremented revision.
- **Head returns `STALE_COMMAND`, “The plan changed. Refresh the action before retrying.”** The dispatcher passes the original raw command at `character-life-command.ts:73–74`. The wrapper reads the revision at `world-npc.ts:26`. After the full world check, line 30 forwards the same raw object. The internal handler spreads it at `world-npc-apply.ts:24` and compares it again at line 25. That comparison receives the third value. `hasWeeklyKeys` inspects descriptors, so those checks do not add value reads (`packages/core/src/domain/canonical-state.ts:21–32`).

The same duplicated command parsing is reachable through the exported NPC API directly. Correction 5 removed the dispatcher's need to bypass this wrapper for any NPC command. Keeping the base NPC handler intact would preserve its command capture and revision precedence.

## P1 — A cached live-session check can change a refusal into a successful BUILD

Use the funded seed-42 Planning session and the plain, current-revision `BUILD` for a logging building on `forest-1` from `__tests__/end-week-checks.test.ts:22–30,45–50`. Wrap only the top-level session in a Proxy. Its first prototype inquiry returns the ordinary target prototype and subsequent prototype inquiries throw. All field access, own keys and descriptors forward to the ordinary target. The underlying session stays valid and unchanged.

- **Base returns `INVALID_STATE`, “World session is invalid; nothing was changed.”** The fallen-city check at base `character-life-command.ts:23` performs the first live validation. The main guard at base line 55 performs the second. The live validator checks the top-level key set at `packages/core/src/character/validate.ts:120–128`. That check calls `Object.getPrototypeOf` and converts a thrown inspection into false at `packages/core/src/domain/canonical-state.ts:21–33`.
- **Head succeeds.** The first validation succeeds at `character-life-command.ts:24`. Line 57 reuses that result. Lines 65–66 assemble the world from the target's ordinary city, outside and NPC fields. Line 78 sends this world into the city handler. The handler copies the ordinary fields at `tile-trial-apply.ts:28` and `world-npc-apply.ts:67–69`. The dispatcher builds a fresh top-level result at `character-life-command.ts:81–82` and validates that object at line 157. Nothing inspects the prototype of the original top-level Proxy a second time.

The same input boundary affects other command families. For example, with a fresh copy of that session Proxy and a plain `SET_LEVY` carrying `percent: 0` and `expectedRevision: -1`, base returns the same `INVALID_STATE` at base `character-life-command.ts:38`. Head reaches `purse-command.ts:23–24` through `character-life-command.ts:40–41` and returns `STALE_COMMAND`, “The purse changed. Try again.” D1 assumes that repeating validation cannot change its answer. That assumption holds for stable data. The WP's same-result requirement and the public `unknown` boundary do not specify that limitation.

## Round-1 closure

| Round-1 input | Head result and evidence |
| --- | --- |
| Reordered Planning tiles | All three NPC actions call the exported `executeWorldNpcCommand` at `character-life-command.ts:73–74`. After command, revision and phase checks, `world-npc.ts:28` validates the actual world. The map comparison follows `packages/core/src/world/npc.ts:89`, `packages/core/src/world/session.ts:39` and `packages/core/src/trial/state.ts:91–92`. The swapped tiles yield base's `INVALID_STATE` and “World session is invalid; nothing was changed.” The return precedes the clone and all writes. `__tests__/end-week-checks.test.ts:131–137` asserts the full error and input equality for UNASSIGN_NPC. |
| Split cohort at End Week | `tile-trial-week.ts:113` assigns the closing population to the middle cohort, leaving the extra resident in place. `packages/core/src/trial/state.ts:27–33` checks the total. `tile-trial-apply.ts:192` returns base's `INVALID_PLAN` and “The action exceeds building capacity or the shared workforce pool.” The city delegate forwards both fields at `world-npc-apply.ts:63–64`. Both apply signatures omit the switch (`tile-trial-apply.ts:8`, `world-npc-apply.ts:57`). `__tests__/end-week-checks.test.ts:140–149` asserts the failure code and unchanged input. It does not assert the message, which is verified by the blob diff against base. |
| One life record shared by two NPCs | The requested diff for `npc-life-week.ts` is empty. `character-life-command.ts:114–115` calls `runNpcLifeWeek` and installs its roster. `npc-life-week.ts:17` deep-copies each life independently before applying rest at line 24. Rest is five at `packages/core/src/data/npc-life.json:65`. `__tests__/end-week-checks.test.ts:152–159` requires success, closing stress 45 for each NPC and opening stress 50 on the caller's shared record. |

## Other acceptance checks

- **Tests.** `__tests__/end-week-checks.test.ts:33–42` asserts success and counts of `[2, 1, 0, 0]` in live-session, Tile Trial, roster, outside-world order. Lines 96–109 require success and exactly 15 clones for three NPCs. In `__tests__/character-life-command.test.ts:317–331`, both cases still require one call with the expected arguments, strict raw identity, nested mutations in all five output components, and equality of the frozen input to its snapshot. Lines 348–358 still inject age 17, expect the full `EXECUTION_ERROR` defined at line 83 and compare the input to its snapshot. The base-to-head diff shows no existing test deletion, skip, relaxed assertion or timeout increase.
- **Dispatcher coverage.** For stable data the original guards and delegates cover all item commands (`item-command.ts:8`), purse commands (`purse-command.ts:7`), Mansion commands (`mansion-command.ts:10`) and acquisition commands (`npc-acquisition.ts:12–20`). `character-life-command.ts:35–59` preserves ANSWER_NOTICE and distinguishes Mansion SET_TRAINING from society SET_TRAINING by fields. BUILD, REPLACE, UPGRADE, SET_WORKERS, SET_ENABLED, NEXT_WEEK and END_WEEK use the moved Tile Trial body, as do ENACT_LAW, REPEAL_LAW, CHOOSE_CARD_OPTION, EXTEND_WALL, SET_TRAINING, CLEAR, SET_RESEARCH and BUILD_DEEP_SHAFT. The old city guards match the three component checks in `packages/core/src/character/validate.ts:125–127`. For END_WEEK, wage preparation at `household-week.ts:17–44` preserves those component invariants. The tile-body diff shows the same command checks, messages, output check and report construction. Fallen-city precedence remains at `character-life-command.ts:24–25`. The two P1s above identify where this reasoning fails for changing inputs.
- **Scope and API.** The net diff contains seven files, all on the corrected allowlist. They are `character-life-command.ts`, `world-npc.ts`, `world-npc-apply.ts`, `tile-trial.ts`, `tile-trial-apply.ts` and the two named test files. The package barrel at `index.ts:1–10` has the base bytes and exposes neither internal module. The four public signatures match base at `tile-trial.ts:5`, `world-npc.ts:11,35` and `npc-life-week.ts:16`. The public Tile Trial wrapper keeps invalid-input precedence at `tile-trial.ts:8`. The public city wrapper checks session shape, city, roster and outside at `world-npc.ts:38–42`. The public NPC handler has the read-order exception above. The diff includes no CI, configuration, dependency or .github change.
- **Copy safety.** The changed code writes to the cloned world at `world-npc-apply.ts:27`, cloned city at `tile-trial-apply.ts:28` and cloned roster at `world-npc-apply.ts:67`. Outside is cloned at line 69. Wages use replacement records at `household-week.ts:32–44`. Events run on detached NPCs, and player and profiles are cloned at `character-life-command.ts:81–90`. Weekly household writes follow the base per-NPC life copies at `npc-life-week.ts:17`. Early returns and the final failed validation discard the candidate state. I found no simulation write through to the source session on either outcome and no additional mutable sharing in a returned roster.
- **Architecture and determinism.** The production diff introduces only simulation-local imports and existing core dependencies. It introduces no DOM or UI import, random source or clock. The P1s concern observable validation results.
- **Execution evidence.** The requester reports that Claude's three round-1 regressions failed at `bcb602c` and passed on base. For `82baa78` the Builder reports typecheck and gates 1–7 at exit 0, 3,714 unit tests and 469 smoke passes. Performance remeasurement is separate. This independent review used source inspection and did not execute a test, build, script or performance run.

## Git commands run

The WP was read first. The previous verdict was read from the requested external draft. Repository inspection used committed objects only. The byte-equality and whitespace checks exited 0. The search for `checkResult|applyNpcLifeWeek` exited 1 with no matches.

```powershell
git show 1fcf2fdd62d901b45f63a417cc5de0d83d563325:docs/superpowers/plans/2026-12-02-r026-end-week-perf.md
git show 1fcf2fdd62d901b45f63a417cc5de0d83d563325:docs/superpowers/specs/2026-12-02-r026-end-week-perf-design.md
git diff --stat e2f4b78 82baa78
git show -s --format="%H %T %P" 82baa78 bcb602c 84c0b73 10dbaf5 e2f4b78
git diff e2f4b78 82baa78 -- packages/simulation/src/npc-life-week.ts
git diff e2f4b78 82baa78 -- packages/simulation/src/character-life-command.ts packages/simulation/src/__tests__/character-life-command.test.ts
git diff e2f4b78:packages/simulation/src/tile-trial.ts 82baa78:packages/simulation/src/tile-trial-apply.ts
git diff e2f4b78:packages/simulation/src/world-npc.ts 82baa78:packages/simulation/src/world-npc-apply.ts
git grep -n '^' 82baa78 -- packages/simulation/src/world-npc.ts packages/simulation/src/tile-trial.ts packages/simulation/src/npc-life-week.ts packages/simulation/src/__tests__/end-week-checks.test.ts
git show 82baa78:packages/core/src/character/validate.ts
git show 82baa78:packages/simulation/src/character-life-command.ts
git show 82baa78:packages/simulation/src/household-week.ts
git show 82baa78:packages/core/src/world/npc-household.ts
git show 82baa78:packages/simulation/src/__tests__/end-week-checks.test.ts
git show 82baa78:packages/simulation/src/tile-trial.ts
git show 82baa78:packages/core/src/domain/canonical-state.ts
git show 82baa78:packages/core/src/trial/state.ts
git show 82baa78:packages/core/src/world/npc.ts
git show 82baa78:packages/core/src/mansion/invariants.ts
git grep -n -E 'COMMAND_TYPES|const fields|isAcquisitionCommand|^export ' 82baa78 -- packages/simulation/src/item-command.ts packages/simulation/src/purse-command.ts packages/simulation/src/mansion-command.ts packages/simulation/src/npc-acquisition.ts packages/simulation/src/index.ts
git grep -n -E 'structuredClone|POST_TASK1|runNpcLifeWeek|trialSafe|isLiveCharacterLifeSessionState\(next\)|if \(!isTileTrialState\(next\)\)|apply(WorldNpcCity|TileTrial)Command' 82baa78 -- packages/simulation/src/tile-trial-apply.ts packages/simulation/src/world-npc-apply.ts packages/simulation/src/npc-life-week.ts packages/simulation/src/character-life-command.ts
git grep -n -E -i 'proxy|revok|getter|accessor|hostile|side effect|descriptor' 82baa78 -- packages/simulation/src/__tests__/character-life-command.test.ts packages/simulation/src/__tests__/world-npc-command.test.ts packages/simulation/src/__tests__/tile-trial.test.ts
git show 82baa78:packages/simulation/src/npc-life-week.ts
git grep -n -E 'trialSafe =|function trialSafe|function buildItemWeekContext|unpaidObedienceLoss|unpaidAffectionLoss' 82baa78 -- packages/simulation/src/tile-trial-week.ts packages/core/src
git grep -n -A7 'const fields' 82baa78 -- packages/simulation/src/npc-acquisition.ts
git grep -n -E 'toHaveBeenCalledExactlyOnceWith|toBe\(raw\)|tampered|age = 17|toEqual\(before\)|executionError|shared|cloneCount|VERDICT' 82baa78 -- packages/simulation/src/__tests__/character-life-command.test.ts packages/simulation/src/__tests__/end-week-checks.test.ts
git grep -n -A24 'function acquisitionWeekReport' 82baa78 -- packages/simulation/src/npc-acquisition.ts
git grep -n -A28 'const fields\|function executePurseCommand' 82baa78 -- packages/simulation/src/purse-command.ts
git grep -n -E 'const live|isLiveCharacterLifeSessionState\(session\)|Object.keys\(raw\)|executePurseCommand|hasWeeklyKeys\(raw|expectedRevision' e2f4b78 -- packages/simulation/src/character-life-command.ts packages/simulation/src/purse-command.ts
git diff --check e2f4b78 82baa78
git diff bcb602c 82baa78 --stat
git grep -n -E 'checkResult|applyNpcLifeWeek' 82baa78 -- packages/simulation/src
git grep -n -E 'trialSafe|stressRest|weekly_middle' 82baa78 -- packages/simulation/src/tile-trial-week.ts packages/core/src/data/npc-life.json
git grep -n -i -E 'stateful prox|active prox|arbitrary prox|proxy traps|revoked prox|revocable prox|proxy objects|hostile prox' 82baa78 -- 'docs/**/*.md'
git grep -n -E 'function trialSafe|const trialSafe|function isLiveCharacterLifeSessionState|keysOf\(raw|const live =|executePurseCommand\(session|Object.keys\(raw\)|if \(!live\)' 82baa78 -- packages/core/src/character/validate.ts packages/simulation/src/character-life-command.ts packages/simulation/src/workshop-operation.ts
git grep -n -E 'function isDataRecord|Object.getPrototypeOf|Reflect.ownKeys|function hasWeeklyKeys' 82baa78 -- packages/core/src/domain/canonical-state.ts
git grep -n -E 'Proxy|plain data|hostile' 82baa78 -- 'docs/*character*' 'docs/superpowers/specs/*character-life*' 'docs/superpowers/plans/*character-life*'
git show 82baa78:packages/core/src/mansion/rules.ts
git grep -n '^' e2f4b78 -- packages/simulation/src/world-npc.ts
git grep -n -E 'Proxy|revoc|reads each|proxy' 82baa78 -- packages/simulation/src/__tests__/world-npc*.ts packages/simulation/src/__tests__/society-command-transaction.test.ts
git grep -n -E '=>|if \(!hasWeeklyKeys|const next|trialSafe|return fail' 82baa78 -- packages/simulation/src/world-npc-apply.ts
git grep -n -A11 'uses one captured live command snapshot' 82baa78 -- packages/simulation/src/__tests__/society-command-transaction.test.ts
git grep -n '^' 82baa78 -- packages/simulation/src/world-npc-apply.ts
git grep -n -A18 'function isLiveCharacterLifeSessionState' 82baa78 -- packages/core/src/character/validate.ts
git grep -n -E 'function isWorldSessionState|isTileTrialPlanningState\(raw.city\)' 82baa78 -- packages/core/src/world/session.ts
git grep -n '^' 82baa78 -- packages/simulation/src/__tests__/end-week-checks.test.ts
git show 82baa78:packages/core/src/__tests__/helpers/npcs.ts
git grep -n -A4 -B2 'UNASSIGN_NPC' e2f4b78 -- packages/simulation/src/__tests__/character-life-command.test.ts
git diff --exit-code e2f4b78 82baa78 -- packages/simulation/src/npc-life-week.ts packages/simulation/src/index.ts
git diff --name-only e2f4b78 82baa78
```
