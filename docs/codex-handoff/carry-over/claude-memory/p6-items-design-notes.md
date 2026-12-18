---
name: p6-items-design-notes
description: "Tân 2026-11-11 P6 Items brainstorming decisions - split A/B/C, rarity tiers, Market 8 slots, drops, stat→effect mapping, Player health regen and potions; input for the P6-A spec"
metadata:
  node_type: memory
  type: project
  originSessionId: e7d04773-dfa7-4a71-9bc5-09bb6a13d94b
  modified: 2026-11-12T01:23:49.013Z
---

These are P6 brainstorming decisions, gathered in the Claude session of 2026-11-11 (owner: "Start P6 Items spec"). Use them as input for the P6-A spec. The rules in [[reference-game-research-rule]] and [[public-docs-no-game-references]] apply.

## Split

Tân chose "Yes, split it":
- **P6-A:** the item core plus buying and drops.
- **P6-B:** Smithy crafting.
- **P6-C:** 18+ items, Rose Quartz and Maiden Pearl, and drugs. P6-C comes after P7.

The Mansion became its own sub-project after P7 ("ok sau P7"); see [[mansion-design-notes]].

## Items (Tân, verbatim, abridged)

**Two kinds.** Tân: "Item nên chia làm 2 loại cho MC player và NPC". Items are either for the Player or for NPCs, and they drop by rarity.

**Equipping adds to stats.** Equipping an item adds directly to the wearer's status table. Those stats then feed:
- building efficiency;
- war success and win chance, later with Expedition;
- 18+ factors such as satisfaction and beauty, later in P7 and P6-C.

**Four rarities.** The higher the rarity, the bigger the bonus.

| Rarity | Where it comes from |
|---|---|
| **Common** | Not crafted. Bought at the Market, or dropped from exploration and from wars with the AI, later. This is most of the game's items. |
| **Rare** | Crafted at the Smithy (P6-B) from this tier upward. Also drops in daily activities, but less often than Common. |
| **Epic** | Drops at 5–7%, crafted at the Smithy, and sometimes appears in the Market. |
| **Legendary** | Only from big, hard goals (1–4%). Special effects such as a bonus trait that applies only while worn. **Cannot be bought** (Tân clarified: "Legandary ko mua đc và chi nhận từ thám hiểm hoặc các điều kiện có độ khó cao"). **Cannot be crafted.** |

**Market:** 8 slots: 4 Common, 2 Rare, 2 Epic. Rarer items cost more and appear at different rates.

**Smithy upgrade (P6-B):** a Common item plus 2 Common materials gives a Rare; a Rare item plus 2 Rare materials gives an Epic. Examples:
- Wooden Sword (Common, Security +2) + Steel + Steel → Steel Sword (Rare, +4).
- Steel Sword + Gold + Sulfur → Golden Flame Sword (Epic, +8).

## Character stats (Claude's audit of main, 2026-11-11)

- Player and NPC share the NamedCharacter shape:
  - skills: management, technical, medical, combat, negotiation;
  - health;
  - needs, emotions and Relationship8D.
- **Almost none of these affect gameplay yet.** Exceptions:
  - Player health (crime wounds −20, floored at 1);
  - Player Standing, which feeds Authority by (standing−50)/5.
- NPC traits are text only.

## Decisions on P6-A

**Approach A:** an item adds to character stats, and stats produce effects. Tân accepted A implicitly by moving on to stat definitions.

