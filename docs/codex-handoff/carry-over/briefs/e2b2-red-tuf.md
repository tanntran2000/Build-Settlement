# Orchestrator brief: P7-E E2b.2 (tier behaviour, style, Peek cover, gossip, cards, absences, distracted cut, guard bot), baseline and RED, TUF Builder

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder (gpt-6.1-sol xhigh fast) on the TUF PC, in the SAME thread "P7-E E2b.2 Step 0" (`mcp:launch:f90f1ff6…`). Read this whole file before running anything. `<T3>` = your `.t3` folder on TUF.

## HOLD released

Owner (Tân), 2026-12-19, verbatim: "A đi". This answers your Step 0 decision 1: the timing base is `000cf9744f44da28df01acddae0e29151889d37e`.

Binding documents:
- Plan `docs/superpowers/plans/2026-12-17-p7e-ntr-route.md` on `origin/docs/p7-npc-design` at `e54faba194a9a58794ad951cf8677f60286c2699`, blob `0239e78b5a3db1268b4e355924bc60a2d9c23118` (SHA-256 `54483fd853530257baa9a81db390b9607c70fc086044699ea23cdf90bcfd35bb`). Read Correction 16 (items 3–5) and **Correction 17** in full.
- Spec v0.10, unchanged.
- Your E2b.2 Step 0 at `f753efe3` (`carry-over/p7e-e2b2-local/`): `BEFORE-AFTER.md`, `DETERMINISM.md` and `LINE-ESTIMATE.md`.

Allowlist: the 19 paths of your `allowlist.json` at `f753efe3`, exactly. The frozen `p7e-e2-main-baseline.json` is excluded.

## This turn: setup and RED only. No product change, no commit, no push.

1. **Fetch and pin.** Run `git fetch origin main docs/p7-npc-design docs/codex-handoff`. `origin/main` must be `000cf9744f44da28df01acddae0e29151889d37e`; anything else is a HOLD.
2. **Runner.**
   - Use your Step 0 config `<T3>/local-drafts/p7e-e2b2/p7e-e2b2-run.json` as written (base `000cf974…`, 19 paths, quiet 30/50). The delivery folder must be new and empty.
   - Check that `<T3>/local-drafts/_shared/haven-run.cjs` is the r5 copy of `c48da6f3`, by its SHA-256.
   - `R` = `node <T3>/local-drafts/_shared/haven-run.cjs <T3>/local-drafts/p7e-e2b2/p7e-e2b2-run.json`.
3. **Worktree (AGENTS.md §5).**
   - List the worktrees first. Create one auxiliary worktree at the config path, on branch `feat/p7e-e2b2-ntr-behaviour`, from `000cf974`.
   - Check HEAD, tree and a clean status.
   - Oracle line endings: run `git -C W ls-files --eol packages/simulation/src/__tests__/fixtures/p7e-e2-main-baseline.json`. If it shows `w/crlf`, repair it now with the two r4 commands, run directly (no `.ps1`), and verify SHA-256 `010bb061…`.
   - Install with `R run:e2b2-install -- npm ci`.
4. **Baseline.** Run `R run:e2b2-baseline -- npx vitest run <every existing test file among the 19 paths>`. It must pass in full; record the totals.
5. **RED tests (exact assertions only)**, per Correction 16 items 3 and 4, Correction 17, spec v0.10 and your `BEFORE-AFTER.md`, Item 2 rows and protected controls:
   - text keys `unidentifiedMan` and `confrontation`: data pins, validator rules and malformed rows;
   - tier loss, style, Peek, cover, catch and views, gossip, cards, tier-up and route regressions;
   - the shared absent/distracted post rule in both context forms, with exact parity matrices;
   - Willing positive jealousy gain scaling, plus integrated bond controls;
   - guard-bot invariants, tier diagnostics and self-tests;
   - the measurement helper names `000cf974` as the E2b.2 base, with the bounded behaviour checkpoint inputs (test support only; no timing runs this turn).
   Keep every protected control listed in your Step 0 as it is. That includes the E2b.1 `C16_`/`E2B1_` cases, except where Item 2 lists a changed input.
6. **RED must compile and lint.** New exports are read through `unknown`, as in D003. Run:
   - `R run:e2b2-red-typecheck -- npm run typecheck`: exit 0;
   - `R run:e2b2-red-lint -- npm run lint`: exit 0.
   Either one non-zero is a HOLD, with the output.
7. **Run RED** with the `red:` kind on the focused test files, with no product edits.
   - Every new or changed case must fail at its target assertion, not in setup.
   - Every protected control must pass: the no-route oracle comparisons, E2a and E2b.1 draw pins, and the 30 % extra-act edges.
   - Any unexpected pass, setup failure or failure outside the 19 paths is a HOLD.
8. **Size.** Report the RED diff size (`git diff --stat`) and your updated product estimate. If the total is heading above about 1,500 lines, say so in the report; do not split on your own.
9. **HOLD** with `<T3>/local-drafts/p7e-e2b2/delivery/RED-REPORT.md`, `RED-RESULTS.json`, `RED.patch`, `README.md` and `SHA256SUMS.txt`.
   - The report gives, for each test, expected vs actual and the failing assertion line; the controls that passed; the typecheck and lint exits; `git status`; `git diff --stat`; and the times.
   - Reply with your model and effort, a short summary and the path.
   - T3 Claude on TUF relays `p7e-e2b2/` to `docs/codex-handoff` under `carry-over/p7e-e2b2-local/`.

Do not add checks that this brief does not list. E2b.1 ended in a HOLD from an extra archive check.

Unchanged rules:
- Shared runner only.
- No `git stash`, `reset` or `clean`.
- No sed, native text pipes or inline `python -c` in PowerShell, and no `.ps1` files.
- No new per-test timeout.
- Keep BOM and line endings (check committed blob ids). No blank line at the end of a file.
- Every NPC record gets its own copy before any write (R-038).
- The frozen oracle is never rewritten.
- All NPCs are adult women (18+); mechanics only, non-graphic; public text never names other games.
- Anti-loop: two failed attempts on the same issue is a HOLD.
