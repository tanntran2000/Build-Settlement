# P7-G: the crime chain (design spec v0.4, approved)

**Status:** v0.1, **G1 approved** by the owner on 2026-12-30, verbatim: "Duyệt spec P7-G". The frame is approved, 2026-12-30, verbatim: "Duyệt khung P7-G". **v0.2,** 2026-12-30: nothing sexual happens to a captive. The Builder refused, rightly, the part of v0.1 in which the leader's men assault her; the owner chose the change, verbatim: "A. Đổi sang ngược đãi". **v0.3,** 2026-12-30: no Masochistic, no Force on an NPC who is still in treatment, and her meetings with the leader have no sexual scene and leave no lipstick; the Builder asked for it and the owner approved it with the rest of the package, verbatim: "Duyệt cả gói". **v0.4,** 2026-12-31: the leader's card is answered before End Week, Discipline raises the hold only while it is above 0, and the Hospital has no share of betrayals; approved with the trial of G2, verbatim: "Duyệt file và test G2". A plan follows; this spec authorises no code. Every number is TRIAL, lives in data and can change without a code change. Base: `main` `1c407ef5`, ruleset 23.

All NPCs are adult women (18+). Text is short, evocative and never graphic; no act is described and picture frames stay empty.

## 1. Intent

Until now the worst that can happen to an NPC is that she turns away. Here someone takes her. The Player sees her slipping week by week, decides what she is worth in soldiers, Money and time, and finds out that bringing her home is only half of it: she may still belong to someone else. A leader with a name gives the Player an enemy to bring down.

## 2. Authority

The owner's words are in `2026-12-30-p7g-crime-chain-notes.md`. In short:
1. P7-G comes before Expedition, with NTR events while she is held.
2. Time and corruption make her join the bandits; their events on the Player then succeed more often, "vừa đủ đừng để quá mạnh".
3. After a rescue she needs treatment, or she may betray the city in a raid (opens the gate, shows the way), with grave losses of soldiers.
4. The Hospital treats fast and costs much; the Player's own time costs no Money and is very slow.
5. Rescue: scouting, attack at once and an NPC leader, all three; more and better soldiers raise the chance.
6. The gang leader and his men, with different effects on her. Since v0.2 the men mistreat her without any sexual violence ("A. Đổi sang ngược đãi").
7. "A. Tách làm hai": Haunted from the camp. Its other half, Masochistic, left P7-G with "Duyệt cả gói".
8. "A. Bắt được khi thắng": the leader can be taken in a won rescue.

Earlier rules kept: NTR runs only outside the Mansion (2026-11-17); NPCs in the Barracks cannot be kidnapped (2026-11-05); an NPC the bandits won over comes back with her relationship at the start and low trust, or is sold (2026-11-17); NPCs have no Health and never die here.

## 3. Goals, non-goals, anti-goals

**Goals:** a kidnap the Player can see coming; a weekly event with one answer while she is held; a rescue with its chance shown; a long way back with two roads; betrayal with signs; a leader who can be taken.

**Non-goals:** journeys on the outside map (Expedition); a Black Market; several gangs; NPC murder; new buildings; pictures (P7-ART).

**Anti-goals (a failure even if it works):**
- Losing an NPC, or soldiers to a betrayal, without a sign the Player could have read first.
- One answer that is right every week.
- Anything sexual while she is a captive, or violence written as something she enjoys or as a scene to watch.
- Bandits who grow so strong that a city cannot recover.
- An NPC counted twice, or lost, while she is away.

## 4. Approaches

- **A, a camp of its own (chosen).** The NPC's whole record moves from the household into the camp and back. Wages, posts, stress, bonds and NTR never see her there, so no rule needs an exception. Her bed and her place under the cap of 100 stay reserved.
- **B, an "away" mark inside the NPC list.** One list, but every rule that walks over the household needs an exception, and a missed one would charge her wage or post her to a mine. P7-H turned this down for the same reason.

## 5. Taken

- **Who:** a resident of a Retainers' Hall without a post in the Barracks. Mansion residents are safe.
- **When:** from week 12 on, while nobody is held, fewer than two NPCs have joined the gang, and the gang is not quiet (§11). Chance each week = 3 % + Crime / 10 − Security / 25, at least 1 %, at most 10 %. A city of Crime 20 and Security 40 sees about two in 100 weeks, one of Crime 60 about three. After a kidnap ends the next plan waits 8 weeks.
- **The warning:** the plan is made one week ahead. A letter names her: "Strangers have been asking where Mira sleeps."
- **The Player can:** **guard her** (1 action point; it cannot happen that week), move her into the Mansion, or post her in the Barracks. Otherwise she is taken with a chance of 75 %.
- What she wears and carries goes back to storage. Her bed stays hers, and her wage and contract stand still.

## 6. The camp

The camp has a **leader** with a name, a **strength**, how well it is **scouted** (0 to 3), and the NPCs in it.

