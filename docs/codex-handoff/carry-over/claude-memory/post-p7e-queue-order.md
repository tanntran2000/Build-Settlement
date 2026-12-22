---
name: post-p7e-queue-order
description: Tân 2026-12-17 fixed order of work after P7-E and of the queued new ideas; follow it exactly
metadata:
  type: project
---
Tân 2026-12-17, verbatim: "nên nhớ kỹ các thứ tự và xác định sắp xếp như trên" (confirming the order Claude stated).

1. Now: P7-E (E1 → E2 → E3 → E4), spec v0.9 / plan C1–C5 on docs/p7-npc-design.
2. Then the approved roadmap, unchanged: P7-DESC → P7-H → P7-F → P7-G → P6-C ([[roadmap-2026-12]], [[p7c-npc-player-status]]).
3. Then the queued new ideas, in this order:
   a. Marriage (Single/Dating/Married as real state) + moods Horny/Lonely + NPC sheet header (mood tag, Arousal "bolder" at 50, Loneliness bar) ([[marriage-mechanic-idea]]).
   b. P7-ART (replaces NPC-VOICE; Claude never draws, gives Tân Codex prompts [[claude-orchestrates-codex-draws]]).
   c. Journal (her-voice diary, pinned thought) + About me / Her perspective / loved gifts, as short TRIAL text in data (no full voice pack).
   d. Activity tab (who was involved, how it happened, body mix).
   e. Difficulty knobs (NTR gain, Core pressure, recovery).
   f. Pregnancy mode, after the first playtest build ([[pregnancy-mode-future]]).

**Why:** owner wants a stable order so new ideas never jump planned work ([[new-ideas-go-to-back-of-queue]]).
**How to apply:** put this exact list in the next roadmap docs PR; any further new idea goes after 3f unless Tân places it; ask Tân before reordering.

Update 2026-12-17, Tân verbatim: "phần Voice nếu ko quan trọng thì ko cần thêm vào thay vô đó nên tập trung vào phần art", then "Art thay chỗ Voice, Journal giữ (Recommended)". NPC-VOICE dropped from the queue.

Update 2026-12-22: P7-E is COMPLETE (#151). With the P7-DESC frame ("Duyệt khung P7-DESC") Tân moved P6-C forward. Order now: P7-DESC → P6-C → P7-H → P7-F → P7-G → list 3 above, unchanged. The roadmap docs PR on `main` still has to record this.
