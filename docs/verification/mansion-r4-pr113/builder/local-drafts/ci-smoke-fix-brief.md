Mansion R4 PR #113 required CI smoke failure brief (Claude, Orchestrator). One test line.

Owner (Tân), verbatim: "Tải artifact trước", then "Duyệt sửa 1 dòng".

Binding plan is now correction 37: C:/Users/Admin/.t3/local-drafts/mansion-r4/binding-plan-7ac90cf.md
- SHA-256 ce63b7ce882b3160d52f220f4f12b8385ff2d41cc3cf47909cea327c99956d48
- = docs/superpowers/plans/2026-11-28-mansion-rooms.md at 7ac90cf on docs/mansion-design.
- Read "### Correction 37 (R4 PR #113 required CI smoke failure, 2026-12-01)"; it is binding.

What failed: PR #113 required quality-gate run 46563989393 at 0163ec5: smoke 467/469. tests/e2e/mansion-furniture.spec.ts:14 at 1280 and 1600 timed out at line 56 because Continue stayed disabled after reload. The CI artifact (orchestrator copy under D:/QI Technology/Temp/claude/22ffac96722a05a9/e7d04773-dfa7-4a71-9bc5-09bb6a13d94b/scratchpad/r4-ci-artifact/) shows "No local checkpoint" after the reload, and the trace starts the reload 2.7 ms after the Save locally click returns; saveLocally (packages/ui/src/TileManagement.svelte:229–236) is asynchronous. The test raced the save.

Start: head 0163ec5840a641beeeb32b4529195204845ef83f (tree d3e9f1227903a0c7cae97446b29e41203930aebc), branch feat/mansion-furniture, this worktree. Confirm HEAD, tree and a clean status first.

Do:
1. Insert exactly this line between line 55 (the Save locally click) and line 56 (page.reload()) of tests/e2e/mansion-furniture.spec.ts, matching the indentation of the surrounding lines:
   await expect(page.getByRole('region', { name: 'Planning checkpoints', exact: true }).getByRole('status')).toHaveText('Saved in this browser.');
   Nothing else changes (no product, timeout, retry or other test change).
2. Run that spec alone at both widths (`CI=1 npx playwright test tests/e2e/mansion-furniture.spec.ts` or the project's equivalent) and record it.
3. Commit: `test(mansion): wait for the local save before reload`.
4. Quiet-machine record, gates 1–7 in order at the new exact head, full `CI=1 npm run test:smoke`. Bundle is unchanged (test-only); state that from the build output. No perf re-run.
5. Evidence in C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/ci-fix/ (README quoting correction 37 verbatim, the one-line diff, logs as .txt, LF SHA256SUMS.txt).
6. Regular push of feat/mansion-furniture (fast-forward from 0163ec5; no force). Do not touch the PR.

Any setup, gate or smoke failure is a HOLD with the output; no further attempt. A queued message never overrides a HOLD.

Reply with head, tree, the single-spec result, gate exits, unit and smoke totals, the push result and the evidence path.
