# Lipstick PR L3: RED and GREEN in one run, same Builder thread "Lipstick L3"

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF.

**Release: RED, GREEN, gates 1 to 7 and push of a new branch. No PR: the Orchestrator opens it after the Tester pass.**

**Authority.** Plan approved by the owner (Tân), verbatim: "Duyệt kế hoạch son môi". For the four files outside the list, the three existing test files, the texts, the reminder and the smear colour, verbatim: "Duyệt cả 4 điểm L3". Both are in the plan at `docs/p7-npc-design` `02532da24c2d141014ae192cb072d897921f613e`, section "Decision on the L3 Step 0 packet". **Its four points bind this run.**

**Your Step 0 was good work.** In the cloud the trial tree `a7cf6e7a` passes the full browser suite, 685 of 685. The list below is all that changes against it.

**Base:** `main` `f017c90aca4c2feecb12281ba915e36e31eb9482` (tree `dcb70ba5747ff58b506ff67d57416a405cb0e496`).

## Steps

1. In the worktree `p6c-c1`, when clean: `git switch -c feat/lipstick-screens origin/main`. Leave `feat/lipstick-l3` (your trial `d8b3c69a`) and the older branches as they are.
2. **RED commit:** the new tests of the trial plus these, all seen failing:
   - the Grape line: "Lust +1 a week · Stress +2 a week while her Mind is below 40 · 4 weeks";
   - the smear after a second lipstick: answer a smeared cherry scene, apply Peach in the same week; the Mouth card says "Smeared cherry lipstick" and her sheet says Peach. After End Week no smear is shown. Another NPC with her own lipstick is not affected by the scene;
   - the reminder, at 1280 and 375 px: with an open scene the exact line stands beside End Week, on her page and on another page, also after a reload; End Week stays usable and is described by that line for a screen reader; the line is gone after an answer, after End Week and when no scene is open.
3. **GREEN commits** `feat(ui): lipstick and prints` and `feat(ui): clue scenes`. Each commit passes the type check. Changes against the trial:
   - point 2: the Grape line, `lightMax` read from `NPC_BONDS.arcs.road`;
   - point 3: the reminder in `CharacterLifeShell.svelte`, shown while the scene has no answer and the week is not locked. No new command, no block, no dialog;
   - point 4: the smear uses the colour of the open week's scene when that scene is hers and its lips are smeared, otherwise the lipstick she wears. UI projection only; no change in core or simulation;
   - point 1: the three existing tests, exactly as decided;
   - `LordPrints.svelte`: no empty list element when there is no print.
4. No other existing test, no other file outside the list, no rule change, no noise lines. An existing test outside the three that fails for another reason than a time limit under load is a HOLD with its output.
5. Gates 1 to 7 in order at the exact head. Then, after the production build of that head: `lipstick.spec.ts` and `first-download.spec.ts` in the browser, and the size of the first download (limit 250,000 B). Core and simulation differ from `main` only in the switch: show the subtree hashes or the diff. No bot run and no full smoke on TUF.
6. Push `feat/lipstick-screens` at once after the gates. A push stopped by the network may be repeated.

## Delivery

`carry-over/lipstick-l3-local/delivery/` on this branch, beside your `step-0/`: report (base, head, tree, commits, RED and final test counts, gate exits, changed files against the plan's list, first download, the difference to the trial), pictures of the changed panels (scene, End Week with the reminder at both widths, gift panel) and `SHA256SUMS.txt`. Leave the build folders out. No email address, no secret, no trace.zip, no file over 5 MB.

## Rules

All NPCs and everyone they meet are adults (18+). Text comes only from the plan and the approved table. Picture frames stay empty. Never amend, reset, stash, clean, force-push or merge. A mistake in your own scripts, paths, typing or a test's starting state may be corrected once without a HOLD; note it. AGENTS §4 applies: two failed rounds on one subject is a HOLD. Questions to Tân are asked in Vietnamese and only for what the plan does not decide.
