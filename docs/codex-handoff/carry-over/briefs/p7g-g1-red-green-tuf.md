# P7-G PR G1 (taken, held, rescued): RED and GREEN in one run

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, **same thread "P7-G G1"**.

**Released: RED, GREEN, gates 1 to 7 and push of a new branch. No PR: the Orchestrator opens it after the Tester pass.**

**Authority.** Tân, 2026-12-30, verbatim: "Duyệt file và test G1". Recorded in the plan `docs/superpowers/plans/2026-12-30-p7g-crime-chain.md` on `docs/p7-npc-design` at `cd98444a466f39e80b8bf7890fdef89119718b5f`. **Its section "Clarifications after G1 Step 0", points 1 to 7, binds this run.**

Your Step 0 is accepted. In the cloud your patch gave the tree `575f5fa5`; the results are in the last section.

**Base:** `main` `1c407ef5fab1cb376277cdc62371ad4fa2e4dcab`, the base of your trial.

## Steps

1. In the worktree `p6c-c1`, when clean: `git switch -c feat/camp-rules feat/camp-rules-trial`. The trial commits stay as they are. Leave the trial branch in place.
2. **RED**, seen to fail before the product edit, commit `test(core): …`:
   - point 4: `isWornOut` is false for `raiders` null and for `wornOutUntil` null, true in the weeks before `wornOutUntil`, false from that week on;
   - the three texts of the clarifications, exactly (`sold`, `nextMen`, `guardedMissing`);
   - point 7: the bot property refuses a lane `leader` on an NPC without `raiders`.
3. **GREEN**, commits `feat(core): …` and `test(simulation): …`. Replace every copy of the worn out condition (core, simulation) by `isWornOut`; no behaviour changes. Keep the import cycle check green.
4. **Point 2**, commit `build: …`: `"sideEffects": false` in `packages/{core,simulation,persistence,content}/package.json`. Nothing else in those files, no lockfile change, no dependency.
5. Nothing else. No number, rule or existing expectation changes after the list Tân approved. Another failing existing test is a HOLD with its output.
6. Gates 1 to 7 in order at the exact final head, then push `feat/camp-rules` (normal push).

## At the same final head on TUF

Independent runs at the same time, the timing alone:
- browser: the eleven specs of Step 0 plus `first-download`, after a normal UI build, `--trace off`. No full smoke;
- guard bot, 104 weeks, 0 violations, the full numbers of the plan's gate: 500 seeds × 2 difficulties ordinary, and 500 seeds × 2 difficulties with `GUARD_BOT_CAMP=1` (split over the cores with `GUARD_BOT_FIRST_SEED`), with counts of kidnaps, answers, attacks won and lost, ransoms, joined and sold;
- your random run (200 towns) and the switched-off sameness against `main` (40 seeds × 30 weeks) once more;
- End Week as in Step 0 against `main`: median below 50 ms; the 100-NPC save ≤ 1,048,576 B;
- first download: below 248,500 B.

## Gate lines of the plan

Copy the lines of the tasks G1.1 to G1.5 word for word into `packet.md`, each with the test that proves it. A line without a test is named as open, not left out.

## Delivery

`docs/codex-handoff/carry-over/p7g-g1-local/delivery/`: a short `packet.md` (base, head, tree, commits, RED and GREEN for each point, gate exits, the gate lines, changed files against `files.tsv`, changed lines, bot, sameness, timing, download), short logs and `SHA256SUMS.txt`. No email address, local path, secret, trace.zip or file over 5 MB; no full JSON test reports.

## Rules

All NPCs are adult women. Nothing sexual happens to a captive, in rules, state or text. Never amend, reset, stash, clean, force-push or merge. A mistake in your own scripts, paths, typing or a test's starting state may be corrected once without a HOLD; note it. AGENTS §4 applies: two failed rounds on one subject is a HOLD. Questions to Tân are asked in Vietnamese and only for what the plan does not decide.

## What the cloud found on your trial

- Your patch as it is: gates 1 to 7 and the full smoke, 777 of 777. One unit test (`wander-guard.test.ts`, 10,000 rolls) ran into its time limit while I ran other work beside it; alone it passed.
- With point 2 added, run again with nothing beside it: unit 6,846 of 6,846, lint, build, full smoke 777 of 777, first download 247,982 B.
- Own fuzz, 42 starving towns with soldiers out, 1,890 weeks, 383 attacks, 8,865 saves loaded back: people, soldiers and NPCs add up, no refused End Week.
- Switched off, 12 bot games replayed on `main` and on your trial: 2,205 commands and 168 weeks identical, and 156 old saves upgrade to exactly the same state.
