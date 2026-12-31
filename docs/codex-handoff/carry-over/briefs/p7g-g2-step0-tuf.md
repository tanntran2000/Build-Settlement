# P7-G PR G2 (home again), Step 0

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, a **new thread "P7-G G2"** (gpt-6.1-sol, xhigh).

PR #172 (G1) is merged. This is the second of three PRs: treatment, calls, betrayal and the leader. Still no screen, and `enabled` stays false.

**Read first**, on `docs/p7-npc-design` at `91b95c2aa97b6c154812b801161af22a8675acb0`:
- plan `docs/superpowers/plans/2026-12-30-p7g-crime-chain.md`: Global Constraints, Review Focus, Decisions 1 to 16 with the parts marked G2, "Clarifications after G1 Step 0" (points 3, 5, 9, 10, 11 and 12), **PR G2** with Tasks G2.1 to G2.4;
- spec `docs/superpowers/specs/2026-12-30-p7g-crime-chain-design.md` v0.3, sections 8 to 11 and 14. Where they differ, the plan wins.

**Authority (Tân, verbatim, 2026-12-30):** "Duyệt spec P7-G", "Duyệt kế hoạch P7-G", "Duyệt cả gói".

**Your three limits stand:** no Masochistic; Force is refused while her hold is above 0; a call or a meeting with the leader has no sexual scene, Peek, print, wear or scent, and changes no Lust or Arousal.

**Base:** `main` `e7391919c1433bbe0f2f6e55b4f3d56c31b1d022`, tree `e1d58980af0192a549f66c28a359b6a7f415fbbb` (the tree you measured at `206a61d1`).

**This release is Step 0 only:** you write G2 yourself, test first, as a **local trial**. Nothing is pushed except the packet, and no PR is opened. Use the existing worktree `p6c-c1` on a local branch `feat/camp-home-trial` from the base; create no other worktree. Keep `feat/camp-rules` as it is.

## What to do

1. **Room first** (plan, point 3), as a step of its own with its own numbers: `CharacterProfile` and `PotionPanel` load when they are opened, as other panels do. Use `retryable` of `LazyPanel`, so that a failed load can be tried again. Keyboard focus and the open tab behave as today. Report the first download before and after, and the existing tests this touches.
2. **Tasks G2.1 to G2.3** in order, each: new tests, see them fail, then the code, then all unit tests.
3. **G2.4:** the new commands in the bot and the prepared start with two NPCs at home with a hold; a 20-seed trial with the count of each command. The full runs come later, at the final head.
4. All unit tests, lint, typecheck, `check:architecture`, `test:architecture`, build. **Every existing test that now fails goes on the list;** change it only in the trial.
5. Browser on TUF: the specs that open a character sheet, the potion building, or load a save, `--trace off`. The cloud Tester runs the full smoke on your patch.

## Settle in the trial

