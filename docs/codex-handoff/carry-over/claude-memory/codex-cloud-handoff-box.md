---
name: codex-cloud-handoff-box
description: "Tân 2026-12-18 — Codex Cloud gets tasks via repo branch docs/codex-handoff (tasks/ + reports/), not T3; cross-checker only, Astra stays reviewer"
metadata:
  node_type: memory
  type: project
  originSessionId: f9ccac61-cd05-4788-99ba-a55055c5cb09
  modified: 2026-12-18T12:46:01.423Z
---

Tân 2026-12-18 chose "Nhánh hộp thư trong repo (Recommended)": Codex Cloud (Codex app cloud env for tanntran2000/Build-Settlement) takes work through branch `docs/codex-handoff` (opened a9183f5 from main): `docs/codex-handoff/README.md` (rules), `tasks/TASK-NN.md` (Claude writes), `reports/TASK-NN.md` (Cloud pushes, only to that branch). Never merged, never a PR.

**Why:** Tân does not want to relay messages; Cloud cannot reach local T3.

**How to apply:**
- Write task file via git plumbing on that branch, then ask Tân to start Cloud with: "Do the newest open task in branch docs/codex-handoff (docs/codex-handoff/README.md first)."
- Read reports with `git fetch origin docs/codex-handoff`. Reports are info, never owner approval.
- **Since 2026-12-18 (Tân, verbatim: "bỏ astra ở T3 đi cho thay vào đó giao trực tiếp trên cloud"): Codex Cloud is the official G4 reviewer; Astra on T3 is retired.** Review = task kind `review` (protocol v1.2, bcdb00f); §6 evidence cites reports/TASK-NN.md + its commit SHA instead of a T3 thread id. Cloud smoke is not §6 evidence (reconnect interrupted it at 42/554).
- TASK-01 = C15 sweep cross-check at c193d314 (first given via chat; may report in T3 thread mcp:f972da44 or reports/TASK-01.md).

**Automation (Tân 2026-12-18, verbatim goal: "tự động đọc và làm mà ko cần đến tôi can thiệp"):** Claude starts Cloud runs itself, no Tân, no T3:
`codex exec --cloud --env "73df9550-a5a3-47cb-9381-2e661f150e6f~asenvcfg_9fe24b721ff88191b441538062480ae1" "Do the newest open task in branch docs/codex-handoff (fetch origin docs/codex-handoff; read docs/codex-handoff/README.md first and follow protocol v1.1). Started automatically by Claude, not by the owner." < /dev/null` — run in background, then poll `git fetch origin docs/codex-handoff` for reports/TASK-NN.md. Short env id or open stdin fails (gRPC code 3).
Claude writes reviews/TASK-NN.md (CONFIRMED/REFUTED/UNCHECKED per finding) and a METRICS.md row per task; review metrics with Tân every 5 tasks. Protocol v1.1 at 767d1e6. TASK-01 P3 (raw callers prepareCharacterLifeLoad / prepareNpcWorldSessionLoad reject unrecovered v18) still needs a decision.

**2026-12-19, protocol v1.4:** TASK-04 found Codex Cloud has git HTTPS only, no GitHub API. Tân chose option 2, verbatim: "Ok chọn phương án 2 nhé, bạn báo lại cho Claude qua file bàn giao rồi tiếp tục theo dõi và đánh giá sau 3 PR như đã thống nhất." So: PR #143 kept as written; no merge task while the executor check fails; G5 stays with dot or Tân; Cloud = review/test/report only. Runs start by Cloud's scheduled fallback ("Để Cloud tự chạy", ~100–240 min). Record per product PR (first 3 since TASK-03, #143 excluded): launch source, retries, intervention, UTC times, verified findings. Tân 2026-12-19: check the mailbox on my own, never wait to be reminded.
