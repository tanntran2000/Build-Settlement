P7-D D1 Builder: release of the GREEN HOLD at run:green-ex-simulation-character-life-command, then finish GREEN, gates, smoke and push.

Claude checked your finding against the product diff (character-life-command.ts:79 and :94 now carry `bonds`): the test's legacy projection at line 28 and the key pin at line 125 lack `bonds`. Your proposed fix is right. Your Correction 4 edits (upgrade-v15:36, npc-interaction-imports:41, upgrade-v16:59/66) are accepted.

Owner (Tân), verbatim, 2026-12-12: "Sửa 2 dòng + cùng loại (Recommended)". Recorded as plan Correction 5: C:/Users/Admin/.t3/local-drafts/p7d-prD1/binding-plan-2017890.md (SHA-256 63c2b9fd7bbdd9af628439b588c38325ab2906cca64336640f1ffde743cd80f7). Read it fully. In short: line 28 adds `bonds: s.bonds`, line 125 adds `'bonds'`; and when any existing test fails only because a hand-built state, projection or exact key list lacks a D1 field (`bonds`, `player.road`), add that field with the session's own value. No other value, assertion kind, name or timeout changes. List every edit (file:line, before → after) in GREEN-REPORT.md. Any failure of another kind is a HOLD.

Runner HOLD released by Claude: HOLD.txt renamed HOLD-3-clc-released.txt. Same runner and config; labels never reused.

1. Before running more, read the remaining existing test files and the four e2e specs for the same class (hand-built `{ city, outside, npcs }` projections passed to world commands, exact session/Player key lists) and fix each per Correction 5.
2. RUN run:green-ex-simulation-character-life-command-2 -- npx vitest run packages/simulation/src/__tests__/character-life-command.test.ts
3. Continue: the remaining existing unit files and the four e2e specs (one run: label each), run:green-typecheck, run:green-unit (npm test); commit:d1-2 (body adds the Correction 3, 4 and 5 quotes); quiet:d1, gates:d1, smoke:d1, push:d1 d1 d1; GREEN-REPORT.md.

No retry on a failure of another kind, no `git stash`, never weaken or skip a test. Do not open the PR. Reply with the model and effort used, the phase table, every Correction 4 and 5 edit, unit, architecture and smoke totals and the pushed remote head (or the HOLD).
