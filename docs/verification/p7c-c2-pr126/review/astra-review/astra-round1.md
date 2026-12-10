VERDICT: FAIL

# PR #126 · P7-C C2 · Astra independent review, round 1

Reviewed `0db894d508b38342282880ccd1ef43f26ca2de0f` (tree `1d0ae135576903feb564aa13066d9900846cf415`) against `95b4a544a229e2608cf0c3ddf414f57d860bd068` on 2026-12-09. A GitHub GET and fetched refs agree on the open PR, branch, base and head. The four commits form a direct parent chain. The plan and design were read at `eb0b6d6b0afec8e696e5b529871d13264144af79`. Source locations below are at the reviewed head unless marked otherwise. Findings are from Git object inspection. No product scenario was executed by the reviewer.

## P1 · Blocks merge

1. **An imported refusal can attach to a newly recruited NPC.** A week-2 Planning save can have an open Guild offer, no corresponding NPC on the roster, and a last refused Date entry and pending target both named `npc_w2_guild_0`. The v16 reader accepts an absent target. It checks the two log IDs against each other and validates the market against the roster separately. Buying that offer then admits exactly that ID without settling or guarding the pending entry. A subsequent Force passes the missing-target check, rolls against the new servant and can apply the action, penalties and history to her. Accept can likewise credit her trust. A winning auction bid has the same path for a lot ID. This breaks the pending-target guard and Correction 5 item 3 across two otherwise accepted commands. Refuse an acquisition that would admit the pending ID with `REFUSAL_OPEN` before publishing the transaction. Purchases of unrelated IDs and non-winning bids can retain their existing behavior. A regression can use the current real-codec C022/C025 fixtures and assert the input bytes, funds, offer and roster stay intact.

   Evidence: `packages/core/src/interaction/invariants.ts:35`, `packages/core/src/character/validate.ts:116`, `packages/persistence/src/character-life-save.ts:49`, `packages/core/src/trial/acquisition-replay.ts:104`, `packages/core/src/world/npc-generator.ts:90`, `packages/simulation/src/npc-acquisition.ts:146`, `:151`, `:170`, `packages/simulation/src/npc-interaction-command.ts:65`, `:78`, `:90`. C022 checks recruitment of a different ID at `packages/simulation/src/__tests__/npc-interaction-consent.test.ts:168`. C025 uses the literal `missing` at line 178.

2. **The stock-integrity test exceeds the owner's one-line exception.** Commit `7ed2d1d` adds the approved `weeksNeglected` oracle at `packages/simulation/src/__tests__/society-stock-integrity.test.ts:138` and removes the existing UTF-8 BOM at line 1. The latter changes the base bytes of the first import. The base has U+FEFF at the start of that line and the head does not. This is a LAW-01 scope blocker under the explicit “Thêm file vào phạm vi, sửa 1 dòng (Recommended)” decision, with no gameplay impact. Restore the original three-byte prefix while keeping the line-138 assertion. The resulting diff for this file should show one insertion and zero deletions.

   Evidence: binding plan line 239, base and head Git blobs at `packages/simulation/src/__tests__/society-stock-integrity.test.ts:1`, and the two diff hunks in the command record. No other out-of-scope path was found.

## P2 · Should fix

