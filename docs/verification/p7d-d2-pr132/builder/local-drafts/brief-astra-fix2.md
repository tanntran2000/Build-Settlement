P7-D D2 Builder: Astra round 2 fix on PR #132 (head e3766f9), then commit, quiet, gates, smoke and push.

Astra round 2 verdict FAIL: C:/Users/Admin/.t3/local-drafts/p7d-prD2/astra-review/astra-round2.md (SHA-256 5011c9277319734ccf121cda44d0ae57d8329a83472f5f01d0339bb38eeb7ebb). Read it in full.
Owner (Tân), verbatim: "Sửa tận gốc (Recommended)". Recorded as plan Correction 21 at baeb2ed: C:/Users/Admin/.t3/local-drafts/p7d-prD2/binding-plan-baeb2ed.md (SHA-256 c57531a05ba904ad04bc7d0afd952599b49b0ca8f7d5505accf1124d18938e59). Correction 21 items 1–3 are binding; item 4 lists clone sites you must NOT change (npc-interaction-command.ts, world-npc.ts, mansion-command.ts, npc-acquisition.ts:117).

Runner config unchanged (delivery/runner/p7d-d2-run.json, f568aa0e…, 25 paths); the files to touch (character-life-command.ts, household-week.ts, npc-bonds-week.test.ts) are on it. No new path; if a fix needs one, HOLD. The Claude Tester run at e3766f9 was stopped by Claude (no processes left, ports free); the worktree is yours (HEAD e3766f9, clean — confirm). Labels never reused.

1. RED first: add tests 3(a)–(d) to npc-bonds-week.test.ts (additive; Correction 20 tests unchanged). red:fix2-red must fail on all four for the stated reason (live result differs from the JSON round trip / the other NPC's record changes). If any fails for a different reason (fixture setup, mock, type) or passes, HOLD.
2. GREEN: item 1 (End Week: each NPC in next.npcs replaced by its own structuredClone, replacing the Correction 20 loop at character-life-command.ts:97–100) and item 2 (both ANSWER_NOTICE clones in household-week.ts give each NPC its own clone; remove the now-redundant :145–146). Run the touched test files, then `npm run typecheck`, then `npm test`.
3. commit:fix2 with message `fix(simulation): clone each npc separately in end week and notices; Astra r2` and a body that quotes Correction 21 and the owner quote verbatim. One commit.
4. quiet:fix2-quiet, gates:fix2-gates, smoke:fix2-smoke, push:fix2-push fix2-gates fix2-smoke. Do not edit any file while the smoke runs.
5. After the push: delivery/ASTRA-FIX2-REPORT.md (each finding → file:line before → after, the RED reason per test, phases, totals, pushed head and tree). A failed report edit is reported, not a HOLD on the push.

Any failure in steps 1–4 is a HOLD; no retry, no `git stash`, never weaken or skip a test, never change an existing assertion. Do not open or edit the PR. Reply with the model and effort used, the phase table, unit, architecture and smoke totals and the pushed remote head (or the HOLD).
