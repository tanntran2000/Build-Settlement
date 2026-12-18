---
name: reference-game-research-rule
description: "Tân 2026-11-11 - other games may be studied for structure/technique only; every Haven system is redesigned from Haven's own info. Research file for P6/P7 NPC generation and pixel pipeline."
metadata:
  node_type: memory
  type: feedback
  originSessionId: e7d04773-dfa7-4a71-9bc5-09bb6a13d94b
  modified: 2026-11-11T07:47:54.803Z
---

Tân, 2026-11-11, verbatim: "có thể học về cấu trúc và kỹ thuật xây dựng nhưng hệ thống thiết kế cần phải làm lại dựa trên Thông tin của Haven".

**Rule.** Other games are studied only for structure and building technique. Every Haven system is designed from Haven's own data and decisions. Never reuse any of the following from another game:
- art or assets;
- dialogue or text;
- names of races, systems or places;
- numeric tables.

Never name such games in public text ([[public-docs-no-game-references]]).

**Current reference.** `D:\NghienCuuTiemNang\Goboree\NghienCuu-Gobboree.md` is Tân's technical study of an adult pixel game with seeded random NPCs. Techniques worth reusing, rebuilt for Haven:
1. **Seed-based deterministic NPC generation.** A save stores the seed plus deltas, which fits LAW-03.
2. **Weight tables.** Origin → temperament → a few behaviour parameters, so one AI produces many behaviours.
3. **Dialogue and portrait that change with mental state.** Maps to the P7 Mind Light/Dark scale.
4. **Seed-picked faces plus layered outfits (paper-doll).** Ties into P6 items (outfits and accessories as layers).
5. **Code-side Bayer-dither shading.** Gives flat pixel sprites volume, and supports the high-detail pixel art direction ([[haven-ui-style-direction]]).

Real-time-only parts do not transfer, because Haven runs in weekly ticks: the minute clock, distance-based LOD, distance-based ambient audio. The ambient-text idea can become text pools for the weekly letters.

**How to apply:**
- Use these as inputs when writing the P6 and P7 specs ([[npc-p7-design-notes]]).
- Present each one to Tân as a Haven design, not as a port of the other game.
- Tân offered the game folder. Claude declined for now because the study is enough; ask for it only when a P6/P7 spec question needs a detail the study lacks, and never copy files from it into the repo.
