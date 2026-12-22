# Orchestrator brief: P7-DESC D1 (data, state, ruleset 19), Step 0 preflight (read only), TUF Builder

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder (gpt-6.1-sol xhigh fast) on the TUF PC, in a NEW thread named "P7-DESC D1 Step 0". Read this whole file before running anything. `<T3>` = your `.t3` folder on TUF.

This turn is Step 0 only. Do not edit product or test files, create a branch or worktree, install, build, run tests, start servers, commit or push. Write only to the output folder below.

## Context

- P7-E is complete: PR #151 → `main` `2d9baa377966e9c58cd86803076b909b25f4686d`, `main` CI green.
- Next is P7-DESC in five PRs, D1 to D5. **D1 adds data, saved state and the ruleset 18 → 19 upgrade. It changes no rule of play**; only newly generated NPCs look more varied.
- Roles: you build; Claude orchestrates and tests; Codex Cloud reviews at G4; only dot or the owner merges.
- All NPCs are adult women (18+). Text is evocative but never graphic, public text never names other games, and images stay empty frames.

Owner (Tân), 2026-12-22, verbatim:
- "Duyệt khung P7-DESC" (G0);
- "Duyệt spec v0.2" (G1);
- "Duyệt plan, giao D1" (the plan with its 7 differences from the spec, and this work).

## Binding documents (read fully, from git)

- **Plan** `docs/superpowers/plans/2026-12-22-p7desc-body-outfits.md` on `origin/docs/p7-npc-design` at `db1086da6a9446aff92db232d40a4dd134e49d1f`: Global Constraints, Review Focus 4, the 7 differences, Decisions 1–5, the D1 allowlist row, Tasks D1.1–D1.3.
- **Spec** `docs/superpowers/specs/2026-12-22-p7desc-body-outfits-design.md` v0.2, same commit: §5, §6, §7.3, §12 (generator lists) and §14. Where spec and plan differ, the plan wins.
- **Your P7-E E1 work**, for the pattern of the 17 → 18 upgrade: `upgrade-v17.ts`, `upgrade-v17.test.ts`, `fixtures/society-v18`.
- **`AGENTS.md`:** Hard Laws, §4, §5, §6.

## Read-only rules

- Use the existing TUF main clone. `git fetch origin main docs/p7-npc-design docs/codex-handoff` is fine.
- Check that `git rev-parse origin/main` = `2d9baa377966e9c58cd86803076b909b25f4686d`. If it moved, use the new tip and say so.
- Read with `git show origin/main:<file>` and `git grep -n ... origin/main -- <paths>`.
- No sed, native text pipes or inline `python -c` in PowerShell.

## Step 0 items

For each item give file:line, the current text pinned from `origin/main`, and before → after.

1. **Allowlist.** The exact D1 path list, starting from the plan's D1 row. Add every other path D1 truly needs, with its reason, and flag it as an owner decision.
2. **Contracts.** The final TypeScript for Decision 2, `NpcConditionCatalog`, and every exported signature of Tasks D1.1–D1.3. Say where each validator is called, for both saved sessions and rebuilt database records.
3. **Pins D1 changes.** Search all packages, `tests/e2e` and scripts for every assertion, fixture, golden, hash or literal whose value changes:
   - `WorldNpc` and `NpcNtr` key lists, and test helpers that build an NPC or `emptyNtr()` by hand;
   - `tile-society-18` literals, `V17_RULESET` load lists, and the "current ruleset" checks in persistence and UI loaders;
   - v14–v17 upgrade tests and their path diffs;
   - generator pins, appearance pins, snapshots and hashes that contain generated NPCs;
   - `catalog-golden.json`, `p7e-e2-main-baseline.json`, replay checkpoints, society fixtures and their manifests;
   - e2e pages that show an NPC's skin, hair or build.

   E1 missed two pins, E2a missed one pin and two routes. List everything now.
4. **Frozen v18 shape.** Show how `upgrade-v17.ts` keeps producing exact v18 data (literal ruleset, `ntr` without `strayed`, no `condition`) and then chains through `upgradeV18*`, and which validator each step can still use now that the live validators expect v19.
5. **Generator proof.** List every draw of `generateNpc` in order and prove that longer appearance lists change no draw count and no other field. Name every place that generates an NPC again from the seed (stock, auction lot, rivals, replay proof), and say what happens to a v18 save opened with an unfinished auction lot or stock.
6. **Size.** The current byte size of the 100-NPC full-record test (from its existing evidence or a calculation, not a run), and the estimated size with `condition`, five marks and perfume. Above 1,000,000 bytes is an owner decision.
7. **Test plan.** Map each RED bullet of Tasks D1.1–D1.3 to a named test and file, with its fixture and expected value. Say how the "`main` snapshot" for the 50-seed generator test is produced and stored without running product code from D1.
8. **Line estimate.** Product, tests and fixtures separately. Above about 1,500 lines without fixtures, propose a split at a task boundary with your recommendation.
9. **Runner config and environment.** Write `p7desc-d1-run.json` modelled on your E4b config: base `2d9baa37…`, branch `feat/p7desc-d1`, delivery `<T3>/local-drafts/p7desc-d1/delivery/runner`, the item 1 allowlist. Do not run it. AGENTS §5 allows one auxiliary worktree, and `p7e-e4b` still exists: report its `git status --porcelain`, whether its HEAD is an ancestor of `origin/main`, and whether the runner can reuse that folder with a new branch from `origin/main`. **Do not remove or change it**; the owner has not approved that.

## Output and HOLD

Write to `<T3>/local-drafts/p7desc-d1/` only, UTF-8:
- `STEP0-HOLD.md`: owner decisions first, numbered, each with options and your recommendation, then the item answers;
- `allowlist.json`, `BEFORE-AFTER.md`, `CONTRACTS.md`, `TEST-PLAN.md`, `LINE-ESTIMATE.md`, `p7desc-d1-run.json`, `README.md`, `SHA256SUMS.txt`.

Then HOLD once. Reply in the T3 thread with model and effort, a short summary, the folder path and the owner decisions. T3 Claude on TUF relays the folder to `docs/codex-handoff` under `carry-over/p7desc-d1-local/`, add/overwrite only.

Lessons, unchanged: exact assertions only; check fixture preconditions; keep BOM and line endings and compare committed blob ids; no blank line at the end of a file; no `git stash`, `reset` or `clean`; anti-loop: two failed attempts on one issue is a HOLD.
