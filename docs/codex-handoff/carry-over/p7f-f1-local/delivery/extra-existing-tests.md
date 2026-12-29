# Existing tests added beyond the Step 0 list

The owner release at plan 8dff42bc permits existing tests that fail only because of the new metadata, ruleset or command. Frozen gameplay digests, messages and numeric results remain unchanged.

| File | What changed and why |
|---|---|
| packages/simulation/src/__tests__/law-week.test.ts | Remove only garrison beside rulesetId/laws when comparing the frozen old society projection. |
| packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts | Strip v23 metadata from the v18 projection and mark its four posted incumbents as leads. |
| packages/simulation/src/__tests__/guard-bot.test.ts | Registry 67 to 68 commands; add prepared accepted SET_POST_LEAD coverage while preserving fixed baselines and per-command assertions. |

The later browser release f99268a2, plus the helper-line release d8fd3643, approves exactly four files after 55186cde:

| File | What changed and why |
|---|---|
| tests/e2e/character-life-navigation.helpers.ts | Add a resident per named building with matching custom NPC/profile ids and postLead true, preserve Guild offers and validate the complete fixture. |
| tests/e2e/character-life-navigation.spec.ts | Prepare the prescribed one-place-left states; pin the five exact full-place refusal texts; show the remaining Farm resident after Unassign. Other assertions remain. |
| tests/e2e/mansion-rooms.spec.ts | Remove garrison beside mansion from the synthetic v14 city projection. |
| tests/e2e/world-npc-session.spec.ts | Keep Farm in the offered list after one of its two places is taken. |

The review fixes change PR-added tests only. TASK-67 strengthens upgrade-v22.test.ts for recovery, bad-row attribution and one index per 100-row load, and post-teams.test.ts for a nonempty Mine roll, the next RNG draw and actual End Week friend/rival effects. TASK-68 appends the supplied v21 refusal and mixed-fault cases to upgrade-v22.test.ts without changing existing assertions. No additional existing test was edited by either review fix.
