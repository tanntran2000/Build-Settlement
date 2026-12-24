# Lipstick, kiss prints and clue scenes (design spec v0.2)

**Status:** v0.2, with the owner's changes to v0.1 (§2, points 6 to 10), waits for the owner's approval (G1). It authorises no code. Order chosen by the owner, 2026-12-24, verbatim: "Son môi ngay sau C4". Every number is TRIAL, lives in data and can change without a code change.

All NPCs are adult women (18 or older), and so is everyone they meet. Text is evocative, short and never graphic; nothing is youth-coded. No picture is drawn here.

## 1. Intent

A kiss leaves something behind. The colour on her lips helps her in one way and costs her in another, and the print it leaves tells a story: to the other women who see it on the Lord, and to the Lord who sees it where it should not be. The Player should feel surprise first, then doubt, then choose what to do with it.

## 2. Authority

The owner's words are in `2026-12-24-lipstick-notes.md`, all verbatim there. In short:
1. Lipstick; a kiss prints on whatever it touches, and prints show on everyone's body.
2. "Dấu son có hậu quả."
3. Fruit colours, each with a bonus of its own.
4. A man who leaves her room, a secret meeting at a place, or a moment on a Date while the Player buys food; the act is recorded and prints are left.
5. "Chọn phản ứng ngay."
6. Only an NPC with the Tsundere trait is jealous of a print on the Lord; in the Mansion many prints are normal ("theo hướng harem").
7. A bath washes prints off the Lord.
8. A woman who is caught is flustered; the lighter she is, the more likely she wipes her lips in haste and smears them, and the Lord can see the smear.
9. Both events exist, the smear and the untouched lipstick. A Light one may also forget, so that the print stays on the stranger.
10. A light pink that brings everyone except the Player closer to her faster, and so the route too, "nhưng đừng quá nhanh".

Earlier decisions kept: "NTR chỉ diễn ra đối với các NPC nằm ngoài mainson"; what the Player allows is no betrayal; the route is always on; no graphic text; a Dark NPC does it openly, a Light one hides it.

## 3. Goals, non-goals, anti-goals

**Goals:** six lipsticks; prints on NPCs and on the Lord; a Tsundere trait; a bath; clue scenes with smeared, forgotten and untouched lipstick, and a reaction at once.

**Non-goals:** a Kiss action of its own; lipstick for the Player; NPCs who buy lipstick (needs an allowance); recipes; pictures (P7-ART); new buildings.

**Anti-goals (a failure even if it works):**
- A clue that is false. Every clue comes from something that really happened.
- A scene with an NPC who never showed a sign: Pure, in the Mansion, or below the bond gate.
- A scene every week, so that it becomes a chore.
- A different week for a save in which nobody wears lipstick and nobody is on the route.

## 4. Approaches

- **A, on top of the route (recommended).** Prints are a third kind of mark; clue scenes read the events that the route already makes. Only the Date scene makes a new act. Small, and every existing rule for allowing, letting go and discovery still holds.
- **B, a separate scene system.** More freedom for stories, but a second set of rules about who cheats with whom, which would soon disagree with the first.

## 5. Lipstick

Put on like a perfume: a consumable, no action point, no slot. It does not use the Mouth slot. One colour at a time; a new one replaces the old one. It lasts 4 weeks, Strawberry 2. With a Mouth Gag on it cannot be put on, it leaves no print, and its bonus rests.

| Colour | Price | Bonus | Price of it |
|---|---|---|---|
| **Lychee** (light pink) | 5 | closeness with other NPCs +1 a week | every man who comes close to her gains 1 more Live for that event, at most 1 a week |
| **Cherry** (red) | 5 | consent +5 for a Date | harassment chance +5 points |
| **Strawberry** (bright pink) | 5 | Talk and Gift: affection +1 more | lasts only 2 weeks |
| **Peach** (orange) | 5 | Stress −2 a week | smudges: its prints last 2 weeks |
| **Grape** (purple) | 15 | Lust +1 a week | a Light NPC: Stress +2 a week |
| **Blackberry** (black) | 15 | obedience +1 a week | affection from Talk and Date −1, never below 0 |

**Lychee is slow on purpose.** A harassment gives 4 or 6 Live today and an Encounter 6; Lychee makes that 5 or 7, and 7. A full tier of 25 comes about one event sooner, not more.

Sold at the Drug Store at any time. A Light NPC is Mind below 40, as elsewhere.

## 6. Prints

A print is `{ from, colour, region, untilWeek }`. `from` is the NPC who wore the lipstick.

- **On the Lord:** a Date or an Intimacy with her agreement, while she wears lipstick and no gag, leaves one print: Date on the cheek, hand or neck; Intimacy on the neck, chest or belly. At most 6.
- **On an NPC:** at End Week two lovers (P7-D bond) print on each other when one of them wears lipstick. Regions are those of bruises.
- **On a man or a thing:** only inside a clue scene (§8). It is text, not state.
- A print fades at the End Week of its week; Peach one week later. Prints never touch wear, scent or marks, and do not push out bruises.

## 7. Prints on the Lord: harem, Tsundere and the bath

**Nobody minds** as a rule. The household is a harem, and a Lord with many prints is normal: no resentment, no jealousy, no loss of consent.

**Tsundere** is the exception. It is a new trait, drawn from a random stream of its own, so that no other part of a generated NPC changes: 15 % of new NPCs, and the same draw for those in an old save. It stands beside her preference and her flaw and does not replace them.

