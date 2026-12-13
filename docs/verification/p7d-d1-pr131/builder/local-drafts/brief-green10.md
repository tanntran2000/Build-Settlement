P7-D D1 Builder: release of HOLD 9 (run:green-unit, 3,928 / 1), then commit, gates, smoke and push.

Your Correction 9 edit and the one-entry failure list are accepted.

Owner (Tân), verbatim: "Thêm file, thêm trường (Recommended)". Recorded as plan Correction 10: C:/Users/Admin/.t3/local-drafts/p7d-prD1/binding-plan-e1d2691.md (SHA-256 1d7f15daadd379490d5329c8fafc473a0c4131828682ff3f0edf19e66dc5d084).

Runner config changed by Claude: allowlist + packages/simulation/src/__tests__/npc-interaction-week.test.ts (96 paths); new config SHA-256 36fe445c2527446bc5ae57e2edbe8b7cda4e9c58c2db8babd1f0ebc9aae11df7 (previous copy delivery/runner-config-before-c10.json). Runner HOLD released: HOLD.txt renamed HOLD-9-unit-released.txt. Labels never reused.

1. npc-interaction-week.test.ts:83 (W015): add `lastRefusedWeek: null` to the expected interaction object, in the product's key position; `toStrictEqual` and everything else unchanged; line endings and BOM kept. Record the diff.
2. RUN run:green-ex-simulation-npc-interaction-week -- npx vitest run packages/simulation/src/__tests__/npc-interaction-week.test.ts
3. RUN run:green-unit-2 -- npm test (all pass).
4. commit:d1-2 with message `feat(core): npc bonds state and ruleset 17`; body adds the Correction 3–10 quotes and "Thử lại bằng cách khác (Recommended)". Then quiet:d1, gates:d1, smoke:d1, push:d1 d1 d1; GREEN-REPORT.md final (every Correction 4–10 edit with file:line before → after, phases, unit, architecture and smoke totals, pushed head and tree).

Any failure is a HOLD; no retry, no `git stash`, never weaken or skip a test. Do not open the PR. Reply with the model and effort used, the phase table, unit, architecture and smoke totals and the pushed remote head (or the HOLD).
