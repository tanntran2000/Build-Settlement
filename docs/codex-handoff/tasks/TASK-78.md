# TASK-78 · review · PR #174 · P7-G G2: home again

- **Kind:** review, the official independent G4 review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/174, branch `feat/camp-home`.
- **Commit to inspect:** `7302a6bfda0e8daedf03180fbb77ea9ba195b479`, tree `dc554a46179bfc3777c6930dcaed9a4b7407bc6e`: five commits, 51 files, +1,196 / −62.
- **Base:** `main` `e7391919c1433bbe0f2f6e55b4f3d56c31b1d022`.
- **Tester at this head (cloud):** gates 1 to 7 pass, 7,004 unit tests; full smoke 783 of 783; first download 248,815 B.
- **Binding documents** on `docs/p7-npc-design` at `dffaa8dc1f00fc432561e6e6f596c110a3a8c959`: plan `docs/superpowers/plans/2026-12-30-p7g-crime-chain.md` (Global Constraints, Review Focus, Decisions, Tasks G2.1 to G2.4, "Clarifications after G1 Step 0" and "Clarifications after G2 Step 0"); spec `docs/superpowers/specs/2026-12-30-p7g-crime-chain-design.md` v0.4, sections 8 to 11 and 14. Where they differ, the clarifications win, then the plan.
- **Packets:** `carry-over/p7g-g2-local/step-0/` (changed existing tests, texts, the state table, measurements) and `reviews/P7G-G2-step0-tester.md`.
- **Thread:** a new thread for this PR.
- **Time budget:** 40 min.
- **Output:** `docs/codex-handoff/reports/TASK-78.md`.

## Context

G2 of three. An NPC who comes home from the bandit camp still has a hold on her. The Player treats it with time together or in the Hospital, keeps her inside, answers the leader's call, or loses soldiers when she betrays the city in a raid. A leader taken in a won attack is executed, jailed or ransomed. New commands: `KEEP_INSIDE`, `ADMIT_NPC`, `ANSWER_CALL`, `ANSWER_LEADER`. There is no screen, `NPC_CAMP.enabled` stays false, and a game started today must play exactly as on `main`. G3 adds the screens and the switch. Do not report their absence.

The owner approved, verbatim: "Duyệt spec P7-G", "Duyệt kế hoạch P7-G", "Duyệt cả gói" and "Duyệt file và test G2" (files, changed existing tests, texts, points 1 to 7 of the G2 clarifications).

## Checks

1. **Switched off.** With nobody who has `raiders`, no path reads a random number, changes a figure or writes a line that `main` does not. The crime draws are those of `main`.
2. **The hold.** Treatment by time together is capped at 5 a week and counts only agreed actions; the Hospital, the doctor's skill and the jail bonus follow the plan; Discipline raises the hold only while it is above 0; Force is refused while it is above 0, and Haunted ends below 20.
3. **Patients.** Every way in and out of a bed: a Hospital closed, replaced, lowered, without workers or Herbs; a patient sold, released, moved, trained, posted, equipped, given a lipstick, taken along to an attack, kidnapped again. Money is paid once or not at all.
4. **Calls and betrayal.** A call is announced a week before; Stop, Follow and Keep her inside do what the plan says. An NPC who came home this week is neither called nor betrays. A patient does neither. Losses of soldiers and workers add up; nothing goes below 0.
5. **The leader.** His card is answered before End Week and after a crisis card and a robbery. Execute, jail and ransom, the quiet weeks and the successor follow the plan. No legal order of commands leaves a game that cannot end its week.
6. **The order of End Week** for betrayal, treatment, Haunted, calls and the end of the quiet weeks (Decision 6).
7. **Saves.** Every legal state loads again and plays on. Damaged `camp` and `raiders` data are refused with the stored text kept.
8. **Content limits.** All NPCs are adult women. A meeting with the leader has no sexual scene, Peek, print, lipstick wear or scent, and changes no Lust or Arousal. Report it as P1 if any text, number or name says or implies more.
9. **The room step.** `CharacterProfile` and `PotionPanel` now load when they are opened: focus, the open tab, a failed load and its retry.
10. **Tests and scope.** Existing tests changed only as listed in `step-0/packet.md` and in the G2 clarifications; the ordinary guard bot keeps every draw; new tests fail when their point is broken; no dependency or CI change; first download below 250,000 B.

The review is read-only on code. You may run unit tests, typecheck, lint, build and single browser specs; no full smoke. Report findings with `file:line`, severity, reproduction and fix. Say for each whether ordinary play can reach it or only a save edited by hand, and whether `main` has it too. Please look for all of it in this round. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.
