# P7-F F1: browser tests, fix-3 (tests only)

**Released.** Owner (Tân), 2026-12-29 (Vietnam time), verbatim: "Cho sửa 23 test". Recorded in the plan under "Browser tests in F1".

- Same Builder thread (`mcp:aa5e5145-d642-490e-8c11-b01a386da4a8`), same worktree, branch `feat/work-slots-rules`, from head `55186cdea7701fe941441cb666dbea00b46341d8`.
- No product file changes. Exactly four files: `tests/e2e/character-life-navigation.helpers.ts`, `tests/e2e/character-life-navigation.spec.ts`, `tests/e2e/mansion-rooms.spec.ts`, `tests/e2e/world-npc-session.spec.ts`.

## Finding (Tester, full smoke at `55186cde`)

744 passed, 23 failed. None is a product fault.

1. **21 in `character-life-navigation.spec.ts`.** One NPC at Food Processor (plain-1) no longer fills it: a level 1 building has two places, so the second Assign succeeds and no error appears.
2. **1 in `mansion-rooms.spec.ts:121`.** The v14 row keeps `society.garrison`, a ruleset 23 field.
3. **1 in `world-npc-session.spec.ts:27`.** The Farm is still offered after one NPC takes it.

## Change

1. New helper `withOnePlaceLeft(session, ...tileIds)` in the helpers file: adds one resident per named building, posted there with `postLead: true`, without touching the Guild's offers. (Week 1 has only four offers; ids that do not start with `npc_w` are accepted. The same id must be used in the NPC and her profile.) Check the result with `isCharacterLifeSessionState`.
2. `prepareLoadIntent`: `plain-1` has one place left. "NPC Work uses the displayed post": `field-1` and `plain-1`. "F2 manager assignment — keyboard": import that state just after the first Unassign check, then open Work again.
3. The refusal text in these tests: `already` → exactly `Every place there is taken.` (5 places).
4. In "NPC Work uses the displayed post", after NPC 0 leaves, the `field-1` tile shows the other resident's name, not `Unassigned`.
5. `mansion-rooms.spec.ts`: delete `society.garrison` beside `society.mansion` in the v14 projection.
6. `world-npc-session.spec.ts:28`: the second list is Farm, Food Processor, Market.

Every other assertion stays. A trial of exactly this in the cloud: the three spec files pass, 90 of 90.

## Finish

One commit `test(ui): browser tests know two places`. Gates 1–7 and the full `CI=1` smoke at the new head, then the guard bot and End Week measurements at that same head. Deliver to `carry-over/p7f-f1-local/delivery/`. Any other failure is a HOLD.

- If the guard bot or End Week measurement at `55186cde` did not finish before the PC lost its connection, do not start it again there. Only the results at the new head count.
- The delivery holds no local machine path, user name, token or email address. Scan every file, the logs included, before the relay, and name in the report what was replaced.
