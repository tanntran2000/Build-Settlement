# P6-C adult items: design talk notes (not a spec)

**Status:** G0, design talk open since 2026-12-23. Nothing here authorises code. All NPCs are adult women (18 or older); mechanics and evocative, non-graphic text only. Pictures stay empty frames.

## Owner, verbatim

2026-12-23, on how the items should work:

> đồ 18+ các item này sẽ đi theo các hướng
>
> * nếu NPC light thì thêm stress và có khả năng tỉ lệ % tháo món đồ ra. Khi tháo đồ quay về kho
> * Nếu NPC Dark thì thêm arousol và nếu mặc các món đồ ko hở hang thì sẽ cảm thấy nhàm chán và cũng có tỉ lệ tháo đồ đó ra
> * mùi hương ngoài việc dựa vào số lần quan hệ thì tỉ lệ tăng mùi hương pheromenon cao khi lust tăng nhanh
> * các món đồ thiên về accessory như butt plug, bullet vibrator, dildo,... tăng tỉ lệ Arousol khi đeo. Các món có ảnh hưởng trực tiếp đến cơ thể gây tạo cảm giác kích thích về sau cũng tăng như nipple ring, nipple babel,...
> * đeo các món kích thích này lên cơ thể quá lâu cũng tạo nên sự thay đổi của cơ thể nhưng ko biến nó thành mãi mãi

This answers Claude's question "weekly effect (A) or only during Intimacy (B)" in favour of a weekly effect.

2026-12-23, asked whether a Dark NPC may take off Work clothes while she has a post:

> ko cởi đồ work nhưng bị debuff giảm tinh thần và gây khó chịu

On special underwear ("Nội y giúp hết chán" chosen over "only for looks"):

> Nội y giúp hết chán

The option he chose, as Claude put it: a Dark NPC who wears sensual underwear under Work clothes feels no discomfort and keeps the work bonus; a Light NPC in it gets a little Stress; it also raises the result of Date and Intimacy.

2026-12-24, on the Mindbreak potion (chosen over "breaks her for good"):

> Mạnh nhưng trả giá

The option he chose, as Claude put it (TRIAL numbers): obedience +20 and Mind +15 toward Dark; in return trust −15, resentment +10, Stress +20. She keeps her character, and care brings the numbers back.

2026-12-24, on the mouth gag (chosen over dropping it):

> Thêm ô Mouth

The option he chose, as Claude put it: a fourth intimate slot. A gag raises Arousal and obedience, but she cannot talk: no Talk action, and a weaker result at the Town Market and Town Hall.

## Claude's proposals shown to the owner, not yet approved

- Condom: less wear from that Intimacy, then becomes a used condom accessory. Magic condom: the same, plus Lust and Arousal. Lust book: Lust and a little Sex-exp, no wear. The buttplug book: Mind toward Dark. Magic book: one work skill. Rose Quartz / Maiden Pearl: gifts that move Mind to Dark / Light.
- NPCs who buy and use potions by themselves wait until NPCs have an allowance. In P6-C only the Player uses items on them.
- Steel drops at the Mine; Water and the two powders are sold at the Drug Store. Potions and condoms are sold at the Drug Store; toys, piercings and underwear join the Market draw and the recipes.
- Potions work at once, one dose of each kind per NPC per week (TRIAL): Lust = Arousal +30, Lust +5, pheromone more likely that week. Love = affection +10 and easier consent that week, then −5 affection. Berserker = combat +10 for 2 weeks, then Stress +15.
- Dark in Work clothes: Stress +2 and obedience −1 a week (TRIAL). NPCs have no separate morale number, so Stress carries it.
- High obedience lowers the chance that a Light NPC takes an item off. A full inventory uses the existing temporary storage (3 weeks). The weekly Letters say who took off what, and why.
- Pheromone: looks at how much Lust rose in the week.
- Toys (buttplug, vibrator, dildo) work from the first week; piercings (ring, barbell) grow with the weeks worn.
- Worn too long: the part wears, but an item alone never makes the wear permanent; it recovers with rest.
- Middle Mind: slightly more Arousal, never takes items off.
- Told him: Arousal of 80 or more feeds the existing rule that a neglected NPC may look for another man. Kept on purpose.

