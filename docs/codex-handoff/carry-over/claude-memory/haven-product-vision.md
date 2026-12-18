---
name: haven-product-vision
description: "Tân's 2026-11-02 product vision for Settlement (relayed by dot via T3): grimdark like Frostpunk, dark 18+ like Free Cities, light HTML/EXE, replayable, deep NPCs, FS-style city development; not Bannerlord"
metadata:
  node_type: memory
  type: project
  originSessionId: e7d04773-dfa7-4a71-9bc5-09bb6a13d94b
  modified: 2026-11-11T14:25:34.205Z
---

On 2026-11-02 Tân stated the product direction. dot relayed it verbatim in T3 thread `mcp:f972da44…` as an intent handover, not an approved spec.

- **Tone:** grimdark and extreme like **Frostpunk**, with dark, extreme 18+ themes like **Free Cities**. **Not Bannerlord**; he explicitly rejected that reading.
- **Platform:** light, running as **HTML or a Windows EXE**. He said "or", not both at once.
- **Replayability** is required. The mechanism is not chosen yet.
- **Tense situations:** revolt, sexual violence, and an open list of others. A harsh world punishes wrong decisions.
- **NPCs are not just support.** They affect "personality/direction"; the meaning is unclear and must be confirmed when designing. They are companions and can betray the Player.
- **NPC inner life:** NPCs have their own life and feelings, including affection, jealousy, anger, and NPC–NPC relationships.
- **City development** follows Free Cities' **FS (Future Societies)** principle while keeping Settlement's identity. dot's FS research report is in the same thread.

**Why:** this is the yardstick for every WP after P3. dot proposed an approach "B": declared values → enforced policies → slowly built culture → individual NPC reactions, with no single loyalty stat. That is a proposal only, not approved.

**How to apply:**
- Keep P3 in its approved scope. Do not insert FS or NPC schema changes between the P3 PRs; dot recommended this too.
- When designing NPC, crisis or FS work, confirm the unclear points with Tân first.
- Keep any sexual-violence theme non-graphic and non-eroticized, with no minors.
- Separate Tân's words from dot's proposals and from FC facts.
- **The time unit is the week.** Tân, 2026-11-11: "vì game ko có ngày nên mọi thông tin ngày nên quy về tuần". The game has no days. Convert any per-day value into per-week; finer timing uses Player actions, which count as turns.

Related: [[society-design-decision-log]], [[t3-orchestrator-role]].
