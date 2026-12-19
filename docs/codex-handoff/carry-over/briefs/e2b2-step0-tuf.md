# Orchestrator brief: P7-E E2b.2 Step 0 check (read only), TUF Builder

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder (gpt-6.1-sol xhigh fast) on the TUF PC, in a NEW thread named "P7-E E2b.2 Step 0". Read this whole file before running anything. `<T3>` = your `.t3` folder on TUF.

Step 0 only. In this turn you may not edit product or test files, create a branch, install, build, run tests, start servers, commit or push. The only write to a git checkout allowed is the step 8 worktree removal.

## Context

- E2b.1 is merged: PR #144 → `main` `000cf9744f44da28df01acddae0e29151889d37e`. Its merge tree `3874891e8cffe9586fbbb1c42a69490280edc64f` equals the tested head `055042c1` tree. Thank you for E2b.1.
- Before that, PR #143 (AGENTS.md G5 text) merged at `76c5435a`. G5 is still done by dot or the owner.
- Roles: you build; Claude orchestrates and tests; Codex Cloud is the independent G4 reviewer (mailbox `docs/codex-handoff`, one Cloud thread per PR).
- All NPCs are adult women (18+). Adult content is mechanics only; all text is short and non-graphic. Public text never names other games.

Owner (Tân), verbatim:
- "Duyệt cả 5 theo A": Correction 16. E2b.2 covers decisions 3 and 4 and is based on `main` after E2b.1, with its own Step 0 check.

## Binding documents (read fully, from git)

- Plan `docs/superpowers/plans/2026-12-17-p7e-ntr-route.md` on `origin/docs/p7-npc-design`, blob `dae6040d5c7e7caa23465c446dda290a9df64e28` (Correction 16 at `9e870f8b`). Read Task E2.2, Global Constraints, Review Focus and Corrections 11, 12, 14.3, 15 and 16 (items 3, 4 and the E2b.2 bullet).
- Spec v0.10 `docs/superpowers/specs/2026-12-17-p7e-ntr-route-design.md` (`f4cb4d43`): §5.1.1, §8, §9, §12, §14.
- Your E2b Step 0, in git at `origin/docs/codex-handoff:docs/codex-handoff/carry-over/p7e-e2b-local/` (`8c25605`). Reuse every E2b.2 row, and re-pin every line against the new `main`: E2b.1 changed 7 of the 19 paths.
- E2b.1 delivery at `carry-over/p7e-e2b1-local/` (`9fa8e026`), for the current long-contact code.
- `AGENTS.md` on `main`: Hard Laws, §4, §5, §6.

## Read-only rules

Use the existing TUF main clone. You may run `git fetch origin main docs/p7-npc-design docs/codex-handoff`. Read with `git show origin/main:<file>` and `git grep -n ... origin/main -- <paths>`; write outputs with your file tool. Do not use sed, native text pipes or inline `python -c` in PowerShell. Do not write or run any `.ps1` file.

First check that `git rev-parse origin/main` = `000cf9744f44da28df01acddae0e29151889d37e`. If `main` has moved, use the new tip and say so.

## Step 0 items (each with file:line, the current text pinned from `origin/main`, and before → after)

1. **Allowlist (E2b.2).**
   - The 12 paths not touched by E2b.1, plus each E2b.1 path that E2b.2 needs again, each with its reason. For example, `catalog.ts`, `npc-ntr.json`, `validate.ts` and `npc-ntr-data.test.ts` are needed for the two text keys of Correction 16 item 3.
   - Flag any other path as an owner decision.
   - The frozen `p7e-e2-main-baseline.json` stays excluded.
2. **Pins E2b.2 changes.** Re-run the whole-repo search (all packages and `tests/e2e`) against the new `main`. List every assertion, fixture, golden or literal whose value changes:
   - post skills and the distracted cut;
   - weekly affection and respect loss against existing bond tests;
   - report shape and full-report pins (tier-up, confrontation, gossip and cover lines);
   - the guard-bot invariants and fixed baselines;
   - `fixtures/p7e-e2-path-diff.ts`.
   Include the long-contact pins E2b.1 added (`C16_`/`E2B1_` cases) wherever E2b.2 behaviour changes their inputs. Earlier rounds missed pins (E1: two pins; E2a: one pin and two routes), so list everything now.
