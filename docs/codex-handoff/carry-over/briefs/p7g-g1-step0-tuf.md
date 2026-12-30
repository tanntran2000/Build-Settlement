# P7-G PR G1 (taken, held, rescued), Step 0

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, a **new thread "P7-G G1"** (gpt-6.1-sol, xhigh).

**Read first**, on `docs/p7-npc-design` at `a4bbb7d109bfb955c1314708b277ab5a9db373ab`:
- plan `docs/superpowers/plans/2026-12-30-p7g-crime-chain.md`: Global Constraints, Review Focus, Decisions 1 to 15 (parts marked G2 are for later), the file list, **PR G1** with Tasks G1.1 to G1.5;
- spec `docs/superpowers/specs/2026-12-30-p7g-crime-chain-design.md`, sections 4 to 8 and 14. Where they differ, the plan wins.

**Authority (Tân, verbatim, 2026-12-30):** "Duyệt spec P7-G", "Duyệt kế hoạch P7-G".

**Base:** `main` `1c407ef5fab1cb376277cdc62371ad4fa2e4dcab`, tree `b663f270ddfc650578e0fbfafd20ab5d15965c59`.

**This release is Step 0 only:** you write G1 yourself, test first, as a **local trial**, as in Step 0 of P7-F F2. Nothing is pushed except the packet, and no PR is opened. Use the existing worktree `p6c-c1` on a local branch `feat/camp-rules-trial` from the base; create no other worktree. Keep `feat/work-slots-screens` as it is.

## What to do

1. Tasks G1.1 to G1.4 in order, each: new tests, see them fail, then the code, then all unit tests.
2. G1.5: the bot commands and the prepared start `GUARD_BOT_CAMP=1`, with a 20-seed trial and the count of each camp command. The full bot runs come later, at the final head.
3. All unit tests, lint, typecheck, `check:architecture`, `test:architecture`, build. **Every existing test that now fails goes on the list;** change it only in the trial.
4. Browser on TUF: only the existing specs that load or import a save, `--trace off`. G1 has no new screen. The cloud Tester runs the full smoke on your patch.

## Settle in the trial

1. **The switch.** With `enabled` false and no camp, 40 seeds × 30 weeks equal `main` (new fields aside), also in towns with NPCs in a Retainers' Hall. No draw is consumed for a kidnap that cannot happen.
2. **Every reference to an NPC** that must be closed or carried when she leaves (Review Focus 1). List each place with `file:line` and say whether `takeNpc` closes, carries or ignores it. Name those the plan misses.
3. **Every count of beds, of the roster cap of 100 and of the roster proof** that must include held NPCs. A held NPC's market identity stays provable after a save and load.
4. **People are counted once.** After every command and every End Week: guards + recruits + soldiers = workers of a Barracks, sent ≤ present, population unchanged except by the dead. Random run of at least 200 towns with raids, closing, replacing, release of workers and attacks mixed.
5. **An NPC is never lost or doubled:** the same random run counts every NPC in `npcs`, in the camp, or in a recorded departure.
6. **The order of End Week** (Decision 6): confirm it with `file:line`, or show the smallest order that works. Soldiers who are out give no Security that week, yet their Barracks keeps its upkeep and its workers.
7. **Money.** Show the Player's Money over 60 weeks in the Tester's fed town (`docs/verification/p7f-f1-pr170/tester/balance/balance-fed-town.cjs` on `docs/p7-npc-design`), so the owner can judge a ransom of 60 and, for G2, a Hospital at 12 a week. Tune nothing.
8. **Pace.** From 500 seeds with `enabled` true: kidnaps in 100 weeks at the Crime and Security these towns have; weeks until she joins without an answer and with word every week, beside the spec's 8 and 11, 13 and 29; the rescue table of spec §7. Where the game differs from the model, say why.
9. **Damaged saves.** Each new field wrong in one way, one at a time: refused with today's kind of error, text unchanged. Upgrades from every older version still load. Check each stored row by itself first, then the roster as a whole, so that the first bad row is the one named (P7-F fix-2).
10. **End Week** with 100 NPCs, a full camp and three Barracks, alone, against `main`: below 50 ms. **Save** with 100 NPCs of whom four are held: below 1,048,576 B. **First download** against `main` (239,244 B).
11. **Text** for the letters of G1 is data, taken from the spec where it exists. List every missing line with one plain English proposal. Being handed over is one plain line of violence: no number, no act, nothing that reads as pleasure.

## The packet `docs/codex-handoff/carry-over/p7g-g1-local/step-0/packet.md`

- **Existing tests that change:** file, test, old and new value, the rule that asks for it. A changed expected value or assertion stands in a separate table on top. Nothing is loosened.
- **Files outside the G1 list,** each with the reason and the alternative without it.
- **Fixtures, golden files** to be made again, or `none`.
- **Size** for each task, product and tests, without JSON. Above 2,000 lines in all, propose a split that keeps `main` playable after each part.
- **Results** of every point above.
- **Open points, contradictions and missing texts,** each with your proposal, short. The Orchestrator asks Tân one question for all of it.

Also `trial.patch` (`git diff --binary` against the base) with its tree id, short logs and `SHA256SUMS.txt`. No email address, local path or secret; no file over 5 MB; no trace files; no full JSON test reports.

## Rules

Never amend, reset, stash, clean, force-push or merge. A mistake in your own scripts, paths or a test's starting state may be corrected once without a HOLD; note it. AGENTS §4 applies: two failed rounds on one test case, then stop. Do not stop for a small gap: take the smallest reading that fits the plan, go on, and list it under "Choices I made". Then stop and wait for the brief.
