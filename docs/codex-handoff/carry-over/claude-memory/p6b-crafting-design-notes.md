---
name: p6b-crafting-design-notes
description: "Tân 2026-11-15 P6-B crafting decisions (End-Week orders, refine chains, family upgrades) + his 18+ recipe ideas for P6-C"
metadata:
  node_type: memory
  type: project
  originSessionId: e7d04773-dfa7-4a71-9bc5-09bb6a13d94b
  modified: 2026-11-17T05:32:51.621Z
---

P6-B brainstorming, started 2026-11-15 (Tân: "bắt đầu đi").

**Decided by Tân:**
- Crafting model A: orders placed in Planning, finished at End Week, by workers ("A đi").
- Approach B, refined materials (verbatim): "nên theo hướng B để material tạo ra material tốt hơn. Từ material tốt hơn đó khi chế tạo với bất cứ đồ nào thì cũng tạo ra món tốt ví dụ Common material + common Material -> rare material; Rare material + common Outfit ( Accesory, potion, equipment) -> rare item". This replaces the 2026-11-11 rule "Common item + 2 Common materials → Rare".
- Asked for research on RPG crafting with https://strivegames.miraheze.org/wiki/Main_Page (Cloudflare-blocked; Claude summarised 5 crafting patterns from memory and the web).
- Material family must match the item kind: "ok tôi đồng ý theo nhóm để dễ kiểm soát". Claude's proposed families: metal Iron→Silver→Gold (Weapon, Hand); mineral Glass→Nitrate→Amethyst (Ring, Earrings, Necklace); cloth Linen→Wool→Silk (Top, Bottom, Shoes, Set); leaves Green→Red→Purple (Heal Potion I→II→III).

**Tân's fixed-recipe ideas (verbatim), "còn nhiều cái nữa bạn có thể nghiên cứu hoặc để các thêm ý tưởng cho sau này cho vào":**
Rubber + rubber -> Condom; Water + Pupprle powder -> Pupprle paint; Pupprle Paint + Condom -> Magic condom; Steel + Rubber -> Dildo; Water + black powder -> Black Paint; Black paint + Rubber -> Buttplug; Amethyst + Buttplug -> Gem buttplug; Paper + paper -> Book; Book + Amethyst -> Magic book; Book + Dildo -> Lust book; Book + ButtPlug -> perverd Book.
New materials implied: Water, Purple powder, Black powder, Steel, paints.

**Why:** the 18+ items were placed in P6-C after P7 on 2026-11-13 ("P6-C with 18+ items (Recommended)"); their effects need P7 stats (Lust, Mind). P6-B should build a data-driven recipe system that can hold them later.

**P6-B COMPLETE (2026-11-17):** #96 data (main 0de2d1f), #97 craft orders (main 43fcb9b), #98 crafting UI + shared `resolveWorkshopOperation` (main 753e450, CI 44022743286: 2,935 unit, smoke 387). G6 in tracker commit 07771b1. Spec/plan with corrections 1–7 on branch docs/p6b-crafting-design; evidence docs/verification/p6b-pr96/97/98. Lessons: new Builder/Astra thread per phase; Astra writes ledgers to files to avoid truncation; two 60-week sim tests now have owner-approved 15 s timeouts; Player/NPC items need unique names (Lord's / Retainer's). Next per queue: P7, Mansion, P6-C (each needs Tân to start).

**How to apply:** keep the adult recipes as a P6-C backlog in the P6-B spec unless Tân moves them; never ship 18+ visuals in public text without his decision (repo is public). Related: [[p6-items-design-notes]], [[p6a-items-status]], [[new-ideas-go-to-back-of-queue]].
