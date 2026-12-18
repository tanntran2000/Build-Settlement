---
name: cloud-orchestrator-setup
description: "Tân 2026-12-18 \"Giữ Claude cloud\" — Orchestrator + Tester stays a Claude Code cloud session; Builder T3 on TUF; relay through Admin-PC Claude or Tân"
metadata:
  node_type: memory
  type: decision
  modified: 2026-12-18T14:40:00Z
---

Owner Tân, 2026-12-18, verbatim: "Giữ Claude cloud" (asked: orchestrate from Admin-PC as before, or keep the cloud Claude). Earlier the same day: "Để tôi chuyển T3 qua máy TUF để làm mạnh hơn", "Đưa runner lên git", "Cho tạo worktree tạm".

**Setup**
- Orchestrator + Tester: Claude Code cloud session (repo access, gates/unit/build/smoke in the container; Chromium 1243 there vs pinned Playwright 1.65.1 → smoke needs the scratch `executablePath` override; the Builder's TUF smoke is the official one).
- Builder: T3 on TanTran-TUFLaptop (T3 Connect on, local network off, service not installed — T3 must be open). Runner from `carry-over/shared-runner/`; briefs in `carry-over/briefs/`.
- The cloud session cannot reach T3, `codex exec --cloud` or files on either PC. Remote Control folders on both PCs are "not available" to cloud sessions. Owner allowed this session to message his local sessions (trust card, 2026-12-18).
- Dispatch path today: Tân pastes a one-line pointer to a brief on git into the TUF thread and relays results (screenshots). Target path: Tân runs `t3 pair` on TUF once; Admin-PC Claude (session_01MZML9uYb8wPxzg9FcebsB7) links TUF and creates/answers Builder threads on request; Builder turns are written to `carry-over/builder-status/<brief>.md`, which the cloud session polls. Pairing codes travel by session message only, never git.
- Codex Cloud runs: Tân pastes the start sentence into the Codex Cloud chat (or Admin-PC Claude runs `codex exec --cloud`).

**Known TUF trap:** git there checks out with CRLF (core.autocrlf), which breaks byte-pinned fixtures such as the E2a oracle (`p7e-e2-main-baseline.json`). Fix used in release r2: re-checkout only the pinned file with `git -c core.autocrlf=false checkout -- <file>`.

Related: [[codex-cloud-handoff-box]], [[wp-dry-run-and-shared-runner]], [[classify-work-items]].

**Workflow decision (Tân, 2026-12-18 ~15:00Z), verbatim:** "Tôi cần vẫn theo thông tin cũ là vẫn để Builder trên T3 với model Sol 6.1 extra high fast của codex làm / sau đó bạn là người điều phối khi thấy làm xong thì giao việc lên file bàn giao ngay tại repo để codex cloud làm reviewer / Bên cạnh đó bạn tiếp tục làm Tester để kiểm tra. / Vì bạn ko trực tiếp gửi lệnh cho T3 đc vì Bạn là claude clound nên tôi mới phải tạo 1 tác vụ Claude khác ngay trên máy TUF có tên T3 Claude trên TUF để bạn có thể kêu nó gửi lệnh cho T3 làm / Sau đó khi đã đạt thì kêu Codex clound merg và theo dõi CI và báo với bạn khi hoàn thành bằng việc bàn giao / Bạn check và xác nhận sau đó tiến hành xây tiếp theo một vòng tự động / Khi cần ý kiến tôi thì hỏi để tôi xác nhận"

How to apply:
- Builder (T3 Codex gpt-6.1-sol xhigh fast) builds, runs the runner and pushes; the cloud Claude never pushes code instead of it.
- Cloud Claude dispatches the Builder only through "T3 Claude trên TUF" (session_01MZML9ut2BzDUxvTmmuJR4y, t3_thread_launch / t3_thread_send; relays to `carry-over/builder-status/` + SendMessage). Its auto mode asks Tân before each t3_thread_send unless he allows it there.
- After the Builder pushes: cloud Claude runs the Tester pass and writes a `review` task in `docs/codex-handoff/tasks/` for Codex Cloud.
- On PASS: Codex Cloud merges and watches CI, reporting by handoff file; cloud Claude checks, confirms (G6) and starts the next WP automatically. Merge by Codex Cloud conflicts with AGENTS.md G5 ("dot hoặc Human") and mailbox protocol v1.2 until Tân confirms the designation explicitly (asked 2026-12-18).
- Ask Tân only for decisions.
