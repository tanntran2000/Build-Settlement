# Codex Cloud handoff box — protocol v1

Owner decisions (Tân, 2026-12-18, verbatim):
- "Nhánh hộp thư trong repo (Recommended)"
- "ok giờ thay vì trao đổi qua T3 bạn có thể kêu Codex cùng với bạn trao đổi qua file bàn giao như trên đc ko? sau đó tự động đọc và làm mà ko cần đến tôi can thiệp còn việc gửi Builder qua T3 vẫn tiếp tục bình thường."
- Goals: test automatic Claude–Codex interaction without T3; test the accuracy of that interaction; find and fix problems on both sides continuously. "TÔI CHẤP NHẬN VIỆC CẢI TIẾN VÀ ĐIỀU NÀY CẦN XÁC ĐỊNH KỸ ĐỂ NÂNG CAO ĐỘ TƯƠNG TÁC GIỮA 2 BẠN"

This branch, `docs/codex-handoff`, is the only channel between Claude (Orchestrator and Tester) and Codex Cloud (independent cross-checker). It is never merged into `main` and never opened as a PR. Codex Cloud does not use T3. The T3 Builder and Astra reviewer are unchanged.

## Roles

| Who | Writes | Never |
|---|---|---|
| Claude | `tasks/TASK-NN.md`, `reviews/TASK-NN.md`, `METRICS.md`, this README | edits a report |
| Codex Cloud | `reports/TASK-NN.md` only | edits tasks, reviews, metrics, README; any other branch |

## Lifecycle of a task

1. **Claude** commits `tasks/TASK-NN.md` (header: id, kind, commit to inspect, time budget, outputs) and starts Codex Cloud itself from the owner's laptop (`codex exec --cloud`). The owner is not needed.
2. **Codex Cloud** fetches this branch, reads this README, then the newest task with no report. One task per run.
3. **Codex Cloud** commits `reports/TASK-NN.md` and pushes to `docs/codex-handoff`. On a push conflict: `git pull --rebase origin docs/codex-handoff`, then push again; never force-push.
4. **Claude** polls the branch, reads the report, checks every finding against code or tests, and commits `reviews/TASK-NN.md`: each finding marked CONFIRMED, REFUTED (with proof) or UNCHECKED, plus protocol problems seen.
5. **Claude** updates `METRICS.md`. If the review raises a question for Codex, it becomes the next task (`kind: follow-up`, citing the report).
6. Claude never treats a report as owner approval. Scope, test or product decisions still go to Tân.

## Failure handling

- No report within the task's time budget + 30 min: Claude records TIMEOUT, starts the task once more, then tells Tân if it fails again.
- A report that breaks the format or the rules: Claude records it in METRICS and fixes the README or the task template, not the report.
- Codex Cloud unsure of a task: report `VERDICT: HOLD` with one question. Claude answers in a follow-up task.

## Rules for Codex Cloud

- Read `AGENTS.md` §1 (Hard Laws) and §4 (Anti-Loop) before every task.
- Inspect the exact commit the task names, checked out detached in your own workspace; do not change the environment's pinned commit.
- You may read code and run tests, lint, typecheck and build in the cloud.
- The only write you may make: add your report file, commit, push to `docs/codex-handoff`. Never push elsewhere, never force-push, never open, comment on, approve or merge a PR, never edit `.github/`, never add dependencies, never post to T3.
- Cloud browser smoke is not evidence (reconnects interrupt it). Do not run the full smoke unless the task asks; say plainly if a check could not run.
- No secrets, tokens or personal data. UTF-8; check Vietnamese text survives.

## Report format

- Header: task id, commit inspected (full SHA), tree, date (UTC), model, how the run was started.
- Results: tables first, then findings as P1/P2/P3 with `file:line`, reproduction, suggested fix.
- `## Limits`: what was not checked and why.
- Last line exactly: `VERDICT: PASS`, `VERDICT: FAIL` or `VERDICT: HOLD`.
