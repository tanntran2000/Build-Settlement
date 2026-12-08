P7-C C1 Builder: Claude's C1.2 review (cd41a38) found no blocker. One fix is ordered. Push, PR and merge are still not allowed.

Owner (Tân), verbatim, 2026-12-08: "Builder sửa ngay (Recommended)". The option he chose reads: the Builder fixes the one line in character-life-observation.ts (advertise NPC_ACTION only when there is an NPC) and adds one test for the zero-NPC case, as a third commit, reruns unit + typecheck, then C1.3.

Finding: `packages/simulation/src/character-life-observation.ts:123` appends 'NPC_ACTION' to the Planning actionTypes unconditionally. Your own approved STEP0-HOLD.md line 178 says: "append NPC_ACTION in Planning when at least one owned NPC exists, before ANSWER_NOTICE". No test covers a Planning observation with zero NPCs.

Both files are already in the allowlist (config unchanged, SHA-256 01be5563…).

Do:
1. In character-life-observation.ts, make NPC_ACTION follow the same `session.npcs.length` guard pattern as RELEASE_NPC on the same line. Change nothing else.
2. In packages/simulation/src/__tests__/character-life-observation.test.ts, add one new it( block: a Planning observation with zero NPCs does not list NPC_ACTION, and with one NPC it does (reuse the file's existing fixtures/helpers). Do not change any existing test or assertion. Keep each file's existing line endings.
3. RUN run:green-observation-1 -- npx vitest run packages/simulation/src/__tests__/character-life-observation.test.ts
4. RUN run:unit-all-4 -- (same command as run:unit-all), then a new typecheck label (run:green-typecheck-4).
5. commit:c1-2b with message "fix(simulation): advertise npc action only with npcs" (plus the usual trailer your commits use), then green-status and green-log labels that are new (e.g. run:green-status-2, run:green-log-2).
6. Any failing run is a HOLD; do not retry.
7. Update GREEN-REPORT.md: this fix, the owner quote, the diff, new hashes. Do not use `git stash`.

Reply as brief-green.md asks, plus the diff.
