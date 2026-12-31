# P7-G PR G2, fix-1 after TASK-78

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, **same thread "P7-G G2"**.

**Released: RED, GREEN, gates 1 to 7 and a normal push to `feat/camp-home` (PR #174).**

**Authority.** Tân, 2026-12-31, verbatim: "Duyệt sửa G2 và đặt mốc". Recorded in the plan on `docs/p7-npc-design` at `f6ead8a86dfb1a8b51622014fe6e803be764e10f`, "Clarifications after G2 Step 0", point 11.

**Read:** `docs/codex-handoff/reports/TASK-78.md` and `reviews/TASK-78.md`. **Base:** the head of the PR, `7302a6bfda0e8daedf03180fbb77ea9ba195b479`.

## Steps

1. Stop your own long runs at `7302a6bf` if they still go: this head is replaced. Keep what they wrote, marked as superseded.
2. **RED**, commit `test: …`: apply `docs/codex-handoff/carry-over/briefs/p7g-g2-fix1-tests.patch` (sha256 `643afb7fd28366075342646963382735003a3cbb6ec195f74ea6ea9c6fc0703d`, LF). At the base 13 cases fail, all in the two new files; everything else passes, `camp-corrections.test.ts` with its two adjusted text checks included.
3. **GREEN**, commit `fix: …`:
   1. **Capture.** `runCampWeek` reads `camp.plan` after the attack is settled, not before.
   2. **Away scene.** `awayLane` leaves out the leader's lane before it makes weights, index and fallback. An NPC without that lane keeps every draw.
   3. **View** (`npc-ntr-view.ts`). A card of the leader reads "{his name} · Meeting · Week n" with the word `meeting` from `npc-camp-text.json`; its only choice is Plead, open also after Let her go, as in the game. No boundary row for him. His lane shows his name once she has been seen with him.
   4. **Discharge.** Whatever takes a patient's bed away writes `discharged` with her name into her recent history, dated in the closing week. The next letter repeats the lines of that week, each once. Leaving by `ADMIT_NPC` with null is no discharge. No new save field.
   5. **Herbs.** One helper gives the Hospitals that this week's Herbs supply, in the order of End Week; surgery and admission share it. `hospitalIdle` becomes one line for each patient who was not treated.
   6. **Saves.** A leader card is `harassment` only. For every returned NPC there is a leader; her leader lane is there exactly while he is not executed; no leader card while he is caught or the camp is quiet. The NPC who leads an attack is no patient, not in training, not worn out, and has no scene or open refusal.

   Texts, exactly: `hospitalIdle`: "{name}'s Hospital did not operate this week. She was not treated."; `meeting`: "Meeting".
4. Nothing else. Product files: `camp/home.ts`, `ntr/invariants.ts`, `npc-camp-text.json`, `camp-home.ts`, `camp-week.ts`, `npc-care-command.ts`, and the two new ones Tân approved, `npc-lipstick-command.ts` and `npc-ntr-view.ts`. Another failing existing test is a HOLD with its output.
5. Gates 1 to 7 in order at the exact final head (the cloud counted 7,019 unit tests), first download below 250,000 B (the cloud trial: 249,021 B), then push.
6. Browser list of Step 0 at the final head, `--trace off`. Then start the long runs of the last brief again, detached, with the timing last and alone, and `LONG-RUNS-DONE.txt` at the end.

## Delivery

`docs/codex-handoff/carry-over/p7g-g2-local/delivery-fix1/` as before, short. Long runs in `long-runs/` for the final head.

## Rules

As in the last brief. AGENTS §4: two failed rounds on one subject is a HOLD.