- **An orphan refusal named `player` blocks the Player's equipment.** The v16 pending ID can be any trimmed nonempty ID up to 64 characters, including `player`. A roster NPC cannot have the Player's ID. The item guard nevertheless returns `REFUSAL_OPEN` for Player EQUIP and UNEQUIP solely on equality with the pending string. These commands are free and affect no pending NPC. Apply the guard to an actual roster NPC, or exclude the Player ID before comparing. The missing-target behavior of Accept and Force can stay as specified. Evidence: `packages/core/src/interaction/invariants.ts:7`, `:35`, `packages/core/src/character/validate.ts:139`, `packages/simulation/src/item-command.ts:18`, `:29`; the ordinary Player equipment control is at `packages/simulation/src/__tests__/npc-interaction-consent.test.ts:200`.
- **A slow first panel load can steal keyboard focus after the user moves on.** Select the Guild and, while the chunk is loading, Tab to another tile button without activating it. On resolution the earlier request focuses the Guild heading, undoing that keyboard movement. A rejected load can likewise move focus to the management heading after the user has moved. Both continuations run unconditionally and the success path reads the current selection after the wait. Preserve the original focus intent and skip a superseded request on both paths. The two viewport tests wait on the heading directly and do not interleave a second focus action. Evidence: `packages/ui/src/InsideCity.svelte:43`, `packages/ui/src/TileManagement.svelte:150`, `:308`, `packages/ui/src/CharacterLifeCity.svelte:72`–79, `tests/e2e/acquisition.spec.ts:31`–33.
- **Some Step 0 assertions are missing despite all 76 names matching.** C020 covers pending-target renewal, a different target's paid request accept, and its free decline. It omits the other NPC's successful renewal and the pending target's lifelong choices. C030 exercises both denied gear operations and permits equip on another NPC, but has no corresponding allowed unequip while pending. W019 verifies the closing roster, gear, training and role effect, but never checks the promised opening charge/upkeep. W015's new-recruit control reads a fixture that explicitly overwrites the generated interaction record. Preserve the existing assertions and pin these cases in the already-approved test files. See Step 0 lines 275, 285, 322 and 326; `packages/simulation/src/__tests__/npc-interaction-consent.test.ts:159`, `:193`, `packages/simulation/src/__tests__/npc-interaction-week.test.ts:17`, `:80`, `:93`.

## Checks against the requested scope

| Area | Static evidence and result |
|---|---|
| File and byte scope | Exactly 21 paths, all covered by the C2 allowlist, new tests, E1–E4 or Corrections 5–7. No changes to workflows, packages or lockfiles, dependencies, ruleset, schema, save version or game data. The CR search matched zero changed blobs on both revisions, including the two new files at head. The BOM exception is recorded above. `git diff --check` exited 0. |
| Test edits | E1/E2 update the obsolete request message and response fixture, E3 increments the legacy oracle, E4 neutralizes the existing flaw. C009 uses disabled/zero workers and enabled/one worker. W010 changes only the final training-only report expectation between C2.1 and C2.2. The download list gains AcquisitionPanel and its comment, and the same strict 200,000 B assertion moves below chunk checks. No threshold or timeout change. |
| Consent and force | `packages/core/src/interaction/rules.ts:38`–81 implements truncation, bands and stable factor ordering, the specified relationship and trait terms, and the slave/servant eligibility rule. Mind is absent from both chance formulas. `packages/simulation/src/npc-interaction-command.ts:39`, `:90`, `:150` key experience, force and consent independently by seed, week and sequence. The failed attempt consumes one entry, and a failed Force updates that entry, applies penalties, locks the NPC and clears pending. Stat writes clamp to whole values, tiered experience uses the level caps, and counters use checked integer arithmetic. |
| Atomic errors and pending | `npc-interaction-command.ts:71`–115 and `:118`–153 perform guards or validate a detached copy. C008–C010 and C017–C030 use the exact-error and unchanged-source helper at consent test line 51. Verified the six named failure codes, locked/missing/part-less Force, lifelong refusal, Date with saved part, and Accept on missing/locked targets. Pending-target training, role cleanup, rooms, posts, equipment, sell/release, notice and paid requests are guarded, subject to the two identity findings above. `character-life-command.ts:67` and `:84`–91 cover post replacement and the two-argument world route when there is no pending entry. |
| Week order | `character-life-command.ts:127`–147 and `:161`–166 place P7-A before household departure, interaction resolution and closing Mansion effects. `npc-interaction-week.ts:11`–65 auto-accepts, counts completed attention including departed targets' entries, applies rest, caps jealousy before halving and trait scaling, truncates the combined delta, updates neglect, expires notices, issues replacements in descending arousal/ordinal ID order, clears locks and reserves training. It omits the report only when all three arrays are empty. `household-week.ts:70`–85 and `:147`–151 handle the term threshold, notice priority and renewal reset. W023 at weekly test line 105 pins rest then unassign, the spent point, Stress 30, cleared flag and ordered history. |
| Cross-step coverage | C033–C037 trace Date into P7-A work Stress and P7-B lifelong eligibility, Player arousal into Mansion, and jealousy into next consent. W006–W007 and W016–W030 cover term notices, exhaustion/hits, departure, equipment, surviving attention, recovery, later Bedroom relief and post-expiry affection. Review Focus 4 is covered in parts by C041/W004, W005 and W031. W019's opening-charge assertion remains a gap. |
| UI and architecture | `lazy-panel.ts:39` registers the existing loader; `InsideCity.svelte:21` and `:61` render it for enabled acquisition tiles. `CharacterLifeCity.svelte:73`–78 awaits the loader and tick only for that tile-activation path and catches rejection. The load rejection is handled even though `TileManagement.svelte:153` discards the promise. Move-resident and notice callbacks call the no-argument path at `CharacterLifeCity.svelte:92` and `:134` (`HouseholdNotice.svelte:21`); focus is synchronous on those paths. UI state changes still go through the command dispatcher. No DOM or UI dependency was introduced in the changed core/simulation sources. |
| Test evidence | The 43 consent and 33 weekly test block names match Step 0 §15 one-for-one. Strong checks include real-codec refusal round trips, exact whole-state force outcomes, opening/closing cross-step assertions, frozen reports, overflow rollback and deterministic replay. The existing 100-NPC/60-week determinism block is retained. Builder reports gates 1–7 exit 0, architecture 154/154, unit 3,841/3,841 across 187 files, smoke 474/474 and first download 198,106 B gzip. The exact-head gate and smoke log tails confirm exit 0. These are Builder runs. The Tester rerun was in progress at handoff. Performance work was deferred by the owner. |

