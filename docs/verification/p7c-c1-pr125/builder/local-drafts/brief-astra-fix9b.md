P7-C C1 Builder: HOLD 9 is released. Push, PR and merge are still not allowed in this turn.

Owner (Tân), verbatim, 2026-12-08: "Làm tiếp theo luật patch (Recommended)". The option he chose reads: the Builder re-reads the file, retries once for exactly that file (merge the 'recovered' ids into report.npcLife, id order, no duplicate), then runs GREEN, unit, typecheck and commits; a second failure is a HOLD again. This applies the earlier patch rule ("Làm tiếp + luật patch (Recommended)").

Claude checked your partial diff in the three files: correct. The `week` passed to runInteractionWeek equals the P7-A step's `next.city.world.week`, so the recovered event week is right.

Do:
1. Re-read packages/simulation/src/character-life-command.ts fresh (it is CRLF; keep its line endings). One patch for this file only: after `runInteractionWeek(...)`, if `interactionWeek.recovered` is non-empty, set `report.npcLife` to the existing npcLife (or a new `{ exhausted: [], recovered: [], birthdays: [] }`) with `recovered` = the union, sorted by id, no duplicate; keep the freezes the same way as the P7-A block. Change nothing else.
2. If that single patch fails: HOLD, no second retry.
3. RUN run:green-astra-1 (npx vitest run packages/simulation/src/__tests__/npc-interaction-simple.test.ts), then run:unit-all-5 (npm test), then run:green-typecheck-5. Any failing run is a HOLD.
4. commit:c1-2c with message "fix(simulation): order rest recovery and integer action writes" (plus your usual trailer). Then new status/log labels.
5. Stop and reply with the results table, the full diff of the 4 files, the new commit, HEAD and tree. Update GREEN-REPORT.md. Do not use `git stash`.
