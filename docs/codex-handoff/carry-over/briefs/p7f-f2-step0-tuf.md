# P7-F PR F2 (the Barracks and all screens), Step 0

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, a **new thread "P7-F F2"** (gpt-6.1-sol, xhigh).

**Read first**, on `docs/p7-npc-design` at `eae47dcff9cb8abbda554b73312e632430d06b51`:
- plan `docs/superpowers/plans/2026-12-28-p7f-work-slots-barracks.md`: Global Constraints, Review Focus, Decisions 1 to 15, all clarifications (13 to 17 are for F2), the F2 file list, **PR F2** with Tasks F2.0, F2.1 and F2.2, Text;
- spec `docs/superpowers/specs/2026-12-28-p7f-work-slots-barracks-design.md`, sections 7 to 12. Where they differ, the plan wins.

**Authority (Tân, verbatim, 2026-12-28):** "Duyệt spec P7-F", "Duyệt kế hoạch P7-F".

**Base:** `main` `c1b2e54464e4045b6ee85da7afe7b9322218353f` (F1, PR #170, merged), tree `9760af0b4b6d5c349aa0d3713093dc6906e1d283`.

**This release is Step 0 only:** you write F2 yourself, test first, as a **local trial**, as in the Step 0 of P7-H H2. In F1 the read-only audit missed existing tests and cost three stops; the trial finds them now. Nothing is pushed except the packet, and no PR is opened. Use the existing worktree `p6c-c1` on a local branch `feat/work-slots-screens-trial`; create no other worktree. Keep `feat/work-slots-rules` as it is.

## What to do

1. **F2.0** first and alone: new tests, see them fail, then the rules. Then all unit tests.
2. **F2.1 and F2.2:** the same. A view function may not hold a second formula: every number on screen comes from the functions that End Week uses (`teamBonus`, `buildItemWeekContext`, `securityTarget`, the raid and training rules).
3. All unit tests, lint, typecheck, `check:architecture`, `test:architecture`, build. **Every existing test that now fails goes on the list**; change it only in the trial.
4. Browser on TUF: the new `work-slots.spec.ts` and the existing specs of the screens you touch, `--trace off`. No full smoke; the cloud Tester runs it on your patch.

## Settle in the trial

1. **Nothing changes without a Barracks or a Watch House NPC:** 40 seeds × 30 weeks equal `main` when no NPC is posted there.
2. **The first week after F1.** A save made with F1 that has a guard-filled Barracks and an NPC in it starts training at its next End Week, and nothing else in that week moves.
3. **People are counted once.** Guards + recruits + soldiers = workers after every command and every End Week; the city's population is equal before and after training. Try release of workers, raid, closing, replacing and upgrading with a random run of at least 200 towns.
4. **Security and Crime.** Show Security over 52 weeks for a level 1 and a level 2 Barracks with and without a good lead, against spec §8's table. Where the game differs from the model, say why; tune nothing.
5. **Balance in a town that eats.** The town in F1's `balance.txt` ran out of food, and its NPCs were too unskilled for any bonus, so both rows were equal. Use the Tester's town: `docs/verification/p7f-f1-pr170/tester/balance/balance-fed-town.cjs` on `docs/p7-npc-design`. Report item prices first (market discount up to 20 %), then Security, Gold, materials.
6. **Guard bot.** In F1 it tried `SET_POST_LEAD` 4 times in 1,000 games. Propose the smallest change that makes it form teams and fill Barracks often, and give the counts of a 20-seed trial.
7. **Outside buildings** name the lead and how many help (`OutsideCity.svelte` names only the first NPC today), as inside the city.
8. **Keyboard and focus:** after **Make lead** and after the question before closing or replacing a Barracks, the focus stays at a sensible control, never at the top of the page. Cancel changes nothing.
9. **Every blocked button names its reason** before the press. Nothing is told by colour alone. 375 px without sideways scrolling with three NPCs in a team and 100 NPCs in the city.
10. **First download:** F1 is 237,822 B on TUF by your method. At most 2,000 B more, below 250,000 B. New cards load when opened, and a failed load can be tried again (as in H2). State the size after F2.0, F2.1 and F2.2.
11. **End Week** with three full Barracks in training and 100 posted NPCs, alone, against F1: below 50 ms.
12. **Text:** exact copy from the plan, stored as data. List every line that is missing, with one plain English proposal each. Do not decide it.

## The packet `docs/codex-handoff/carry-over/p7f-f2-local/step-0/packet.md`

- **Existing tests that change:** file, test, old and new value, the rule that asks for it. A changed expected value or assertion stands in a separate table on top. Nothing is loosened.
- **Files outside the F2 list,** each with the reason and the alternative without it.
- **Fixtures, golden files, screenshots** to be made again, or `none`. The ruleset stays `tile-society-23`.
- **Size** for F2.0, F2.1 and F2.2, product and tests, without JSON. Above 2,000 lines, propose a split that keeps `main` playable after each part.
- **Results:** unit and browser counts, sameness, Security table, balance, first download, End Week.
- **Open points, contradictions and missing texts,** each with your proposal, short. The Orchestrator asks Tân one question for all of it.
- **Six pictures of the running trial** (only panels and text): the Work tab with free places, the team of a building with rivals and **Make lead**, the Barracks card in training, the question before closing it, at 1280 px; the team and the Barracks card at 375 px.

Also `trial.patch` (`git diff --binary` against the base) with its tree id, short logs and `SHA256SUMS.txt`. No email address, local path or secret; no file over 5 MB; no full JSON test reports.

## Rules

Never amend, reset, stash, clean, force-push or merge. A mistake in your own scripts, paths or a test's starting state may be corrected once without a HOLD; note it. AGENTS §4 applies. Do not stop for a small gap: take the smallest reading that fits the plan, go on, and list it under "Choices I made". Then stop and wait for the brief.
