# Lipstick PR L1: RED and GREEN in one run, same Builder thread "Lipstick L1"

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF.

**Release: RED, GREEN, gates 1 to 7 and push of a new branch. No PR: the Orchestrator opens it after the Tester pass.**

**Authority.** Plan approved by the owner (Tân), verbatim: "Duyệt kế hoạch son môi". On the files outside the list (six product files, `report-labels.ts` named), the 63 existing test files, the ten new fixtures and the refreshed golden file, verbatim: "Duyệt file và test L1". The audit, the conditions and this approval are in the plan, section "Decision on the L1 Step 0 packet", at `docs/p7-npc-design` `576ca86d7b28815cf5deb72566fd058c44bd4df6`. **Its six conditions bind this run.**

**Base:** `main` `49a294090c3bef92bfc2778b3f812ea4ab4c9601` (tree `1d913236875ef593be7821d8c810b280a533e94a`), not the head of PR #164. PR #164 is still in review; L1 shares no product file with it, and your trial patch applies on `main` (checked).

## Steps

1. In the worktree `p6c-c1`, when it is clean and the timing of PR #164 has finished: `git switch -c feat/lipstick-state origin/main`. Leave `feat/lipstick-l1` (your trial `565df14f`) and `feat/end-week-speed` as they are.
2. **RED commit:** the new tests and fixtures of the trial, with `baseline.test.ts` and `base-v20.json` moved to `packages/simulation/src/__tests__/`. Capture the snapshots of `base-v20.json` once more on `main` and compare; a difference is a HOLD. Record the measured failures.
3. **GREEN commits** as in the plan (`feat(core): lipstick items and data`, `feat(core): lipstick state and the Tsundere trait`, `feat(persistence): ruleset 21`):
   - the product code of the trial, plus the two labels in `packages/ui/src/report-labels.ts`;
   - the listed changes to existing tests, the ten `society-v21` fixtures, `catalog-golden.json` and the two SHA pins. Make each fixture through production commands and show for each that it equals its v20 twin once the new fields and the ruleset are removed;
   - the 4 browser test files, changed by reading. Do not run them on TUF. In the cloud exactly these 17 cases failed on the trial: `mansion-rooms.spec.ts` lines 64, 78, 120, 184 and 314 (four cases), `society.spec.ts` line 15 (seven), `tile-save.spec.ts` line 8, `world-session.spec.ts` line 22. Line 78 expects "This checkpoint file is damaged or was changed and cannot be loaded. Your game was preserved." and now gets the old-version text, because its file says v20: use the v21 file there and keep the expected text.
4. No other existing test, no other product file, no noise lines (`git diff` shows no byte order mark and no end-of-file change). An existing test outside the list that fails is a HOLD with its output.
5. Gates 1 to 7 in order at the exact head, then push `feat/lipstick-state` at once. A push stopped by the network may be repeated.

## Delivery

`docs/codex-handoff/carry-over/lipstick-l1-local/delivery/`: report (base, head, tree, commits, RED and final test counts, gate exits, the list of changed files against the plan's list, the fixture comparison) and `SHA256SUMS.txt`. No email address, no secret, no trace.zip, no file over 5 MB.

## Rules

All NPCs are adult women (18+); L1 holds data and state, no scene text and no image. No full smoke on TUF. Never amend, reset, stash, clean, force-push or merge. A mistake in your own scripts, paths, typing or a test's starting state may be corrected once without a HOLD; note it. AGENTS §4 applies: two failed rounds on one subject is a HOLD. Questions to Tân are asked in Vietnamese and only for what the plan does not decide.
