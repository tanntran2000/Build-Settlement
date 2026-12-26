# Lipstick PR L2: RED and GREEN in one run, same Builder thread "Lipstick L2"

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF.

**Release: RED, GREEN, gates 1 to 7 and push of a new branch. No PR: the Orchestrator opens it after the Tester pass.**

**Authority.** Plan approved by the owner (Tân), verbatim: "Duyệt kế hoạch son môi". For the file outside the list, the three existing test files and the three open points, verbatim: "Duyệt file và test L2". Both are in the plan at `docs/p7-npc-design` `279473fc6ed04e15141665ec9e2197f8d7a889ce`, section "Decision on the L2 Step 0 packet". **Its eight points bind this run.**

**Your Step 0 was good work.** The cloud audit played 1,515 weeks on the trial without a violation. The list below is all that changes against it.

**Base:** `main` `7348716313c78b38fae2b462c83c3c0544944c2e` (tree `cb5e16ff1369cd556a11811a68cb3cf8c4dbe954`).

## Steps

1. In the worktree `p6c-c1`, when clean: `git switch -c feat/lipstick-rules origin/main`. Leave `feat/lipstick-l2` (your trial `d83848c1`) and the older branches as they are.
2. **RED commit:** the new tests of the trial plus these, all seen failing against `main`:
   - `ANSWER_SCENE` with `follow` while **another** NPC has a pending refusal: `REFUSAL_OPEN`, session byte-identical; `ask` and `silent` succeed in the same state. (Trial: `EXECUTION_ERROR`, because the `sceneFollow` entry comes after the refused one and `isPlayerActionLog` wants the pending entry last.)
   - the prepared-start game of decision point 7 in `lipstick-guard.test.ts`. A model that works is `carry-over/lipstick-l2-local/cloud/lipstick-bot.probe.ts` on this branch (test P3). It skips `BUY_NPC`, `BID_NPC`, `SELL_NPC` and `RELEASE_NPC`, because `fixture()` has no market history and such a state cannot be saved, on `main` as well. A few seeds and weeks are enough; keep the test below 10 seconds on TUF.
3. **GREEN commits** `feat(core): lipstick rules`, `feat(simulation): lipstick colours`, `feat(simulation): lip prints, Tsundere and the bath`, `feat(simulation): clue scenes`, `test(simulation): guard bot plays lipstick`. Each commit passes the type check. Changes against the trial:
   - point 3c: `REFUSAL_OPEN` for `follow` in `answerSceneAvailability`;
   - point 4: `SCENE_OPEN` in `core/src/lipstick/rules.ts`; no second `import ... from '@haven/core'` line in a file that already has one; no import circle between the command files;
   - point 5: `Math.max(0, ...)` around a Date's affection only for Blackberry;
   - point 6: `tools/lipstick-l2-*.trial.ts` stay out of the repository;
   - point 2: the three existing tests, exactly as decided. `FIXED_TIMEOUTS` gets `fixed-3-normal` and `fixed-3-easy` with the 20,000 of the other seeds. In the cloud, on the trial's bot, seeds 1 to 3 cover all 62 types and seed 13 meets C3_F12.
4. `scene.enabled` stays `false` in the data. No other existing test, no other file outside the list, no screen change, no noise lines. An existing test outside the three that fails is a HOLD with its output.
5. Gates 1 to 7 in order at the exact head. Then, on TUF: the bot 20 seeds × 104 weeks with scenes on, the sameness check 40 × 30, and End Week with 100 NPCs against `main` in turn (nobody wears, all wear), as in Step 0.
6. Push `feat/lipstick-rules` at once after the gates. A push stopped by the network may be repeated.

## Delivery

`docs/codex-handoff/carry-over/lipstick-l2-local/delivery/`: report (base, head, tree, commits, RED and final test counts, gate exits, the list of changed files against the plan's list, the bot, sameness and timing results, the difference to the trial) and `SHA256SUMS.txt`. No email address, no secret, no trace.zip, no file over 5 MB.

## Rules

All NPCs and everyone they meet are adults (18+). Text comes only from the plan's section Text and the refusal texts of point 8. No image. No browser run and no full smoke on TUF. Never amend, reset, stash, clean, force-push or merge. A mistake in your own scripts, paths, typing or a test's starting state may be corrected once without a HOLD; note it. AGENTS §4 applies: two failed rounds on one subject is a HOLD. Questions to Tân are asked in Vietnamese and only for what the plan does not decide.
