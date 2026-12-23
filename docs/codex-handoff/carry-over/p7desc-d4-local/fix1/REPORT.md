# P7-DESC D4 fix-1 — pushed

PR: https://github.com/tanntran2000/Build-Settlement/pull/158
Head: ab648d3953e1cbbcf6b997746324ae85041751c6
Tree: 9b4c46b38304236a1f3019ef24b2f31ea28650c5
Fix-1 base/parent: 1178bfef180ea08cff769d62b10ebd4f2aca35d5
Original D4 PR base: 238da0e74dd0e2854265969c37d5a853b8b60cd7
Branch and remote ref: refs/heads/feat/p7desc-d4
Remote head confirmed: ab648d3953e1cbbcf6b997746324ae85041751c6
Delivery: C:/Users/ADMIN/.t3/local-drafts/p7desc-d4/fix1
Model: gpt-6.1-sol; effort: xhigh
UTC: 2026-12-23T04:27:17.963Z

The owner changed the Hospital rule after TASK-32 PASS at 1178bfef. Surgery now shares currently stocked Herbs in town order; a Hospital left without its full level requirement refuses with NO_HERBS. Buying still checks shops independently, and Planning spends/reserves no Herbs. No UI, End Week, schema, ruleset, dependency or other source file changes.

RED: exact supplied tree 7d0de2753f77c6574da3e2a74e8e6b7d588fde48; targeted npc-care-command.test.ts 6 failed / 32 passed / 38 total, test exit 1 and RED runner exit 0. Failures are exactly D4_B03 out of Herbs and five deficient-stock D4_S08 cases; both enough-for-two cases passed already. No build at RED. GREEN: 38/38, exit 0. Final Git tree matches the supplied 9b4c46b38304236a1f3019ef24b2f31ea28650c5 exactly; no deviations from either patch.

Second D4 commit, parent 1178bfef, no amend: feat(simulation): share the Herbs between Hospitals for surgery. Gates 1–7 ran in order at this committed head and all exit 0: diff --check origin/main...HEAD; lint; typecheck; check:architecture; test:architecture; full unit 5363/5363 in 228 files; build. GATES.txt and runner/ preserve full commands, outputs, exit codes and UTC times. A regular push followed immediately; remote ref was read back and PR #158 linked in T3. No force, new PR, approval or merge.

After push, first-download size is 219857 B gzip, cap 250000, delta 43 B from D4 head 1178bfef, exit 0. first-download.json and production-index.html preserve the inclusion list, sizes and raw artifact using the existing first-download test method.

Local full smoke and End Week timing are deliberately not run for fix-1: the binding release says 'No full smoke and no End Week timing on TUF for fix-1' because End Week/UI do not change; the cloud Tester and required CI run exact-head smoke. Earlier D4 smoke/timing results are not claimed as measurements at this new head.

| Correction 6 requirement | Evidence |
|---|---|
| Hospitals share current Herbs in town order, 1000 milli/level | D4_S08 seven hand-specified rows: 999/1000/1999/2000 at first level 1, and 2000/2999/3000 at first level 2; source greedy filter uses town order and a local remainder. |
| Unsupplied Hospital returns NO_HERBS, exact message, nothing spent | D4_B03 out of Herbs; D4_S08 failed helper checks exact message and byte-identical original session; repeated refusal after capacity fill still NO_HERBS. |
| Capacity is one patient per supplied Hospital | D4_S08 fills every supplied slot then expects HOSPITAL_FULL; updated exact message is in the reviewed product patch. |
| Week report names same unsupplied Hospitals | All seven D4_S08 rows execute real End Week and compare hospitalsIdle with literal expected allocation. D5 rendering remains outside this fix. |
| Buying unchanged; no planning reservation or Herbs debit | Existing D4_B01/B02/B03 buying tests remain green; reviewed BUY_CARE predicate remains independent; all D4_S08 rows assert unchanged Herbs and exact successful-operation Money debit. |

Fresh-context independent review: PASS, no Critical/Important findings, see REVIEW.md. Deferred minor: no explicit first-level-2/second-level-1 pass-over test at 1000–1999 Herbs; source handles it correctly. Keep the owner-pinned tree. Future risk: a later refactor could regress that edge without these seven rows detecting it.

Rulings and costs: use the existing assigned worktree and this delivery/shared runner instead of skill workspace/cleanup shell scripts (cost: skill-specific shell bookkeeping is not used); independent whole-PR review stays with the established Cloud role, with a fresh scoped fix-1 review completed here (cost: no duplicate review of original TASK-32 code); unchanged Gold/tax and Herb Garden forecast remain out of scope under the current-stock Herbs rule (cost: full future-stock forecasting would require another owner decision); D5 owns refusal rendering (cost: no new inline surgery-button explanation here); unrelated original D4 remains covered by TASK-32 and whole-PR review (cost: no re-audit of unrelated original behavior).

Repairs used in fix-1: 0 fixture and 0 evidence/packaging. Original D4 fixture allowance remains consumed. No assertion, expected value, rule, limit or timeout altered beyond the owner's supplied test patch. Source verification uses Git trees/commits only; no raw worktree hashes or line-ending rewrite. No script-policy bypass.

Environment retained: C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b on feat/p7desc-d4, reused as required; all existing branches/worktrees and earlier delivery/HOLD packets retained. No reset, stash, clean or deletion; storage reclaimed 0 B. Every packet file is under 5 MB, with no trace.zip or email addresses; SHA256SUMS.txt is read back against delivery files as written.

Next action: relay this packet to the Orchestrator for cloud exact-head smoke and review.