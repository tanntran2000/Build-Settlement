# P7-H PR H2 (wandering women: screens), Step 0

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, a **new thread "P7-H H2"** (gpt-6.1-sol, xhigh).

**Read first**, on `docs/p7-npc-design` at `f979af20613404ff653b184ebee32563a23552de`:
- plan `docs/superpowers/plans/2026-12-27-p7h-wandering-women.md`: Global Constraints, Review Focus, Decisions 1 to 9, all clarifications (points 1 to 24), **PR H2** with Tasks H2.0, H2.1 and H2.2, the H2 file list, Text;
- spec `docs/superpowers/specs/2026-12-27-p7h-wandering-women-design.md`. Where they differ, the plan wins.
- The 20 screen texts that H1 left out: `carry-over/p7h-h1-local/delivery/h2-deferred-text.md` on `docs/codex-handoff`.

**Authority (Tân, verbatim, 2026-12-27):** "Duyệt spec P7-H", "Duyệt kế hoạch P7-H", "Duyệt gộp vào H2" (Task H2.0).

**Base:** H1's reviewed head `c6873f5f63068acdc96d996d7b064c246614b292`, tree `8c122288ebebd5047184c9a02a8cf867fea599d2`. PR #168 waits for its merge commit, which will have the same tree. The RED and GREEN release later names `main` as the base.

**This release is Step 0 only:** you write H2 yourself, test first, as a **local trial**. Nothing is pushed to GitHub except the packet, and no PR is opened. Use the one auxiliary worktree on a local branch `feat/wander-screens-trial`; `feat/wander-rules` stays where it is. If PR #168 needs a fix in the meantime, that goes first.

## What to do

1. **H2.0** first and alone: the move of the data checks. Measure the first download before and after. In the Tester's own trial 25 files changed, no existing test did, and 14,322 B went away.
2. **H2.1 and H2.2:** new tests, see them fail, then the code.
3. All unit tests, lint, typecheck, `check:architecture`, `test:architecture`, build. **Every existing test that now fails goes on the list**; change it only in the trial.
4. Browser on TUF: `outing.spec.ts` and the existing specs of the screens you touch, normal UI build first, `--trace off`. No full smoke: the cloud Tester runs it on your patch.

## Settle in the trial

1. **First download.** The panel, the cards and their texts load only when they are needed. `npc-wander-text.json` is in the first download today; say what could leave it. State the size after H2.0, after H2.1 and at the end.
2. **One rule, one place.** Chance, price, visits left, free beds and every reason come from the functions that the commands use: `meetPercent`, `visitChance`, `visitsLeft`, `husbandPriceMilli`, `visitAvailability`, `husbandAvailability`, `persuadeAvailability`. No second formula in the UI.
3. **A log of another week** (point 23): the buttons are blocked with the text of `STALE_COMMAND` before the press, and End Week stays usable.
4. **Keyboard and focus.** The meeting card, the husband's card and the result of a visit take the focus when they open or close, never the top of the page. After a reload with an open card the card is there and does not take the focus.
5. **Reasons before the press** for every blocked button, in words, also for a building without staff, no action point, an open refusal, a used-up visit, a taken bed and 100 residents.
6. **Bars and chances never by colour alone.** Contrast as in the existing panels. 375 px without sideways scrolling, with three women known and two husband's cards open.
7. **Where the cards stand** when a meeting, a husband's card and a household scene are open in the same week: say what the player sees first, and what the line beside End Week says when more than one is open.
8. **Reports and Letters:** the lines of Decision 9 and of `goOut`, `visit`, `persuade`, each once. The Lord's page names her on her print, also after she has gone.
9. **Pictures:** empty frames, as elsewhere. No picture and no description of one.
10. **Text:** exact copy from the plan and the deferred list, stored as data. List every line you need that is missing, with one plain English proposal each. Do not decide it.

## The packet `carry-over/p7h-h2-local/step-0/packet.md`

- **Existing tests that change:** file, test, old and new value, the rule that asks for it. Anything beyond a new key, a new count or a rename stands in a separate table on top.
- **Files outside the H2 list,** each with the reason and the alternative without it.
- **Fixtures, golden files, screenshots** to be made again, or `none`.
- **Size** for H2.0, H2.1 and H2.2, product and tests, without JSON. Above about 1,500 lines, propose a split that keeps `main` playable after each part.
- **Results:** unit and browser counts, the first download three times, architecture.
- **Open points and missing texts,** each with your proposal, short. The Orchestrator asks Tân one question for all of it.
- **Eight pictures of the running trial** (only panels and text): the City page with "Go out", a meeting, an acquaintance with her buttons, the husband's card, Persuade and the report line at 1280 px; the acquaintance and the husband's card at 375 px.

Also `trial.patch` (`git diff --binary` against the base) with its tree id, short logs and `SHA256SUMS.txt`. No email address, local path or secret; no file over 5 MB; no full JSON test reports.

## Rules

All women and everyone they meet are adults (18+). Text is evocative, short, never graphic. Nothing from the art folders goes into the game, the repository or the mailbox. Never amend, reset, stash, clean, force-push or merge. A mistake in your own scripts, paths or a test's starting state may be corrected once without a HOLD; note it. AGENTS §4 applies. Do not stop for a small gap: take the smallest reading that fits the plan, go on, and list it under "Choices I made".
