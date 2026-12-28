# P7-H PR H2 (wandering women: screens), RED and GREEN

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, **same thread "P7-H H2"**.

**Released.** Tân, 2026-12-28, verbatim: "Duyệt file và test H2". Recorded in the plan `docs/superpowers/plans/2026-12-27-p7h-wandering-women.md` on `docs/p7-npc-design` at `aecce60979948a2158c1bfa7b77f8e09b88cdfa6`, section "Clarifications after H2 Step 0", points 25 to 34. Your packet `3c059e32` passed in the cloud: unit 6,513, smoke 722 / 722.

**Base:** `c6873f5f63068acdc96d996d7b064c246614b292`. PR #168 is not merged yet; its merge commit will have this commit as a parent and the same tree.

## Do

1. In the worktree `p6c-c1`: `git switch -c feat/wander-screens feat/wander-screens-trial`. The three trial commits stay as they are; they are Tasks H2.0, H2.1 and H2.2. Leave the trial branch in place.
2. **RED** for points 28 to 34, one test or more for each, seen to fail first. Your own new tests that pin the old reminder or the old copy change with it. Commit `test(ui): …`.
   - 29: one home with a free bed after a full one; no free bed anywhere; the reason always belongs to the home that the box shows.
   - 32: a meeting alone, one husband, two husbands, all three matters together, a household scene alone (text as on `main`).
   - 33: four outings, two visits to the same woman with the same outcome, two visits with different outcomes.
   - 34: with a second item left and with none left.
3. **GREEN**, commit `feat(ui): …`. `describe.ts` in core stays unchanged; the meeting view leaves out name and age itself.
4. Nothing outside the H2 file list. No existing test changes except the one of point 26.
5. Gates 1 to 7, then `outing.spec.ts` and the browser specs of the touched screens (normal UI build first, `--trace off`). No full smoke. First download: below 250,000 B and at most 1,500 B above the commit of Task H2.0.
6. A build with `meetCap` 900 stops with the table and the path; show it once, then restore the file.

## Deliver

- Push `feat/wander-screens` (normal push). **No PR:** the Orchestrator opens it after the Tester pass and after PR #168 is on `main`. If PR #168 is merged before you finish, tell the Orchestrator and do not rebase; `main` comes in by an ordinary merge.
- `carry-over/p7h-h2-local/delivery/`: `packet.md` (head and tree, commits, RED and GREEN per point, gates, browser counts, first download), short logs, `SHA256SUMS.txt`, and six new pictures: the meeting, the acquaintance, the husband's card, the line beside End Week with two matters open, the report with counted lines at 1280 px, and the acquaintance at 375 px.

## Rules

As in Step 0: adults only, short text that is never graphic, no pictures from the art folders, no email address, local path or secret in the packet. Never amend, reset, stash, clean, force-push or merge. AGENTS §4 applies: two failed tries on the same test case, then stop and report. A mistake in your own scripts, paths or a test's starting state may be corrected once; note it.