- **The hold** (0 to 100) says how far the bandits have her. It starts at 10 and rises by 4 a week, and by 4 more when her relationship with the Player (the mean of Affection and Trust) is below 40, or 2 more below 70.
- **The leader's lane** is an NTR lane like that of a regular, with Live and Core.
- **One event a week**, announced one week ahead by a letter:

| Event | How often | What it does |
|---|---|---|
| **A quiet week** | the rest | nothing more |
| **The leader courts her** | 45 % | his lane +6, hold +4 |
| **His men mistreat her** | 10 % + 3 for each week held, at most 35 % | hold +12, Stress +20, a bruise, one scar (at most three), and she is worn out |
| **She tries to slip away** | 15 %, only with a relationship of 60 or more | hold −4, scouting +1 |

- **The leader** works by patience and by words only: supper at his table, a coat, a promise. Nothing sexual happens in the camp, and her body record does not change there.
- **His men** beat her, lock her up, leave her hungry and put her to hard labour. It reads as cruelty, in one plain line: "His men worked her until dark and gave her nothing to eat."
- **Scars** last: each takes 5 from her Beauty, at most 15. Surgery at a Hospital removes one scar at a time, at today's price.
- **Worn out:** if his men mistreated her at least once, she does no work in her first two weeks at home.

**The Player's answer**, one a week for the whole camp:

| Answer | Cost | Result |
|---|---|---|
| **Send word** | 1 action point | hold −6 and the leader's lane −2 |
| **Scout** | 1 action point | scouting +1, up to 3 |
| **Pay the ransom** | 60 Money, 20 more each further time | everyone held is home next week, with the hold she has; the gang's strength +3, falling by 1 every 4 weeks |
| **Attack** | soldiers (§7) | the rescue |
| **Do nothing** | — | the week runs |

Pace in a model: without an answer she joins after about 8 weeks with a low relationship and about 11 with a high one; with word every week after about 13 and 29.

## 7. The rescue

One screen; everything but the soldiers is optional.

- **Soldiers** come from the Barracks: the Player chooses how many guards and how many trained soldiers. A guard or recruit counts 1, a trained soldier 2.
- **An NPC leads them** if the Player wishes: +1 % for each 2 points of combat above 50, up to +15 %.
- **Chance** = 50 % + 4 × (force − strength) + 10 for each step of scouting + the NPC's part, between 10 and 90 %. Strength = 8 + Crime / 10 + 2 for each NPC who joined + what ransoms added.

| Force | Crime 20 | Crime 60 | Crime 60, scouted 3 times |
|---|---|---|---|
| 4 guards | 26 % | 10 % | 40 % |
| 4 trained soldiers | 42 % | 26 % | 56 % |
| 8 trained soldiers | 74 % | 58 % | 88 % |

- **That week** the soldiers who are out give no Security and do not defend in a raid. They stay in the count of the people and of their Barracks.
- **Won:** everyone in the camp comes home. Dead: one for each full 25 points the chance was below 100, at most 3.
- **Lost:** half of those sent die, rounded up. Scouting falls to 0. An NPC who led comes back with Stress 100 and a bruise, or, with a chance of 25 %, is taken as well; the screen says so before the press, and asks once.
- In both cases every four trained soldiers sent save one life, as in a raid.

## 8. She joins them

At hold 100 she is one of them. Her bed is free again, and there is no ransom for her.

- **What the gang gains, for each NPC who joined:** the weekly chance of a crime event +5 points and the chance to foil an attempt on the Lord's life −5 points. At most two can join, so 10 points in all.
- **A won rescue brings her back.** Her relationship starts from the beginning, Trust 5, and her hold is 70. Without a free bed, or if the Player chooses so, she is sold at the Slave Market for half her value.
- Rescued or ransomed before 100 she keeps her relationship, with Trust −15.

## 9. Home again

- **The hold stays** until it is treated. It never falls by itself.
- **Haunted:** if his men mistreated her at least once, or comes home with a hold of 60 or more. Stress +3 a week, Date and Intimacy consent −15, and the leader calls her more often (§10). It ends when her hold falls below 20.

| | Hospital | The Player's own time |
|---|---|---|
| **Cost** | 12 Money a week | action points as today |
| **Hold** | −8 a week, and 1 more for each 10 points of medical above 50 of the NPC who leads there | Talk −1, Gift −1, Date −3, Intimacy −4; at most −5 a week |
| **She** | does no other work and has no dates that week; one patient for each level of the Hospital | lives and works as usual |
| **From a hold of 80** | about 7 to 10 weeks, 84 to 120 Money | 16 weeks at the very best, usually about 20 |

- Both can run together: a patient can be visited with Talk and Gift.
- **Only what she agrees to heals.** While her hold is above 0, Force is not offered with her at all, and the button says why. Discipline raises the hold by 3 while it is above 0; an NPC who has recovered stays so.

