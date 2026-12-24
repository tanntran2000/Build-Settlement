# Lipstick, kiss prints and clue scenes (design spec v0.1)

**Status:** v0.1, waits for the owner's approval (G1). It authorises no code. Order chosen by the owner, 2026-12-24, verbatim: "Son môi ngay sau C4". Every number is TRIAL, lives in data and can change without a code change.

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

Earlier decisions kept: "NTR chỉ diễn ra đối với các NPC nằm ngoài mainson"; what the Player allows is no betrayal; the route is always on; no graphic text; a Dark NPC does it openly, a Light one hides it.

## 3. Goals, non-goals, anti-goals

**Goals:** five lipsticks; prints on NPCs and on the Lord; other NPCs react to a print; three clue scenes with a reaction at once.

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
| **Cherry** (red) | 5 | consent +5 for a Date | harassment chance +5 points |
| **Strawberry** (pink) | 5 | Talk and Gift: affection +1 more | lasts only 2 weeks |
| **Peach** (orange) | 5 | Stress −2 a week | smudges: its prints last 2 weeks |
| **Grape** (purple) | 15 | Lust +1 a week | a Light NPC: Stress +2 a week |
| **Blackberry** (black) | 15 | obedience +1 a week | affection from Talk and Date −1, never below 0 |

Sold at the Drug Store at any time. A Light NPC is Mind below 40, as elsewhere.

## 6. Prints

A print is `{ from, colour, region, untilWeek }`. `from` is the NPC who wore the lipstick.

- **On the Lord:** a Date or an Intimacy with her agreement, while she wears lipstick and no gag, leaves one print: Date on the cheek, hand or neck; Intimacy on the neck, chest or belly. At most 6.
- **On an NPC:** at End Week two lovers (P7-D bond) print on each other when one of them wears lipstick. Regions are those of bruises.
- **On a man or a thing:** only inside a clue scene (§8). It is text, not state.
- A print fades at the End Week of its week; Peach one week later. Prints never touch wear, scent or marks, and do not push out bruises.

## 7. Who reacts to a print on the Lord

When the Player takes a Talk, Date or Intimacy with an NPC while he carries a fresh print of **another** NPC, she sees it, once a week for each NPC:

| Who sees it | Effect |
|---|---|
| affection 60 or more (the existing jealousy limit) and not Dark | resentment +2 inside the existing weekly limit of 10, consent −5 for that action |
| flaw `jealous` | the same, resentment doubled as today |
| Dark (Mind 60 or more), or preference `novelty` | Arousal +5, no resentment |
| everyone else | nothing |
| her own print | affection +1 |

There is no button to wash a print off: the order of the visits is the decision. The Lord's prints are listed on his own page before he chooses.

## 8. Clue scenes

### 8.1 When
Only for an NPC on the route (`onRoute`), of tier Curious or higher, not let go. **At most one scene a week in the whole game**, and at most one in 4 weeks for each NPC.

| Scene | What it comes from | Trigger |
|---|---|---|
| **The man at her door** | an Encounter of the last End Week that the Player did not discover | his first Talk, Gift or Order rest with her this week, 50 % |
| **A print in the wrong place** | the same, and she wore lipstick | the same moment, instead of the first scene, 50 % |
| **While he was away** | new: happens now | after a successful Date: Curious 10 %, Willing 20 %, Corrupted 35 % |

**While he was away:** the Lord goes to buy food; she is alone with a stranger or one of her regulars for a moment. One act of the mouth, Kissing (70 %) or Oral (30 %), goes into her Body history as cheating. The lane gains half of an Encounter (+3 Live). The Date keeps its result. Never with a gag. With lipstick on, the scene shows the smudge and the print; without it, only her breath and her eyes.

If the Player already allowed that man and that kind of event, there is no scene, only an open line.

### 8.2 The reaction
The scene opens at once and names no man. Until it is answered, no other action with her is possible; everything else is. At End Week an open scene counts as "say nothing".

| Reaction | Cost | Result |
|---|---|---|
| **Ask her** | none | chance of the truth = 30 % + trust / 2, Dark +20, at most 90 %. Truth: the event is discovered and its Confrontation card opens. Else an excuse, trust −3 |
| **Say nothing** | none | that lane Live +2; nothing else |
| **Follow in secret** | 1 action point | the man is identified, the event is discovered, one Peek view is shown with its Arousal; 15 % that she notices, as with a Peek |

A Dark NPC never gives an excuse: when she does not tell, she smiles and lets him wonder (same numbers).

### 8.3 Text
Two or three short sentences for each scene and mood (Light, middle, Dark), in data, for example: "You come back with two warm pies. Her cherry lipstick is smudged, and a man by the wall wipes his mouth." Every line passes the content rules above.

## 9. Screens

- **NPC sheet:** the colour she wears and how long; prints by name, colour and region on the body map.
- **The Lord's page:** a short list "On you now", by region, with name and colour. No body picture.
- **Drug Store and gift panel (C4):** the five lipsticks with bonus and price in numbers.
- **Scene card:** text, an empty picture frame, three buttons with their numbers, keyboard and 375 px touch.
- **Letters:** who saw a print, what faded, a scene that was left open.

## 10. State, save and random streams

- Ruleset 21. New: `condition.lipstick`, `condition.prints`, `player.prints`, `player.scene`, `npc.ntr.lastSceneWeek`. The upgrade from 20 fills them empty.
- New random salts only; without lipstick and without the route, every week stays as before.
- All commands are all-or-nothing. New: `APPLY_LIPSTICK`, `ANSWER_SCENE`.
- A departed, sold or released NPC takes her prints and her scene with her; the prints she left on others keep her name until they fade.

## 11. Delivery

Three PRs after C4: **L1** items, colours, state and ruleset 21; **L2** prints, reactions and scenes; **L3** screens. Guard bot 500 seeds with the new commands before L2 is merged. End Week with 100 NPCs stays below 50 ms, first download below 250,000 B.

## 12. My calls, for the owner to check

1. Lipstick is put on like a perfume and does not use the Mouth slot.
2. A print cannot be washed off.
3. Clues are always true, and at most one scene a week.
4. The food on a Date is part of the scene; it costs no Money and no action point.
5. Lovers among the NPCs print on each other too.
