# P6-C: adult items, underwear, potions and books (design spec v0.1)

**Status:** v0.1, G1 approved by the owner on 2026-12-24, verbatim: "Duyệt spec P6-C". He approved the frame on 2026-12-24, verbatim: "Duyệt khung và 11 hướng". This spec does not authorise code, a push of code, or a PR. Base `main` `e83a1512` (P7-DESC complete). Every number marked TRIAL lives in data and can change without a code change.

All NPCs are adult women (18 or older). Text is evocative but never graphic, and nothing is youth-coded. No picture is drawn here.

## 1. Intent

The Player shapes an NPC on purpose, by what she is given to wear, drink and read, instead of waiting for her numbers to drift. She answers back: a Light NPC resents it and may take a piece off, a Dark one is bored by plain clothes. Every item helps and costs something.

## 2. Authority

Owner's words and decisions are in `2026-12-23-p6c-adult-items-notes.md` (same folder), all verbatim there. In short:
1. Items act every week, not only during Intimacy.
2. Light: Stress and a chance to take the piece off; it goes back to the inventory. Dark: Arousal, boredom in covered clothes and a chance to take those off.
3. Pheromone also comes from Lust that rises fast.
4. Toys raise Arousal; piercings raise it more over time.
5. Long wear changes the body, "nhưng ko biến nó thành mãi mãi".
6. Work clothes: "ko cởi đồ work nhưng bị debuff giảm tinh thần và gây khó chịu"; and "Nội y giúp hết chán".
7. Mindbreak: "Mạnh nhưng trả giá". Mouth gag: "Thêm ô Mouth".
8. The 11 directions of the conflict check, and delivery in four PRs by layer.

Earlier decisions kept: intimate slots are NPC only; Legendary items are never sold or crafted; changing gear and using potions costs no action point; a servant for life cannot be forced; the Player may dress and undress an NPC freely; NPCs have no Health.

## 3. Goals, non-goals, anti-goals

**Goals**
1. Four intimate slots and two underwear slots, with 15 new worn items.
2. Weekly effects by Mind, and NPCs who take pieces off by themselves.
3. Four potions, condoms, three books and two gift stones.
4. The owner's 11 recipes, and a shelf at the Drug Store.
5. A pheromone that follows Lust, and a Lust that can fall again.

**Non-goals**
- NPCs who buy or use items by themselves: needs an allowance, later.
- Effects of a condom on pregnancy: Pregnancy mode.
- Items for the Player to wear or drink, other than the Heal Potions of today.
- Legendary adult items, pictures (P7-ART), brothel clients (P7-F).

**Anti-goals (a failure even if it works)**
- An item alone makes wear permanent.
- An NPC loses or destroys an item, or takes herself to naked.
- A potion that opens lifelong service or any other lasting gain for free.
- The Town Market offers ordinary gear less often than today.
- Crafting an item to sell it again makes money.

## 4. Approaches