## 10. Called back, and betrayal

A call needs a hold of 20 or more, a betrayal 40 or more, and both a leader who is free.

- **A call:** each week with a chance of hold / 5 % (+10 when Haunted) she plans to leave her work and meet him. A letter tells one week ahead. The Player can stop her, follow and catch them together, or let her go; when he caught them he can confront her as today. They talk and plan: no sexual scene, no Peek view, no lipstick print. A meeting that happens adds 6 to his lane and 5 to her hold.
- **Keep her inside:** 1 action point; no call and no betrayal that week, Stress +3.
- **The first week home** brings a letter that names the danger, and no betrayal is possible in it. After that her sheet and the weekly report show the chance as long as it exists.
- **The gang looks for its chance:** while such an NPC is in the city, a crime event is twice as often a raid.
- **In a raid** she betrays the city with a chance of hold / 2 %: she opens the gate or shows the way. Twice the soldiers die, 2, 4 or 6, and trained soldiers save nobody. **In a robbery** the loss is half as much again.
- She cannot betray from a Hospital bed. In the Mansion she receives no call, as the NTR route is closed there, and the chance of betrayal is half.
- After a betrayal her hold is 10 higher, and the letter names her. What the Player does then is a matter of the usual actions.

In the model a betrayal in a raid happens in about 14 % of recoveries at Crime 20 and 29 % at Crime 60 with the Player's own time, never while she lies in the Hospital, and in about half and more if nothing is done for 30 weeks.

## 11. The leader

- **Taken** in a won rescue with a chance of 10 % + 10 for each step of scouting + 2 × (force − strength), between 5 and 60 %. The screen shows it.
- A card then asks what to do with him. Until it is answered he sits in the cells and calls nobody, and the week cannot end.

| Answer | Result | The gang is quiet for |
|---|---|---|
| **Execute him** | Security +5 while the gang is quiet; his lane closes | 16 weeks |
| **Jail him** | 2 Money a week; every treatment lowers the hold by 3 more a week while he sits there | 12 weeks |
| **Take a ransom** | 50 Money; the same man returns, his lane as it was | 8 weeks |

A quiet gang plans no kidnap and calls nobody. Then a new leader rises with a name of his own, and an NPC's old hold stays but nobody uses it until he does.

## 12. Masochistic (left out)

Not part of P7-G since v0.3.

## 13. Screens

- **Camp panel** in the city: the leader, scouting, each NPC with her hold and the reason it moves, the coming event, the five answers with cost and result.
- **Rescue screen:** soldiers, the NPC who leads, chance, losses if won and lost, the chance to take the leader, Security of the city without them.
- **Her sheet:** hold, Haunted, both treatments with weeks left at this pace, the chance of a call and of a betrayal, Keep her inside, Guard her.
- **Letters:** warning, taken, each week in the camp, joined, home, first sign, call, betrayal, leader's card.
- Keyboard and 375 px touch; every blocked button names its reason before the press; first download below 250,000 B (239,244 B today), new panels load when opened.

## 14. State, save and random streams

- **Ruleset 24.** New: the camp (leader, scouting, ransoms paid, quiet weeks, coming event, this week's answer, soldiers sent, NPC records held with their reserved beds) and for each NPC her hold, the leader's lane, Haunted, scars, the weeks she is worn out and what treats her. The upgrade from 23 fills them empty; the old save is kept until the upgrade is checked.
- **Checks on load:** an NPC is in the household or in the camp, never both; reserved beds exist and are counted; soldiers sent are never more than the Barracks has.
- **New random salts only.** A city without anyone in a Retainers' Hall plays exactly as before. Existing crime draws change only while an NPC with a hold is in the city or one has joined the gang.
- All commands are all-or-nothing.
- End Week with 100 NPCs, a full camp and three Barracks stays below 50 ms on TUF.

## 15. Delivery

Three PRs, each cut anew after a trial (Step 0): **G1** state, ruleset 24, warning, camp, answers, rescue and joining; **G2** home again, both treatments, call, betrayal and leader; **G3** the screens. Until G3 no kidnap is planned in play, so the Player never meets a camp he cannot see. Before each merge, at the exact final head: guard bot with 500 seeds, also with camps in play, and sameness against `main`.

## 16. My calls, for the owner to check

1. One kidnap at a time; an NPC taken while leading a lost attack can make it two.
2. One answer a week for the whole camp: word, scouting, ransom or attack.
3. The Hospital costs 12 Money a week, so 84 to 120 in all; the ransom 60.
4. In the Mansion she gets no calls, but can still betray, at half the chance.
5. While a danger to the city lives in it, a crime event is twice as often a raid. Without this, betrayal would almost never happen.
6. An NPC who joined is brought back only by force.
7. An NPC who lived in the Mansion and was taken while leading an attack keeps her room and role until she is home or has joined.
8. The kidnap stays switched off until the screens of G3 are in.
