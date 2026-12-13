P7-D D1 Builder: release of HOLD 7 (run:green-e2e-mansion-rooms), then finish GREEN, gates, smoke and push.

Claude's probe (temporary simulation test, removed; status unchanged): the same 3-NPC Character Life state is valid in core, live-valid, and `BUILD_ROOM` succeeds through executeCharacterLifeCommand. The defect is packages/ui/src/TileManagement.svelte: it holds the session as five variables (`city: state`, `outside`, `npcs`, `player`, `profiles`, lines 60, 87, 119, 151, 196, 208, 250, 271, 290–291, 326, 333–334) and drops `bonds` on every command, save, export, load and child `onapply`. Your Correction 7 edit is accepted.

Owner (Tân), verbatim: "Thêm file, mang bonds theo (Recommended)". Recorded as plan Correction 8: C:/Users/Admin/.t3/local-drafts/p7d-prD1/binding-plan-46433fc.md (SHA-256 1ebf45afcb74bbc9ff3bd4e7d23470bee3b9779ab6d45c7e441aef24f8d190c1). Read it fully.

Runner config changed by Claude: allowlist + packages/ui/src/TileManagement.svelte (94 paths); new config SHA-256 85c5cb2a1651f35b9ac5be5c53d5e69410e3f9cd7866d75706c93315f2572525 (previous copy kept as delivery/runner-config-before-c8.json). Runner HOLD released: HOLD.txt renamed HOLD-7-tilemanagement-released.txt. Labels never reused.

1. TileManagement.svelte only: add a `bonds` variable beside `npcs`, initialised from `initialLife`, and include it in every session object built or destructured there, in the order `city, outside, npcs, bonds, player, profiles`. No other UI, copy, layout or behaviour change. Keep the file's line endings and BOM state. Record the diff in GREEN-REPORT.md.
2. Read every other packages/ui/src `.svelte` and `.ts` file (non-test) for the same defect: a Character Life or NPC-world session object built or destructured without `bonds`, or a Player rebuilt without `road`. List what you checked. Any hit is a HOLD with its list; do not fix it.
3. RUN run:green-build-2 -- npm run build; RUN run:green-e2e-mansion-rooms-2 -- npx playwright test tests/e2e/mansion-rooms.spec.ts --reporter=line (16/16).
4. Continue: the other three e2e specs (one run: label each); run:green-typecheck; run:green-unit (npm test); commit:d1-2 (body adds the Correction 3–8 quotes and "Thử lại bằng cách khác (Recommended)"); quiet:d1, gates:d1, smoke:d1, push:d1 d1 d1; GREEN-REPORT.md.

No retry, no `git stash`, never weaken or skip a test. Do not open the PR. Reply with the model and effort used, the phase table, the step 2 check list, unit, architecture and smoke totals and the pushed remote head (or the HOLD).
