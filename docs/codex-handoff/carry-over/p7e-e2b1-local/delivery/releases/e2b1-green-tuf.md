# Orchestrator release — P7-E E2b.1 (long contact): GREEN, gates, smoke, push

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder (gpt-6.1-sol xhigh fast) on TUF, same thread "P7-E E2b Step 0". Read this whole file first. `<T3>` = your `.t3` folder; `R` = `node <T3>/local-drafts/_shared/haven-run.cjs <T3>/local-drafts/p7e-e2b1/p7e-e2b1-run.json`; worktree W = `<T3>/worktrees/Build-Settlement/p7e-e2b1`.

## RED accepted

Your RED (relay `27f87091`): baseline 168/168; RED 37 intended failures / 160 controls. The Orchestrator applied your `RED.patch` at `d1265edd` in the cloud and got the same result: 197 tests, 160 passed, 37 failed, every failure a C16_ / E2B1_ / D001–D003 case. Your two file-writing helpers (`prepare-red-tests.cjs`, `finalize-red.cjs`) are accepted as editors run through the runner; tests still run only through the runner.

Owner (Tân), verbatim: "Duyệt cả 5 theo A" (Correction 16). Binding: plan at `9e870f8b` (Correction 16 item 2 and the E2b.1 bullet), spec v0.10, your Step 0 `DETERMINISM.md` long-contact rows.

## Steps

1. **Check.** `git fetch origin main`. If `main` has moved past `d1265edd` (PR #143 is a docs-only AGENTS.md change and may merge first), finish on `d1265edd` anyway and say so; the Orchestrator decides about updating before G5. W must still hold exactly your two RED test edits.
2. **GREEN.** Implement long contact in the 5 production paths only (`catalog.ts`, `npc-ntr.json`, `validate.ts`, `rules.ts`, `npc-ntr-week.ts`): the typed `familiarFace` object and `postClassWeights` map, validator rules with the exact messages your RED pins, threshold read from Strangers Live before this event's gain (no rounding), +15 only for `venue === 'post'` at her own manager-building post, post class weights × existing class populations, venue weights and the unposted Slum fallback unchanged, draws 1/2/3 of `ntr-regular` unchanged. No other path; any need beyond the 7: HOLD. No test edit after RED except a typo fix you list. Run `R red:e2b1-green -- npx vitest run packages/core/src/ntr/__tests__/npc-ntr-data.test.ts packages/simulation/src/__tests__/npc-ntr-week.test.ts` (or the runner's GREEN kind if it has one): all 197 pass.
3. **Commit.** `R commit:e2b1-commit "feat(simulation): ntr long contact for regulars (E2b.1)"` (one commit, exactly the 7 paths; the runner writes `tested-head.json`).
4. **Quiet.** `R quiet:e2b1-quiet` (mean ≤ 10 %, max ≤ 15 %, up to 12 rounds). Keep the laptop awake; no games or heavy apps during quiet, timing and smoke.
5. **Timing (50 ms).** Same as E2a C15: in one PowerShell session set `$env:P7E_E2_MEASURE_CANDIDATE = '<delivery>/e2b1-timing.json'` and `$env:P7E_E2_EXPECT_HEAD = '<your commit SHA>'`, run `R run:e2b1-timing -- npm test -- packages/simulation/src/__tests__/npc-interaction-simple.test.ts --testNamePattern=across60`, then remove both variables. Pass = exit 0, S1 and S12 warmed medians < 50 ms. Report median, p95, max, cold and result hashes. The helper and oracle are unchanged (Correction 16 item 4 is E2b.2). A failure: HOLD, no retry.
6. **Gates.** `R gates:e2b1-gates` (gates 1–7, AGENTS.md §6 order).
7. **Smoke and size.** `R smoke:e2b1-smoke` (full `CI=1` smoke), then `R run:e2b1-size -- npx playwright test tests/e2e/first-download.spec.ts --reporter=json`; report the first-download gzip bytes (cap 250,000 B; E2a 206,426 B).
8. **Push.** `R push:e2b1-push e2b1-gates e2b1-smoke` (new branch `feat/p7e-e2b1-long-contact`, never force). Do not open a PR; the Orchestrator does after the Tester pass.
9. **Evidence branch.** As in E2a: copy the delivery `*.txt`/`*.json` (not `HOLD.txt`; files over 5 MB listed with SHA-256 in `LOCAL-ONLY-ARTIFACTS.txt`) to a fresh folder outside every worktree, `git init`, commit `evidence: P7-E E2b.1 TUF run at <sha>`, push to `refs/heads/evidence/p7e-e2b1-tuf`.
10. **Report** in the thread: commit SHA and tree, GREEN totals, quiet rounds, timing table, gate and smoke totals, size, remote ref, evidence commit. Then stop. T3 Claude on TUF relays the report and delivery to `docs/codex-handoff` under `carry-over/p7e-e2b1-local/`.

Unchanged rules: shared runner for every test, gate, smoke and push; no git stash/reset/clean; no sed, native text pipes or inline `python -c` in PowerShell; keep BOM and CRLF; no blank EOF line; every NPC record gets its own copy before any write (R-038); the frozen `p7e-e2-main-baseline.json` never rewritten; no new timeout or threshold. All NPCs are adult women (18+); mechanics only; non-graphic; no other games named. Any failure: HOLD with the exact output. Anti-loop: two failed attempts on one issue is a HOLD.
