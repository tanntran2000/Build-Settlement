# R-033 P3 PR #118 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/118 — `test(e2e): tighten first-download log and chunk checks (R-033 P3)`. 1 file, `tests/e2e/first-download.spec.ts`, +4/−3.
- **Tested head:** `edb9af6a19a9d19f699362f6964be3a6b6d8f7a7`, tree `0badc84fc430d7e42a464786d0675fe454a572db`, branch `test/r033-p3-precision`.
- **Base:** `main` `c3c8b1c3f2ef0e31e8bb09de2076f154cc4067a2` (R-033 #117 merged).
- **WP:** `docs/superpowers/plans/2026-12-05-r033-p3-test-precision.md` on `docs/r033-p3` at `9c1f1a7b9927ede64ec5045ce6c101e72b602b50` (copy `binding-wp-9c1f1a7.md`). Claude's mutant dry-run: `docs/verification/r033-p3-dryrun/` on the same branch. Owner decisions, verbatim: `owner-approval-record.md`.
- **Tester:** Claude (Orchestrator/Tester), 2026-12-05. **Builder:** Codex Sol 6.1 xhigh (T3 `mcp:f7cd82ca-994d-49c1-b020-e4316a3303cc`). **Reviewer:** Astra 6.2 high (round 1 `mcp:78f1cc06-67d1-4f50-8cf4-663f005253b3`).

## Results at `edb9af6`

| Check | Who | Result |
|---|---|---|
| Gate 1 `git diff --check origin/main...HEAD` | Claude | exit 0 |
| Gate 2 `npm run lint` | Claude | exit 0 |
| Gate 3 `npm run typecheck` | Claude | exit 0 |
| Gate 4 `npm run check:architecture` | Claude | exit 0 |
| Gate 5 `npm run test:architecture` | Claude | exit 0 |
| Gate 6 `npm test` | Claude | exit 0, 3,719/3,719 tests |
| Gate 7 `npm run build` | Claude | exit 0 |
| `CI=1 npm run test:smoke` | Claude | exit 0, 473/473, 39.9 min |
| Host sleep check | Claude | 0 Kernel-Power / Power-Troubleshooter events in 06:40Z–08:53Z |
| Mutant dry-run (failure recorded 10 times) | Claude | old spec passes (the gap), new spec fails on `Occurrences: 10 ·`; real code 4/4 |
| Spec copy, build, typecheck, lint, first-download e2e 4/4, commit, gates 1–7 (3,719 unit, 154 architecture), smoke 473/473, push | Builder | all exit 0; blob SHA-256 `f63e8d67…` = WP; remote equals `edb9af6` |
| Independent review | Astra | **round 1 PASS, 0 findings** (`review/astra-round1.md`, SHA-256 `ab997605fc2be473b1382ca2c2586c4645f3836e75c6c7502d727ab811c705a2`) |
| PR CI | GitHub | quality-gate run 47497121299 pass; claude-review run 47497121425 pass |

Claude run times (UTC, 2026-12-05): quiet check 07:59:33Z (round 3 quiet, mean 5.6 %); gates 08:13:03Z; quiet check (mean 3.8 %); smoke 08:13:37Z–08:53:40Z. Astra round 1 (read-only git objects) ran from 08:00Z alongside. The worktree was clean at the tested head before and after each phase (runner checks in the logs).

The owner held the work after the Builder run (07:44Z) to update T3, Codex and Claude; on resume Claude checked that the T3 default model was still Sol 6.1 xhigh priority and that the worktree was clean at `edb9af6`.

## Layout
- `claude-tester/final-edb9af6/` — quiet records, gate 1–7 log, smoke log, tested head, runner config, sleep check.
- `builder/` — the Builder's delivery folder (runner logs, own README, `runner-exits.json`, SHA256SUMS) and Claude's release brief.
- `review/` — Astra brief and verdict, round 1.
- `SHA256SUMS.txt` — every file in this folder except itself.
