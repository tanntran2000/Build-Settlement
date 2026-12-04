# Task 2 clone-count expectation — source finding, unresolved at HOLD

Researcher follow-up, 2026-12-02. No test, perf measurement or profile was run for this finding.

The approved single copy site is the per-NPC `structuredClone(npc.life)` in `runNpcLifeWeek`. Removing only that site reduces clone calls by the NPC count relative to the Task 1 implementation immediately before Task 2.

The user's request also says the global count drops by exactly the NPC count versus main. Source inspection indicates Task 1 independently removes four global structuredClone calls from validator template creation:

- `packages/core/src/character/validate.ts:126`: each successful `isLiveCharacterLifeSessionState` creates a society template and invokes `isWorldSessionState`.
- `packages/core/src/trial/state.ts:98`: that world-session path reaches `isTileTrialPlanningState`, which creates another society template.
- `packages/core/src/trial/society.ts:61`: each template creation calls `structuredClone(SOCIETY_TRIAL)` once.
- Task 1 removes one full live check (two template clones), and bypasses `packages/simulation/src/world-npc.ts:67`'s outside-validator template and planning check (two more clones).
- `withNpcs` installs three NPC_TEST_KEYS; setup happens before the command clone spy.

Thus the inferred main-to-combined-head global delta is N + 4, while the Task 2-only global delta and the selected site's delta are N. No measured count is claimed. This ambiguity is left for owner/orchestrator disposition together with HOLD 3; no compensating copies or weakened assertion were added.
