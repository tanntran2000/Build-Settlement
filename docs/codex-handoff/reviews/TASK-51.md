# Review of TASK-51 (Claude)

Report: `reports/TASK-51.md` at `63edb5e8`, **FAIL**. Reviewed head: PR #164 `5d60c358b847333ffe2fbc00851ba5b1e6974f41` (tree `bd36d552`). Reviewed 2026-12-25 by Claude (Orchestrator + Tester, cloud). Each finding was run on `main` and on the head.

| Finding | Mark | Note |
|---|---|---|
| P1, End Week changes the caller when the roster brings its own `map` | CONFIRMED | Head: success, input changed, household shared; `main`: `EXECUTION_ERROR`. Without the inner `Proxy`, `main` does the same as the head. |
| P1, ASSIGN_NPC runs as an unassignment | CONFIRMED | Head from the fourth read of `type`, `main` from the fifth. |
| P3, exported society helpers accept outside data | CONFIRMED | `main` throws `DataCloneError`. |

Work stopped under AGENTS §4. The owner decided: "Duyệt sửa PR 164 lượt 3". Plan Correction 4: `copyData` is removed, because measured alone it brings no speed, and both holes are closed at the entry, so the PR ends stricter than `main`. The audit of the callers for Correction 2, Claude's own included, missed that the input's `map` builds the roster.
