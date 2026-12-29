# TASK-68 · PR #170 · Independent G4 review, round 2

| Field | Value |
|---|---|
| Detached head | `f9111b4825e47cf3882b4d9e1b6ed960f01d0bdc` |
| Tree | `5c434b90482ece628dadedd1daf1e77b9cf369aa` |
| Base | `73ec00aa3d04655fdc469fd3f9075d0fc82344fc` |
| Mailbox read | `befe3c8f17e97ffe0364cf35e8f307a20d66d726` |
| Binding design | `5c55b3a998ca2078ab635844edfa8050c8f7f369`, fix-1 and HOLD 4/5 releases |
| Date and launch | 2026-12-29 UTC · GPT-6 Codex Cloud · T3 Claude on TUF, resumed TASK-67 thread · protocol v1.6 |

| Check | Result and evidence |
|---|---|
| 1. Recovery | Genuine v22 wrong-kind plans and choices cleared in both formats. Negative health still failed, source rows and state stayed unchanged. All 90 frozen life fixtures across v14–23 agreed between file and records. A damaged v21 case diverges below. |
| 2. Attribution | Single-fault room, name, home, bed and post cases passed for both versions. Helper before lead, reversed record order and zero/two leads passed. Roster validation precedes acquisition proof. Mixed faults still break first-row attribution. |
| 3. Whole-session checks | Compared character/validate.ts:116–125,143–155 and world/npc.ts with session-records.ts:130–310. No missing v22 whole-session predicate found. Character row uniqueness and player ID checks exclude an NPC named by the player ID. Item placement checks owners against those rows. Profiles are paired per NPC and rechecked in sorted order. Age bounds, training, pending item ID, world and phase, bond dates, acquisition, wander, scene and prints are covered. |
| 4. Regression tests | Ran the bodies of 17 added save cases and three End Week cases with Node assertions. All passed. Seed 1 yielded one ore-1 iron row with one and three members. The second material draw was 0.7006645577494055. HOLD 5 logs show 12 pre-fix failures, three Stress failures under mutation A and one Mine failure under B. Both restored simulation hashes match this head. |
| 5. Index | In-memory counting inside createNpcValidationIndex recorded exactly one call per load at both 1 and 100 NPCs for v22 and v23. |
| 6. Scope | Nine commits from base. Three commits and five permitted files since TASK-67. No gameplay consumer, browser expectation, dependency or CI edits in fix-1. The final pending-action read is v22-only. git diff --check 73ec00aa HEAD exited 0. |

## Findings

### P2 · v22 recovery now silently changes v21 file imports

`packages/persistence/src/upgrade-v22.ts:45-48` via `packages/persistence/src/upgrade-v21.ts:53`

Create a seed-42 week-one Character Life session with withNpcs and NPC_TEST_KEYS. Project to v21 by removing postLead, garrison and player.wander and setting both ruleset IDs to tile-society-21. The unmodified control loads in both forms on both commits. On NPC index 1 set ntr.strayed to true, choice to peek and planned to `{week:1,kind:'harassment',laneId:'strangers',venue:'tavern',part:'hand',absent:false}`.

Main rejects the file with INCOMPATIBLE_SAVE and records with characters:npc_w1_guild_1. This head accepts the file and clears the plan, yet still refuses the same records. The v21 file upgrader delegates to the newly recovering v22 function, while its row path stays strict. This violates check 1 and the fix-1 brief.

Keep a strict conversion for callers already migrating from v21. Apply recoverV18NtrPlans only at the genuine v22 boundary and preserve the existing earlier-version recovery steps. Add a paired v21 refusal and v22 recovery test for this input.

### P2 · A later invalid field masks the first bad record

`packages/persistence/src/session-records.ts:234-258,266-270`

Use the same three-NPC start projected to v22, retaining wander. In sessionToRecords output, copy the first NPC's character.name to the second NPC. Both commits report characters:npc_w1_guild_1. Now also set the third NPC's character.health to -1. Main still names npc_w1_guild_1. The reviewed head names npc_w1_guild_2. The immediate row failure exits before the duplicate-name check sees the earlier prefix. The save remains rejected, but the diagnostic violates the record-order rule in check 2.

On a row failure, check the already collected prefix for earlier roster faults before throwing the later error. Defer missing-lead checks until the roster is complete so a helper can precede her lead. Alternatively maintain incremental duplicate and capacity checks using the shared index. Pin the exact ref for mixed faults in both versions and verify unchanged rows.

## Limits

Independent Node 24.22.3 probes exited 0, including comparisons that printed the divergent results. Used in-memory TypeScript stripping, import resolution and assertion adapters because the checkout lacked installed dependencies. Mutation and pre-fix results come from the supplied packet. I did not run Vitest, typecheck, lint, build, browser smoke, CI or TUF measurements. TASK-67's 1,200-week comparison was on the previous head. I did not repeat that run or the long guard-bot sweep. No code edits or merge.

VERDICT: FAIL
