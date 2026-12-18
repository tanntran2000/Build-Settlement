---
name: playtest-risk-register
description: "Tân 2026-11-03: log every possible bug/balance risk in docs/verification/PLAYTEST-RISK-REGISTER.md; cross-check and fix at first playable/playtest"
metadata:
  node_type: memory
  type: feedback
  originSessionId: e7d04773-dfa7-4a71-9bc5-09bb6a13d94b
  modified: 2026-11-04T08:05:43.637Z
---

Every possible bug, balance problem or confusing behaviour found while designing, building, testing or reviewing Haven goes into **one place**: `docs/verification/PLAYTEST-RISK-REGISTER.md`. It was created on branch `docs/playtest-risk-register` (bb8c94c, pushed, not merged to main yet) with rows R-001…R-012.

Tân, verbatim (2026-11-03): "các lỗi có khả năng xay ra hãy lưu vào 1 nơi để sau này khi bắt đầu ra phần đầu tiên và chơi thử sẽ đối chiếu và sửa".

**Why:** at the first playable build and the first playtest (P1), Tân wants to cross-check the known risks and fix them, instead of rediscovering them.

**How to apply:**
- Add a row (next R-number) whenever a spec, plan, Astra/Codex review, test run or code reading finds a risk that is not fixed now. Update an existing row instead of duplicating.
- Status flow: open → confirmed → fixed (PR link) / closed (reason).
- At P1 or the first playable build, walk every open row.
- **v0.1 rule (Tân, 2026-11-04):** "sau khi phát hành V0.1 tôi sẽ cần bạn test trước rồi tôi mới chơi thử". Before Tân plays v0.1, Claude runs the "simulation test pass" in the register (commit 8c9f641): 6 bots × 200 seeds × 52 weeks through the real dispatcher, invariant checks (blockers), balance numbers, a short browser pass, report in `docs/verification/V0.1-SIM-REPORT.md`. The bot runner needs its own small WP first (queued with P1). Rows now R-001…R-032 (2ddda1a, 2026-11-29: R-032 city-only Planning forecast ignores laws; R-026 Mansion R2/R3 addendum).
- Related: [[society-design-decision-log]], [[new-ideas-go-to-back-of-queue]].
