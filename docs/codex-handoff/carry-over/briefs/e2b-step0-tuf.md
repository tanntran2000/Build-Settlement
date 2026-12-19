# Orchestrator brief — P7-E E2b Step 0 preflight (read only), TUF Builder

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder (gpt-6.1-sol xhigh fast) on the TUF PC, in a NEW thread named "P7-E E2b Step 0". Read this whole file before running anything. `<T3>` = your `.t3` folder on TUF.

Step 0 only. Do not edit product or test files, create a branch, install, build, run tests, start servers, commit or push in this turn (step 9's worktree removal is the only write to a git checkout).

## Context

- E2a is merged: PR #142 → `main` `d1265edd102df4185ddf4a36d9517952ca05f367` (merge tree `f837c758c9c4b284ebe63e7e1d438ab4d3a4336f` = your tested head `8975226` tree). Thank you for E2a.
- Roles: you build; Claude orchestrates and tests; Codex Cloud is the independent G4 reviewer (mailbox `docs/codex-handoff`); only dot or the owner merges.
- All NPCs are adult women (18+). Adult content is mechanics only; all text short and non-graphic. Public text never names other games.
- `main` CI for `d1265edd` was still running when this brief was written. If the Orchestrator tells you it ended red, stop.

Owner (Tân), verbatim: "Duyệt cả 5 theo A (Recommended)" (Correction 11: E2b = Task E2.2, based on main after E2a merges, with its own short Step 0); "Thêm 'tiếp xúc lâu' vào E2b (Recommended)" and "Duyệt v0.10 (Recommended)" (Correction 12).

## Binding documents (read fully, from git)

- Plan `docs/superpowers/plans/2026-12-17-p7e-ntr-route.md` on `origin/docs/p7-npc-design`, blob `df45fe9821bca0d369754ca40aa7a49bde2e2b18` (last change `d9960503`, SHA-256 `c05a83e9e96f622775e7edd7507882223f3a395d5fc5f660bf4b0e1ec6a104a2`). Scope: Task E2.2, Global Constraints, Review Focus, Corrections 1–2 (Watch is now Peek), 6–7 (first download cap 250,000 B), 11 (E2b paths), 12 (long contact), 14.3 (post bonus and distracted cut stay in E2b).
- Spec `docs/superpowers/specs/2026-12-17-p7e-ntr-route-design.md`, blob `b176fd1d21abcc8dcbbef8cb02850f52f4037e39` (v0.10, `f4cb4d43`): §5.1.1, §8, §9, §12, §14.
- The E2 Step 0 you wrote on Admin-PC, in git at `origin/docs/codex-handoff:docs/codex-handoff/carry-over/p7e-e2-local/` (`STEP0-HOLD.md`, `BEFORE-AFTER.md`, `DETERMINISM.md`, `LINE-ESTIMATE.md`, `PERFORMANCE.md`): reuse its E2b rows, but re-pin every line against the new `main`.
- `AGENTS.md` Hard Laws, §4, §5, §6.

## Read-only rules

Use the existing TUF main clone. `git fetch origin main docs/p7-npc-design docs/codex-handoff` is fine. Read with `git show origin/main:<file>` and `git grep -n ... origin/main -- <paths>`; use your file tool to write outputs. No sed, native text pipes or inline `python -c` in PowerShell. Check `git rev-parse origin/main` = `d1265edd102df4185ddf4a36d9517952ca05f367` first; if `main` has moved, use the new tip and say so.

## Step 0 items (each with file:line, the current text pinned from `origin/main`, and before → after)

1. **Allowlist.** The exact E2b path list: Correction 11 E2b paths (`packages/core/src/trial/items.ts`, `packages/simulation/src/workshop-operation.ts`, new `packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts`, and the five guard-bot files `guard-bot/properties.ts`, `guard-bot/types.ts`, `guard-bot/run.ts`, `guard-bot.test.ts`, `guard-bot-self.test.ts`), Correction 12 additions (`npc-ntr.json` at its actual path, `packages/core/src/data/validate.ts`, the NTR data test file), and every E2a path E2b needs again, each with the reason. Flag anything else as an owner decision.
2. **Pins E2b changes.** Search the whole repo (all packages and `tests/e2e`) for every assertion, fixture, golden or literal whose value changes when E2b behaviour runs: every pin of the 30 % familiar-face value (Correction 12), post skills and trait pins (absent NPC gives no post skills; distracted cut), weekly affection and respect loss against existing bond tests, report shape and full-report pins (tier-up, confrontation, gossip and cover lines; the Correction 13 lesson: `npc-intents.test.ts:119` pinned a full report), guard-bot invariants and fixed baselines, `fixtures/p7e-e2-path-diff.ts` and `p7e-e2-main-baseline.json`. Lessons: E1 missed two pins and E2a missed one pin and two routes (C13–C15); list everything now.
3. **No-route proof.** A quiescent save with nobody on the route must still give the E2a oracle's End Week result byte for byte. Say how E2b keeps and proves that (the oracle stays unchanged; no re-capture).
4. **Route sweep (the C15 lesson).** Every command and every v18 load path that reads or writes a field E2b starts using (`planned.absent`, discovered flags, confrontation list and its cap of 5, tier-up state, style inputs), and whether the current validators and recovery already accept what E2b writes. Each uncovered route is an item with file:line; do not widen scope yourself.
5. **Determinism.** The stream and draw position for each new draw (Peek cover 20 %, gossip 25 %, long-contact familiar-face reuse at the same positions, regular class at a post, skip, distracted cut), proof that existing draws do not move, and any needed new salt, number, catalog field or save key (Correction 12 allows new TRIAL catalog values in `npc-ntr.json` with validator rules, no new save key or draw; anything beyond is an owner decision).
6. **Performance.** E2a on TUF measured S1 median 22.674 ms, S12 median 29.208 ms (cap 50 ms). Estimate E2b's added cost for 100 on-route NPCs and say whether the existing `across60` timing case and `measurePinnedMain` cover E2b unchanged. No new per-test timeout.
7. **Line estimate.** Product, tests and fixtures separately. Above about 1,500 lines: propose a split as an owner decision with your recommendation.
8. **Runner config.** Write `<T3>/local-drafts/p7e-e2b/p7e-e2b-run.json` modelled on `carry-over/shared-runner/configs/p7e-e2a/p7e-e2-run.json`: base `d1265edd…`, branch `feat/p7e-e2b-ntr-behaviour`, worktree `<T3>/worktrees/Build-Settlement/p7e-e2b` (not created now), delivery `<T3>/local-drafts/p7e-e2b/delivery/runner`, the item 1 allowlist. Do not run it.
9. **Housekeeping (AGENTS.md §5.7, approved with this brief).** E2a is merged, so the temporary worktree `<T3>/worktrees/Build-Settlement/p7e-e2a-c15-tuf` is no longer needed. Check: `git status --porcelain` empty; `git log origin/main..HEAD` empty; `git merge-base --is-ancestor HEAD origin/main` exit 0; list untracked and ignored files (`git status --ignored --porcelain`), nested repositories and any process using the folder; note its size on disk. Only if everything is clean (ignored files limited to reproducible `node_modules`, `dist`, `test-results`, caches): `git worktree remove <path>` (no `--force`; if it refuses, stop and report) and `git branch -d feat/p7e-e2a-ntr-week` (not `-D`). Report bytes reclaimed. Anything unexpected: keep it and report. Do not touch the other two checkouts. The evidence branch `evidence/p7e-e2a-c15-tuf` stays.

## Output and HOLD

Write to `<T3>/local-drafts/p7e-e2b/` only: `STEP0-HOLD.md` (UTF-8; owner decisions in one numbered section at the top, each with options and your recommendation), `allowlist.json`, `BEFORE-AFTER.md`, `DETERMINISM.md`, `LINE-ESTIMATE.md`, `README.md`, `SHA256SUMS.txt` (LF; every file except itself). Then HOLD once and reply in the T3 thread with model and effort, a short summary, the folder path and the step 9 result. T3 Claude on TUF relays the folder to `docs/codex-handoff` under `carry-over/p7e-e2b-local/`.

Lessons (unchanged): exact assertions only; keep BOM and line endings (TUF is CRLF-prone: check committed blob ids, not working-copy bytes); no blank EOF line; every NPC record gets its own copy before any write (R-038); no `git stash/reset/clean`. Anti-loop: two failed attempts on the same issue is a HOLD.