- **A, by layer, four PRs (owner's choice).** Data and save, then weekly rules, then commands and crafting, then screens. One save change and few reviews; the new screen comes last.
- **B, by item group, five or more PRs.** Something to play earlier, but more reviews and the same screens changed several times.

## 5. Slots and worn items

### 5.1 Slots
`nipple`, `vagina` and `anus` exist in the type and are closed; they open. New: `mouth`, `bra`, `panties`. All six are NPC only. One item per slot.

### 5.2 Items (TRIAL)
Value is the weekly Arousal of §6.1. Prices follow today's rarities: common 5, rare 15, epic 40 Money.

| Slot | Common | Rare | Epic |
|---|---|---|---|
| Nipple (piercings) | Nipple Ring, 1 rising to 3 | Nipple Barbell, 1 rising to 4 | Gem Barbell, 1 rising to 5 |
| Vagina (toys) | Bullet Vibrator, 2 | Dildo, 3 | none |
| Anus (toys) | Buttplug, 2 | none | Gem Buttplug, 4 |
| Mouth (toy) | Mouth Gag, 2 | none | none |
| Bra | Lace Bra, beauty 2 | Satin Bra, beauty 4 | Silk Bra, beauty 6 |
| Panties | Lace Panties, beauty 2 | Satin Panties, beauty 4 | Silk Panties, beauty 6 |

The fifteenth item is the **Used Condom** (common accessory, Necklace slot, value 1). It only comes from use (§8.2).

A piercing starts at 1 and gains 1 for every 4 weeks worn without a break, up to its limit. Taking it off or changing it starts the count again.

### 5.3 Underwear
A sensual bra or pair of panties lies over the basic piece and counts as one for the Braless and Pantieless states. The basic flags do not change. Exposure does not change.
- Date: outfit beauty and underwear beauty are added before the existing division by 5.
- Intimacy: consent +2 for each sensual piece.
- Light NPC: Stress +1 a week for each piece.
- Dark NPC: at least one sensual piece removes the boredom of §6.3.

### 5.4 Mouth Gag
While she wears it: obedience +1 a week; Talk is unavailable; Intimacy with the mouth is unavailable; negotiation counts 20 lower at posts of the Trade group (Town Market, Town Hall). Toys in other slots never block Intimacy: they come off for the act by themselves.

## 6. Weekly effects (TRIAL)

Light means Mind below 40, Dark 60 or more, as today. What she wears when the week closes counts for the whole week. NPCs in the Mansion follow the same rules.

### 6.1 Arousal
Add the values of all worn toys, piercings and the Used Condom. A Dark NPC gets the sum; others get half, rounded up. At most **+8 a week** for one NPC. The gain comes after the horny rule of that week, so the Player has a week to respond before Arousal of 80 matters.

### 6.2 Stress and taking off, Light
- Stress +2 for each toy, piercing or Used Condom, at most +6, plus §5.3.
- One roll a week if she wears at least one of these or a sensual piece: **40% − 0.3 × obedience, never below 10%**. On success she takes off one of them, drawn at random.

### 6.3 Boredom, Dark
Only while she wears no sensual underwear.
- **Work set:** Stress +2 and obedience −1 a week. She never takes it off.
- **Casual with exposure 0:** Stress +1 a week, and one roll: **30% − 0.2 × obedience, never below 10%**. On success she takes off all Casual pieces, only if her rags are on.
- Casual with exposure 1, Lewd sets and rags do not bore her.

### 6.4 Where a piece goes
First to a free place in the inventory, then to the temporary storage (3 weeks). If neither has room for every piece she wants to take off, she keeps them on and nothing is reported. The Player may dress her again at any time. The Letters say who took off what: "Marit took off her Buttplug: she hated it." and "Marit took off her Casual clothes: they bored her."

### 6.5 Wear from long use
A toy, a gag or a piercing acts on one part: nipple on breast, vagina on vagina, anus on ass, mouth on mouth.
- During the first 3 weeks nothing changes.
- From week 4 without a break, that part gains +3 wear a week and does not rest. This gain never lifts wear above **74**, and never counts as a used week toward permanent wear.
- If use by people already brought the part to 75 or more, the item adds nothing, but the part still does not rest.
- Taking the item off lets the part rest as today.

### 6.6 Lust and pheromone
- From week 4 with any toy or piercing: Lust +1 a week (once, not per item).
- A week with no Intimacy with the Player, no Lust Potion, no Lust Book and no item of §5.2 other than underwear: Lust falls by 1, never below her own base (`lustBase`, 20 to 40, already stored and unused).
- **Pheromone:** if Lust rose by 5 or more since the week opened, the chance is 10% for each point of the rise, at most 60%. On success she is Alluring for the next 2 weeks, whatever her Mind.
- The order of scents stays: perfume, then Heavy, then Alluring, then Pleasant. Long wear can therefore turn the pheromone into Heavy.

## 7. Potions (TRIAL)

Given from the inventory during planning, to any owned NPC, at no action point. One dose of each kind per NPC per week. An open refusal blocks it, as with other care.

| Potion | Effect at once | Afterwards | Price | Recipe (Hospital or Drug Store) |
|---|---|---|---|---|
| **Lust** (rare) | Arousal +30, Lust +5 | nothing | 8 | Red Leaf × 2 |
| **Love** (rare) | affection +10; consent +10 for Date and Intimacy this week | at End Week the affection she gained from it goes away | 15 | Red Leaf + Purple Leaf |
| **Berserker** (rare) | combat +10 this week and next, no second dose meanwhile | Stress +15 when it ends | 8 | Red Leaf + Green Leaf × 2 |
| **Mindbreak** (epic) | obedience +20, Mind +15, trust −15, resentment +10, Stress +20 | nothing; care brings the numbers back | 40 | Purple Leaf × 2 |

- Love: the game stores how much affection the dose really added (she may be near 100) and removes exactly that at the start of End Week, before the lifelong question, the horny rule and the NTR step read affection. Affection never goes below 0.
- Berserker: the bonus joins the skills where item bonuses do, and the total stays within 100.
- Mindbreak: Slaves and Servants only. A lifelong servant refuses: "She serves you by choice. She will not drink this."

## 8. Condoms, books and gifts (TRIAL)

### 8.1 Books
Given like potions; at most one book per NPC per week; the book is used up.

| Book | Effect |
|---|---|
| **Lust Book** (rare) | Lust +5, vagina Sex-exp +5, no wear |
| **Perverse Book** (rare) | Mind +5, ass Sex-exp +5, no wear |
| **Magic Book** (epic) | +3 to one skill the Player chooses, at most 100 |

A Light NPC gets Stress +3 from the first two.

### 8.2 Condoms
The Player may add one condom from the inventory to an Intimacy action or to a request she makes. It is used only if the act happens, also after a refusal that is then forced.
- That act adds no load, so it causes no wear. The first act of a week causes almost none today, so it helps from the second on.
- **Magic Condom:** the same, and after the act Lust +1 and Arousal 10.
- A **Used Condom** then enters the inventory. With no free place it is gone, and nothing is refused.
- Everything else about the act, its body record included, stays as today.

### 8.3 Gift stones
Rose Quartz and Maiden Pearl (rare). Given with the Gift action, one action point, affection as for any rare gift. Rose Quartz moves Mind +5, Maiden Pearl −5. The Gift action takes items from the inventory as well as from the temporary storage.

## 9. Where items come from

### 9.1 Drug Store
Needs a built and enabled Drug Store. The Hospital sells the potions only.
- **Always:** the four potions, Condom (3), Water, Purple Powder and Black Powder (1 each).
- **Weekly shelf:** 2 common, 1 rare and 1 epic, drawn from the items of §5.2 (not the Used Condom) and the gift stones. One shelf for all Drug Stores, drawn with a new seeded stream.

The Town Market and the weekly find leave every P6-C item out, so their draws stay exactly as today.

### 9.2 Materials
Steel (rare, metal), Water, Purple Powder, Black Powder, Purple Paint, Black Paint (common) and Book (common). **Steel drops at the Mine** with its own weekly roll of 6% for each Mine with a working NPC, so Silver does not drop less often.

### 9.3 Recipes
The Smithy makes everything here except the potions of §7, and now accepts the paper family. An order still takes at most one finished item; books without a power and paints are materials.

| Owner's recipe | Result |
|---|---|
| Rubber × 2 | Condom |
| Water + Purple Powder | Purple Paint |
| Purple Paint + Condom | Magic Condom |
| Steel + Rubber | Dildo |
| Water + Black Powder | Black Paint |
| Black Paint + Rubber | Buttplug |
| Amethyst + Buttplug | Gem Buttplug |
| Paper × 2 | Book |
| Book + Amethyst | Magic Book |
| Book + Dildo | Lust Book |
| Book + Buttplug | Perverse Book |

Claude's additions: Iron × 2 → Nipple Ring; Ring + Silver → Barbell; Barbell + Gold → Gem Barbell; Rubber + Linen → Mouth Gag; Rubber + Iron → Bullet Vibrator; Linen × 2 → Lace Bra or Lace Panties; + Wool → Satin; + Silk → Silk.

Fees: paints, Book and Condom 1; common worn items 1; rare 3; epic 8, but 10 for the Gem Buttplug, which skips a tier; potions 2, Mindbreak 8. Crafted-only items need a price for resale: Magic Condom 8 (rare), Lust Book and Perverse Book 15, Magic Book 30, Used Condom 0. Resale stays 30%. A test proves that no recipe sells for more than its inputs and fee.

### 9.4 Storage
The temporary storage grows from 10 to 20 places. When an NPC is sold, released or leaves, her gear fills free inventory places first, then the storage. If it still does not fit, today's rule stays: a sale is refused, and an NPC who leaves takes it with her.

## 10. Screens

- **Equipment tab:** an "Intimate" group with Nipple, Vagina, Anus, Mouth, Bra and Panties. Each item shows its weekly effect on *this* NPC, for example "Arousal +2, Stress +2, may take it off (25%)".
- **Body tab:** the card of a region names the item worn there and, from week 3, warns "Another week will start to wear this part."
- **Her sheet:** buttons for potions and books beside the care buttons, with the game's own refusal. A Lust arrow shows rise or fall this week. Scent says why: "Alluring: her Lust rose fast".
- **Actions:** a condom choice for Intimacy and for a request; the gift list shows inventory and storage.
- **Drug Store:** the fixed goods and the weekly shelf.
- **Letters:** pieces taken off, potions that ended, a new pheromone.
- Every value also has text, not colour alone. Picture frames stay empty.
- The check behind the care and potion buttons stops copying the whole game, which also fixes the known 0.1 to 0.2 seconds with 100 NPCs.

## 11. Data, save and determinism

New state, all in one change:
- Per NPC in `condition`: `lustOpen` (Lust when the week opened), `pheromoneUntil` or null, `worn` (for each of the four intimate slots: item id and weeks), `doses` (last week of each potion or null), `loveGain`, `berserkUntil` or null, `bookWeek` or null.
- In `items`: `drugShelf`. In a pending refusal: `condom` (item id) when one was chosen.

Rules:
- Ruleset `tile-society-20` with an upgrade from 19 on a copy; a failure leaves the old save untouched (LAW-06). Older saves use the same chain. Owned NPCs start with `lustOpen` equal to their Lust and everything else empty; the shelf is drawn for the current week. No item, stat or offer changes at the upgrade.
- Every new roll has its own named seeded stream (LAW-03): taking off, pheromone, Steel, shelf. No existing stream gains or loses a draw.
- Commands are all-or-nothing (LAW-04). Stats stay within 0 to 100.
- Limits: a 100-NPC save under 1 MiB, median End Week with 100 NPCs under 50 ms, first download under 250,000 B gzip (220,631 B now). The new texts load with the NPC sheet.

## 12. Order inside End Week

1. Love wears off, before anything reads affection.
2. The existing steps up to the horny rule, harassment and load, unchanged.
3. Wear of the week, with §6.5.
4. The outfit effects of today, then §5.3, §5.4, §6.1, §6.2 (Stress) and §6.3 (Stress).
5. Lust of §6.6, then the pheromone roll, then `lustOpen` for the new week.
6. Taking off (§6.2, §6.3); week counts of the pieces still worn go up by one.
7. Berserker, pheromone, perfume and marks that end are removed.

## 13. Delivery (four PRs)

| PR | Content |
|---|---|
| **1** | Items, materials, recipes in data, six slots open, storage 20, ruleset 20 and upgrade, gear returns to the inventory first. New items cannot be obtained yet |
| **2** | Weekly rules §5.3, §5.4, §6, with plain lines in the Letters |
| **3** | Drug Store shelf and goods, Steel, crafting, potions, books, condoms, gifts, fast check for the buttons |
| **4** | Screens of §10 |

Checks: a 60-week simulation in PR 2 must keep the share of exhausted NPCs within 5 points of today's when no P6-C item is used; the guard bot (500 seeds, no failure) runs for PR 2 and PR 3 with the new commands.

## 14. Risks

- **Dark workers tire sooner.** Work clothes add 2 Stress to the 4 of work: exhausted after about 17 weeks instead of 25. This hits existing games. Until PR 3 there is no underwear to prevent it, so **the discomfort of §6.3 is switched on in PR 3, not PR 2**.
- **Lust that falls** lowers consent in games where the Player ignores an NPC. At 1 a week it takes 20 weeks to lose 10 points of consent.
- **Mindbreak for lifelong service.** It brings obedience 50 nearer, but affection 75 is still needed, and trust and resentment fall behind.
- **Many weekly lines.** One line per NPC and week for pieces taken off.

## 15. Calls made by Claude (check while reading)

1. The two chances of taking off (§6.2, §6.3) and that obedience lowers them.
2. A Light NPC may also take off sensual underwear, but not a Lewd set.
3. Dark NPCs are bored by Casual of exposure 0 only; masterwork Casual tops and bottoms (exposure 1) are fine, and one sensual piece also cures boredom in Casual.
4. The Used Condom sits in the Necklace slot.
5. Recipes for the items the owner named without one, and the potion recipes.
6. "Perverse Book" and "Magic Condom" as English names.
7. Steel has its own roll at the Mine; the Drug Store has a shelf of four.
8. A Mouth Gag costs 20 negotiation in the Trade group.

## 16. Open questions

None block G1.
