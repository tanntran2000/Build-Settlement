---
name: p7e-ntr-status
description: P7-E NTR route G0 decisions 2026-12-17 and spec draft 6682272 on docs/p7-npc-design
metadata:
  type: project
---

P7-E (NTR route) G0 answers from Tân, 2026-12-17, verbatim:
- Scope: "Đủ vòng NTR, 'Lost' chờ P7-G (Recommended)"
- Timings: "Chậm hơn (x2)" (week counts doubled: thresholds 4/6/10, +4, 8, 8)
- Brothel: "Mở Brothel + nơi hẹn hò (Recommended)" (posting NPCs to work there waits for P7-F)
- Lost until P7-G: "Bỏ trốn khỏi thành (Recommended)"

Spec v0.1 6682272 superseded. Tân then gave his own route (harassment → enjoys/avoids Player/slips from work → final: refusal %, contempt, mostly public; hidden vs public NTR), and said "theo Mind: Light thì kín, Dark thì công khai / Ngoài ra kết hợp với tính cách hoặc trait"; final level "Ở lại, mức cuối là trạng thái kéo dài (Recommended)" (replaces "Bỏ trốn khỏi thành"); men "Vài gã quen mặt có tên (Recommended)"; answers "nên có 2 cách là ngăn chặn và chấp thuận". He had me study a reference game (local note docs/research/2026-12-17-ntr-reference-study.md, never name it) and picked all 4: Live/Core, per-man lanes, warning + Intervene/Watch/Leave, Boundaries grid. Spec v0.2 72def80, then v0.3 6ef5efe adds Let her go (owner: "Khi NPC trở nên quá sâu thì Player có thể buông..."), then v0.4 2ad7c20 adds a Body history tab (owner screenshots; "Gộp vào P7-E (Recommended)"); difficulty-knob idea goes to the back of the queue. Waiting for G1.

**Why:** follows the MAINT-01 completion; order from [[roadmap-2026-12]].
**How to apply:** after G1, write the plan (writing-plans), then the E1 WP. Related: [[npc-p7-design-notes]], [[p7c-npc-player-status]].

v0.5 daffb62: "Buông" = Player gives up on her and leaves her free ("ko để tâm hay cố gắng tạo quan hệ với NPC đó nữa và cho NPC tự do làm"): no Date/Intimacy, no requests, arc stops, work penalty stays. Future body parts (armpit, foot…) Tân wants remembered: "sau này sẽ thêm các bộ phận khác như armpit, foot,... trước mắt chưa cần nhưng nên chuẩn bị để nhớ" — parts/acts are data-keyed so they are a data addition later.
G1 approved 2026-12-17: "Duyệt P7-E" (spec a005eb2). Next: plan.
Plan G1 2026-12-17: "Duyệt plan, giao E1 (Recommended)" (plan ffe0771 on docs/p7-npc-design; Decisions 12 style from existing preference/flaw, 13 Brothel in E1). E1 Builder thread mcp:1e9ae442-e6d8-40ff-a80f-1a40680e05f7; drafts C:/Users/Admin/.t3/local-drafts/p7e-e1/.
Spec v0.6 + plan Correction 1 approved 2026-12-17 ("Duyệt v0.6 (Recommended)", commit e2f00e5): Watch → Peek with hiding spots per venue, Player Arousal +15, caught 15% (max 3; Light cover +10, Dark style +10). Owner quotes: "Gộp vào P7-E (Recommended)", "Arousal Player + có thể bị bắt gặp (Recommended)". Activity tab idea (who involved / Cheating-Shared-Together / body mix) queued last. Note sent to Builder (queued).
v0.7 approved 2026-12-17 ("Duyệt v0.7 (Recommended)", d115654): 5 peek views (shadow/blur obscured, both/him/her clear), clear 50%, public always clear. Correction 3 30918dc: Step 0 released ("Dùng withPlayer (Recommended)", "Duyệt 86 file, sang RED (Recommended)"); RED brief sent.
v0.8 fcad66b: How it happened per part (together/cheating/shared) in body record ("thêm vào cùng tính năng tính số lần quan hệ đối với từng bộ phận"); C4 note queued to Builder during RED. Marriage queued.
v0.9 (C5): NTR bars in a new Relationship tab (E4 only) — "Tab Relationship riêng (Recommended)". Queued after P7-E ("Xếp sau P7-E (Recommended)"): Journal (her-voice diary, pinned thought) + About me/perspective/loved gifts → with NPC-VOICE; moods Horny/Lonely (Horny = +1 willingness band, Lonely dominates) → with marriage/header idea [[marriage-mechanic-idea]].
Art refs for P7-ART (Tân 2026-12-17, "Chỉ là mẫu art (Recommended)"): peek cover overlays = tent slit, backlit shadow behind slats, boards with gaps, boarded window, foliage frame (bushes, outdoor/Slum); body-history detail page with image left, how-it-happened bar; Relationship card layout; full-body portrait on Relationship tab. No spec change.
E1 GREEN HOLD 2026-12-17: size 203,425 vs base 198,881. Tân "Nâng giới hạn" → "250 KB"; plan C6 records it; AGENTS.md §2.3 200→250KB goes in next roadmap docs PR (with queue order). E1.1 committed c2dff3f; E1.2 uncommitted candidate (1,155/1,155 unit). Tân asked HOLD after GREEN for his update — wait for his go before releasing Builder. Builder used git stash once (restored) — forbid in next brief.

