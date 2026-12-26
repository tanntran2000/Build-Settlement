# Lipstick PR L2, Step 0: what will L2 touch? New Builder thread "Lipstick L2"

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF.

**Release: Step 0 only.** You write the code of L2 yourself, test first, as a **local trial without any push**, so that the list for the owner is measured and not guessed. No commit goes to GitHub before the Orchestrator sends the RED/GREEN release that quotes the owner's answer.

**L1 is on `main`:** PR #165 merged at 2026-12-26T00:46:38Z.

**Binding documents** on `docs/p7-npc-design`:

- plan `docs/superpowers/plans/2026-12-25-lipstick.md` at `3bb30296`: Global Constraints, Review Focus 1 to 4, the 8 differences from the spec, Decisions 1 to 10, the L2 file list, Tasks L2.1 to L2.4. Approved by the owner (Tân), verbatim: "Duyệt kế hoạch son môi";
- spec `docs/superpowers/specs/2026-12-24-lipstick-design.md` v0.2, sections 5 to 8. Where they differ, the plan wins.

**Base:** `main` `7348716313c78b38fae2b462c83c3c0544944c2e` (tree `cb5e16ff1369cd556a11811a68cb3cf8c4dbe954`, the tree that was tested and reviewed as `225725f5`).

## What to do

1. Reuse the one auxiliary worktree when it is clean: `git switch -c feat/lipstick-l2 origin/main`. No second worktree. Leave `feat/lipstick-l1` and `feat/end-week-speed` as they are.
2. For Tasks L2.1, L2.2 and L2.3, in this order: write the new tests, see them fail, then write the code until they pass. `scene.enabled` stays false in the data; the tests switch it on.
3. Extend the guard bot (L2.4) and run it for 20 seeds × 104 weeks with `scene.enabled` on. The 500 seeds run in the cloud at the final head.
4. Sameness (L2.4): 40 seeds × 30 weeks without lipstick and without the route, equal to the base.
5. Run all unit tests, lint, typecheck, `check:architecture` and `test:architecture`. **Every existing test that now fails goes on the list.** Do not change one beyond a local trial copy. Read the browser tests for the same reasons and add those by reading; do not run them.
6. Measure End Week with 100 NPCs on TUF, base and trial in turn, with the TUF rule (median below 50 ms). All 100 wear lipstick in one run and nobody does in the other. Measuring about a minute is enough.

## Points to settle in the trial (seen while reading `main`)

1. **`SCENE_OPEN` for posts and homes.** `ASSIGN_NPC`, `UNASSIGN_NPC` and `MOVE_NPC_HOME` are refused in `world-npc.ts`, which is not in the L2 list. Say whether the check can stand in `character-life-command.ts` (as `REPLACE` does today) or whether `world-npc.ts` has to join the list.
2. **A pending refusal of anyone blocks some commands today** (`npc-interaction-command.ts:148`, `npc-ntr-command.ts:34`, `mansion-command.ts:52`), not only those with her. The plan says a scene blocks only her: "none of them blocked for another NPC". Follow the plan and list these places.
3. **End Week order.** `closeOpenScene` comes before `settleLove` and `payNpcWages`, so before anything reads her. The scene is null in the week that opens, also an answered one, also when she leaves, is saved as Wife or is killed in that End Week.
4. **Week limits of L1.** The validator refuses a print or a lipstick that lasts longer than its colour allows, and one that has expired. So every End Week removes what has run out before the state is checked, and a lovers' print made at End Week carries the opened week.
5. **One chance.** The chance that a button shows and the chance of the roll come from the same function (Decision 8). List every caller of `consentChance`, also in `packages/ui`.
6. **New report lines** `'tsundere' | 'scene'`: check whether a full switch or a label table in `packages/ui` stops the type check without a new entry (in L1 that was `report-labels.ts`).
7. **Text.** The History line, the Letters lines and the Peek text have fixed copy in the plan, section Text. Say where L2 has to store text already and what can wait for L3.
8. **Refusal messages.** `SCENE_OPEN` is fixed: "Answer the scene with her first." Propose one plain English sentence each for `GAGGED`, `NO_PRINTS` and `NO_SCENE`; reuse the existing text for every other code.

## The packet, one file `step-0.md`

- **Existing tests:** a table with file, test, the old and the new expected value, and the rule of the plan that asks for it. Everything that is more than a new key or a rename stands in a separate table on top.
- **Files outside the L2 list,** each with the reason and the alternative without it.
- **Fixtures, golden files and pins** that must be made again, and how a reader can check them. State `none` when there are none.
- **Size:** changed lines without fixtures, for product and for tests. Above about 1,500 lines the plan asks for a proposed split: give one that keeps `main` playable after each part, with the file list and size of each part.
- **Results:** counts of the new tests, the bot, the sameness check and the End Week times.
- **Questions or contradictions** in plan or spec, each with your proposal. Do not decide a rule or a number yourself.

Delivery: `step-0.md`, the patch of the trial and the test logs to `docs/codex-handoff/carry-over/lipstick-l2-local/step-0/`, without email addresses or secrets, no file over 5 MB. Leave the trial as a local commit on `feat/lipstick-l2` that is not pushed.

## Rules

All NPCs and everyone they meet are adults (18+). Text comes only from the plan's section Text: evocative, short, never graphic. No image. No browser run and no full smoke on TUF. Never amend, reset, stash, clean, force-push or merge. A mistake in your own scripts, paths, typing or a test's starting state may be corrected once without a HOLD; note it. AGENTS §4 applies. When you ask Tân something, ask in Vietnamese; the owner question for L2 itself comes from the Orchestrator.
