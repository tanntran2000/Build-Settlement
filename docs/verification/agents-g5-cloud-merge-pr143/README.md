# AGENTS.md G5 amendment — PR #143 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/143 (`docs/agents-g5-cloud-merge` → `main`)
- **Tested head:** `d08d7735c7b1b878fad6be1a37810e401b728e40`
- **Tested tree:** `ceae8d2de7085d68bd2d4ff12efc6fec8ee870ef`
- **Base:** main `e762c9d0ca3025347f17b38caba02ae9addec0d8`
- **Tester:** Claude (Orchestrator + Tester, cloud), auxiliary worktree detached at the head, clean before and after
- **Author:** Claude (Orchestrator), on the owner's request; docs-only, `AGENTS.md` only
- **Date:** 2026-12-18

## Results at the tested head

| Check | Result | Source |
|---|---|---|
| 1. `git diff --check origin/main...HEAD` | exit 0 | `gates-1-7-d08d773.txt` |
| 2. `npm run lint` | exit 0 | same |
| 3. `npm run typecheck` | exit 0 | same |
| 4. `npm run check:architecture` | exit 0 | same |
| 5. `npm run test:architecture` | exit 0, 154 / 154 | same |
| 6. `npm test` | exit 0, 4,418 / 4,418 tests, 207 files | same |
| 7. `npm run build` | exit 0 | same |
| Full `CI=1 npm run test:smoke` | local **N/A** (docs-only PR, §6.2); required CI at the same head: **554 passed** (33.2 min) | `ci-quality-gate-50343313935-smoke.txt` |
| Required CI (Quality Gate CI) | success, run 50343313935 | GitHub Actions |
| claude-review check | success, run 50343314002 | GitHub Actions |
| Scope | `AGENTS.md` only | `git diff --stat e762c9d0 d08d7735` |

Tester log UTC window: 2026-12-18T16:54:42Z → 16:56:31Z. No re-run.

## Test-run history

- Head `ce8ac0fa` (round 1): gates 1–7 exit 0 (`gates-1-7-ce8ac0f.txt`); CI run 50320383489 smoke 554/554 (`ci-quality-gate-50320383489-smoke.txt`). Review TASK-03 FAIL, so the head changed.
- Head `d08d7735` (round 2, TASK-03 fixes, `AGENTS.md:62` only): gates 1–7 exit 0, first attempt; CI smoke 554/554.

## Independent review

| Round | Head | Report | Verdict |
|---|---|---|---|
| Codex Cloud TASK-03 | `ce8ac0fa` | `docs/codex-handoff/reports/TASK-03.md` at `b807ef17` | **FAIL** — P2 conflict with mailbox protocol v1.2 (no merge allowed), G6 writer unassigned; P3 head check not enforced server-side. Both confirmed (`reviews/TASK-03.md` at `64527be1`) and fixed at `d08d7735`; protocol v1.3 adds a gated `merge` kind. |
| Codex Cloud TASK-04 | `d08d7735` | `docs/codex-handoff/reports/TASK-04.md` at `016c7d72`; Claude review `reviews/TASK-04.md` at `de8e1c1e` | **FAIL** — TASK-03 fixes confirmed; new P2: Codex Cloud has no GitHub API, so it cannot run a merge. §4 HOLD; Tân chose option 2 (keep PR as written, executor capability check in mailbox protocol v1.4 at `dfed3002`, G5 with dot or Tân). FAIL stays on record. |
| Codex Cloud TASK-06 | `d08d7735` | `docs/codex-handoff/reports/TASK-06.md` at `79f581dc` (task at `dfed3002`); Claude review `reviews/TASK-06.md` at `0b9ad0eb` | **VERDICT: PASS** — TASK-04 P2 closed by the v1.4 executor capability check; 0 findings |

## Owner decision (Tân, 2026-12-19, verbatim)

- "Ok chọn phương án 2 nhé, bạn báo lại cho Claude qua file bàn giao rồi tiếp tục theo dõi và đánh giá sau 3 PR như đã thống nhất." (relayed by Codex at `dde1fb30` on `docs/codex-handoff`; option 2 of `reviews/TASK-04.md`). Not a merge approval.

## Owner decisions (Tân, 2026-12-18, verbatim)

- "Sau đó khi đã đạt thì kêu Codex clound merg và theo dõi CI và báo với bạn khi hoàn thành bằng việc bàn giao"
- "Sửa AGENTS cho Cloud"
- "bỏ astra ở T3 đi cho thay vào đó giao trực tiếp trên cloud"

## Merge

Under the G5 rule in force before this PR, only dot or Tân may merge PR #143.