When the Player takes a Talk, Date or Intimacy with a Tsundere while he carries a fresh print of **another** NPC, once a week for each:
- she scolds him: consent −5 for that action, resentment +2;
- and she cares more than she admits: attraction +1.

A Tsundere whose own print is on him is pleased and denies it: affection +1.

**Bath.** A new action of the Lord in the Mansion: 1 action point, all prints on him are gone. It asks for no building. His page lists the prints first, so he can decide whether a bath is worth it before he visits her.

## 8. Clue scenes

### 8.1 When
Only for an NPC on the route (`onRoute`), of tier Curious or higher, not let go. **At most one scene a week in the whole game**, and at most one in 4 weeks for each NPC.

Two scenes. When she wears lipstick, each of them also shows what became of it (§8.2).

| Scene | What it comes from | Trigger |
|---|---|---|
| **The man at her door** | an Encounter of the last End Week that the Player did not discover | his first Talk, Gift or Order rest with her this week, 50 % |
| **While he was away** | new: happens now | after a successful Date: Curious 10 %, Willing 20 %, Corrupted 35 % |

**While he was away:** the Lord goes to buy food; she is alone with a stranger or one of her regulars for a moment. One act of the mouth, Kissing (70 %) or Oral (30 %), goes into her Body history as cheating. The lane gains half of an Encounter (+3 Live). The Date keeps its result. Never with a gag. 
If the Player already allowed that man and that kind of event, there is no scene, only an open line.

### 8.2 Flustered, and what her lips tell
She did not expect him and is flustered. A Dark NPC recovers fastest and may enjoy it. With lipstick on, one of three things happens:

| What the Lord sees | Chance | What it gives him |
|---|---|---|
| **Smeared:** she wiped her mouth in haste, and the colour runs past her lips | 75 % at Mind 0, falling to 15 % at Mind 100 | Ask her: truth +10 |
| **Forgotten:** her lips look perfect, but her print is still on the stranger | 25 % | Ask her: truth +20; a regular is recognised at once |
| **Untouched:** she hides nothing, the colour and the print are both there | the rest: 0 % at Mind 0, 60 % at Mind 100 | Ask her: she admits it |

Without lipstick there is only her hurry, her breath and her eyes, and no bonus. A smear stays on her body map until the end of the week, as a clue the Player may also find there.

### 8.3 The reaction
The scene opens at once and names no man. Until it is answered, no other action with her is possible; everything else is. At End Week an open scene counts as "say nothing".

| Reaction | Cost | Result |
|---|---|---|
| **Ask her** | none | chance of the truth = 30 % + trust / 2 + what her lips tell (§8.2), at most 90 %. Truth: the event is discovered and its Confrontation card opens. Else an excuse, trust −3 |
| **Say nothing** | none | that lane Live +2; nothing else |
| **Follow in secret** | 1 action point | the man is identified, the event is discovered, one Peek view is shown with its Arousal; 15 % that she notices, as with a Peek |

A Dark NPC never gives an excuse: when she does not tell, she smiles and lets him wonder (same numbers).

### 8.4 Text
Two or three short sentences for each scene and mood (Light, middle, Dark), and for each of the three states of her lips, in data, for example: "You come back with two warm pies. Her cherry lipstick is smudged, and a man by the wall wipes his mouth." Every line passes the content rules above.

## 9. Screens

- **NPC sheet:** the colour she wears and how long; prints by name, colour and region on the body map.
- **The Lord's page:** a short list "On you now", by region, with name and colour. No body picture.
- **The Bath button** stands under that list.
- **Drug Store and gift panel (C4):** the six lipsticks with bonus and price in numbers.
- **Scene card:** text, an empty picture frame, three buttons with their numbers, keyboard and 375 px touch.
- **Letters:** what a Tsundere said, a scene that was left open.

## 10. State, save and random streams

- Ruleset 21. New: `condition.lipstick`, `condition.prints`, `player.prints`, `player.scene`, `npc.ntr.lastSceneWeek`, `condition.smearWeek`, the Tsundere trait. The upgrade from 20 fills them empty and draws the trait.
- New random salts only; without lipstick and without the route, every week stays as before.
- All commands are all-or-nothing. New: `APPLY_LIPSTICK`, `ANSWER_SCENE`, `BATHE`.
- A departed, sold or released NPC takes her prints and her scene with her; the prints she left on others keep her name until they fade.

## 11. Delivery

Three PRs after C4: **L1** items, colours, state, the trait and ruleset 21; **L2** prints, Tsundere, bath and scenes; **L3** screens. Guard bot 500 seeds with the new commands before L2 is merged. End Week with 100 NPCs stays below 50 ms, first download below 250,000 B.

## 12. My calls, for the owner to check

1. Tsundere: 15 % of NPCs; she scolds him but is a little more drawn to him.
2. The bath costs 1 action point and needs no building.
3. The light pink is called Lychee; Strawberry becomes the bright pink.
4. Lychee also helps friendships among the NPCs, so it is not only a risk.
5. The three states of her lips are chances that follow Mind; nothing is certain, except that Mind 0 never leaves it openly.
6. Clues are always true, and at most one scene a week in the whole game.

**Not changed here:** the older rule by which an NPC with affection 60 or more grows jealous when other NPCs get more of the Lord's attention. It is not about prints. Whether the harem idea should change it too is a separate question for the owner.
