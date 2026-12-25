# Lipstick PR L1, Step 0: what will L1 touch? New Builder thread "Lipstick L1"

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF.

**Release: Step 0 only.** You write the code of L1 yourself, test first, as a **local trial without any push**, so that the list for the owner is measured and not guessed. No commit goes to GitHub before the Orchestrator sends the RED/GREEN release that quotes the owner's answer.

**Binding documents** on `docs/p7-npc-design`:

- plan `docs/superpowers/plans/2026-12-25-lipstick.md` at `69455339`: Global Constraints, Decisions 1 to 4 and 7, the L1 file list, Tasks L1.1 and L1.2. Approved by the owner (Tân), verbatim: "Duyệt kế hoạch son môi";
- spec `docs/superpowers/specs/2026-12-24-lipstick-design.md` v0.2. Where they differ, the plan wins.

**Base:** `5d60c358b847333ffe2fbc00851ba5b1e6974f41` (tree `bd36d552a4ab4ccf2e0977bda6fe51d5f605638c`), the head of PR #164, whose third review is still to come. After its merge `main` has the same tree; if the head changes again, the Orchestrator says so. Work on a local branch `feat/lipstick-l1`.

## What to do

1. Reuse the worktree of "End Week speed" when it is clean. No second worktree. If PR #164 needs one more fix, keep your trial as a local commit, switch the branch, and come back afterwards.
2. Write the new tests of L1.1 and L1.2 and then the code, until your own new tests pass. The model for a save change is P6-C C1 (PR #160, merge `c19d4a18`): `upgrade-v19.ts`, its test, and the v20 fixtures.
3. Run all unit tests. **Every existing test that now fails goes on the list.** Do not change one yet beyond a local trial copy.
4. Read the browser tests for the same reasons (ruleset text, numbers of items, exact keys of a save) and add those by reading; do not run them.
5. Compare with the snapshot rules of the plan: shelf, market and weekly find for 200 seeds × 10 weeks, and `generateNpc` for 500 keys, equal the base once the new fields are removed.

## The packet, one file `step-0.md`

- **Existing tests:** a table with file, test, the old and the new expected value, and the rule of the plan that asks for it. Group the pure renames of the ruleset (`tile-society-20` to `-21`) into one row per file with a count. Put everything that is more than a rename or a new key into a separate table on top.
- **Files outside the L1 list,** each with the reason and the alternative without it.
- **Fixtures and golden files** that must be made again, and how a reader can check them.
- **Size:** changed lines without fixtures, for product and for tests.
- **Size of a save** with 100 NPCs, each with lipstick and 6 prints: at most 1,048,576 B.
- **Questions or contradictions** in plan or spec, each with your proposal. Do not decide a rule or a number yourself.

Delivery: `step-0.md`, the patch of the trial and the test logs to `docs/codex-handoff/carry-over/lipstick-l1-local/step-0/`, without email addresses or secrets. Leave the trial in the worktree as a local commit on `feat/lipstick-l1` that is not pushed.

## Rules

All NPCs are adult women (18+); L1 holds data and state, no scene text and no image. No browser run and no full smoke on TUF. A mistake in your own scripts, paths, typing or a test's starting state may be corrected without a HOLD; note it. When you ask Tân something, ask in Vietnamese; the owner question for L1 itself comes from the Orchestrator.
