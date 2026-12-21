# Orchestrator brief — P7-E E3 Step 0 preflight (read only), TUF Builder

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder (gpt-6.1-sol xhigh fast) on the TUF PC, in a NEW thread named "P7-E E3 Step 0". Read this whole file before running anything. `<T3>` = your `.t3` folder on TUF.

This turn is Step 0 only. Do not edit product or test files, create a branch, install, build, run tests, start servers, commit or push. The only write to a git checkout allowed in this turn is the step 9 housekeeping.

## Context

- E2b.2 is merged. PR #146 → `main` `618a0e9372e9496bcb6b5d7858adf40031d12794`. The merge tree `a1132ace5cf36de7ed63fcad214ec5ec3c6b8628` equals your tested head `cba2b674`. `main` CI run 50707123483 is green (unit 4,635, smoke 554). Thank you for E2b.2 and fix-1.
- Repository changes since the last brief:
  - The repository is now public.
  - Ruleset "Protect Main" is active on `main`: a PR is required, merge commits only, and the `quality-gate` check is required and must be up to date.
  - Branches were cleaned up: unmerged branches are kept as `archive/<branch>` tags.
  - Your E2b.2 feature branch `feat/p7e-e2b2-ntr-behaviour` no longer exists on the remote.
- Roles:
  - You build.
  - Claude orchestrates and tests.
  - Codex Cloud is the independent G4 reviewer, through the mailbox `docs/codex-handoff`.
  - Only dot or the owner merges.
- Content rules:
  - All NPCs are adult women (18+).
  - Adult content is mechanics only, and all text is short and non-graphic.
  - Public text never names other games.

Owner (Tân), verbatim:
- "Duyệt plan, giao E1 (Recommended)" (plan approval, including the E3 scope and allowlist);
- "tiếp tục làm và xây đi" (2026-12-21, continue with the next work package);
- standing approval (mailbox v1.6): "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy".

Step 0 still ends in a HOLD: its decisions go to the owner.

## Binding documents (read fully, from git)

- **Plan:** `docs/superpowers/plans/2026-12-17-p7e-ntr-route.md` on `origin/docs/p7-npc-design`, blob `0239e78b5a3db1268b4e355924bc60a2d9c23118` (last change `e54faba1`, SHA-256 `54483fd853530257baa9a81db390b9607c70fc086044699ea23cdf90bcfd35bb`).
  - Scope: PR E3 (Tasks E3.0–E3.3), Decisions 3, 4, 8, 9 and 10, Global Constraints, and Review Focus 2, 4 and 5.
  - Every Correction that touches E3. At least:
    - Correction 1: `NTR_CHOOSE` is `intervene | peek`; E3.1 renames Watch to Peek.
    - Correction 2: views; `discovered` only on an identifying view.
    - Corrections 16 and 17: what E2b already does.
- **Spec:** `docs/superpowers/specs/2026-12-17-p7e-ntr-route-design.md`, blob `b176fd1d21abcc8dcbbef8cb02850f52f4037e39` (v0.10, `f4cb4d43`). Sections §7, §7.1–§7.3, §8, §9.2, §9.3, §10, §11, §12, §14.
- **Your E2b.2 Step 0:** `origin/docs/codex-handoff:docs/codex-handoff/carry-over/p7e-e2b2-local/` (`f753efe3`), as the format model.
- **`AGENTS.md`:** Hard Laws, §4, §5 and §6.

## Read-only rules

- Use the existing TUF main clone. Running `git fetch origin main docs/p7-npc-design docs/codex-handoff` is fine.
- Check first that `git rev-parse origin/main` = `618a0e9372e9496bcb6b5d7858adf40031d12794`. If `main` has moved, use the new tip and say so.
- Read with `git show origin/main:<file>` and `git grep -n ... origin/main -- <paths>`. Write outputs with your file tool.
- No sed, native text pipes or inline `python -c` in PowerShell.

## Step 0 items

For each item give file:line, the current text pinned from `origin/main`, and before → after.

1. **Allowlist.** The exact E3 path list, starting from the plan's PR E3 row:
   - `packages/core/src/interaction/rules.ts`;
   - `packages/simulation/src/npc-ntr-command.ts` (new);
   - `npc-interaction-command.ts`, `npc-interaction-week.ts`, `npc-bonds-week.ts`, `npc-arcs-week.ts`;
   - `character-life-command.ts`;
   - the new tests `npc-ntr-command.test.ts` and `npc-ntr-hooks.test.ts`;
   - the guard-bot files.

   Add every other path E3 truly needs, each with its reason: command types, the date venue field, the Brothel check, body-record helpers, catalog fields. Flag anything outside the plan row as an owner decision.
2. **What E2b already did.** Several Decision 9 hooks may already be on `main` from E2b.2: the let-go skip at 35 %, the distracted cut at 70 %, `planned.absent`, the confrontation cards, Peek resolution and `caught`. For each E3 plan item, say "already on main (file:line)" or "E3 adds", so E3 never implements a rule twice. This includes:
   - the RED list in Tasks E3.1 and E3.2;
   - Review Focus 2, 4 and 5.
