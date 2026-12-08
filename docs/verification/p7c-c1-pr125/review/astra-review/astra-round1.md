VERDICT: FAIL

# PR #125 · P7-C C1 · Independent review, round 1

Reviewer: Astra | 2026-12-08 | [PR #125](https://github.com/tanntran2000/Build-Settlement/pull/125)

## Findings

### P1 · Order rest can leave a recovered NPC unable to work

A posted NPC can reach Stress 100 and become exhausted while retaining her post. Give her Order rest with neutral traits and a continuing contract. At End Week, P7-A subtracts 5 and evaluates recovery at 95. C1 then subtracts 15, yielding **80**, and clears `orderedRest`. It never sets `life.working` to true or records the recovery. The next week's item context therefore omits her skills and equipment. If she keeps that post, the next ordinary tick raises Stress again. This is a reachable gameplay case. The prior P7-A contract says she resumes at 80 or below, and C1.2 requires her post to work again next week.

- The existing test establishes that the posted, exhausted opening is reachable at `packages/simulation/src/__tests__/npc-life-week.test.ts:174`. The recovery threshold and rest drop are in `packages/core/src/data/npc-life.json:65` and `:68`. The prior rule is explicit in `docs/superpowers/specs/2026-11-17-p7a-npc-core-design.md:56` at the design commit.
- Execution order is in `packages/simulation/src/character-life-command.ts:120` and `:133`. The working flag, recovery event and history are determined in `packages/simulation/src/npc-life-week.ts:24` and `:31`. C1 subsequently changes only Stress and the rest flag in `packages/simulation/src/npc-interaction-week.ts:14`. The next opening requires `life.working` in `packages/core/src/trial/items.ts:192`.
- **Acceptance for a fix:** a posted, exhausted NPC going from 100 to 80 through Order rest resumes, appears in the next opening's post context, and gets exactly one recovery event in both history and the weekly report. Preserve normal recovery when the initial −5 already crosses the threshold. The C1.2 test at `packages/simulation/src/__tests__/npc-interaction-simple.test.ts:251` starts from `working: true`, Stress 50 (fixture line 39), so its restored-post assertion cannot detect this defect.

### P2 · Simple actions can write fractional relationship stats on an accepted save

The base and head validators permit finite in-range fractions for familiarity, trust, respect, fear and resentment. Only affection gets a separate integer check. Decision 10 preserves those old values during migration. For example, a valid saved familiarity of 50.5 with neutral traits becomes **53.5** after Talk. The action truncates the delta to 3, then adds it to the fractional starting value and clamps the sum. The successful action can therefore write a fractional stat despite the plan's integer requirement. Preserve the v15 source and migration values, and enforce the integer rule when a C1 action writes the affected stat. Cover a valid imported fractional starting value. Evidence: plan line 27, `packages/core/src/world/npc.ts:30`, `:45`, `:75`, `packages/core/src/interaction/rules.ts:29`, and `packages/simulation/src/npc-interaction-command.ts:45`. The endpoint tests at `packages/simulation/src/__tests__/npc-interaction-simple.test.ts:177` use integer inputs.

### P3 · A test title still identifies the current ruleset as 15

`packages/persistence/src/__tests__/society-v9-fixture.test.ts:7` asserts the correct value, `tile-society-16`, but prints “uses ruleset 15 for current factories” in test output. Step 0 §14 explicitly lists this title for the version update.

### P3 · Save-size boundary on upgrade

The portable reader checks the incoming byte count and returns the validated upgraded state. A compact, valid v15 Character Life file at the 1 MiB cap can grow beyond the cap on upgrade, so immediate v16 re-export can return `SAVE_TOO_LARGE`. The source remains intact. The 100-NPC fixture demonstrates round-trip for that fixture, while the separate World test explicitly allows preparation when re-encoding expands. This is a boundary on the round-trip conclusion. Evidence: `packages/persistence/src/character-life-save.ts:22`, `:30`, `:42`, `packages/persistence/src/__tests__/upgrade-v15.test.ts:63` (+49 bytes even for the empty-roster fixtures), and `packages/ui/src/__tests__/world-session.test.ts:92`.

## Scope and provenance

| Object | Commit | Tree |
|---|---|---|
| Reviewed head · feat/p7c-c1-action-points | `f82ad7483d59710849432a8480372754212f4224` | `63dcc87e11c1612b9fa13107ead00c1eb6d22f87` |
| Base · main | `4f31c51572b889b0630cf0df0eef57ce7ff08d65` | `be983c000db1429967ddd187a25c2629ff3b284b` |
| Binding plan and spec · docs/p7-npc-design | `71af31156dc37c9203173c36172dd5618f46eb7a` | |

Git and the read-only GitHub PR response agree on the head and base. The parent chain is base → `3648acd` → `cd41a38` → `f82ad74`. Of 89 changed paths, 25 are additions and 64 modifications. All are covered by the plan's C1 allowlist, Corrections 1–2, the Step 0 inventory, or the owner's HOLD 7 decisions. **Other paths: none.** The manifest, lockfiles and `.github/` are untouched. The diff contains no dependency changes. A byte-pattern search including binary-classified content found zero CR bytes across the changed paths present at each revision, including all added head blobs. `git diff --check` exited 0. The 600000 ms timeout at `packages/simulation/src/__tests__/npc-interaction-simple.test.ts:452` and the conditional command advertisement at `packages/simulation/src/character-life-observation.ts:123` match the owner's dispositions. The observation test exercises empty and occupied rosters at `packages/simulation/src/__tests__/character-life-observation.test.ts:305`.

## Acceptance checks

| Area | Static evidence and conclusion |
|---|---|
| Ruleset and upgrade | Current constants, tuning and validation say 16 at `packages/core/src/trial/society.ts:20`, `packages/core/src/data/tuning.json:204`, `packages/core/src/data/validate.ts:321` and `:696`. The only production literal for 15 is the historical discriminator at `packages/persistence/src/upgrade-v15.ts:8`. Lines 13, 22, 31 and 47 validate the old shape and the week, capture a detached copy, append interaction to each NPC and initialize actions from the saved week and training assignment. Invalid input returns null. The older converter writes the intermediate 15 at `packages/persistence/src/upgrade-v14.ts:45` and passes it to the v15 converter at line 114. The record path performs the same conversion at `packages/persistence/src/session-records.ts:205`. |
| Persistence boundaries | The portable codec dispatches by version at `packages/persistence/src/character-life-save.ts:41`. Local reads keep the historical slot and backup through `packages/ui/src/character-life-session.ts:96` and `:107`. Tests compare the original input, output and record bytes, including trained Player and forged historical fields, at `packages/persistence/src/__tests__/upgrade-v15.test.ts:50`, `:80` and `packages/simulation/src/__tests__/npc-interaction-imports.test.ts:115`, `:151`, `:190`. I also compared the ten committed v16 fixture payloads and all three catalog-golden sessions with their base Git objects. Their data matched after applying only the approved version and action-log additions. |
| Five simple commands | `packages/core/src/data/npc-interaction.json:2` and `packages/simulation/src/npc-interaction-command.ts:43` implement Talk +3 familiarity/+2 trust, Gift +2/+4/+6/+8 affection, Praise +3 respect/−2 Mind and recognition 100, Discipline +5 fear/+4 resentment/+3 obedience/+2 Mind, and a deferred −15 Stress for Order rest. Trait multipliers combine before one truncation. Writes are clamped to [0,100]. See P1 for recovery and P2 for fractional starting values. The five simple actions and the C1 week step make zero interaction rolls. The consent/force stream is outside this C1 execution path. |
| Budget, rejected commands and history | The budget derives from 5 minus the log length at `packages/core/src/interaction/rules.ts:14`. `packages/core/src/interaction/invariants.ts:25` enforces up to five contiguous entries. Stale revision, exhausted budget, duplicate rest, missing post and missing storage item return before cloning at `packages/simulation/src/npc-interaction-command.ts:26`–38. Success writes to a clone, increments history, appends one entry and validates at lines 40 and 65–71. The refusal helper checks the exact result, serialized bytes and input JSON at `packages/simulation/src/__tests__/npc-interaction-simple.test.ts:85`. |
| Review Focus 2 and 3 | `packages/simulation/src/mansion-command.ts:47` reserves a point on Player join, retains spending on clear and allows a skill change without a second charge. `packages/simulation/src/__tests__/npc-interaction-simple.test.ts:290` covers the last point, zero-point rejection, clearing, and the 4/5 or 5/5 next week. Gift finds the instance by ID and removes one row at `packages/simulation/src/npc-interaction-command.ts:37` and `:51`. The test at line 136 of the simple-action suite checks each rarity, stale retry, inventory-only ID and selection among three copies of one definition. |
| End Week, reports and UI | The dispatcher runs the interaction step after household processing. The step visits NPCs in ID order, filters training out of report actions, resets the log for the new week, and returns no report for empty or training-only weeks (`packages/simulation/src/npc-interaction-week.ts:8`–23). The dispatcher attaches the property only when supplied (`packages/simulation/src/character-life-command.ts:133`). The empty report's bytes are unaffected by this addition. The forecast uses the same active-post rule in the item, workshop and UI paths. Core and simulation changes introduce no DOM or UI dependency. Changed UI paths prepare detached loads, present training cost/notice text, and use the command boundary. The request stub returns `WRONG_NOTICE` in `packages/simulation/src/household-week.ts:110`. |
| C1.2 RED coverage | All Step 1 subjects are present. In `packages/simulation/src/__tests__/npc-interaction-simple.test.ts`, lines 116, 136, 157 and 166 assert full expected states, 177/208/225 exercise clamps and traits, 251 tests rest, 283 the sixth action, 290/314 the Training Yard and reload, 329 reporting, 346 history, and 365 stale revisions and malformed inputs. Line 387 compares serialized final states and reports across two 60-week, 100-NPC runs. Correction 2's forecast case at `packages/ui/src/__tests__/npc-interaction-forecast.test.ts:77` compares actual End Week against forecasts around the wage boundary. Coverage gaps are the exhausted opening and the imported fractional stat described above. This review assessed the committed assertions, independently of the timing of the historical RED runs. |

**Order rest followed by unassignment.** I agree that this is a spec-level question already logged for C2. The post is required at command time (`packages/simulation/src/npc-interaction-command.ts:33`). Unassign clears the post ID (`packages/simulation/src/world-npc.ts:54`). Decision 11 then applies relief to a surviving NPC with the rest flag (`packages/simulation/src/npc-interaction-week.ts:13`). The binding text gives no cancellation or refund rule for a later unassignment. The P1 above occurs while the NPC retains her post throughout.

**Performance.** Claude's supplied measurements covered normal and easy 100-NPC fixtures, 200 samples and 10 cold runs each. Head medians were 39–47 ms and base medians 37–38 ms. Maxima and cold-first measurements exceeded 50 ms at both revisions. Tân accepted and deferred this performance work. The C1 week step sorts the roster once and traverses it once, with at most five log entries and a constant number of trait checks per resting NPC. I found no newly introduced quadratic-or-worse C1 tick path.

**Execution evidence.** Builder logs `delivery/runner/gates.txt:1`, `:1416`, `:1424`, `:1478` and `delivery/runner/smoke.txt:1`, `:532`, `:547` identify this head and tree, seven local gate exits of 0, 3,763/3,763 unit tests in 185 files and 474/474 smoke tests. The Builder's GREEN report also records 154/154 architecture tests. I read those logs and ran no tests, builds, benchmarks or project scripts. The Claude Tester rerun was in progress at handoff. The failing verdict comes from the source trace above.

## Commands and file reads

The first command was `git fetch origin` (exit 0). The command ledger below uses H, B and D for the full head, base and design object IDs above. PATHS means every file in the name-status diff, TEST_PATHS the selected changed test files, and PRODUCT_TS the selected changed core/simulation TypeScript sources. These are display abbreviations for the literal arguments used. Git grep status 1 means no match. Line numbers in the findings refer to the reviewed Git objects.

```text
exit  command
0  git fetch origin
0  git show D:docs/superpowers/plans/2026-12-07-p7c-npc-player.md
0  git cat-file -p H
0  git cat-file -p B
0  git diff --name-status B H
0  Get-Content -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/GREEN-REPORT.md' -Raw -Encoding UTF8
0  git show D:docs/superpowers/specs/2026-12-07-p7c-npc-player-design.md
0  Get-Content -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7c-prC1/STEP0-HOLD.md' -Raw -Encoding UTF8
0  git grep -n -E 'npcCityPostActive|runInteractionWeek|applyNpcAction|actionRoll\(|actionPointsLeft\(|upgradeV15Session|isPlayerActionLog' H -- 'packages/*/src/**' ':(exclude,glob)**/__tests__/**'
0  git show -s '--format=%H %T %P' 3648acd cd41a38 f82ad74
0  git grep -l -F 'tile-society-15' H -- packages tests ':(exclude,glob)**/fixtures/**'
0  git diff --no-ext-diff B H -- packages/core/src packages/simulation/src packages/persistence/src packages/ui/src ':(exclude,glob)**/__tests__/**'
0  gh api repos/tanntran2000/Build-Settlement/pulls/125 --jq '[.head.sha,.base.sha,.head.ref,.state]'
0  git show H:packages/core/src/character/session.ts
0  git show H:packages/core/src/character/validate.ts
0  git show H:packages/core/src/data/npc-interaction.json
0  git show H:packages/core/src/data/validate.ts
0  git show H:packages/core/src/character/types.ts
0  git show H:packages/core/src/index.ts
0  git show H:packages/core/src/interaction/catalog.ts
0  git show H:packages/core/src/interaction/__tests__/npc-interaction-data.test.ts
0  git show H:packages/core/src/world/npc-household.ts
0  git show H:packages/core/src/interaction/invariants.ts
0  git show H:packages/core/src/interaction/rules.ts
0  git show H:packages/core/src/trial/society.ts
0  git show H:packages/core/src/world/npc-generator.ts
0  git show H:packages/core/src/mansion/rules.ts
0  git show H:packages/core/src/interaction/types.ts
0  git show H:packages/core/src/trial/types.ts
0  git show H:packages/persistence/src/character-life-save.ts
0  git show H:packages/persistence/src/__tests__/upgrade-v15.test.ts
0  git show H:packages/core/src/world/npc.ts
0  git show H:packages/persistence/src/upgrade-v15.ts
0  git show H:packages/persistence/src/index.ts
0  git show H:packages/persistence/src/upgrade-v14.ts
0  git show H:packages/persistence/src/world-session-save.ts
0  git show H:packages/persistence/src/session-records.ts
0  git show H:packages/simulation/src/__tests__/fixtures/p7c-path-diff.ts
0  git show H:packages/simulation/src/__tests__/npc-interaction-imports.test.ts
0  git show H:packages/simulation/src/npc-interaction-command.ts
0  git show H:packages/simulation/src/__tests__/npc-interaction-simple.test.ts
0  git show H:packages/simulation/src/character-life-observation.ts
0  git show H:packages/simulation/src/character-life-command.ts
0  git show H:packages/simulation/src/household-week.ts
0  git show H:packages/simulation/src/mansion-command.ts
0  git show H:packages/ui/src/character-life-session.ts
0  git show H:tests/e2e/mansion-rooms.spec.ts
0  git show H:packages/ui/src/world-npc-session.ts
0  git show H:packages/ui/src/__tests__/npc-interaction-forecast.test.ts
0  git show H:packages/simulation/src/npc-interaction-week.ts
0  git show H:packages/ui/src/mansion-view.ts
0  git show H:packages/ui/src/world-session.ts
0  git show H:tests/e2e/society.spec.ts
0  git show H:tests/e2e/tile-save.spec.ts
0  git show H:tests/e2e/world-session.spec.ts
1  git grep -I -l -P '\x0d' H -- PATHS
1  git grep -I -l -P '\x0d' B -- PATHS
0  git grep -n -E 'function (isWorldSessionState|isTileTrialState|isMansionState|hasWeeklyKeys)|deserializeNpcWorldSessionSave|upgradeV15NpcWorldSession' H -- packages ':(exclude,glob)**/__tests__/**'
0  git diff --check B H
1  git grep -n -E 'actionRoll|npcLifeRandom|Math\.random|Date\.now|\b(document|window|HTMLCanvasElement)\b' H -- packages/core/src/interaction packages/simulation/src/npc-interaction-command.ts packages/simulation/src/npc-interaction-week.ts
0  git diff --unified=1 --diff-filter=M B H -- ':(glob)**/__tests__/**' ':(glob)tests/e2e/**' ':(exclude,glob)**/fixtures/**'
0  git grep -n -E 'NPC_ACTION|executeNpcInteractionCommand|runInteractionWeek|executeMansionCommand' H -- packages ':(exclude,glob)**/__tests__/**'
0  git show H:packages/core/src/world/session.ts
0  git show H:packages/core/src/mansion/invariants.ts
0  git show H:packages/core/src/trial/state.ts
0  git show H:packages/simulation/src/npc-life-week.ts
0  git show H:packages/core/src/domain/canonical-state.ts
0  git show H:packages/simulation/src/world-npc.ts
0  git show H:packages/simulation/src/mansion-week.ts
0  git show H:packages/simulation/src/world-npc-apply.ts
0  git show H:packages/core/src/trial/items.ts
0  git show H:packages/core/src/trial/acquisition-replay.ts
0  git show H:packages/persistence/src/__tests__/item-records.test.ts
0  git show H:packages/core/src/world/npc-life.ts
0  git grep -n -E 'upgradeV14City|upgradeV15City|deserializeTileTrialSave|TILE_SAVE_FORMAT|function trialSafe|stressResume' H -- packages ':(exclude,glob)**/__tests__/**'
0  git grep -n -F 'tile-society-15' H -- ':(exclude)docs' ':(exclude,glob)**/__tests__/**' ':(exclude)tests'
0  git grep -n -E 'stressResume|working.*stress|stress.*working' H -- packages/core/src/world packages/simulation/src/__tests__/npc-life-week.test.ts
0  git show H:packages/persistence/src/tile-trial-save.ts
1  git grep -n -E 'hasOwn\(.*interactions|JSON.stringify\(.*report|100 NPC' H -- packages/simulation/src/__tests__/character-life-command.test.ts
0  git grep -n -E 'decimal|fractional' H -- packages/core/src/world packages/simulation/src/__tests__/npc-homes.test.ts
0  git grep -n -i -E 'resume|recover|exhaust' D -- docs/superpowers/specs/2026-11-17-p7a-npc-core-design.md
0  git grep -n 'postTileId' H -- packages/simulation/src packages/core/src packages/ui/src ':(exclude,glob)**/__tests__/**'
0  git show H:packages/simulation/src/__tests__/npc-life-week.test.ts
0  git grep -n -E 'relationshipToPlayer\.(familiarity|trust|respect|fear|resentment)\s*=|relationship\.(familiarity|trust|respect|fear|resentment)\s*=' H -- packages ':(exclude,glob)**/__tests__/**'
0  git grep -n -E 'tile-society-16' H -- packages/core/src/trial/society.ts packages/core/src/data/tuning.json packages/core/src/data/validate.ts
0  git grep -n -E 'NO_CITY_POST|orderRest|orderedRest' D -- docs/superpowers/plans/2026-12-07-p7c-npc-player.md
0  git grep -n -E 'export function|^it\(' H -- packages/core/src/interaction/__tests__/npc-interaction-data.test.ts packages/simulation/src/__tests__/fixtures/p7c-path-diff.ts
0  git grep -n -E 'NPC_ACTION|Request notice|Uses no action|Costs 1 action' H -- packages/simulation/src/__tests__/character-life-observation.test.ts packages/ui/src/HouseholdNotice.svelte packages/ui/src/mansion-view.ts
0  git grep -n -E 'familiarity|respect|relationshipToPlayer' B -- packages/core/src/world/npc.ts
1  git grep -n -E 'changes.*15|15.*ruleset|v15' H -- packages/core/src/mansion/__tests__/shape.test.ts packages/persistence/src/__tests__/society-new-game-fixture.test.ts packages/persistence/src/__tests__/society-v9-fixture.test.ts
1  git grep -n -E 'npcLifeRandom|actionRoll' H -- packages/core/src/interaction packages/simulation/src/npc-interaction-week.ts packages/simulation/src/npc-interaction-command.ts
0  git grep -n -E 'function (payNpcWages|runHouseholdWeek)|stressHits|life\.working' H -- packages/simulation/src/household-week.ts
0  git grep -n -E '(uses ruleset 15|current v15|v15 shape|v15 ruleset|v15.*current)' H -- TEST_PATHS
0  git grep -n -E 'requires? (an? )?integer|fractional|round.*zero' D -- docs/superpowers/plans/2026-12-07-p7c-npc-player.md
0  Test-Path -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7c-prC1/astra-review'
0  git diff B H -- packages/ui/src/HouseholdNotice.svelte
0  Test-Path -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7c-prC1/astra-review/astra-round1.md'
1  git grep -n -E 'document\.|window\.|HTMLCanvasElement|Math\.random\(|Date\.now\(' H -- PRODUCT_TS
0  git grep -n -E 'export function|npcId|withPlayer' H -- packages/core/src/interaction/catalog.ts packages/core/src/interaction/types.ts
0  git show H:packages/simulation/src/__tests__/fixtures/p7c-path-diff.txt
0  git show H:packages/persistence/src/__tests__/society-v9-fixture.test.ts
1  git grep -a -l -P '\x0d' B -- PATHS
0  git grep -n 'worldMetadata.gameVersion' H -- packages/core/src
0  git grep -n -E 'red|RED' H -- packages/simulation/src/__tests__/npc-interaction-simple.test.ts
0  git grep -n 'stressRest\|stressResume\|stressWork' H -- packages/core/src/data/npc-life.json
1  git grep -a -l -P '\x0d' H -- PATHS
0  git diff --numstat B H
0  git show B:packages/persistence/src/__tests__/fixtures/society-v15/life-5-weeks.json
0  git show H:packages/persistence/src/__tests__/fixtures/society-v16/life-crime-raid.json
0  git show H:packages/persistence/src/__tests__/fixtures/society-v16/life-5-weeks.json
0  git show H:packages/persistence/src/__tests__/fixtures/society-v16/life-crime-death.json
0  git show B:packages/persistence/src/__tests__/fixtures/society-v15/life-crime-raid.json
0  git show B:packages/persistence/src/__tests__/fixtures/society-v15/life-crime-death.json
0  git show H:packages/persistence/src/__tests__/fixtures/society-v16/life-crime-robbery.json
0  git show B:packages/persistence/src/__tests__/fixtures/society-v15/life-crime-robbery.json
0  git show B:packages/persistence/src/__tests__/fixtures/society-v15/life-laws.json
0  git show B:packages/persistence/src/__tests__/fixtures/society-v15/life-new-game.json
0  git show H:packages/persistence/src/__tests__/fixtures/society-v16/life-laws.json
0  git show B:packages/persistence/src/__tests__/fixtures/society-v15/life-crime-wound.json
0  git show H:packages/persistence/src/__tests__/fixtures/society-v16/life-demand-card.json
0  git show B:packages/persistence/src/__tests__/fixtures/society-v15/life-demand-card.json
0  git show H:packages/persistence/src/__tests__/fixtures/society-v16/life-crime-wound.json
0  git show H:packages/persistence/src/__tests__/fixtures/society-v16/life-new-game.json
0  git show H:packages/simulation/src/__tests__/fixtures/catalog-golden.json
0  git show B:packages/persistence/src/__tests__/fixtures/society-v15/life-rebellion-last-week.json
0  git show H:packages/persistence/src/__tests__/fixtures/society-v16/life-rebellion-last-week.json
0  git show B:packages/simulation/src/__tests__/fixtures/catalog-golden.json
0  git show H:packages/persistence/src/__tests__/fixtures/society-v16/new-game.json
0  git show B:packages/persistence/src/__tests__/fixtures/society-v15/new-game.json
0  git show H:packages/simulation/src/__tests__/npc-life-week.test.ts
0  git grep -n -E '(byte cap|T-4|gameVersion|repeat\()' H -- packages/ui/src/__tests__/world-session.test.ts
1  git grep -n -E 'executeCharacterLifeCommand|onAnswer' H -- packages/ui/src/CharacterLifeShell.svelte packages/ui/src/HouseholdNotice.svelte packages/ui/src/character-life-controller.ts
0  git grep -n 'executeCharacterLifeCommand' H -- packages/ui/src ':(exclude,glob)**/__tests__/**'
0  Select-String -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/runner/smoke.txt' -Pattern '474 passed|exit code|f82ad7483d|63dcc87e' -Encoding UTF8
0  Select-String -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/runner/gates.txt' -Pattern '3763 passed|3,763 passed|185 passed|# pass 154|exit code|f82ad7483d|63dcc87e' -Encoding UTF8
```