2026-12-17: E1 timeouts (4 unit + 1 smoke) → Tân "Chạy riêng rồi chạy lại (Recommended)" → 25/25 isolated pass, unit 4,406/4,406, smoke 554/554, size 203,427 B. E1 pushed 3ef56c32 (tree df61b491), PR #141 opened. Tester rerun + Astra r1 started.
Astra r1 FAIL (mcp:b47e9e2c, 4 P2 + 1 P3) → Tân "Sửa cả 5, Astra lần 2 (Recommended)" → plan C9 ebef3be; Builder fixing. Tester gates 1–7 green at 3ef56c3 (smoke stopped, superseded).
C9 fixes head 0b47ce4 (tree 3a986f0): Tester gates+smoke green (4,418 / 554), CI 50072613484 green, Astra r2 PASS (mcp:c0c22aa4) with P3 → Tân "Sửa ở đầu E2, E1 gửi merge (Recommended)" → C10 + evidence docs/verification/p7e-e1-pr141/ in 2ce76a9; G5 sent to dot 2026-12-17.
E1 COMPLETE 2026-12-17: #141 merge e762c9d (tree = 0b47ce4 tree), main CI 50090535967 green (4,418 / 554), G6 45f26f9 on docs/codex-orchestrator-handoff. E2 Step 0 brief sent (p7e-e2/brief-step0.md, plan c10 copy); T3 server was down on 2026-12-18 so its status is unknown.
E2 Step 0 → Tân 2026-12-18 "Duyệt cả 5 theo A (Recommended)" → C11 08dce55: split E2a (13 paths, branch feat/p7e-e2a-ntr-week) / E2b; 50 ms median budget; E2a RED brief sent.
Tân 2026-12-18 asked why not 1–2 men or the whole city: explained Strangers lane = whole city, regulars are light records. "Thêm tiếp xúc lâu vào E2b" → spec v0.10 §5.1.1 approved "Duyệt v0.10 (Recommended)" (familiar face 10% + Strangers Live/4, +15% at her post, cap 60%; regular class from post) → plan C12 f4cb4d4, E2b only.
E2a 2026-12-18: 8b05f7e + 7f3f844 + C13 95fa882 ("Thêm file 14, sửa 2 kỳ vọng (Recommended)") → 1018fdf pushed by Claude, PR #142 opened (bound ccd_pr). Astra r1 FAIL (mcp:b74c21c1, 4 P2+1 P3) → "Sửa cả 5, Astra lần 2 (Recommended)" → C14 738b17a + scope note 77594aa (18 paths) → c193d314 pushed (quiet r2 after spike; guard-bot timeout → "Chạy riêng 5 lần (Recommended)" 5/5; smoke cut by lid sleep 16:30–17:44 → rerun 554/554; size 206,399). Astra r2 FAIL (mcp:f17ad0c4, 2 P2 same issues via ANSWER_REFUSAL and stored-slot load) → "Sửa cả 2, Astra lần 3 (Recommended)" → C15 d996050 (21 paths) → 8975226 local (369/369), backup branch wip/p7e-e2a-c15-8975226; HOLD: S12 timing 60.1 ms > 50 (diff doesn't touch End Week; likely load) → Tân "Để tôi chuyển T3 qua máy TUF để làm mạnh hơn" (t3 up done on TUF; need t3 pair code + address). Astra retired; next review = Codex Cloud TASK-03 (see [[codex-cloud-handoff-box]]). Handoff for a cloud Claude session: docs/codex-handoff/CLAUDE-HANDOFF-2026-12-18.md.