3. **Pins E3 changes.** Search the whole repo, all packages and `tests/e2e`, for every assertion, fixture, golden or literal whose value changes when E3 runs:
   - the P7-C consent and refusal tests (`consentChance` tier terms);
   - the date command tests (the new `venue`, `NO_VENUE`, no hobby match at the Brothel);
   - the request, `weeksNeglected`, jealousy and arc tests (let-go skips);
   - the command routing tests and command-type unions;
   - body-record pins (Player intimacy writes `body`);
   - report shape pins;
   - guard-bot command lists and fixed baselines;
   - `fixtures/p7e-e2-path-diff.ts`.

   Lessons: E1 missed two pins, E2a missed one pin and two routes (C13–C15), and TASK-11 found a card-id collision with an older card. List everything now.
4. **Route sweep.** For every new command and every changed command, cover:
   - `expectedRevision` and `STALE_COMMAND`;
   - all-or-nothing on refusal (LAW-04: state byte-identical);
   - each error code in Decision 8 (with Correction 1 names);
   - the save and reload paths (v18), and whether current validators and recovery accept every state E3 writes: `pleas`, `boundaries`, `sharing`, `letGo` with cleared confrontations and choice, and `body` player rows;
   - the P7-C refusal path reused at Corrupted;
   - Review Focus 2: sale or release with a pending choice; the spent action point is not refunded.

   Each uncovered route is an item. Do not widen scope yourself.
5. **Determinism.** For each new draw, give the stream and draw position:
   - Intervene: `ntr-intervene:<week>:<npcId>`;
   - the Corrupted refusal: `ntr-refuse:<week>:<npcId>:<seq>`, with where `<seq>` comes from and how it survives reload;
   - the body extras on Player intimacy: `ntr-extra`.

   Also give:
   - proof that existing draws (P7-C consent, E2a/E2b streams) do not move;
   - proof that reloading between commands gives the same next result;
   - any new salt, number, catalog field or save key. Anything beyond the plan is an owner decision.
6. **Performance.**
   - Commands are not in the tick. The let-go skips in the week steps are.
   - The E2b.2 timing at `cba2b674` was: S1 20.116, S12 26.043, B 24.844 ms (cap 50 ms).
   - Say whether E3 changes any End Week path, and whether the existing `across60` case and its helper (base `000cf974`) cover E3 unchanged, or need the base moved to `618a0e93` (owner decision, with your recommendation).
   - No new per-test timeout.
7. **Line estimate.** Product, tests and fixtures separately. Above about 1,500 lines, propose a split (for example E3a commands / E3b hooks and Brothel date) as an owner decision, with your recommendation.
8. **Runner config.** Write `<T3>/local-drafts/p7e-e3/p7e-e3-run.json`, modelled on your E2b.2 config:
   - base `618a0e93…`;
   - branch `feat/p7e-e3-ntr-commands`;
   - worktree `<T3>/worktrees/Build-Settlement/p7e-e3` (do not create it now);
   - delivery `<T3>/local-drafts/p7e-e3/delivery/runner`;
   - the item 1 allowlist.

   Do not run it.
9. **Housekeeping** (AGENTS.md §5.7, approved with this brief). E2b.2 is merged, so the worktree `<T3>/worktrees/Build-Settlement/p7e-e2b2` is no longer needed. Check:
   - `git status --porcelain` is empty;
   - `git merge-base --is-ancestor HEAD origin/main` exits 0;
   - list untracked and ignored files (`git status --ignored --porcelain`), nested repositories, and any process using the folder;
   - note its size on disk.

   Only if everything is clean (ignored files limited to reproducible `node_modules`, `dist`, `test-results` and caches):
   - `git worktree remove <path>`, without `--force`. If it refuses, stop and report.
   - `git branch -d feat/p7e-e2b2-ntr-behaviour`, not `-D`. If `-d` refuses only because the upstream is gone, report it and keep the branch.

   Report bytes reclaimed. If anything is unexpected, keep it and report. Do not touch other checkouts or the `<T3>/local-drafts/p7e-e2b2` delivery folder.

## Output and HOLD

Write to `<T3>/local-drafts/p7e-e3/` only:
- `STEP0-HOLD.md` (UTF-8). Put the owner decisions in one numbered section at the top, each with its options and your recommendation.
- `allowlist.json`, `BEFORE-AFTER.md`, `DETERMINISM.md`, `LINE-ESTIMATE.md`, `README.md`.
- `SHA256SUMS.txt` (LF), covering every file except itself.

Then HOLD once. Reply in the T3 thread with:
- model and effort;
- a short summary;
- the folder path;
- the step 9 result.

T3 Claude on TUF relays the folder to `docs/codex-handoff` under `carry-over/p7e-e3-local/`, add/overwrite only.

Lessons (unchanged):
- Exact assertions only.
- Keep BOM and line endings. TUF is CRLF-prone: check committed blob ids, not working-copy bytes.
- No blank line at the end of a file.
- Every NPC record gets its own copy before any write (R-038).
- No `git stash`, `git reset` or `git clean`.
- The RED run includes `npm run typecheck`, which must exit 0 (Correction 17.4).
- Anti-loop: two failed attempts on the same issue is a HOLD.
