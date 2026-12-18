---
name: new-ideas-go-to-back-of-queue
description: "Tân's new game ideas go after already-planned work (planned first = built first) unless they integrate with current work and can be done in parallel"
metadata:
  node_type: memory
  type: feedback
  originSessionId: e7d04773-dfa7-4a71-9bc5-09bb6a13d94b
  modified: 2026-11-03T07:49:02.298Z
---

When Tân brings new game ideas mid-project (for example the 2026-11-03 items, crafting, NPC Lust/Arousal/Mind and Player-action ideas), they are **ideas, not approved scope**. Queue them behind the already-planned sub-projects: whatever was planned first is built first. Review each idea against what is already built before it becomes a spec.

Exception: if, after reading the current work, an idea clearly integrates with it and can be solved in parallel, implement it alongside. Say so, and put it through the normal G1 approval.

Tân, verbatim (2026-11-03): "Ngoài ra đây là các ý tưởng mới nên hãy xếp chúng phía sau theo thứ tự thứ nào lên kế hoạch trước thì làm trước. Trừ khi bạn đọc và nhận thấy chúng có tích hợp và giải quyết song song được thì hãy triển khai".

**Why:** keep delivery order stable and avoid inserting unreviewed scope between planned PRs (LAW-01). This matches dot's advice not to insert new schema work between the P3 PRs.

**How to apply:**
- Record new ideas in memory or a design note with the date and Tân's words.
- Place them at the end of the order. The current order is in [[society-design-decision-log]].
- At each sub-project start, check whether a queued idea fits into it.
- NPC ideas live in [[npc-p7-design-notes]].
