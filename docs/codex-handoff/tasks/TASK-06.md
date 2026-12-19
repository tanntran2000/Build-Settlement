# TASK-06 · confirm README v1.4 closes the TASK-04 finding (PR #143)

- Kind: review (independent G4 confirmation, protocol v1.4)
- PR: https://github.com/tanntran2000/Build-Settlement/pull/143, branch `docs/agents-g5-cloud-merge`
- Head: `d08d7735c7b1b878fad6be1a37810e401b728e40`, tree `ceae8d2de7085d68bd2d4ff12efc6fec8ee870ef` (unchanged since TASK-04)
- Base: `main` `e762c9d0`
- Also in scope: `docs/codex-handoff/README.md` v1.4 (the commit that adds this task)
- Time budget: 15 min
- Output: `docs/codex-handoff/reports/TASK-06.md`

Owner decision (Tân, 2026-12-19, verbatim, relayed at dde1fb30): "Ok chọn phương án 2 nhé, bạn báo lại cho Claude qua file bàn giao rồi tiếp tục theo dõi và đánh giá sau 3 PR như đã thống nhất."

Option 2 = keep PR #143 as written, add an executor capability check to the mailbox protocol, G5 stays with dot or Tân until a capable executor exists. You do not merge anything; this is a review task.

Checks (text only; no API calls needed):
1. Head and tree unchanged from TASK-04.
2. README v1.4 "Executor capability check" closes TASK-04 P2 as you worded it: before any merge task, the executor's ability to read PR metadata, checks, compare and Actions and to enforce the approved `sha` is verified; otherwise HOLD before any change and route G5 to dot or Tân.
3. With v1.4, `AGENTS.md:62` at the head and the README do not contradict each other, and no G5 requirement is weakened.
4. Quotes verbatim, valid UTF-8.

Findings P1/P2/P3 with `file:line`. Last line `VERDICT: PASS` or `VERDICT: FAIL`.
