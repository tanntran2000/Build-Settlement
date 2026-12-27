# P7-H PR H1: RED and GREEN in one run, same Builder thread "P7-H H1"

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF.

**Release: RED, GREEN, gates 1 to 7 and push of a new branch. No PR: the Orchestrator opens it after the Tester pass.**

**Authority (Tân, verbatim, 2026-12-27).** "Duyệt spec P7-H", "Duyệt kế hoạch P7-H", and for the clarifications, the 3 product files and the 55 existing test files: "Duyệt file và test H1". All in the plan at `docs/p7-npc-design` `f709b5a783518deceef2708db1cab1b76ba18523`. **Its sections "Clarifications after Step 0", parts 1 and 2, bind this run.**

**Your trial was good work.** In the cloud it gave the same result at tree `5281a6d1`: unit 6,254 of 6,260, typecheck, architecture and build exit 0. The list below is all that changes against it.

**Base:** `main` `b8a2b5a38ed1a0c9625798bfe205a02992ff04a3` (tree `95d9a2a3856bd8a6e1a9aee50a099aa5fc2082c9`).

## Steps

1. In the worktree `p6c-c1`, when clean: `git switch -c feat/wander-rules origin/main`.
2. **RED commit** `test: wandering women (H1)`: the new tests of the trial plus those of point 17, seen failing against `main`.
   - Point 12 makes some of the trial's own starting states invalid (an open card with Suspicion 0, 80 payments in week 1, a meeting made from a used row). Correct those starting states; no assertion gets weaker.
   - The six open expectations get their approved values: the Player key list with `wander` last, 62 to 67 command types.
   - The new probability test runs in its 120 s limit also when the suite runs without a worker cap. Make its job smaller or cheaper if needed, with at least 10,000 draws for each chance and the 2-point limit kept.
3. **Browser tests:** `p7h-h1-e2e.patch` beside this brief (four files, 10 lines). With it all 709 tests passed on the trial in the cloud.
4. **GREEN commits** `feat(core): state for wandering women, ruleset 22`, `feat(simulation): outings and visits`, `feat(simulation): the husband`, `feat(simulation): she comes to stay`, `test(simulation): guard bot goes out`. Each passes the type check. Against the trial, points 12 to 16 and 18:
   - 12: the upper limits, in the core guard, Import and the detached rows;
   - 13: the real check for `recoverV18NtrPlans` in `upgrade-v20.ts`. Test: an old save with a plan that has a wrong part **and** another defect is refused, as on `main`;
   - 14: a v21 save with a `city` departure is refused;
   - 15: the text of `STAY_AWAY`;
   - 16: one small function for each command, no unused parameter, spacing and line length as in the files beside it;
   - 18: `npc-wander-text.json` keeps only what H1 uses: source, labels, errors, warned, husband, backedOff, left, returned, joined. The other lines come with H2 in `outing-text.json`; list them in the report so none is lost.
5. No other existing test, no other file outside the list, no button. An existing test outside the list that fails is a HOLD with its output.
6. Gates 1 to 7 in order at the exact head. Then on TUF:
   - the guard bot with 500 seeds × 104 weeks, split over processes, 0 violations;
   - no outing: 40 seeds × 30 weeks equal to `main`;
   - End Week, alone and alternating with `main`: 100 NPCs with three known women, and 100 `city` NPCs;
   - pace in the real engine, 200 courtships for each policy of spec §12 (rush, careful): median weeks, action points and husband visits beside the spec's table. A median more than 30 % away is reported, not tuned;
   - first download.
   Run what is independent at the same time, the timing alone.
7. Push `feat/wander-rules` at once after the gates; the long runs may finish after the push, at the same head. A push stopped by the network may be repeated.

## Delivery

`docs/codex-handoff/carry-over/p7h-h1-local/delivery/`: a short report (base, head, tree, commits, RED and final counts, gate exits, changed files against the plan's list, bot, sameness, timing, pace, download, difference to the trial) and `SHA256SUMS.txt`. No email address, secret, trace.zip or file over 5 MB; no full JSON test reports.

## Rules

All NPCs and everyone they meet are adults; the women here are 30 to 49. Text comes only from the plan. No image. No full smoke on TUF. Never amend, reset, stash, clean, force-push or merge. A mistake in your own scripts, paths, typing or a test's starting state may be corrected once without a HOLD; note it. AGENTS §4 applies: two failed rounds on one subject is a HOLD. Questions to Tân are asked in Vietnamese and only for what the plan does not decide.
