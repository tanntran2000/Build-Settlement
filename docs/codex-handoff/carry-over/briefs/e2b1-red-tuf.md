# Orchestrator brief — P7-E E2b.1 (long contact): baseline + RED, TUF Builder

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder (gpt-6.1-sol xhigh fast) on the TUF PC, in the SAME thread "P7-E E2b Step 0" (`mcp:launch:a6a3e3a7…`). Read this whole file before running anything. `<T3>` = your `.t3` folder on TUF.

## HOLD released

Owner (Tân), 2026-12-19, verbatim: "Duyệt cả 5 theo A" — your E2b Step 0 decisions 1–5, all option A.

Binding: plan `docs/superpowers/plans/2026-12-17-p7e-ntr-route.md` on `origin/docs/p7-npc-design` at `9e870f8b0fcf5560e770582274411c05747a7c24`, blob `dae6040d5c7e7caa23465c446dda290a9df64e28` (SHA-256 `838fbca88d9333d8add01eb2b9b406ee092697e8daab1e5b20475b8c352d01e1`). Read **Correction 16** in full: it records your five decisions and the E2b.1 / E2b.2 split. Spec v0.10 unchanged. Your Step 0 `DETERMINISM.md` and `BEFORE-AFTER.md` rows for long contact are binding for E2b.1.

**This PR is E2b.1 only: long contact (Correction 16 item 2).** Items 3 (report text) and 4 (timing helper and behaviour checkpoint) and all tier/style/Peek/gossip/card/absence/guard-bot work are E2b.2, later.

E2b.1 allowlist (7 paths, exactly):
1. `packages/core/src/ntr/catalog.ts`
2. `packages/core/src/data/npc-ntr.json`
3. `packages/core/src/data/validate.ts`
4. `packages/core/src/ntr/__tests__/npc-ntr-data.test.ts`
5. `packages/core/src/ntr/rules.ts`
6. `packages/simulation/src/npc-ntr-week.ts`
7. `packages/simulation/src/__tests__/npc-ntr-week.test.ts`

## This turn: setup + RED only. No product change, no commit, no push.

1. **Fetch and pin.** `git fetch origin main docs/p7-npc-design docs/codex-handoff`. Use the latest `origin/main`; it should be `d1265edd102df4185ddf4a36d9517952ca05f367` (if PR #143, a docs-only AGENTS.md change, has merged, `main` moves; use the new tip and say so; anything else on `main`: HOLD).
2. **Runner config.** Copy your `<T3>/local-drafts/p7e-e2b/p7e-e2b-run.json` to `<T3>/local-drafts/p7e-e2b1/p7e-e2b1-run.json` and change only: `worktree` → `<T3>/worktrees/Build-Settlement/p7e-e2b1`, `branch` → `feat/p7e-e2b1-long-contact`, `delivery` → `<T3>/local-drafts/p7e-e2b1/delivery/runner` (new, empty), `base` → the step 1 tip, `allowlist` → the 7 paths above. `R` = `node <T3>/local-drafts/_shared/haven-run.cjs <T3>/local-drafts/p7e-e2b1/p7e-e2b1-run.json`.
3. **Worktree (AGENTS.md §5).** List worktrees first. Create one auxiliary worktree at the config path on the new branch from the step 1 tip (the C15 worktree is gone, so this is the only auxiliary one). Verify HEAD, tree and a clean status. Install with `R run:e2b1-install -- npm ci`.
4. **RED tests (exact assertions only).** Per Correction 16 item 2 and your BEFORE-AFTER rows:
   - `npc-ntr-data.test.ts`: the full EXPECTED catalog with the new `familiarFace` object and the 16-row `postClassWeights` map (keys ordered merchants, luminaries, free, makers, bound; drug-store = Slum weights); replace the `regulars.familiarFacePercent` malformed rows with the new paths; divisor exact 1–100 (0 rejected); missing/extra post id, unknown class, negative or fractional weight, zero-sum row.
   - `npc-ntr-week.test.ts`: `:154–164` edge `0.299999/0.3` → `0.099999/0.1` (unposted, Live 0), keeping the exact regular, lane and body results; new cases for own-post Live 0 `0.249999/0.25`, growing Live (4 → 11 %, 40 → 20 %, 100 → 35 %, own post +15) read before the event's gain; a non-post venue never gets the bonus; an unposted Hall resident keeps the Slum fallback; rename the `:235–244` description to the unposted Hall fallback with the histogram unchanged; actual-post class histograms for at least one basic, one Makers, one Merchants, one Luminaries post and drug-store; draw positions 1/2/3 of `ntr-regular` unchanged (prove with the existing stream pins).
   - Leave the 30 % extra-act edges (`:197–201`, `npc-ntr.json:225,229`) exactly as they are.
5. **Run RED** through the runner (`red:` kind) at the head with no product edits. Every new or changed case must fail at its target assertion, not in setup; every untouched control (no-route oracle comparisons, extra-act edges, existing stream pins) must pass. Any unexpected pass, setup failure or failure outside the 7 paths: HOLD.
6. **Paperwork from Step 0.** Replace the placeholder `<T3>/local-drafts/p7e-e2b/SHA256SUMS.txt` with a real manifest (LF, every file in that folder except itself), and fill the "Housekeeping result" section of `p7e-e2b/STEP0-HOLD.md` with the step 9 facts you reported (commands, exits, 130,101,248 B freed, 5 dangling npm junctions left untouched).
7. **HOLD** with `<T3>/local-drafts/p7e-e2b1/delivery/RED-REPORT.md`: each test with expected vs actual and the failing assertion line, the controls that passed, `git status`, `git diff --stat`, times; plus `README.md` and `SHA256SUMS.txt` for `p7e-e2b1/`. Reply with model and effort, a short summary and the path. T3 Claude on TUF relays `p7e-e2b1/` (and the refreshed `p7e-e2b/` files) to `docs/codex-handoff` under `carry-over/p7e-e2b1-local/` and `carry-over/p7e-e2b-local/`.

Unchanged rules: shared runner only; no git stash/reset/clean; no sed, native text pipes or inline `python -c` in PowerShell; no new per-test timeout; keep BOM and line endings (check committed blob ids); no blank EOF line; every NPC record gets its own copy before any write (R-038); the frozen `p7e-e2-main-baseline.json` is never rewritten. All NPCs are adult women (18+); mechanics only, non-graphic; public text never names other games. Anti-loop: two failed attempts on the same issue is a HOLD.
