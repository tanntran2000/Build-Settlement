# P7-H: wandering women and netori (design spec v0.1, approved)

**Status:** v0.1, **G1 approved** by the owner on 2026-12-27, verbatim: "Duyệt spec P7-H". The frame is approved, 2026-12-27, verbatim: "Duyệt khung P7-H". A plan follows; this spec authorises no code. Every number is TRIAL, lives in data and can change without a code change.

All women here are adults of 30 to 49 years, and so is everyone they meet. Text is evocative, short and never graphic. No picture is drawn here; frames stay empty.

## 1. Intent

The mirror of the NTR route: this time the Lord is the other man, and a husband stands to lose her. The Player goes out, meets someone, and decides week by week how far to go while the husband starts to wonder. Winning her should feel earned and a little dangerous, and it should not end the story: the man she left does not forget her.

## 2. Authority

The owner's words are in `2026-12-27-p7h-wandering-women-notes.md`. In short:
1. (2026-11-17) Outings meet married women; a relationship grows by talking and dating; above 50 opens 18+; above 80 each persuasion has 30 %; she then serves as a servant, not a slave.
2. "A. Tự chọn nơi đi": an outing costs 1 action point and the Player picks the place.
3. "A. Có thanh nghi ngờ": the husband has a suspicion meter and comes to the Lord when it is full.
4. "A. Chồng thành tình địch": he becomes her first rival after she leaves him.
5. "A. Có giá phải trả": a failed persuasion costs something.
6. "Duyệt khung P7-H": the rest of the frame, with Affection as the meter, at most three women, six weeks, the three answers to the husband, no Force, a bed and the cap.

Earlier decisions kept: the NTR route runs only for NPCs who live outside the Mansion; the household is a harem and minds nothing, except a Tsundere; a bath washes prints off the Lord.

## 3. Goals, non-goals, anti-goals

**Goals:** outings to three places; women with a home and a husband of their own; suspicion and a confrontation with three answers; persuasion with a price; the husband as a rival afterwards.

**Non-goals:** women losing interest for another man before they join; children and pregnancy; divorce law or gossip through the city; meeting unmarried women; posting her to work before she joins; pictures (P7-ART).

**Anti-goals (a failure even if it works):**
- Pressing Persuade every week until it works.
- A husband who appears without warning, or whom one payment silences for good.
- A woman who can be forced, bought or sold while she is not in the Lord's household.
- A different week for a save in which the Lord never goes out.

## 4. Approaches

- **A, a list of their own (chosen, in the approved frame).** A known woman is a small record with her meters; her full NPC is generated when she joins, from the same key, as market offers work today. Beds, wages, posts, bonds and NTR never see her before that.
- **B, a new status inside the NPC list.** One record from the start, but every rule that walks over the household would need an exception, and a missed one would charge her wages or send her to a post.

## 5. Going out

`GO_OUT { place }`, 1 action point, in Planning, any number of times while points last.

| Place | Needs | Chance to meet someone | Who |
|---|---|---|---|
| **Market** | an operating Market | 50 % | mostly wives of merchants and makers; 80 % like gifts, 20 % like company |
| **Tavern** | an operating Tavern | 45 % | mostly wives of free folk and makers; 80 % like company, 20 % like gifts |
| **The streets** | nothing | 30 % | any class; 50 / 50 |

- Each outing that meets nobody raises the next chance by 15 points, up to 90 %; a meeting resets it. The screen shows the chance.
- An outing without a meeting is still a break: the Lord's Stress −5.
- **A meeting** shows a card: her name, age, looks, what her husband does, and what she seems to like. **Introduce yourself** makes her an acquaintance; **Walk on** ends it. Both are free. An open card at End Week counts as Walk on.
- With three acquaintances the chance is 0, and the screen says why.

## 6. An acquaintance

She has Affection (starts at 10 to 25), Trust (10), and her husband's Suspicion (0). **At most two actions with her a week**; she has a home to go back to. Each costs 1 action point, as with any NPC.

| Action | Result | Suspicion |
|---|---|---|
| **Talk** | Affection +3, Trust +2 | +2 |
| **Gift** | Affection +2 / 4 / 6 / 8 by rarity, as today | +5 |
| **Date** at the Tavern | Affection +5 (doubled by a shared hobby, as today), if she agrees | +8 |
| **Intimacy**, Affection above 50 | the Lord's Arousal and her Body history as today, if she agrees | +10 |

- What she likes gives +2 more: gifts, or dates.
- **Consent** for Date and Intimacy uses today's formula with a term of its own, +35 "she comes by choice", in place of obedience and service status. The screen shows the chance and its reasons.
- **She can say no.** The point is spent and nothing else happens. There is no Force: it covers slaves and servants only.
- **Lipstick** can be her gift. She wears it for its weeks; while she is an acquaintance its colour gives no bonus, but a Date or Intimacy leaves her print on the Lord. If he still carries it at End Week, Suspicion +10. A bath removes the risk. A Tsundere at home reacts to it as to any other print.
- The household does not count her: no jealousy from attention, no neglect reset. The points spent on her are points not spent at home, and that is the price.
- **Not met for 6 weeks**, she stops coming and her place is free. Weeks in which the Lord must stay away (§7) do not count.

