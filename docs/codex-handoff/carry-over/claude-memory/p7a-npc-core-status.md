---
name: p7a-npc-core-status
description: "P7-A NPC core COMPLETE 2026-11-19 (#99/#100/#101, main 27f4dc2, G6 5b16c67); threads, corrections, lessons"
metadata:
  node_type: memory
  type: project
  originSessionId: e7d04773-dfa7-4a71-9bc5-09bb6a13d94b
  modified: 2026-11-17T14:12:18.365Z
---

P7-A (NPC core sheet), plan `docs/superpowers/plans/2026-11-17-p7a-npc-core.md` on branch docs/p7-npc-design, 3 PRs (A data/state, B weekly rules, C UI).

- **PR A #99** head 56124513 (tree d2f31706): corrections 1–3 (Step 0 E01–E50; E51–E53 craft-week city hashes; E54 EOF newline). Claude gates + CI=1 smoke 387/387; Astra round 2 PASS; evidence docs/verification/p7a-pr99 at 9fddc48; merged by Tân 2026-11-17T13:50Z (main dac6040, main CI 44096764229 green); G6 tracker commit 5d4aa3c. Next: PR B (new Builder brief, same "P7 Builder" thread mcp:623b070d; Astra thread mcp:423260a6).
- Ask spec Q4 (18+ tab labels in public repo) before PR C.

**Lessons:** Windows sleep during a smoke caused timeouts — call request_keep_awake before long runs; a stale build can be served on 4173 after checking out another revision; Astra checks EOF bytes, so Step 0 must list newline changes too.

Related: [[npc-p7-design-notes]], [[t3-orchestrator-role]], [[evidence-in-git-mandatory]].

**PR B #100 perf (2026-11-18):** fix round 1 b94d308 (Correction 5, one-line clone removal). Astra 6.2 round 2 kept a P2 (cold first End Week >50 ms). Clean cold-start check: main also misses the budget (tick-1 median 57.0 vs 58.2 ms, paired +2.7 ms). Tân: "chấp nhận làm tối ưu sau nhưng trước khi đó hãy nên lưu lại thông tin các lỗi và lý do cần tối ưu" → R-026 + perf follow-up section in the risk register (dd382ea on docs/playtest-risk-register), Plan correction 6 (18c17d9). A separate perf WP (session validation in validate.ts, whole-state cloning) is queued after P7-A. Threads: Builder 6.2 mcp:53f8c535, Astra 6.2 mcp:eae84223.

**PR C prep (2026-11-18):** Tân: "trong lúc chờ thì bắt đầu chuẩn bị PR C đi". Spec Q4 answered "As written (Recommended)" → Plan correction 7 (01f7d18): 18+ labels Hand, Mouth, Breast, Vagina, Ass, no toggle. Step 0 (read only) sent to Builder 6.2 thread mcp:53f8c535; binding docs in C:/Users/Admin/.t3/local-drafts/p7a-prC/. Step 0 HOLD will ask the owner the PR C branch base (stack on b94d308 vs wait for PR B merge) and Mind band labels.

**PR C review done (2026-11-18):** branch feat/p7a-npc-sheet pushed at f1dc182 (tree a0ea632), stacked on PR B b94d308, no PR yet. Commits 133d1f0 feat(ui): npc sheet, 8138051 panel not a tab stop (Correction 10), f1dc182 exact test assertions (Astra round 1 P1×2 + P3). Corrections 7–10 at 01f7d18/b1ea1f6/ba0c883/21c4efa. Claude gates + CI=1 smoke 403/403 at f1dc182 (log scratchpad/p7a-prC/claude-gates-1-7-and-smoke-f1dc182.txt). Astra 6.2 high round 2 PASS (thread mcp:0ecfac15, local-drafts/p7a-prC/astra-review/astra-round2.md). Builder Sol 6.2 xhigh thread mcp:a8572ca6. Waiting: picomatch fix → deps PR → PR B rebase/re-test/G5 → PR C rebase onto main, re-run gates/smoke, Astra re-check, evidence p7a-pr<N>, open PR, G5.

**2026-11-19:** PR #100 merged by tanntran2000 (main 305d9ea, tree = head tree 947f604, main CI 44437730332 green); G6 tracker commit b399492. PR C opened as #101; Correction 11 (open as is) failed because main's branch protection is strict (`required_status_checks.strict: true`) → Tân "Rebase PR C onto main" (Correction 12, b606d29): head 952985c, tree a0ea632 unchanged. Claude gates + smoke 403/403, CI 44441824332 green, Astra 6.2 high round 3 PASS. Evidence p7a-pr101 at 8d6c0d9 (273 files). G5 sent to dot. Lesson: before proposing to open a stacked PR without rebase, check `gh api repos/<repo>/branches/main/protection --jq .required_status_checks.strict`.

**P7-A COMPLETE (2026-11-19):** PR #101 merged by Tân at 03:47:18Z ("đã merg và xanh"): main 27f4dc2, tree a0ea632 = head tree, main CI 44453862422 green (3,081 unit, 403 smoke). G6 tracker commit 5b16c67 on docs/codex-orchestrator-handoff. Next options (ask Tân): P7-B spec (acquisition, Mansion, Retainers' Hall, slave/servant) or the R-026 perf WP.
