# Orchestrator release: P7-DESC D1b (state, wider looks, ruleset 19 and upgrade), snapshot to push in one turn, TUF Builder

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, in the SAME thread "P7-DESC D1 Step 0". Read this whole file before running anything. `<T3>` = your `.t3` folder on TUF, W = the worktree.

D1a is merged: PR #152 → `main` `118ab4ff6ac91b7fc6c10ddea3069debed41632e` (merge tree = your tested tree `20de3b76`). `main` CI was still running when this was written; if it ends red, the Orchestrator stops you. Thank you.

Owner (Tân), 2026-12-22, verbatim: "Duyệt cả 4 theo A" (Correction 1 of the plan at `17de581a` on `docs/p7-npc-design`), and the standing approval: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy".

## Scope

Tasks D1.2 and D1.3 together, as one PR. **No rule of play changes.** The only visible change: newly generated NPCs have more varied looks. No weekly wear, harassment, command, clothing effect, price change or screen.

Binding:
- plan Decisions 1 and 2, Tasks D1.2 and D1.3, Review Focus 4, Correction 1;
- your Step 0 packet (`8643cb3b`): `CONTRACTS.md` (Task D1.2, Task D1.3, validator entry points), `TEST-PLAN.md` (D201–D208, D301–D310, the snapshot and the golden evidence), `BEFORE-AFTER.md`.

**Differences from your packet** (they win):
1. `appearance.outfit` stays `["role_default"]`. D207 asserts that no generated NPC has another outfit.
2. `packages/core/src/character/__tests__/session.test.ts` is on the allowlist. Line 194 pins the generated look of Idrel Emberloom. Replace only the look words with the new generated ones; name, age, job, region and "steady learner" stay.
3. The perfume, `careWeek` and `surgeryWeek` bounds are approved as you wrote them. `meanWear` keeps fractions.

## Allowlist (91 paths)

`carry-over/p7desc-d1b-local/allowlist.json` in this commit. A path outside it is a HOLD.

`cloud-trial-failing-files.txt` in the same folder is a cross-check. In a trial on `2d9baa37` I changed only the look lists, the ruleset id and the two new keys, and ran every unit test. Those 45 files failed. All are on the allowlist, except two that fail only through a fixture or helper that is (`catalog-golden.test.ts`, `npc-ntr-week.test.ts`); do not edit these two. The trial ran no e2e.

## Steps

1. **Fetch and pin.** `origin/main` must be `118ab4ff6ac91b7fc6c10ddea3069debed41632e`; if it moved, use the new tip and say so. W clean, then `git switch -c feat/p7desc-d1b-condition-state origin/main`. Keep the old branches; delete nothing. Runner config `<T3>/local-drafts/p7desc-d1/p7desc-d1b-run.json`: that base, that branch, delivery `<T3>/local-drafts/p7desc-d1/delivery-d1b/runner` (new and empty), the allowlist.
2. **Snapshot first.** Capture the generator snapshot (700 rows plus the 4 sample keys) with `run:` while every product file still equals the base, as in your `TEST-PLAN.md`. The manifest records the source commit, tree, blob ids, row order, byte count and SHA-256. After this the snapshot never changes. Also make the occupied v18 fixtures of D302, D304 and D305 from the base code, before any product edit.
3. **RED.** Write D201–D208 and D301–D310, and update the released pins. Exact assertions only. RED may fail to compile only for the missing modules and exports of this PR.
   - Run the new suites and the changed pins with `red:`. Each new case fails because its feature is missing. Save `RED.patch` and the output.
   - Do not HOLD when RED fails for that reason. An unexpected pass, a broken fixture precondition, or a pin not in your `BEFORE-AFTER.md` is a HOLD.
4. **GREEN.** Implement. Points I will check first:
   - `upgrade-v17.ts` still produces exact v18 data (literal id, 13-key `ntr`, no `condition`) before it chains.
   - Owned NPCs get `freshCondition()` in the upgrade; only new acquisitions use `conditionFromBody`. Owned looks never change.
   - A refused load leaves the input text and the stored rows unchanged.
   - `isNpcCondition` never throws and never runs a getter. Learn from TASK-21: check own keys before every read.
   - Generated values other than looks are identical, including `value`, wage, rivals and lot prices.
   - After GREEN no RED assertion changes. A wrong assertion is a HOLD.
5. **Fixtures.** Generate `society-v19/` and refresh `catalog-golden.json` once, with the path-diff script and report. The diff holds only the approved paths. Old fixtures, `p7e-e2-main-baseline.json` and the v16 and v17 generator oracles stay byte-identical.
6. **Commits**, each compiling and green on its own if you make more than one: `feat(core): npc condition state and wider looks`, `feat: ruleset 19 with npc condition upgrade`. One commit with the second message is fine when they cannot be separated.
7. **At the committed head:** `R gates:d1b-gates`, `R smoke:d1b-smoke` (full `CI=1` smoke), `R run:d1b-size -- npx playwright test tests/e2e/first-download.spec.ts --reporter=json`. D1a measured 211,874 B; the cap is 250,000 B. Report the byte size of the 100-NPC record from D306.
8. **Push** with `R push:d1b-push d1b-gates d1b-smoke` to the new remote branch `feat/p7desc-d1b-condition-state`. Never force. Open no PR.
9. **Report** in `delivery-d1b/`: `REPORT.md` (head, tree, base, totals, first-download bytes, D306 bytes, non-fixture line count, remote ref, model and effort), `RED.patch`, `FINAL.patch`, the path-diff report, `README.md`, `SHA256SUMS.txt`. T3 Claude on TUF relays it under `carry-over/p7desc-d1b-local/`, add/overwrite only, without trace.zip files.

If the change without fixtures passes about 1,800 lines, finish, and say so in the report.

Unchanged rules: shared runner only; no `git stash`, `reset` or `clean`; no sed, native text pipes or inline `node -e`/`python -c` in PowerShell; no new timeouts; keep BOM and line endings; no blank line at the end of a file; do not add checks this release does not list. Anti-loop: two failed attempts on one issue is a HOLD.
