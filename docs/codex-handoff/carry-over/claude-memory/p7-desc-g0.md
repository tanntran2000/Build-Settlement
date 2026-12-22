---
name: p7-desc-g0
description: P7-DESC (NPC descriptions, outfits, body condition) G0 brainstorm with Tân, started 2026-12-22; frame first, no spec or code yet
metadata:
  type: project
---
Tân 2026-12-22, verbatim: "về tính năng tiếp theo cần brainstorming với tôi để lên khung ý tưởng trước rồi mới bắt đầu triển khai".

**How to apply:** go through five parts, one question at a time, and play each back: (1) purpose, (2) description sections and tone, (3) outfits, (4) body condition and Hospital, (5) screens. Then one short frame for his approval, then spec, plan, Builder.

What `main` 2d9baa37 already has:
- Appearance: 3 skin tones, 3 hair colours, 2 builds in the generator, so many NPCs read alike. `describeShort` / `describeLong` build text from data.
- Outfits: NPCs wear items (top, bottom, shoes, set), but the description names only the job outfit.
- Beauty: affects the sale price and the looks word only; no effect on dates or intimacy.
- Body record: 5 parts, totals per act, partner and how; nothing per week. No good/bad condition.
- Price: `conditionFactor` is reserved and fixed at 1.
- Hospital: potions and Player regen; no surgery.

Open, for part 4: higher Sex-exp raises the price while worse condition lowers it, and both come from acts. Options shown: A, wear from too much in one week, recovers with rest (Claude recommends); B, wear adds up and only surgery restores it. Not answered yet.
