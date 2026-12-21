---
name: auto-watch-builder
description: Tân 2026-12-04 angry that Claude waited to be prompted; always background-wait on Builder/Astra T3 turns and act on the result at once
metadata:
  type: feedback
---

Tân, 2026-12-04, verbatim: "SAO KO TỰ ĐỘNG ĐI MÀ CÒN CHỜ TÔI NHẮC?" — the R-033 Builder HOLDed at 13:44Z and Claude only noticed ~70 min later when Tân said "Ok, tiếp tục".

**Why:** `t3 thread send` without `--wait` (and `t3 thread start`) give Claude no notification; Claude then sits idle and Tân has to nudge.

**How to apply:**
- Every Builder/Reviewer send or start: run `t3 thread send --wait <id> -` with `run_in_background: true`, or start a background watcher (scratchpad watch-builder.sh pattern: poll the Codex session jsonl for `task_complete` and the runner HOLD.txt every 60 s) so the harness wakes Claude when the turn ends.
- On wake: read the result immediately; HOLD → diagnose and bring Tân the decision at once; pass → continue the next step (Tester, Astra, evidence, PR, G5) without waiting for "tiếp tục".
- Owner approvals are still required where the rules say so; only the waiting/noticing is automatic.
Related: [[t3-orchestrator-role]], [[r033-code-split-status]].

**2026-12-21, again.** Tân, verbatim: "Ngoài ra để chế độ tự động theo dõi và báo cáo cho tôi đi sao lại để tôi hỏi và nhắc????" He had to ask "Xong chưa?" four times while TUF ran fix-1, TASK-13 and E3 Step 0.
- Cause: T3 Claude on TUF (2) cannot `send_message` to the cloud (`elevated_session_untrusted_device`), and the cloud ran no watcher.
- Fix: after every send to TUF, the cloud starts a background poll of `docs/codex-handoff` (new relay or report commits), the feature branch head, and the PR checks. It wakes on any change, acts at once, and re-arms.
- Report to Tân on its own initiative: at each HOLD that needs him, at G5-ready, on a red CI run, and when a step finishes that he asked about. Each report is short, in the four groups.
