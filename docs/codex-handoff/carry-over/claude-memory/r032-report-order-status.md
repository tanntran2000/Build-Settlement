---
name: r032-report-order-status
description: R-032 report-phase Order forecast fix — COMPLETE 2026-12-06 (#123 merge 0917508); history and lessons
metadata:
  type: project
---
R-032 (risk register): report phase showed Security target 10 with Curfew, End Week uses 20. Cause: report phase skipped the Planning dry run (every save has a Mansion). Fix B' (Tân "B"): project NEXT_WEEK on structuredClone in planningOrderCity. WP 8cbf8fd on docs/r032 (G1 "Duyệt G1"), dry run docs/verification/r032-dryrun/.

- 2026-12-06 Builder (Sol 6.1 xhigh, mcp:795a148e) HOLD 1 (runner called without phase), Tân "Duyệt chạy lại"; rerun clean: 20 phases exit 0, RED 10 vs 20, unit 3,720, smoke 473; head c33984b, tree 67c76db, pushed fix/r032-report-order-forecast. Local delivery C:/Users/Admin/.t3/local-drafts/r032/delivery/.
- PR #123 opened by Claude; Astra r1 started (brief local-drafts/r032/astra-brief-round1.md). Claude Tester for R-032 runs after the #122 Tester (one machine). Then evidence docs/verification/r032-pr123/ on docs/r032, refresh PR body, G5 to dot; G6 adds tracker entry + risk register R-032 → closed (branch docs/playtest-risk-register).

Related: [[ci-audit-cross-spawn-hold]] (Dependabot #122 runs first), [[wp-dry-run-and-shared-runner]].
- 2026-12-06 Astra r1 PASS (mcp:fea57909, 3 P3). Claude Tester at c33984b: gates exit 0, unit 3,720, smoke 473 (38.7 min), 0 power events. PR CI green (quality-gate 47552604366, claude-review 47552604406). Evidence 9d43eca on docs/r032 (48/48), PR body refreshed. G5 not yet sent: #122 G5 is first (Tân's order) and main protection is strict, so after #122 merges #123 needs a branch update + re-test (owner decision asked).
- 2026-12-06 Tân "Duyệt test lại": after #122 merges, merge main into fix/r032-report-order-forecast, re-run Claude Tester + CI at the new head, refresh evidence (owner-decision-retest.md in local-drafts/r032), then G5.
- #123 re-test must use claude-tester-shared/run-gates-ci-utc.sh and commit compare-bundles.mjs/runner scripts into its evidence (Astra #122 r2 lesson).
- 2026-12-06 #123 branch updated (gh pr update-branch) → head 9cb99e2 (parents c33984b + main 8d01c9e, tree ca0fb67). Claude Tester re-run (tester-run-9cb99e2.sh, UTC runner) + PR CI 47609298402 running.
- 2026-12-06 #123 re-test at 9cb99e2 PASS (gates exit 0, 3,720 unit, smoke 473 40.6 min, 0 power), PR CI 47609298402/47609298468 green; evidence bbdf499 (58/58) on docs/r032; body refreshed (Astra pending); Astra r2 started (brief local-drafts/r032/astra-brief-round2.md).
- 2026-12-06 #123 Astra r2 FAIL (mcp:098cdb0e): top SHA256SUMS omitted builder/delivery/SHA256SUMS.txt (find ! -name excluded nested manifests) → HOLD 2 "Duyệt sửa manifest"; evidence 5f3e349 (63/63, path sets equal), body refreshed; Astra r3 started. Lesson: build manifests with `find . -type f ! -path ./SHA256SUMS.txt` and check path-set equality.
- 2026-12-06 #123 Astra r3 PASS (mcp:3ba8fa47); evidence 4403969 (66/66, path sets equal), body pinned; G5 sent to dot at 9cb99e2; watcher b0dpgw4on. After merge: main CI, G6 (docs/codex-orchestrator-handoff parent 30d598d), risk register R-032 closed (docs/playtest-risk-register).
- 2026-12-06 R-032 COMPLETE: #123 merged by tanntran2000 06:14:38Z, merge 0917508 (tree ca0fb67 = tested 9cb99e2); main CI 47616931949 green (audit pass, 3,720 unit, 473 smoke); G6 1430a0a on docs/codex-orchestrator-handoff; risk register R-032 → fixed 10f89c0 on docs/playtest-risk-register. Open: R-033 row still "open" in the register though R-033 is complete; Dependabot #121.
