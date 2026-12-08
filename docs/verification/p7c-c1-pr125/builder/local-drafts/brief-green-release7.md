P7-C C1 Builder: GREEN HOLD 7 (run:unit-all) released. Push, PR and merge are still not allowed.

Owner (Tân), verbatim, 2026-12-08: "Bổ sung allowlist, sửa test (Recommended)". The option he chose reads: Claude adds the 4 test files to the allowlist; the Builder makes only these exact edits (new hash; fixture path society-v15 → society-v16; one week-2 log line in the npc-life-week oracle), reruns unit-all at most 2 times, then commits C1.2.

Claude's diagnosis (read-only; no file changed): all 7 failures are stale expectations from the approved v16 change, not product bugs. Every differing path was walked: no gold, stock, NPC stat, report or event-order value differs. Failures 1–6 come from C1.1 (3648acd) and would fail at C1.1 alone; failure 7 comes from C1.2's End Week log reset (approved by STEP0 line 156 and Decision 6). The committed society-v16 fixtures already equal the production bytes. STEP0 lines 265–270 wrongly said these files would keep passing.

Claude renamed HOLD.txt to HOLD-7-unit-all-released.txt and added 4 paths to the allowlist (config now 89 entries, SHA-256 01be5563d6d513a54b8bbb50b3f3b6e7a0f43608f8e3d35ef5a3b6fdafd35951; check it before you start):
- packages/core/src/__tests__/catalog-data.test.ts
- packages/persistence/src/__tests__/item-records.test.ts
- packages/simulation/src/__tests__/crisis-fixtures.test.ts
- packages/simulation/src/__tests__/law-fixture.test.ts

Do (change nothing else in these files; keep each file's existing line endings):
1. catalog-data.test.ts (~line 142): replace the SOCIETY_TRIAL hash literal 9e5d2b7ffb25aa63e20dac7eac531a8ee1f72acc7b7110287b7504c077a2cb6a with c66f3286d7e8b72f242028bf2d0bce990c52874ae3f137e8a3bc3faf2ef7d3a7.
2. item-records.test.ts (~lines 33–37): point the fixture root used by "loads every v15 Character Life fixture as current and round-trips exact bytes" from society-v15 to society-v16, and rename that test to say v16 (v15 → v16 upgrade is already covered by upgrade-v15.test.ts). If the test needs anything more than the path and its name, stop: HOLD.
3. crisis-fixtures.test.ts (~line 7): change the fixture URL from society-v15 to society-v16.
4. law-fixture.test.ts (~line 27 and every later read of the same file): change society-v15/life-laws.json to society-v16/life-laws.json.
5. npc-life-week.test.ts (~line 231 oracle): next to `stress = 19`, add `player.actions = { week: 2, entries: [], pending: null }` in the oracle, mirroring the approved character-life-command.test.ts legacy-oracle edit. No other change.
6. RUN run:unit-all-2 -- (same command as run:unit-all). If it fails only on one of these 5 edits, fix that edit once and RUN run:unit-all-3. Any other failure, or a failure of unit-all-3, is a HOLD.
7. Then continue brief-green.md step 4 onward (a new typecheck label, commit:c1-2, green-status, green-log), and step 6 (GREEN-REPORT.md: HOLD 7, the owner quote, the 5 diffs, the new config hash, new file hashes).
8. Do not use `git stash`.

Reply as brief-green.md asks, plus the 5 diffs.