3. **No-route proof.** Unchanged from your E2b Step 0. Re-confirm it at the new `main`: the oracle blob `ae891b43…` is unchanged and not recaptured.
4. **Route sweep (the C15 lesson).** Re-check every command and every v18 load path that reads or writes a field E2b.2 starts using, against the new `main`. Report only what changed since `8c25605`.
5. **Determinism.** Re-pin the draw table for the E2b.2 draws (Peek cover 20 %, gossip 25 %, skip, distracted cut). Prove that the E2b.1 draws 1–3 of `ntr-regular` and every E2a draw do not move.
6. **Timing base (owner decision).** Correction 16 item 4 names `d1265edd` as the E2b comparison base, but E2b.1 is now on `main`. Give options with your recommendation:
   - A: compare against the E2b.1 merge `000cf974`;
   - B: keep `d1265edd`.
   Keep the rest of item 4 (bounded behaviour checkpoint, identical fixtures, cold, 32 warm-ups, 200 samples, warmed median < 50 ms, no new timeout, oracle unchanged).
7. **Line estimate.** Re-estimate product, tests and fixtures separately (Step 0 said about 1,280 lines). Above about 1,500 lines: propose a split as an owner decision.
8. **Housekeeping (AGENTS.md §5.7).**
   - E2b.1 is merged, so the worktree `<T3>/worktrees/Build-Settlement/p7e-e2b1` is no longer needed. Check the same items as E2b Step 0 item 9. Only if it is clean: run `git worktree remove` (no `--force`) and `git branch -d feat/p7e-e2b1-long-contact`, and report the bytes reclaimed.
   - Do not touch the staged evidence folder `<T3>/local-drafts/p7e-e2b1-evidence-bbcdcf3e`. Report its size; the owner decides about it.
   - Do not touch the other checkouts.
9. **Runner config.** Write `<T3>/local-drafts/p7e-e2b2/p7e-e2b2-run.json` with these settings, and do not run it:
   - base `000cf974…`;
   - branch `feat/p7e-e2b2-ntr-behaviour`;
   - worktree `<T3>/worktrees/Build-Settlement/p7e-e2b2` (not created now);
   - delivery `<T3>/local-drafts/p7e-e2b2/delivery/runner`;
   - the item 1 allowlist;
   - `"quietMeanMax": 30, "quietPeakMax": 50` (owner: "Duyệt ngưỡng 30/50"; runner at `c48da6f3`).

## Lessons for the RED and GREEN that follow (no action now; confirm you have read them in README.md)

- RED acceptance will also run `npm run typecheck`. RED test files must compile: read new exports through `unknown`, as D003 does. TS2352 cost E2b.1 a release.
- The oracle checks out with CRLF on TUF. Repair it before timing with the two r4 commands, run directly.
- `quiet` runs only right before timing, with limits 30/50. Timing gets one rerun under a new label before a HOLD.
- Do not add checks that the brief does not list. E2b.1 ended in a HOLD from an extra archive whitespace check.
- Builder evidence: the relay by T3 Claude on TUF to `docs/codex-handoff` is the record. An evidence branch is not required.

## Output and HOLD

Write to `<T3>/local-drafts/p7e-e2b2/` only:
- `STEP0-HOLD.md` (UTF-8), with the owner decisions in one numbered section at the top, each with options and your recommendation;
- `allowlist.json`, `BEFORE-AFTER.md`, `DETERMINISM.md`, `LINE-ESTIMATE.md`, `README.md`;
- `SHA256SUMS.txt` (LF), covering every file except itself.

Then HOLD once. Reply in the T3 thread with your model and effort, a short summary, the folder path and the step 8 result. T3 Claude on TUF relays the folder to `docs/codex-handoff` under `carry-over/p7e-e2b2-local/`.

Unchanged rules:
- Use exact assertions only.
- Keep BOM and line endings, and check committed blob ids, not working-copy bytes.
- No blank line at the end of a file.
- Every NPC record gets its own copy before any write (R-038).
- No `git stash`, `reset` or `clean`.
- Anti-loop: two failed attempts on the same issue is a HOLD.