1. **The save.** G1 validates every field G2 fills. Confirm that G2 needs no new field and no new ruleset, or name the smallest one that is missing and why.
2. **What loads must play on.** G1 failed four reviews, mostly on saves whose fields were right one by one and wrong together. So first write one table: each field G2 fills (`call`, `caught`, `jailed`, `executed`, `quietUntil`, and `hold`, `haunted`, `homeWeek`, `inside`, `patient`, `healed`, `scars`, `wornOutUntil` of an NPC), which command or End Week step sets and clears it, and what must hold **together with other fields** (a patient and her post, home, Hospital, its level and staff; an NPC inside and a call; a caught leader and a call, plan or event; `healed` and the week; a jailed man and `quietUntil`). The validator follows the table. Then run the Tester's scripts on the trial with the new commands added: `docs/verification/p7g-g1-pr172/tester/random/` on `docs/p7-npc-design` (`matrix12.mjs`, `whole12.mjs`, `graft.mjs`, `away10.mjs`, `g1-starve19.mjs`). `LEADER RESTED` in the last one is a known wrong expectation of the script.
3. **The state other features may be in** when G2 closes, admits or stops something: an open refusal, scene, confrontation, notice, robbery or meeting; no action points; a stale action log; the Hospital replaced, closed, lowered or without workers while a patient lies there; the patient sold, released, moved, promoted, equipped or taken along to lead an attack. List each with its result.
4. **The switch.** With nobody who has `raiders`, 40 seeds × 30 weeks equal `main`, and every crime draw equals `main`. No draw is consumed for a call, a betrayal or a meeting that cannot happen.
5. **The order of End Week** for betrayal, treatment, Haunted, call and the end of the quiet weeks (Decision 6), with `file:line`. An NPC who came home this week cannot betray and is not called in it.
6. **Calls.** Followed and confronted, the lane `leader` uses today's confrontation. As with `NTR_BOUNDARY`, the answer `allow` about him is refused with `UNKNOWN_LANE`. No rule of today plans an encounter for him.
7. **Pace,** 500 seeds, beside the spec: weeks to a hold of 0 from 80 with the Hospital (7 to 10), with the Player's own time (16 at best, about 20) and with both; the share of recoveries with a betrayal in a raid at Crime 20 and 60 (own time 14 and 29 %, Hospital 8 and 17 %); calls per recovery. Where the game differs from the model, say why. Tune nothing.
8. **Money.** Hospital, jail and a second ransom beside what the Levy brings (plan, point 6).
9. **End Week** with 100 NPCs, a full camp, three Barracks, a full Hospital and calls, against `main`, alone: ten processes of each engine in turn, not one, because one pair gave +1.7 ms at G1 and could not settle it. Below 50 ms. **Save** with 100 NPCs of whom four are held: at most 1,048,576 B. **First download:** below 249,000 B after all of G2, with the room G3 will have.
10. **The bot.** Today it never sends an NPC to lead, never mixes guards with soldiers, never sells on return, and counts `EXECUTION_ERROR` as an ordinary refusal. For the prepared start add the first three. An `EXECUTION_ERROR` should end a game as a violation in both modes: do it in the trial and say whether any seed changes. The ordinary bot keeps every draw.
11. **Text** for letters and refusals is data. List every line with its place, taken from the spec where it exists, else one plain English proposal.

## Gate lines of the plan for the final head (not for this Step 0; your trial must be able to reach them)

- "**Before G5, at the exact final head:** ordinary bot 500 seeds × 2 difficulties × 104 weeks; camp bot 500 seeds × 2 × 104 weeks; sameness 40 seeds × 30 weeks against `main`; End Week on TUF and in the cloud against `main`; save size; first download."
- "The same gate list as G1.5, with the new commands and a prepared start with two NPCs at home with a hold. Also: 200 recoveries played by the bot rules with and without the Hospital; the share of betrayals in a raid is reported beside the model of the spec (8 to 29 %)."

## The packet `docs/codex-handoff/carry-over/p7g-g2-local/step-0/packet.md`

- **Existing tests that change:** file, test, old and new value, the rule that asks for it. A changed expected value or assertion stands in a separate table on top. Nothing is loosened.
- **Files outside the G2 list** (the room step included), each with the reason and the alternative without it.
- **Fixtures, golden files** to be made again, or `none`.
- **Size** for each task, product and tests, without JSON. Above 2,000 lines in all, propose a split that keeps `main` playable after each part.
- **Results** of every point above, and the table of point 2.
- **Open points, contradictions and missing texts,** each with your proposal, short. The Orchestrator asks Tân one question for all of it.

Also `trial.patch` (`git diff --binary` against the base) with its tree id, short logs and `SHA256SUMS.txt`. No email address, local path or secret; no file over 5 MB; no trace files; no full JSON test reports.

## Rules

Never amend, reset, stash, clean, force-push or merge. A mistake in your own scripts, paths or a test's starting state may be corrected once without a HOLD; note it. AGENTS §4 applies: two failed rounds on one test case, then stop and send what you have. Before a second try, trace the refusal to the exact check that fails; for a state you build by hand, first show that a command can produce it. Do not stop for a small gap: take the smallest reading that fits the plan, go on, and list it under "Choices I made". Then stop and wait for the brief.
