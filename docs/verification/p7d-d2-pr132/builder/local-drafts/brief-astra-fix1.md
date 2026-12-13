P7-D D2 Builder: Astra round 1 fixes on PR #132 (head 71937da), then commit, quiet, gates, smoke and push.

Astra round 1 verdict FAIL: C:/Users/Admin/.t3/local-drafts/p7d-prD2/astra-review/astra-round1.md (SHA-256 325451bf18510fcb5f69c7b64e9fbb6f4d0976a63579a63e3986126406ff10b3). Read it in full.
Owner (Tân), verbatim: "Sửa P1 + P2 (1)(3) (Recommended)". Recorded as plan Correction 20 at 8696f88: C:/Users/Admin/.t3/local-drafts/p7d-prD2/binding-plan-8696f88.md (SHA-256 e217a4cce2b0c12e2df417a7924a961df45cf156eee68961c63676d15e2cf6a6). Correction 20 items 1–3 are binding. Do NOT do Astra P2 (2) (meeting pairs by group) or the P3 notes.

Runner config unchanged (delivery/runner/p7d-d2-run.json, f568aa0e…, 25 paths); every file to touch is already on it. No new path; if a fix needs one, HOLD. The Claude Tester run at 71937da has finished; the worktree is free (HEAD 71937da, clean). Labels never reused.

1. RED first: add the tests for items 1(a)–(c), 2 and 3. red:fix1-red must fail on 1(a)–(c) and 2 for the stated reason (shared needs/emotions give a different result from the JSON round trip / the other NPC's sadness changes; reversed roster gives a reversed `npcLife.exhausted`). Item 3 guards a regression and may pass; record it. If any item fails for a different reason (fixture setup, mock, type), HOLD.
2. GREEN: the product fixes in the allowlisted files only (item 1: detach needs and emotions in End Week after the roster clone and before the first write, and for the answered NPC in the decline path; item 2: ordinal id order for `npcLife.exhausted` and `npcLife.recovered`, roster order unchanged). Run the touched test files, then `npm run typecheck`, then `npm test`.
3. commit:fix1 with message `fix(simulation): own npc drive records and order report ids; Astra r1` and a body that quotes Correction 20 and the owner quote verbatim. One commit.
4. quiet:fix1-quiet, gates:fix1-gates, smoke:fix1-smoke, push:fix1-push fix1-gates fix1-smoke. Do not edit any file while the smoke runs.
5. After the push: delivery/ASTRA-FIX1-REPORT.md (each finding → file:line before → after, the RED reason per test, the tests, phases, totals, pushed head and tree). A failed report edit is reported, not a HOLD on the push.

Any failure in steps 1–4 is a HOLD; no retry, no `git stash`, never weaken or skip a test, never change an existing assertion. Do not open or edit the PR. Reply with the model and effort used, the phase table, unit, architecture and smoke totals and the pushed remote head (or the HOLD).