## Command record

The table below lists every changed path. The command transcript uses B, H and D for the full base, head and docs commits named above and `<21 paths>` for these exact paths in order. Product-file and individual-blob reads are expanded in the transcript. Git grep exit 1 means no matches. Repository queries used Git objects and one read-only GitHub GET.

```text
M  packages/core/src/interaction/rules.ts
M  packages/simulation/src/__tests__/character-life-command.test.ts
A  packages/simulation/src/__tests__/npc-interaction-consent.test.ts
M  packages/simulation/src/__tests__/npc-interaction-simple.test.ts
A  packages/simulation/src/__tests__/npc-interaction-week.test.ts
M  packages/simulation/src/__tests__/npc-life-week.test.ts
M  packages/simulation/src/__tests__/society-stock-integrity.test.ts
M  packages/simulation/src/character-life-command.ts
M  packages/simulation/src/character-life-observation.ts
M  packages/simulation/src/household-week.ts
M  packages/simulation/src/item-command.ts
M  packages/simulation/src/mansion-command.ts
M  packages/simulation/src/npc-acquisition.ts
M  packages/simulation/src/npc-interaction-command.ts
M  packages/simulation/src/npc-interaction-week.ts
M  packages/simulation/src/npc-life-week.ts
M  packages/simulation/src/world-npc.ts
M  packages/ui/src/CharacterLifeCity.svelte
M  packages/ui/src/InsideCity.svelte
M  packages/ui/src/lazy-panel.ts
M  tests/e2e/first-download.spec.ts
```

