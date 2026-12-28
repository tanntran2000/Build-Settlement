# P7-F PR F1: RED and GREEN in one run, same Builder thread "P7-F F1"

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF.

**Release: RED, GREEN, gates 1 to 7 and push of a new branch. No PR: the Orchestrator opens it after the Tester pass.**

**Authority (Tân, verbatim, 2026-12-28).** "Duyệt spec P7-F", "Duyệt kế hoạch P7-F", and for the new cut, the three added files and the existing tests: "Duyệt file và test F1". Plan and spec at `docs/p7-npc-design` `13e70ec5b02126621b3f2716df0a02f7eb4601f9`. **The plan's section "Clarifications after F1 Step 0" binds this run**, points 1 to 12.

Your Step 0 was good work. Its §2 is the list of existing tests, except those that belong to raid, training, Watch House staffing and the crime preview: they wait for F2. Its question about letters for new leads is answered in point 5.

**Base:** `main` `73ec00aa3d04655fdc469fd3f9075d0fc82344fc` (tree `8c4a7afd6ff6fa441f2a1bf0fc0b5d1e356ebc87`).

## Steps

1. In the worktree `p6c-c1`, when clean: `git switch -c feat/work-slots-rules origin/main`.
2. **RED commit** `test: work slots and leads (F1)`: the new tests of F1.1 and F1.2 and the approved changes to existing tests, seen failing against `main` for the right reason. The browser tests in the list change too.
3. **GREEN commits** `feat(core): places and leads at work, ruleset 23`, `feat(simulation): teams at work`, `test(simulation): guard bot forms teams`. Each passes the type check. Work in slices: state and saves first, then teams.
4. **Not in F1:** volunteers, training, Security of soldiers, saved lives, NPC guards in the Watch House, new cards, texts or buttons.
5. No other existing test and no other file. An existing test outside the list that fails, or another expected value, is a HOLD with its output.
6. Gates 1 to 7 in order at the exact final head. Then on TUF at the same head:
   - the browser specs you changed;
   - the guard bot with 500 seeds × 2 difficulties × 104 weeks, split over processes, 0 violations;
   - sameness against `main` as in F1.3;
   - End Week, alone and alternating with `main`: the two towns of P7-H and the town in full teams;
   - the balance table of F1.3 (Gold, goods, item prices, Security; one NPC in each building against full teams), reported, not tuned;
   - first download, target below 240,000 B.
   Run what is independent at the same time, the timing alone.
7. Push `feat/work-slots-rules` at once after the gates; the long runs may finish after the push, at the same head. If the head changes afterwards, every measurement runs again.

## Delivery

`docs/codex-handoff/carry-over/p7f-f1-local/delivery/`: a short report (base, head, tree, commits, RED and final counts, gate exits, changed files against the plan's list, changed lines without fixtures, bot, sameness, timing, balance, download) and `SHA256SUMS.txt`. No email address, secret, trace.zip or file over 5 MB; no full JSON test reports.

## Rules

All NPCs are adult women. No image. No full smoke on TUF. Never amend, reset, stash, clean, force-push or merge. A mistake in your own scripts, paths, typing or a test's starting state may be corrected once without a HOLD; note it. AGENTS §4 applies: two failed rounds on one subject is a HOLD. Questions to Tân are asked in Vietnamese and only for what the plan does not decide.