## 7. The husband

Suspicion runs from 0 to 100. In a week without any action with her it falls by 15.

- **At 60 a letter warns:** he has asked her where she was.
- **At 100 he comes** at the next Planning, as a card. Until it is answered no action with her is possible; everything else is. An open card at End Week counts as Back off.

| Answer | Cost | Result |
|---|---|---|
| **Pay him** | from the Lord's Purse: free or bound 15, makers 20, merchants and luminaries 40; each further payment to the same man costs 50 % more | Suspicion 50 |
| **Threaten him** | Standing −3; her Trust −10 and Affection −5 | Suspicion 20 |
| **Back off** | Affection −10; no meeting for 4 weeks | Suspicion falls each quiet week |

Pay is not offered when the Purse is too small, and the card says so.

## 8. Asking her to stay

**Persuade**, Affection above 80, 1 action point (one of her two that week). It needs a free bed in a home for NPCs, a place under the cap of 100, and no open card from her husband.

- **30 %:** she comes. She leaves him, moves into the chosen bed and signs a servant's contract of 20 weeks at the usual wage, with no price. Her Affection, Trust, Body history and gifts come with her. The Lord trait that greets new NPCs does not apply: she knows him already.
- **70 %:** she cannot decide. Affection −10, Suspicion +20, and she can be asked again after 2 weeks.

The chance is fixed at the owner's 30 %. It is shown, with what a failure costs.

## 9. The man she left

He enters her NTR lanes as her first regular, known to the Player by name, with Live 20 and Core 15: an old attachment, just below Curious.

- **In the Retainers' Hall** he behaves like any regular: he can bother her, meet her and win ground when the Lord neglects her. The Player can allow or forbid him and confront her, as today.
- **He can take her back.** When her contract ends while he leads her lanes at Willing or higher, she returns to him instead of asking to renew, and a letter says so. A lifelong servant does not go back.
- **In the Mansion** the route is closed, as for every NPC, and he has no way in.

## 10. Screens

- **Go out:** a panel in the city with the three places, chance and what each needs.
- **Meeting card** and **husband card:** text, empty picture frame, buttons with their numbers.
- **Acquaintances:** up to three cards with her name, husband, Affection, Suspicion, what she likes, weeks since the last meeting, the actions with chance and Suspicion cost, and Persuade with its needs.
- **Letters and report:** the warning at 60, a woman who stopped coming, a yes or no to Persuade, and a return to the husband.
- Keyboard and 375 px touch, a reason beside every blocked button before it is pressed.
- The panels load when opened, as other panels do: the first download is 239,795 B of 250,000 B today.

## 11. State, save and random streams

- Ruleset 22. New under `player`: `acquaintances` (at most 3), `meeting`, `outingBonus`. New NPC source `city` with ages 30 to 49; the streams of the three markets do not change. The upgrade from 21 fills the new fields empty.
- An acquaintance stores her generator key and her meters only. Joining is checked against that key, as a purchase is.
- New random salts only. A game without outings plays exactly as before.
- All commands are all-or-nothing: `GO_OUT`, `ANSWER_MEETING`, `VISIT` (Talk, Gift, Date, Intimacy), `ANSWER_HUSBAND`, `PERSUADE`.

## 12. Pace

A trial of 20,000 simulated courtships for each policy, from the first meeting (two actions a week, rare gifts, Persuade only at Suspicion 60 or less):

| Policy | Weeks until she joins (10 % / median / 90 %) | Action points (median) | Visits of the husband (mean) |
|---|---|---|---|
| Every week, whatever he suspects | 10 / 14 / 26 | 24 | 1.9 |
| Stays away when Suspicion reaches 70 | 11 / 23 / 57 | 28 | 0 |

This is a small model, not the game: it knows no prints, hobbies or Intimacy. The guard bot measures the real pace before merge.

## 13. Delivery

Two PRs, to save rounds: **H1** state, data, ruleset 22 and all rules, with no button yet; **H2** the screens. Guard bot 500 seeds with the new commands before H1 is merged. End Week with 100 NPCs stays below 50 ms on TUF, first download below 250,000 B.

## 14. My calls, for the owner to check

1. At most two actions a week with each woman.
2. A quiet week lowers Suspicion by 15; he warns at 60 and comes at 100.
3. The payment comes from the Lord's Purse, not the treasury, and grows each time.
4. "Above 50" and "above 80" are read strictly: 51 and 81.
5. The husband can really take her back, only at the end of a contract and only while she lives outside the Mansion.
6. Her lipstick works as evidence, not as a bonus, until she joins.
7. An outing without a meeting still gives the Lord a little rest.