**Stat→effect mapping (Claude's table).** Tân: "bảng chỉ số hợp lý về mặt lý thuyết cần thực hành thực tế", so the values are TRIAL and get tuned by playtest.

| Stat | NPC posted at | Effect | Player effect |
|---|---|---|---|
| management | Farm, Food Processor | output | Authority |
| technical | Logging, Mine, Workshop | output | — |
| medical | Hospital | — | smaller wound damage |
| combat | Watch House, Barracks | Security | lower chance of being wounded or killed |
| negotiation | Town Hall, Market | Authority, cheaper Market prices | Council vote support |
| health | — | buffer | buffer |

**Player main stats for now:** Health. Stress, Lust and Arousal come with P7 and the Mansion. Tân: "hiện tại trước mắt đã vậy bạn có đề xuất gì thêm hãy nói".

**Player health:**
- 0 health means game over.
- Regen per week = 1 (base) + 1 (operating Hospital) + 1 (Concubine, later) + the equipment's regen bonus. Tân's example: base 1% plus an item's "+3 regen" gives 4% per week.
- Health is capped at 100.

**Heal Potions:** I/II/III restore +5/+10/+15. Tân: "Potion sẽ bán ở hospital và drug store".

**Time unit:** the week. Per-day values convert to per-week.

## Item shape (Tân, 2026-11-11)

**Slots for now:** Earrings, Top, Bottom, Shoes, Ring. Tân sent a reference screenshot of a paper-doll inventory grid from another game: body-part slots with rarity-coloured borders. Use it for **structure only** and do not copy its look ([[reference-game-research-rule]]).

**Values:**
- Bonus by rarity: +2 / +4 / +8 / +12. Tân: "Mức cộng trên đã phù hợp".
- Rare and above add one secondary stat. Tân: "Rare sẽ có thêm chỉ số phụ đi kèm là hợp lý".

**Slots (Tân, later the same day):**
- Six slots: Earrings, Top, Bottom, Shoes, Ring, **Weapon** ("Weapon nên để 1 ô").
- Ring is a single slot.

**Rarity frame colours**, so they do not clash with class colours ("Màu rất hợp lý"):

| Rarity | Frame |
|---|---|
| Common | plain wood |
| Rare | silver |
| Epic | violet |
| Legendary | orange-red with a glow |

Class colour stays on the item name.

**Full outfit sets:** Tân proposed that ready-made outfit art becomes one **full outfit item occupying 3 slots**, split per body part later once per-part art exists. Tân sent an adult costume concept sheet as the example. Claude flagged three things:
- the set's bonus should be about 3 items' worth;
- equipping a set must atomically unequip the covered slots;
- the art's rights should be confirmed before any art ships.

**Full-set slots confirmed:** a set occupies **Top + Bottom + Shoes**; Earrings stay a separate slot. Tân has already drawn a high-detail pixel character in that outfit, from a free online concept sheet ("ảnh trên là phần trên mạng đc lấy miễn phí").

## Item sources (Tân, 2026-11-11)

**Drug Store:**
- It sells Heal Potions. P6-A unlocks the reserved Drug Store in the Slum tier.
- **Hospital also sells potions**, per the earlier decision.

**Market can be built in the inner city and in the Slum:**
- Tân: "Một số building có thể xây nhiều nơi đặc thù. Khi xây xong sẽ bán những đồ đặc thù đó".
- This is a new rule: one building type with **several allowed tiers**, whose stock depends on where it stands. Today the code fixes one tier per type.

**Legendary:** achieving a hard goal **guarantees** the Legendary (option a). The "1–4%" describes how rarely players reach such a goal. Goals Claude proposed, once per game:
- calm a rebellion back to Calm;
- hold Authority ≥ 90 for 4 weeks;
- reach week 52;
- finish all Library research.

**Weekly find and prices (TRIAL until playtested):**
- Weekly "find" roll: Common 25%, Rare 10%, Epic 6%.
- Market prices: Common 5, Rare 15, Epic 40 Gold.

**Slum Market stock:**
- It sells Lust- and corruption-raising adult accessories, for example condoms and sex toys. Mechanics only.
- These need the P7 stats Lust and Mind, so the items themselves belong to P6-C.

**Three more slots, for intimate accessories (Tân):** Nipple, Vagina and Anus (Tân wrote "Asses"). That makes **9 slots**:

| Group | Slots |
|---|---|
| Everyday | Earrings, Top, Bottom, Shoes, Ring, Weapon |
| Intimate | Nipple, Vagina, Anus |

**Who gets which slots (Tân, 2026-11-11):**
- The 3 intimate slots are **NPC-only**; the Player never has them. Tân: "Chỉ có ở NPC ko có ở Player".
- **Every named NPC is female**, with no male named NPCs. Tân: "Tất cả NPC có tên đc quy định là nữ (Female) ko có nam". Every NPC therefore has all 9 slots. The Player has the 6 everyday slots and can be any gender.

**Still open:** the UI labels for the intimate slots.

## Equipment tab (Tân, 2026-11-12)

The Equipment tab is the 5th card-tab on the character sheet, laid out as a paper-doll with the inventory below.

1. **Shared inventory:**
   - One inventory, managed by the Player.
   - Each NPC also has **2 small potion slots** at the top left of her sheet.
   - **NPCs auto-use and auto-buy potions** from their needs and preferences: Lust potion, Arousal potion, Mind (Light) potion, and so on. These are P6-C/P7 items.
2. **New Hand slot:** for gloves or held gear. It is separate from Weapon. Everyday slots are now:
   - Earrings, Top, Bottom, Shoes, Ring, Weapon, Hand.
   - NPCs also have the 3 intimate slots.
3. **Inventory limits:**
   - **50 equipment** items (everything worn, held or dressed).
   - **50 consumable** slots for single-use items such as potions, which disappear after use.
   - A **condom**, once used, becomes a "used condom" **accessory** item (P6-C; mechanics only).
4. **No Player action cost** for changing equipment (NPC or Player) or for using potions.
5. **The Player also has the Hand slot**, so the Player has **7 slots** and each NPC **10**.
6. **Weekly allowance (P7):** the Player sets a weekly allowance for each NPC. The more generous the allowance, the more the NPC→Player relationship rises. NPCs buy their own potions with it.
7. **Full inventory:**
   - The Player must sell or **destroy** items to make room.
   - Items dropped while the inventory is full go to a **temporary storage with 10 slots**.
   - Unclaimed items disappear after **3 weeks**. Tân described this for exploration drops; Claude applies it to all drops, including the weekly find.

**NPC stats must be specified in detail**, decided stat by stat the way Tân decided the Player's. Tân: "Còn về phần Status chỉ số NPC phải được quy định kỹ và quyết định giống như cách tôi quyết đỉnh chỉ số Player".

**New Player stats (P7):**
- **Vigor = actions.** It is shown as current/max, for example "12/12" and then "09/12" after 3 uses. The base is 5 and the maximum 12.
- **Charm** is accepted.

## Item categories (Tân, 2026-11-13) — feeds P6-A spec v0.2
Verbatim: "item sẽ chia làm 4 bậc với độ hiếm từ common -> legendary. Những thứ tôi liệt kê là ý tưởng ban đầu về sau có thể mở rộng ra nhiều loại đồ hơn". Four categories, all using the four rarities:
- **Material:** crafting inputs, e.g. iron, gold, silver, ruby, amethyst, nitrate, rubber, paper, glass, cloths.
- **Equipment:** weapons, e.g. sword, axe, bow (the Weapon slot).
- **Accessory:** Earring, Necklace, Glove, Ring; the adult ones (buttplug, dildo, mouth gag) wait for P6-C.
- **Outfit:** worn clothing, e.g. T-shirt, jean shorts, shoes; Pantie and Bra wait for P6-C.

Dialog answers, verbatim: Necklace "Add for Player + NPC (Recommended)"; underwear "P6-C with 18+ items (Recommended)"; materials: "Material là nguyên liệu có thể rớt trong quá trình khai thác ví dụ sau 1 tuần ở mine dùng để đào Tài nguyên stone thì khi để NPC vào slot thì khả năng rất các material như iron, silver, gold,... Tùy vào độ hiếm thì tỉ lệ rớt càng thấp." Materials therefore drop weekly from production buildings that have an NPC posted, and a rarer tier drops less often.

## Used items / potions (Tân, 2026-11-13) — P6-A spec v0.3
Verbatim: "bên cạnh các item trên còn 1 cái rất quan trọng là item về used item * bao gồm health potion, lust potion, love potion, mindbreak potion, berkerser potion,... * bên cạnh đó drug store và Hospital có thể sử dụng các material như green leaf, red leaf, puperl leaf để điều chế potion". "Used item" means the Consumable category.

Dialog answers, verbatim:
- Leaves "Now in P6-A (Recommended)": the Herb Garden with a posted NPC drops Green Leaf (Common), Red Leaf (Rare) and Purple Leaf (Epic).
- Brewing "P6-B with Smithy crafting (Recommended)": one crafting system, with Smithy recipes for gear and Hospital/Drug Store recipes for potions.
- Lust, Love, Mindbreak and Berserker potions "P6-C after P7 (Recommended)".
