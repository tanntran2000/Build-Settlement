# Lipstick PR L3, Step 0: what will L3 touch? New Builder thread "Lipstick L3"

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF.

**Start only when the Orchestrator's message says that PR #166 is on `main`** and gives the merge SHA.

**Release: Step 0 only.** You write the code of L3 yourself, test first, as a **local trial without any push**, so that the list for the owner is measured and not guessed. No commit goes to GitHub before the Orchestrator sends the RED/GREEN release that quotes the owner's answer.

**Binding documents** on `docs/p7-npc-design`:

- plan `docs/superpowers/plans/2026-12-25-lipstick.md` at `279473fc`: Global Constraints, Review Focus 3 and 5, the 8 differences from the spec, Decisions 1 to 10, the L2 decision points (3c: `follow` is refused while a refusal is open), the L3 file list, Tasks L3.1 and L3.2, and section Text. Approved by the owner (Tân), verbatim: "Duyệt kế hoạch son môi" and "Duyệt file và test L2";
- spec `docs/superpowers/specs/2026-12-24-lipstick-design.md` v0.2, sections 5 to 9. Where they differ, the plan wins.

**Base:** `main` after the merge of PR #166. Its tree must be `dcb70ba5747ff58b506ff67d57416a405cb0e496`, the tree that was tested and reviewed; stop and report when it is not.

## What to do

1. Reuse the one auxiliary worktree when it is clean: `git switch -c feat/lipstick-l3 origin/main`. No second worktree. Leave the other local branches as they are.
2. Tasks L3.1 and L3.2, in this order: write the new tests, see them fail, then write the code until they pass.
3. Set `scene.enabled` to true in the data with Task L3.2 and see what else moves: unit tests, fixed baselines, the guard bot's traces, the sameness check.
4. Run all unit tests, lint, typecheck, `check:architecture`, `test:architecture` and the build. **Every existing test that now fails goes on the list.** Do not change one beyond a local trial copy.
5. Browser on TUF: your new `lipstick.spec.ts` and the existing specs of the screens you changed, with the normal UI build made first and `--trace off`. **No full smoke on TUF**: the cloud Tester applies your trial patch and runs all browser tests before the owner is asked.
6. Measure the first download (gzip of `index.html` and the JS and CSS it loads) for base and trial. Base in the cloud: 238,603 B; limit 250,000 B.

## Points to settle in the trial

1. **First download.** Only about 11 KB are free. The scene card, the Lord's list, their text and their styles load only when they are needed, through `lazy-panel.ts`. Give the increase for each part. `core/src/data/npc-lipstick-text.json` is in the first download today; say whether the scene texts can stay out of it.
2. **One chance.** The numbers on the three buttons come from the functions that L2 rolls with (`truthPercent`, `answerSceneAvailability`), never from a second formula in the UI. The same holds for `BATHE` and `APPLY_LIPSTICK` with their availability functions and refusal texts.
3. **Colours never seen by colour alone.** Each lipstick, print and smear has its name in words. Contrast as in the existing panels.
4. **Focus and keyboard.** When a scene opens after Talk, Gift, Order rest or a Date, focus moves to its heading; after an answer it goes to the result, not to the top of the page. After a reload with an open scene the card is there, and focus is not taken from the player. Escape does not close the card.
5. **An open scene with someone else's page in view:** say what the player sees on the character list and on the End Week button. The plan gives no text for it. If you think a hint is missing, propose it as a question and do not build it.
6. **`follow` while a refusal is open** and **`follow` without an action point:** the button is disabled and the reason stands under it in words.
7. **A print of an NPC who has left:** the Lord's list uses the stored name (Review Focus 5).
8. **375 px:** three buttons with their numbers, the six lipsticks in the shop and the list "On you now" fit without sideways scrolling.
9. **Missing pictures:** the scene frame stays empty, as the other frames do. No picture, no description of a picture.
10. **Text.** Exact copy from the plan's section Text, stored as data. `{colour}` and `{man}` are filled in; when `{man}` is "a stranger" at the start of a sentence, check the capital letter. List every text you need that the plan does not give, with one plain English proposal each.

## The packet, one file `step-0.md`

- **Existing tests:** a table with file, test, the old and the new expected value, and the rule of the plan that asks for it. Everything that is more than a new key, a new count or a rename stands in a separate table on top.
- **Files outside the L3 list,** each with the reason and the alternative without it.
- **Fixtures, golden files, screenshots and pins** that must be made again. State `none` when there are none.
- **Size:** changed lines without fixtures, for product and for tests. Above about 1,500 lines, give a proposed split that keeps `main` playable after each part.
- **Results:** counts of the new tests, unit and browser, and the first download.
- **Questions or contradictions** in plan or spec, each with your proposal. Do not decide a rule, a number or a text yourself.
- **Six pictures of the running game** (PNG, dressed or no figure at all, only panels and text): scene card open and answered, the Lord's list, the gift panel and the shop, at 1280 px, and the open scene card at 375 px.

Delivery: `step-0.md`, the patch of the trial (`git diff --binary` against the base), the logs and the pictures to `docs/codex-handoff/carry-over/lipstick-l3-local/step-0/`, without email addresses, local paths or secrets, no file over 5 MB. Leave the trial as a local commit on `feat/lipstick-l3` that is not pushed.

## Rules

All NPCs and everyone they meet are adults (18+). Text is evocative, short, never graphic. The art folder and the preview page on TUF have nothing to do with L3: no picture from them goes into the game, the repository or the mailbox. Never amend, reset, stash, clean, force-push or merge. A mistake in your own scripts, paths, typing or a test's starting state may be corrected once without a HOLD; note it. AGENTS §4 applies. When you ask Tân something, ask in Vietnamese; the owner question for L3 itself comes from the Orchestrator.
