# P7-G PR G2 (home again): corrections, RED and GREEN in one run

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, **same thread "P7-G G2"**.

**Released: RED, GREEN, gates 1 to 7 and push of a new branch. No PR: the Orchestrator opens it after the Tester pass.**

**Authority.** Tân, 2026-12-31, verbatim: "Duyệt file và test G2". Recorded in the plan `docs/superpowers/plans/2026-12-30-p7g-crime-chain.md` on `docs/p7-npc-design` at `dffaa8dc1f00fc432561e6e6f596c110a3a8c959`. **Its section "Clarifications after G2 Step 0", points 1 to 10, binds this run.** The spec is v0.4 there.

Your Step 0 is accepted, with your five choices. In the cloud your patch gave the same tree, gates 7 of 7, 6,993 unit tests, the full smoke 783 of 783 and an End Week between −1.3 % and +0.2 % of `main`. What the Tester found is in `docs/codex-handoff/reviews/P7G-G2-step0-tester.md`.

**Base:** `main` `e7391919c1433bbe0f2f6e55b4f3d56c31b1d022`; your trial `fabff80dbb34ac8d357396f37de19501cee762a8`, tree `228867cb10188a49f64c48da2237c1e000d5378c`.

## Steps

1. In the worktree `p6c-c1`, when clean: `git switch -c feat/camp-home feat/camp-home-trial`. The trial commits stay as they are; leave the trial branch in place.
2. **RED**, commit `test(simulation): …`: apply `docs/codex-handoff/carry-over/briefs/p7g-g2-corrections-tests.patch` (sha256 `c2f73d674f010d38b3031b3f0e2de28faa059b25f2dcb1d0e3ead20d4ede87a8`, LF). On your trial code exactly 10 of the 12 tests in `camp-corrections.test.ts` fail and everything else passes. The patch also
   - removes the test of the old rule "an unanswered leader card stays in the cells" from `camp-leader.test.ts` (point 1 replaces that rule);
   - lets `camp-sale-markets.test.ts` answer the leader before End Week (point 8);
   - lets the guard bot answer the leader when it closes a week, by turns jail, ransom, execute.
3. **GREEN**, commit `fix(simulation): …`. Six small changes; no number changes:
   1. **Leader's card.** END_WEEK in Planning, at the current revision, with `camp.caught` set: `CARD_PENDING` and the text `leaderPending`. It comes after the crisis card and the robbery; a fallen city keeps `CITY_FALLEN`.
   2. **Doctor.** When End Week hands the medical map over, only that map counts; without an entry the skill is `medicalFrom`. The look at the post is only for a call without the map.
   3. **Lines of the Hospital.** A patient discharged at End Week gets `discharged` with her name. When a patient's Hospital did not operate, `hospitalIdle` once a week.
   4. **Keep her inside.** Take `inside` out of `onRoute`. `KEEP_INSIDE` clears her plan of this week already; the patient stays in `onRoute`. In the trial `inside` also switched off the plans of the following week and the outright refusal of a corrupted NPC.
   5. **Admission.** `admitBusy` for training and for leading the attack; `patientBusy` stays for a patient.
   6. **Discipline** adds the hold only while it is above 0. **Order** of patients: ids with `<`, no `localeCompare`.

   Texts in `npc-camp-text.json`, exactly:
   - `hospitalIdle`: "The Hospital did not operate this week. Nobody was treated."
   - `discharged`: "{name} had to leave the Hospital."
   - `admitBusy`: "She is training or leading the attack this week."
   - `leaderPending`: "Decide what happens to the bandit leader first."
4. Nothing else. No file outside `files.tsv` except the patch's `camp-corrections.test.ts` and `camp-sale-markets.test.ts`. Another failing existing test is a HOLD with its output.
5. Gates 1 to 7 in order at the exact final head (the cloud counted 7,004 unit tests with a trial of these changes), then push `feat/camp-home` (normal push).
6. Browser at the final head: the list of Step 0 after a normal UI build, `--trace off`. No full smoke.
7. Write the packet and end your turn. **Before that, start the long runs below as a detached script** that writes its results and, at the very end, a file `LONG-RUNS-DONE.txt`. Do not wait for them; TUF Claude watches for the file and relays the results. If the head changes later they are repeated.

## Long runs at the final head (detached; the timing last and alone)

- ordinary bot 500 seeds × 2 difficulties × 104 weeks; camp bot 500 seeds × 2 difficulties × 104 weeks; 0 violations, `EXECUTION_ERROR` counts as one; counts of each new command and choice, betrayals in raids and robberies, calls met, leaders taken;
- sameness with nobody in the camp, 40 seeds × 30 weeks against `main`;
- 200 recoveries by the bot rules with and without the Hospital, betrayals in a raid beside the model;
- End Week against `main`, ten processes of each engine in turn, median below 50 ms; the 100-NPC save ≤ 1,048,576 B; first download below 249,000 B.

## Gate lines of the plan

Copy the lines of the tasks G2.1 to G2.4 word for word into `packet.md`, each with the test or run that proves it. For the last half line of G2.3 write that point 1 of the clarifications replaces it. A line without proof is named as open, not left out.

## Delivery

`docs/codex-handoff/carry-over/p7g-g2-local/delivery/`: a short `packet.md` (base, head, tree, commits, RED and GREEN for each point, gate exits, the gate lines, changed files against `files.tsv`, changed lines, browser, download), short logs and `SHA256SUMS.txt`. The long runs go to `docs/codex-handoff/carry-over/p7g-g2-local/long-runs/` with their own `SHA256SUMS.txt`. No email address, local path, secret, trace.zip or file over 5 MB; no full JSON test reports.

## Rules

All NPCs are adult women. Your three limits stand. Never amend, reset, stash, clean, force-push or merge. A mistake in your own scripts, paths, typing or a test's starting state may be corrected once without a HOLD; note it. AGENTS §4 applies: two failed rounds on one subject is a HOLD. Questions to Tân are asked in Vietnamese and only for what the plan does not decide.
