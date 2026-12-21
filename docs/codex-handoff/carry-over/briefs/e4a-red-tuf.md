# Orchestrator brief: P7-E E4a (Relationship tab and Boundaries), housekeeping, baseline and RED, TUF Builder

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, in the SAME thread "P7-E E4 Step 0". Read this whole file before running anything. `<T3>` = your `.t3` folder on TUF.

## HOLD released

Owner (Tân), 2026-12-21, verbatim: "Duyệt và dọn". This approves Step 0 decisions 1–4 as option A and decision 5 as option B (cleanup). It is recorded as **Correction 19** in the plan at `865ae9a1` on `origin/docs/p7-npc-design`; read it in full.

Also binding:
- spec v0.10;
- your E4 Step 0 at `b792a3f1` (`carry-over/p7e-e4-local/`): `BEFORE-AFTER.md`, `VIEWS.md`, `E2E-PLAN.md`, `LINE-ESTIMATE.md`, `allowlist.json`, `p7e-e4-run.json`.

Base: `main` `f2f0227d15939bf5ff252e469b48282f17339d89` (E3b #149 merged; `main` CI run 50748596332 green: unit 4,794, smoke 554).

## Scope: E4a only (Correction 19 item 3)

E4a covers:
- the NTR half of `npcNtrView`, with the optional read-only report-context argument;
- the Relationship tab, including its cards (Player bond with `arcStageName` and "Core: not tracked", lanes with Core marks, Sharing, style), the warned event with Intervene and Peek, the Peek scene from valid context only, confrontation cards with Plead and Allow, and Let her go with its confirm dialog and a "let go" label afterwards;
- the Boundaries grid, where undiscovered rows read "a man";
- the report-context plumbing through the three parents;
- the matching unit, e2e and E09 tests;
- the exact intermediate tab pins. At E4a the tab order is Profile, Skills, 18+, Relationship, History; Body history is added in E4b.

Not in E4a; these are E4b:
- `npcBodyView` and the Body history tab;
- History counter filtering;
- report NTR grouping and the Una pin;
- the Brothel date selector.

Paths: the subset of your 21 that this content needs, each with its reason. A path outside the 21 is a HOLD.

## This turn: housekeeping, setup and RED. No product change, no commit, no push.

1. **Fetch and pin.** Run `git fetch origin main docs/p7-npc-design docs/codex-handoff`. `origin/main` must be `f2f0227d…`; anything else is a HOLD.
2. **Housekeeping** (Correction 19 item 5, owner-approved). For `<T3>/worktrees/Build-Settlement/p7e-e3a` and then `p7e-e3b`:
   - re-check that `git status --porcelain` is empty and that `git merge-base --is-ancestor HEAD origin/main` exits 0;
   - check processes again;
   - run `git worktree remove <path>`, without `--force`. If it refuses, stop and report;
   - then `git merge-base --is-ancestor <branch> origin/main` must exit 0, and `git branch -D <branch>` (`feat/p7e-e3a-ntr-commands`, `feat/p7e-e3b-ntr-consent-body`).

   Report each command, its output and exit code, and the bytes reclaimed, in `<T3>/local-drafts/p7e-e4a/HOUSEKEEPING.txt`. Leave the delivery folders alone. Anything unexpected: keep it and report.
3. **E4a allowlist.** Write `<T3>/local-drafts/p7e-e4a/allowlist.json`, with the reasons in `ALLOWLIST-REASONS.md`.
4. **Runner and worktree.**
   - Write `<T3>/local-drafts/p7e-e4a/p7e-e4a-run.json`, modelled on your `p7e-e4-run.json`:
     - base `f2f0227d…`;
     - branch `feat/p7e-e4a-ntr-relationship`;
     - worktree `<T3>/worktrees/Build-Settlement/p7e-e4a`;
     - delivery `<T3>/local-drafts/p7e-e4a/delivery/runner` (new and empty);
     - the item 3 allowlist;
     - quiet 30/50 (not used: no timing run, per Correction 19 item 4).
   - `R` = `node <T3>/local-drafts/_shared/haven-run.cjs <T3>/local-drafts/p7e-e4a/p7e-e4a-run.json`.
   - List the worktrees. Create the one auxiliary worktree from `f2f0227d`. Check HEAD, tree and a clean status.
   - Oracle line endings: if `git ls-files --eol` shows `w/crlf` on `packages/simulation/src/__tests__/fixtures/p7e-e2-main-baseline.json`, run BOTH r4 commands, one at a time, then verify `w/lf` and SHA-256 `010bb061…`:
     - `Remove-Item -LiteralPath (Join-Path W O)`;
     - `git -C W -c core.autocrlf=false checkout -- O`.
   - Run `R run:e4a-install -- npm ci`.
5. **Baseline.** Run `R run:e4a-baseline -- npx vitest run <every existing unit test file in the allowlist>`. It must pass in full.
6. **RED tests.** Use exact assertions only, per Correction 19, `VIEWS.md`, `E2E-PLAN.md` (the E4a part) and your `BEFORE-AFTER.md` rows:
   - **Unit:** `npc-ntr-view.test.ts` (new), covering:
     - disclosure rules: before discovery only the last warning or excuse shows; after discovery the level, lead and lanes show;
     - the choices and their disabled reasons;
     - Peek from valid context, and `null` without it;
     - the cards, Boundaries and Let her go;
     - read-only behaviour: the projection never mutates its input;
     - aliases and an empty state.

     Also the changed tab and panel pins.
   - **e2e:** `tests/e2e/npc-ntr.spec.ts` (new), E4a cases at 1280 and 1600:
     - the keyboard path through every new control;
     - real command dispatch, with export parity;
     - the Let her go confirm;
     - E09 for the new buttons (the `npc-bonds.spec.ts` list);
     - one 1280 screenshot each of the Relationship tab and the Boundaries grid.

     Fixtures must reach lanes, cards, a Peek scene through a real Peek and then End Week, and let go, through real commands and the codec only, with no product hook. **Check every fixture precondition** (buildings, statuses, action points, pending state) so that each case fails at its target assertion.
7. **RED must compile and lint.** Run `R run:e4a-red-typecheck -- npm run typecheck` and `R run:e4a-red-lint -- npm run lint`; both must exit 0. Read new exports through `unknown`.
8. **Run RED.**
   - Unit: use the `red:` kind on the focused unit files. Every new or changed case fails at its target; every control passes.
   - e2e: run only `tests/e2e/npc-ntr.spec.ts` and the edited e2e specs, through the runner's smoke or run kind with `CI=1`. Every new case fails at its target assertion, because the tab or control is absent, and not in setup. Unchanged e2e cases pass.

   Any setup failure, unexpected pass, or failure outside the allowlist is a HOLD.
9. **Size.** Report `git diff --stat` and the new-file line counts. If heading above about 1,500 lines, say so in the report; do not split on your own.
10. **HOLD.** Write to `<T3>/local-drafts/p7e-e4a/delivery/`: `RED-REPORT.md`, `RED-RESULTS.json`, `RED.patch` (including new files), `RED-EDIT.json`, `README.md` and `SHA256SUMS.txt`. Then:
    - reply with your model and effort, a short summary and the path;
    - T3 Claude on TUF relays `p7e-e4a/` to `docs/codex-handoff` under `carry-over/p7e-e4a-local/`, add/overwrite only.

Do not add checks that this brief does not list.

Unchanged rules:
- Use the shared runner only.
- No `git stash`, `reset` or `clean`.
- No sed, native text pipes, inline `node -e` or inline `python -c` in PowerShell, and no `.ps1` files.
- No new per-test timeout.
- Keep BOM and line endings (compare committed blob ids). No blank line at the end of a file.
- Never re-run a one-time transition.
- English UI text only, short and clinical. Every control has a keyboard path and a disabled reason. Tiers have text labels, never colour alone.
- All NPCs are adult women (18+). Mechanics only, non-graphic. Public text never names other games. Images are empty frames.
- Anti-loop: two failed attempts on the same issue is a HOLD.
