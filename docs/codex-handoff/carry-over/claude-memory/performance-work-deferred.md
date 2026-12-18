---
name: performance-work-deferred
description: "Tân 2026-12-08 — defer performance fixes; collect perf findings, fix them all once later; keep building features"
metadata:
  node_type: memory
  type: feedback
  originSessionId: f9ccac61-cd05-4788-99ba-a55055c5cb09
  modified: 2026-12-08T06:22:29.701Z
---

Owner Tân, 2026-12-08 (P7-C C1 HOLD 8), verbatim: "mấy phần hiệu năng nên để làm sau sau khi tổng hợp xong và đầy đủ hết thông tin rồi làm 1 lần giờ tiếp tục build mới đi".

**Why:** he wants feature work (P7-C onward) to keep moving; performance is to be fixed in one pass once all findings are gathered.

**How to apply:** when a perf problem shows up mid-WP (slow test, tick near/over 50 ms), do not open a perf fix inside the WP. Only do the minimum to keep going (e.g. a larger timeout for one slow test, with his OK), and log the finding with numbers for the later perf pass (see [[playtest-risk-register]]). Known finding: ~26–34 ms fixed cost per command with 100 NPCs (C1 probe, 2026-12-08); End Week median ~33 ms, cold first ~55 ms, max ~104 ms. A tick over 50 ms in the C1.3 tick script still goes to Tân as a HOLD (plan Correction 1 item 7). C1.3 2026-12-08 (script local-drafts/p7c-prC1/claude-tester/p7c-c1-tick.mjs, 100-NPC full-mansion fixtures): head f82ad74 End Week median 39–47 ms, max 126–188, cold first 65–111; base 4f31c51 same machine median 37–38, max 104–134 (C1 +~2 ms). Tân: "Chấp nhận, ghi vào đợt hiệu năng (Recommended)". Related: [[r026-perf-status]], [[p7c-npc-player-status]].
- 2026-12-08 HOLD 10 (PR #125): unchanged test "round-trips 100 NPCs … within one MiB" (simulation npc-interaction-imports.test.ts:190) took 5.7 s vs 5 s default under the parallel suite; owner "Tăng timeout test đó (Recommended)" → 60000 ms. Add to the perf pass list.
