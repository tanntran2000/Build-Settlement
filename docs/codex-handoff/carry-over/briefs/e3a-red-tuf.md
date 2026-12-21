# Orchestrator brief: P7-E E3a (commands and let go), baseline and RED, TUF Builder

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder (gpt-6.1-sol xhigh fast) on the TUF PC, in the SAME thread "P7-E E3 Step 0". Read this whole file before running anything. `<T3>` = your `.t3` folder on TUF.

## HOLD released

Owner (Tân), 2026-12-21, verbatim: "Duyệt theo A". This approves all five Step 0 decisions as option A. They are recorded as **Correction 18** in the plan.

Binding documents:
- Plan `docs/superpowers/plans/2026-12-17-p7e-ntr-route.md` on `origin/docs/p7-npc-design`, Correction 18 at `50ff8de5` (read it in full) plus everything your Step 0 read.
- Spec v0.10, unchanged.
- Your E3 Step 0 at `ef814393` (`carry-over/p7e-e3-local/`): `BEFORE-AFTER.md`, `DETERMINISM.md`, `LINE-ESTIMATE.md`, `allowlist.json`, `p7e-e3-run.json`.

## Scope: E3a only

E3a covers:
- the four Decision 8 commands (`NTR_CHOOSE` intervene | peek, `NTR_CONFRONT`, `NTR_BOUNDARY`, `NTR_LET_GO`);
- the `ntrChoose` action-log entry with its schema, validator and report label;
- the complete let-go behaviour: weekly attention, request, neglect, jealousy and arc filters, and the imported Force and request guards;
- routes R01–R04, R07 and R08, as Correction 18 item 2 states them;
- guard-bot command generation and list pins;
- sale, reload and Review Focus 2, 4 and 5 tests;
- the timing helper base `618a0e93` / `a1132ace` (metadata only, no timing run this turn).

These are NOT in E3a; they go to E3b:
- the tier consent terms;
- the Corrupted 25 % refusal;
- the Player body record and extras (R06);
- the Brothel date, pending `venue` and history template (R05).

## This turn: setup and RED only. No product change, no commit, no push.

1. **Fetch and pin.** Run `git fetch origin main docs/p7-npc-design docs/codex-handoff`. `origin/main` must be `618a0e9372e9496bcb6b5d7858adf40031d12794`; anything else is a HOLD.
2. **Housekeeping (Correction 18 item 5).** Check that `git merge-base --is-ancestor cba2b674 origin/main` exits 0. Then run `git branch -D feat/p7e-e2b2-ntr-behaviour` and report the output. Leave the five dangling junctions alone.
3. **E3a allowlist.** Write `<T3>/local-drafts/p7e-e3a/allowlist.json`: the subset of your 24 Step 0 paths that the E3a content above needs, each with its reason. A path outside the 24 is a HOLD.
4. **Runner.**
   - Write `<T3>/local-drafts/p7e-e3a/p7e-e3a-run.json`, modelled on your `p7e-e3-run.json`:
     - base `618a0e93…`;
     - branch `feat/p7e-e3a-ntr-commands`;
     - worktree `<T3>/worktrees/Build-Settlement/p7e-e3a`;
     - delivery `<T3>/local-drafts/p7e-e3a/delivery/runner` (new and empty);
     - the item 3 allowlist;
     - quiet 30/50.
   - Check that `<T3>/local-drafts/_shared/haven-run.cjs` is the r5 copy of `c48da6f3`, by its SHA-256.
   - `R` = `node <T3>/local-drafts/_shared/haven-run.cjs <T3>/local-drafts/p7e-e3a/p7e-e3a-run.json`.
5. **Worktree (AGENTS.md §5).**
   - List the worktrees first. Create one auxiliary worktree at the config path, on the new branch, from `618a0e93`.
   - Check HEAD, tree and a clean status.
   - Check the oracle's line endings with `git -C W ls-files --eol packages/simulation/src/__tests__/fixtures/p7e-e2-main-baseline.json`. If it shows `w/crlf`, repair it with the r4 commands run directly (no `.ps1`), and verify SHA-256 `010bb061…`.
   - Install with `R run:e3a-install -- npm ci`.
6. **Baseline.** Run `R run:e3a-baseline -- npx vitest run <every existing test file in the E3a allowlist>`. It must pass in full; record the totals.
7. **RED tests (exact assertions only)**, per Correction 18, Decisions 8–10 with Correction 1, Tasks E3.1/E3.2 (the E3a part), and your `BEFORE-AFTER.md` rows and protected controls:
   - each command's effects;
   - each error code, with the state byte-identical (LAW-04);
   - `expectedRevision`;
   - Intervene costs 1 point, recorded as `ntrChoose`, and resolves through the existing E2 resolver;
   - pleas −10, −7, −5, −3, −3, never below Core;
   - Allow sets the cell; approved events raise Sharing only;
   - Let her go only from Live 75, and it clears confrontations and choice;
   - R01–R04, R07 and R08;
   - Review Focus 2, 4 and 5;
   - guard-bot commands and invariants after every command.

   Keep every protected control as it is.
8. **RED must compile and lint.** New exports are read through `unknown`, as in D003. Run:
   - `R run:e3a-red-typecheck -- npm run typecheck`, which must exit 0;
   - `R run:e3a-red-lint -- npm run lint`, which must exit 0.

   Either one non-zero is a HOLD, with the output.
9. **Run RED** with the `red:` kind on the focused test files, with no product edits.
   - Every new or changed case fails at its target assertion, not in setup.
   - Every protected control passes.
   - Any unexpected pass, setup failure or failure outside the allowlist is a HOLD.
10. **Size.** Report the RED diff size (`git diff --stat`) and your updated product estimate. If the total is heading above about 1,500 lines, say so; do not split on your own.
11. **HOLD.** Write to `<T3>/local-drafts/p7e-e3a/delivery/`: `RED-REPORT.md`, `RED-RESULTS.json`, `RED.patch`, `README.md` and `SHA256SUMS.txt`.
    - `RED-REPORT.md` gives, for each test, expected vs actual and the failing assertion line. It also lists the passing controls, the typecheck and lint exits, `git status`, `git diff --stat` and the times.
    - Reply with your model and effort, a short summary and the path.
    - T3 Claude on TUF relays `p7e-e3a/` to `docs/codex-handoff` under `carry-over/p7e-e3a-local/`, add/overwrite only.

Do not add checks that this brief does not list.

Unchanged rules:
- Use the shared runner only.
- No `git stash`, `reset` or `clean`.
- No sed, native text pipes or inline `python -c` in PowerShell, and no `.ps1` files.
- No new per-test timeout.
- Keep BOM and line endings (check committed blob ids). No blank line at the end of a file.
- Every NPC record gets its own copy before any write (R-038).
- The frozen oracle is never rewritten.
- All NPCs are adult women (18+). Mechanics only, non-graphic. Public text never names other games.
- Anti-loop: two failed attempts on the same issue is a HOLD.
