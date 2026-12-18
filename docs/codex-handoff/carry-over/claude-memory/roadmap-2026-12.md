---
name: roadmap-2026-12
description: "Tân 2026-12-07 approved a new \"Current roadmap\" section in MASTER_ROADMAP.md + tracker on main brought up to date (ROADMAP-01, PR #124)"
metadata:
  node_type: memory
  type: project
  originSessionId: e7d04773-dfa7-4a71-9bc5-09bb6a13d94b
  modified: 2026-12-07T01:06:08.795Z
---

Tân, 2026-12-07, verbatim: "duyệt Roadmap trên để tiện cho các bên theo dõi ngoài ra kiểm tra luôn mục tracker để cập nhật theo hướng mới nhất".

- Roadmap order (approved): P7-C → P7-D → P7-E → P7-F → P7-G → P6-C. Unordered queue (Tân sets order later): P1 AI playtest, ART, Expedition, P4 map, Handoff (old R4), New Game+, P5 (may be covered by UI-LEDGER-01), Mobile, later content.
- Before this, MASTER_ROADMAP.md was stale since 2026-10-23 and the tracker on main stopped at PR #56; the real G6 entries lived only on docs/codex-orchestrator-handoff.
- ROADMAP-01: branch docs/roadmap-2026-12, PR #124, docs only. r1 head 8e36b6d → HOLD 1 (local smoke timeouts, Tân "B: ghi N/A theo §6") → Astra r1 FAIL → HOLD 2 (Tân "Duyệt sửa cả 4": #121 merged, P7-G needs Expedition, P7-E NTR route, CI range 20.8–28.0 s) → r2 head 33b7fb3 (after update-branch merge 43ce2a0, base main 1bfab41), gates 1–7 pass, PR CI 47744108202 green, evidence abb3090 (31/31); Astra r2 PASS (mcp:b3942002, 0 P1/P2); final evidence 675b921 (34/34), body pinned; merged 4f31c51 04:28:19Z (tree be983c0 = tested), main CI 47749507414 green, G6 f67690e on handoff branch. COMPLETE. Evidence goes to docs/verification/roadmap-01-pr124/ on docs/roadmap-01. Tester script local-drafts/roadmap-01-pr124/claude-tester/tester-run.sh (shares the qa worktree, so run after #121's Tester).

**Why:** so every party (dot, Codex, Builder) can follow one current plan on main.
Tracker gap: G6 entries for #121 (and later #124) are on the handoff branch only; bring them to main in a small docs PR after #124 merges.

**How to apply:** after each later G6, update both the roadmap "Done"/"Next" tables and the tracker on main (not only the handoff branch). Related: [[npc-p7-design-notes]], [[p6b-crafting-design-notes]], [[evidence-in-git-mandatory]].
- 2026-12-11 Tân chose order "A" (finish P7 + P6-C, then ART + UI/UX). He wants an official playtest build by March 2027, running well as HTML or EXE, backend + frontend operable. Claude did NOT confirm March: code alone ~10–14 weeks, ART unestimated, EXE packaging not in plan. Offered: dated milestones per phase + alert at >3 days slip; levers = art in parallel now, cut P7-G/P6-C from playtest, decide HTML vs EXE. Awaiting his answers; record A in MASTER_ROADMAP after C3.
- 2026-12-11 Tân on the March levers (art in parallel / cut P7-G+P6-C): "Cứ làm theo hướng cũ miễn thật kỹ và chắc" → keep A sequential (P7-C→G, P6-C, then ART + UI/UX), no cuts, quality over date. March playtest NOT confirmed by Claude; build dated milestone table after C3 G6 and record in MASTER_ROADMAP.
- 2026-12-11 ROADMAP-02 COMPLETE (#128, merge ca6afd9, main CI 48745562670 green, G6 4ba3e16 on handoff branch, evidence 2c45586 on docs/roadmap-02-evidence): roadmap on main has order A + target dates (estimates). Open: HTML vs EXE; Expedition before P7-G; old R3 row says save v15 (now v16). Next roadmap PR must bring the #128 G6 entry to main.

- 2026-12-16 Tân, after A1 G6, verbatim: "road-map -> gói dọn -> P7-E còn voice từ từ tính" → order: ROADMAP-03 (roadmap + tracker on main) → MAINT-01 (R-038 clone sites + D4 P3s) → P7-E; NPC-VOICE deferred, place undecided (reverses 12-12 "right after P7-D").