```text
[0] git fetch origin
[0] git show D:docs/superpowers/plans/2026-12-07-p7c-npc-player.md
[0] git show D:docs/superpowers/specs/2026-12-07-p7c-npc-player-design.md
[0] git diff --name-status B H
[0] git show -s --format="%H %T %P" B ad4ca99 7ed2d1d dc4cc29 H origin/main origin/feat/p7c-c2-consent origin/docs/p7-npc-design
[0] Get-Content -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7c-prC2/STEP0-HOLD.md'
[0] git show H:packages/core/src/interaction/rules.ts
[0] git show H:packages/simulation/src/__tests__/character-life-command.test.ts
[0] git show H:packages/simulation/src/__tests__/npc-interaction-consent.test.ts
[0] git show H:packages/simulation/src/__tests__/npc-interaction-simple.test.ts
[0] git show H:packages/simulation/src/__tests__/npc-interaction-week.test.ts
[0] git show H:packages/simulation/src/__tests__/npc-life-week.test.ts
[0] git show H:packages/simulation/src/__tests__/society-stock-integrity.test.ts
[0] git show H:packages/simulation/src/character-life-command.ts
[0] git show H:packages/simulation/src/character-life-observation.ts
[0] git show H:packages/simulation/src/household-week.ts
[0] git show H:packages/simulation/src/item-command.ts
[0] git show H:packages/simulation/src/mansion-command.ts
[0] git show H:packages/simulation/src/npc-acquisition.ts
[0] git show H:packages/simulation/src/npc-interaction-command.ts
[0] git show H:packages/simulation/src/npc-interaction-week.ts
[0] git show H:packages/simulation/src/npc-life-week.ts
[0] git show H:packages/simulation/src/world-npc.ts
[0] git show H:packages/ui/src/CharacterLifeCity.svelte
[0] git show H:packages/ui/src/InsideCity.svelte
[0] git show H:packages/ui/src/lazy-panel.ts
[0] git show H:tests/e2e/first-download.spec.ts
[0] git grep -n -E 'focusManage|acquisition-panel-|onanswered' H -- packages/ui/src
[0] git grep -n -E 'executeWorldNpcCommand\(|applyWorldNpcCityCommand\(|runInteractionWeek\(|runMansionWeek\(|runHouseholdWeek\(|runNpcLifeWeek\(|completeConsentAction\(' H -- packages ':!**/__tests__/**'
[0] git diff --unified=3 B H -- packages/simulation/src/__tests__/character-life-command.test.ts packages/simulation/src/__tests__/npc-interaction-simple.test.ts packages/simulation/src/__tests__/npc-life-week.test.ts packages/simulation/src/__tests__/society-stock-integrity.test.ts packages/simulation/src/character-life-observation.ts packages/simulation/src/npc-acquisition.ts packages/simulation/src/world-npc.ts packages/ui/src/InsideCity.svelte tests/e2e/first-download.spec.ts
[0] git diff --check B H
[1] git grep -l -P '\x0d' B -- <21 paths>
[1] git grep -l -P '\x0d' H -- <21 paths>
[1] git grep -n -E '\b(window|document|HTMLCanvasElement|CanvasRenderingContext2D)\b|from .(svelte|react)' H -- <changed core/simulation product files>
[0] git show H:packages/simulation/src/world-npc-apply.ts
[0] git show H:packages/core/src/interaction/invariants.ts
[0] git show H:packages/core/src/world/npc-life.ts
[0] git show H:packages/simulation/src/purse-command.ts
[0] git show H:packages/simulation/src/mansion-week.ts
[0] git show H:packages/ui/src/TileManagement.svelte
[0] git show H:packages/ui/src/LazyPanel.svelte
[0] git show H:packages/ui/src/HouseholdNotice.svelte
[0] git show H:packages/core/src/character/validate.ts
[0] git show H:packages/core/src/mansion/rules.ts
[0] git show H:packages/core/src/world/npc-household.ts
[0] git show H:packages/core/src/world/npc.ts
[0] git show H:tests/e2e/acquisition.spec.ts
[0] git grep -n -E 'function managerSlotTileIds|function acquisitionNpc|function hasAcquisitionRosterProof|npc_w\$|npc_w.*slot|openLifeCity|onopencity' H -- packages/core/src packages/ui/src ':!**/__tests__/**'
[0] git grep -n -E 'function hasWeeklyKeys|case .REPLACE.|type === .REPLACE.|type === .CLEAR.' H -- packages/simulation/src/tile-trial-apply.ts packages/core/src/domain/canonical-state.ts
[0] git diff --numstat B H
[0] Get-Content -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7c-prC2/delivery/GREEN-REPORT.md'
[0] git grep -n -E 'type.*REPLACE|REPLACE.*expectedRevision' H -- packages/core/src/trial packages/simulation/src ':!**/__tests__/**'
[0] git grep -n -E 'npcId|actions|isNpcInteraction' H -- packages/core/src/character/validate.ts packages/core/src/trial/acquisition-replay.ts
[0] git show H:packages/core/src/trial/acquisition-replay.ts
[0] git show H:packages/core/src/trial/acquisition.ts
[0] git show H:packages/simulation/src/tile-trial-apply.ts
[0] git show H:packages/persistence/src/character-life-save.ts
[0] git show H:packages/core/src/world/npc-generator.ts
[0] git grep -n -E 'executeWorldNpcCommand|executeWorldNpcCityCommand|executeCharacterLifeCommand|executeAcquisitionCommand' H -- packages/ui/src ':!**/__tests__/**'
[0] git grep -n -E 'ANSWER_NOTICE|notice.*request' H -- packages/ui/src/HouseholdNotice.svelte packages/ui/src/CharacterLifeCharacters.svelte packages/core/src/mansion packages/ui/src/TileManagement.svelte
[0] git grep -n -E '100 NPC|60 weeks|lock.*request|request.*lock' H -- packages/simulation/src/__tests__/npc-interaction-simple.test.ts packages/simulation/src/__tests__/npc-interaction-week.test.ts
[0] git grep -n -P '^\x{FEFF}' B H -- packages/simulation/src/__tests__/society-stock-integrity.test.ts
[0] git diff --unified=1 ad4ca99 7ed2d1d -- packages/simulation/src/__tests__/npc-interaction-consent.test.ts packages/simulation/src/__tests__/npc-interaction-week.test.ts packages/simulation/src/__tests__/society-stock-integrity.test.ts
[0] git show --format=oneline --stat dc4cc29 0db894d
[0] git show -s --format=%H origin/main
[0] git show -s --format=%H origin/feat/p7c-c2-consent
[0] git grep -n -E 'BOM|^import|^﻿import' B H -- packages/simulation/src/__tests__/society-stock-integrity.test.ts
[0] gh api --method GET repos/tanntran2000/Build-Settlement/pulls/126 --jq '[.number,.state,.base.ref,.base.sha,.head.ref,.head.sha]'
[0] git grep -l -P '^\x{FEFF}' B H -- <21 paths>
[0] Get-Content -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7c-prC2/delivery/runner/gates-c25.txt' -Tail 12
[0] Get-Content -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7c-prC2/delivery/runner/smoke-c25.txt' -Tail 10
[0] git grep -n -E '^## (Global Constraints|Decisions|File allowlist|Review Focus)|^### (Task C2|Correction [4567])|Stock-integrity oracle|Imported pending edge states|Focus after lazy load' D -- docs/superpowers/plans/2026-12-07-p7c-npc-player.md
[0] git grep -n -E 'function trialSafe|export function npcLifeRandom|function generateNpc|player.actions.week|actionRoll|consentChance' H -- packages/simulation/src/tile-trial-week.ts packages/core/src/world/npc-life.ts packages/core/src/world/npc-generator.ts packages/core/src/character/validate.ts packages/core/src/index.ts
[0] git grep -n -E 'wagesPaidMilli|upkeepMilli|upkeepPaid|tavernOperated' H -- packages/simulation/src/__tests__/npc-interaction-week.test.ts
[0] git diff --unified=2 dc4cc29 H -- packages/ui/src/CharacterLifeCity.svelte
```

The only file written by the reviewer is this requested external report. Its SHA-256 is read from the finished file and returned separately.
