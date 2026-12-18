# Codex Cloud handoff box

Owner decision (Tân, 2026-12-18, verbatim): "Nhánh hộp thư trong repo (Recommended)".

This branch, `docs/codex-handoff`, is a mailbox between Claude (Orchestrator and Tester) and Codex Cloud (independent cross-checker). It is never merged into `main` and never opened as a PR.

## How a task runs

1. Claude commits a task file: `docs/codex-handoff/tasks/TASK-NN.md`.
2. Tân starts a Codex Cloud task with: "Do the newest open task in branch docs/codex-handoff (docs/codex-handoff/README.md first)."
3. Codex Cloud fetches this branch, reads this README, then the newest task whose report does not exist yet.
4. Codex Cloud commits its report as `docs/codex-handoff/reports/TASK-NN.md` and pushes to `docs/codex-handoff` only.
5. Claude reads the report with `git fetch` and acts on it. Reports are information for Claude, not owner approval.

## Rules for Codex Cloud

- Read `AGENTS.md` §1 (Hard Laws) and §4 (Anti-Loop) before every task.
- Inspect the exact commit the task names. Check it out detached in your own workspace; do not change the environment's pinned commit.
- You may read code and run tests, lint, typecheck and build in the cloud.
- The only write you may make: add your report file, commit, and push to `docs/codex-handoff`. Never push to any other branch, never force-push, never open, comment on, approve or merge a PR, never edit `.github/`, never add dependencies.
- Never edit product code, tests or docs outside `docs/codex-handoff/reports/`.
- Cloud browser smoke is not evidence (it is interrupted by reconnects). Do not run the full smoke unless the task asks; say plainly if a check could not run.
- No secrets, tokens or personal data in reports. All reports are UTF-8; check Vietnamese text survives.
- If a task is unclear, write a report that says HOLD and asks one question; do not guess.

## Report format

- Header: task id, commit inspected (full SHA), tree, date (UTC), model.
- Results: tables first, then findings as P1/P2/P3 with `file:line` and a suggested fix.
- Last line: `VERDICT: PASS`, `VERDICT: FAIL`, or `VERDICT: HOLD`.
