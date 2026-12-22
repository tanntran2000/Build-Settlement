# Orchestrator release: P7-DESC D1a (condition data and validator), RED to push in one turn, TUF Builder

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, in the SAME thread "P7-DESC D1 Step 0". Read this whole file before running anything. `<T3>` = your `.t3` folder on TUF, W = the worktree.

Thank you for the Step 0 packet (`8643cb3b`). Owner (Tân), 2026-12-22, verbatim: "Duyệt cả 4 theo A". It is recorded as **Correction 1** in the plan at `17de581ac55cd9c8e19a8b057707e716b14fb394` on `docs/p7-npc-design`; read it first. Two points differ from your packet:
- `packages/core/src/character/__tests__/session.test.ts` was missing from the list (line 194 pins a generated NPC's look). It belongs to D1b.
- `appearance.outfit` stays `["role_default"]`. This also belongs to D1b.

**This release is D1a only**: data, types, catalog and validator. No saved state, rule of play, ruleset id, generator or UI change. D1b gets its own release after D1a merges.

## Allowlist (6 paths)

- `packages/core/src/data/npc-condition.json` (new)
- `packages/core/src/condition/types.ts` (new; the Decision 2 types exactly as in your `CONTRACTS.md`)
- `packages/core/src/condition/catalog.ts` (new)
- `packages/core/src/data/validate.ts`
- `packages/core/src/index.ts`
- `packages/core/src/condition/__tests__/npc-condition-data.test.ts` (new)

Any other path is a HOLD. `WorldNpc` and `NpcNtr` do not change in D1a.

## Contract

- Your `CONTRACTS.md`, sections "Decision 2" and "Task D1.1", with the rules and error phrases written there. The data equals Decision 1 of the plan exactly.
- Follow the pattern of `ntr/catalog.ts` and `validateNpcNtr`, and reuse the helpers already in `validate.ts`.
- `import type` only between `validate.ts` and `condition/catalog.ts`.

## Steps

1. **Fetch and pin.** `git fetch origin main docs/p7-npc-design docs/codex-handoff`. `origin/main` must be `2d9baa377966e9c58cd86803076b909b25f4686d`; if it moved, use the new tip and say so.
2. **Environment** (approved, Correction 1 item 3). W = `<T3>/worktrees/Build-Settlement/p7e-e4b`. It must be clean and no process may use it. In W run `git switch -c feat/p7desc-d1a-condition-data origin/main`. Keep the old branch. Delete nothing.
   - If `package-lock.json` in W has the same blob as at your E4b head and `node_modules` is present, skip `npm ci` and say so; otherwise run `R run:d1a-install -- npm ci`.
   - Runner config `<T3>/local-drafts/p7desc-d1/p7desc-d1a-run.json`: base = the pinned tip, the branch above, delivery `<T3>/local-drafts/p7desc-d1/delivery-d1a/runner` (new and empty), the 6 paths.
3. **RED.** Write D101–D109 of your `TEST-PLAN.md` with exact assertions. The expected data is a separate literal, not the imported file.
   - The suite must fail because the module or export is missing: `R red:d1a-red -- npx vitest run packages/core/src/condition`.
   - Save `RED.patch` and the output. **Do not HOLD here** when RED fails for that reason; any other reason is a HOLD.
4. **GREEN.** Implement, then the focused test, `npm run typecheck` and `npm run lint`, all with `run:`. After GREEN, change no RED assertion; a wrong assertion is a HOLD.
5. **Commit** the 6 paths: `feat(core): npc condition data and validator`.
6. **At the committed head:** `R gates:d1a-gates`, `R smoke:d1a-smoke` (full `CI=1` smoke), then `R run:d1a-size -- npx playwright test tests/e2e/first-download.spec.ts --reporter=json`. First download was 209,862 B, cap 250,000 B.
7. **Push** with `R push:d1a-push d1a-gates d1a-smoke` to the new remote branch `feat/p7desc-d1a-condition-data`. Never force. Open no PR; the Orchestrator does that after the Tester pass.
8. **Report.** `delivery-d1a/`: `REPORT.md` (head, tree, base, unit and smoke totals, first-download bytes, remote ref, model and effort), `RED.patch`, `FINAL.patch`, `README.md`, `SHA256SUMS.txt`. T3 Claude on TUF relays it to `docs/codex-handoff` under `carry-over/p7desc-d1a-local/`, add/overwrite only, without trace.zip files.

Unchanged rules: shared runner only; no `git stash`, `reset` or `clean`; no sed, native text pipes or inline `node -e`/`python -c` in PowerShell; no new timeouts; keep BOM and line endings; no blank line at the end of a file; do not add checks this release does not list. Anti-loop: two failed attempts on one issue is a HOLD.
