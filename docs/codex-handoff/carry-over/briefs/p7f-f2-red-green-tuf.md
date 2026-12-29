# P7-F PR F2 (the Barracks and all screens): RED and GREEN in one run

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, **same thread "P7-F F2"**.

**Released: RED, GREEN, gates 1 to 7 and push of a new branch. No PR: the Orchestrator opens it after the Tester pass.**

**Authority.** Tân, 2026-12-29, verbatim: "Duyệt file và test F2". Recorded in the plan `docs/superpowers/plans/2026-12-28-p7f-work-slots-barracks.md` on `docs/p7-npc-design` at `7afaf1c0165914746d8570b3b6cb12a8b47cba1f`. **Its section "Clarifications after F2 Step 0", points 18 to 28, binds this run.**

Your Step 0 was very good. In the cloud your patch gave the tree `b6a66234`, gates 1 to 7 passed (unit 6,690 of 6,690), and an own oracle of the Barracks rules found no difference in 728 weeks. The full smoke found what the selected specs could not: point 18 (no test started) and two more old tests (`goods-stock.spec.ts`, `character-life-boundary.spec.ts`).

**Base:** `main` `c1b2e54464e4045b6ee85da7afe7b9322218353f`, which is the base of your trial.

## Steps

1. In the worktree `p6c-c1`, when clean: `git switch -c feat/work-slots-screens feat/work-slots-screens-trial`. The trial commits stay as they are. Leave the trial branch and `feat/work-slots-rules` in place.
2. **Fix point 18 first:** `with { type: 'json' }` and the default export in `society-view.ts` and `posts-view.ts`. Proof: `npx playwright test --list` lists every test of the repository instead of stopping with a TypeError.
3. **RED**, seen to fail before the product edit, commit `test(ui): …`:
   - 19: two Farms give two different rows; a full one names its tile; the chosen row stands in full below the list.
   - 20: a lead alone is only her name, on both maps; with helpers " · N helping". Your own test that pins "0 helping" changes with it.
   - 21: a helper dropped for a rival has no "Half of what …" line; one who counts has it.
   - 22: two Barracks with volunteers, new soldiers and paused recruits in one week give one line of each kind with the city's sum, and Security still stands in the Captain's letter in that week.
   - 23: changing the workers field three times runs the weekly preview once; a new session runs it again.
   - 24: each text, exactly. Pause asks "Pause the Barracks?", Replace asks "Replace the Barracks?".
   - 26: apply `p7f-f2-tests-on-trial.patch` (this folder; `git apply`, made on top of your trial tree and passed in the cloud against the same labels). Do not type these values again. In addition `crime-view.test.ts`: its three cases "renders N raid deaths" expect "A gang attacked the garrison. N died."; and `crime.spec.ts` keeps your 7%.
4. **GREEN**, commit `feat(ui): …`. All copy stays in the JSON files. No second formula for a number on screen.
5. **Guard bot (25)**, commit `test(simulation): …`: `preparedPosts` as in your proposal, chosen by `GUARD_BOT_POSTS=1`, and kept in the replay file. Your changes to goals, choice of posts and weights apply **only** in that start; the ordinary bot plays the same commands as on `main`: show it by comparing the commands of 5 seeds × 2 difficulties. One new test plays one prepared game of 20 weeks and expects a team, a recruit and no violation.
6. Nothing outside points 26 and 27 and the F2 list. Another failing existing test is a HOLD with its output.
7. Gates 1 to 7 in order at the exact final head, then push `feat/work-slots-screens` (normal push).

## At the same final head on TUF

Independent runs at the same time, the timing alone:
- browser: `work-slots`, `goods-stock`, `character-life-boundary`, `character-life-navigation`, `world-npc-session`, `garrison`, `crime`, `ledger`, `outside` and accessibility specs, after a normal UI build, `--trace off`. No full smoke;
- guard bot, 104 weeks, 0 violations: 500 seeds × 2 difficulties ordinary, and 250 seeds × 2 difficulties with `GUARD_BOT_POSTS=1`, with counts of teams, full Barracks, training and lead changes;
- sameness against `main`, 40 seeds × 30 weeks, without an NPC in a Barracks or a Watch House;
- End Week with 100 posted NPCs and three full Barracks, against `main`: median below 50 ms;
- first download: at most 2,000 B above F1 (237,822 B). You had 48 B left. If the changes go over it, make the first bundle smaller by moving copy into the lazy cards; do not drop an approved line. Two failed tries: HOLD.

## Delivery

`docs/codex-handoff/carry-over/p7f-f2-local/delivery/`: a short `packet.md` (base, head, tree, commits, RED and GREEN for each point, gate exits, changed files against the plan's list, changed lines, bot, sameness, timing, download), short logs, six new pictures as in Step 0, and `SHA256SUMS.txt`. No email address, local path, secret, trace.zip or file over 5 MB; no full JSON test reports.

## Rules

All NPCs are adult women. No image besides the panels. Never amend, reset, stash, clean, force-push or merge. A mistake in your own scripts, paths, typing or a test's starting state may be corrected once without a HOLD; note it. AGENTS §4 applies: two failed rounds on one subject is a HOLD. Questions to Tân are asked in Vietnamese and only for what the plan does not decide.
