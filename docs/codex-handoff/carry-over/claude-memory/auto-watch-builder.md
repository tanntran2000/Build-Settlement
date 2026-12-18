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