## Earlier decisions that still hold

- Three intimate slots (Nipple, Vagina, Anus), NPC only (2026-11-11).
- Four rarities; Legendary is never sold or crafted.
- Named for P6-C: bra and panties beyond the basic set, buttplug, dildo, mouth gag, condom (a used one becomes an accessory), Lust, Love, Mindbreak and Berserker potions, Rose Quartz (toward Dark), Maiden Pearl (toward Light).
- Recipe ideas (2026-11-15): Rubber + Rubber → Condom; Water + purple powder → purple paint; purple paint + Condom → Magic condom; Steel + Rubber → Dildo; Water + black powder → Black Paint; Black Paint + Rubber → Buttplug; Amethyst + Buttplug → Gem buttplug; Paper + Paper → Book; Book + Amethyst → Magic book; Book + Dildo → Lust book; Book + Buttplug → a second adult book.

## Conflict check against `main` `e83a1512` (2026-12-24)

Asked by the owner, verbatim: "từ các ý trên so lại với khung nền hiện tại và xem có xảy ra khung đột không? Nếu có hãy thống kê và đưa ra hướng đi phù hợp". He approved all 11 and the frame on 2026-12-24, verbatim: "Duyệt khung và 11 hướng".

| # | Idea | What the game does today | Direction |
|---|---|---|---|
| 1 | Toys change the body, never for good | Wear of 75 or more for 4 used weeks becomes permanent (`condition/rules.ts` `applyWearWeek`) | Toy wear stops at 74 and never counts as a used week |
| 2 | Pheromone when Lust rises fast | Only Player Intimacy raises Lust (+2) and nothing lowers it | Potion, book and long wear raise Lust; without stimulation it falls 1 a week to her base; a rise of 5 or more in a week gives a chance of pheromone |
| 3 | 4 intimate slots and 2 underwear slots | Her gear returns to a temporary storage of 10; she could wear 14. A sale is refused, and an NPC who leaves keeps everything (`returnEquippedToStorage`) | Fill free inventory places first, then the storage; raise the storage to 20 |
| 4 | Rose Quartz and Maiden Pearl as gifts | Gift takes items from the temporary storage only, not the inventory | Gifts may also come from the inventory |
| 5 | Love potion +10, then −5 | Net +5 equals a Date without an action point or consent; affection 75 opens lifelong service | The whole +10 goes away again |
| 6 | Mindbreak | A lifelong servant cannot be forced (P7-C) | Slaves and Servants only |
| 7 | Condom lowers wear | The first act of a week causes no wear, so it helps only from the second | Keep, plus no extra Stress for a Light NPC; its main use comes with Pregnancy mode |
| 8 | The owner's recipes | One finished item per order; the paper family has no workshop | Books and paints are materials; the Smithy accepts the paper family |
| 9 | Adult items in the Market | 8 offers drawn from 76 items; more items push out the old gear | Sold at the Drug Store with an own weekly shelf; the Market and the weekly finds stay as they are |
| 10 | A Dark NPC takes off covered clothes | Without rags underneath she would be naked, with more harassment | She takes them off only when her rags are on |
| 11 | Toys raise Arousal | At Lust 40 she reaches 80 in 20 weeks; one toy (+5) makes it 9, four toys 4 | All worn items together give at most +8 a week |

No conflict: NPCs in the Mansion never stray, so toys are safe there; the Player keeps full control and may dress her again; sensual underwear counts as a bra and panties for the badges; long wear raises the mean wear and Heavy scent beats the pheromone, a natural price; one save change (`tile-society-20`) covers everything.
