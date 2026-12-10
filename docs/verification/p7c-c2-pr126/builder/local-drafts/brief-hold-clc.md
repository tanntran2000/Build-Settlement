P7-C C2 Builder: release of the C2.2 HOLD at run:green-clc-1 (character-life-command.test.ts:325).

Owner (Tân), verbatim, 2026-12-09: "Builder sửa code (Recommended)". The option he chose reads: when no refusal is pending keep the two-argument call `executeWorldNpcCommand(world, raw)` as before; pass the third argument only when it is needed; change no test; the fix goes into the C2.2 commit and is recorded in the report; then run the remaining steps.

1. Rename the runner's HOLD.txt to HOLD-<n>-green-clc-1-released.txt (next free number).
2. Apply the narrow product fix in packages/simulation/src/character-life-command.ts only. No test file changes.
3. Continue C2.2 under new labels: re-run the character-life-command file, then npc-life-week, the consent, week and simple files again (the routing change touches them), `npm test`, typecheck, `commit:c2-2` (message `feat(simulation): interaction week, requests and jealousy`; mention the routing fix in the body with this quote), status, log, GREEN-REPORT.md, HOLD for Claude's diff review. Same rules: any other failure after two fix attempts, any RED change, or any new timeout is a HOLD.
