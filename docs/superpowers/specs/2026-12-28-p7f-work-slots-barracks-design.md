# P7-F: work slots and Barracks (design spec v0.1, approved)

**Status:** v0.1, **G1 approved** by the owner on 2026-12-28, verbatim: "Duyệt spec P7-F". The frame is approved, 2026-12-28, verbatim: "Duyệt khung P7-F". A plan follows; this spec authorises no code. Every number is TRIAL, lives in data and can change without a code change. Base: `main` `73ec00aa`, ruleset 22.

## 1. Intent

Today a building takes one NPC, so where she works is a matter of one skill. With two or three places the Player builds small teams: who leads, who helps, who should not be put together. The friendships and rivalries that P7-D already keeps begin to matter at work. In the Barracks such a team turns volunteers into soldiers worth keeping, and P7-G will send them out.

## 2. Authority

The owner's words and the frame are in `2026-12-28-p7f-work-slots-barracks-notes.md`: "A. Trưởng và phụ", "A. Tân binh lên lính", "Duyệt khung P7-F". Earlier rules kept: only residents of a Retainers' Hall hold a city post; Stress 100 stops work and nothing else; NPCs have no Health.

## 3. Goals, non-goals, anti-goals

**Goals:** two or three places in each building with a post; a lead chosen by the Player; friends and rivals at work; volunteers, training and trained soldiers; an NPC guard who keeps a Watch House staffed.

**Non-goals:** kidnap, rescue and immunity (P7-G); soldiers leaving the city (Expedition); NPCs as soldiers; new building types; wages for soldiers; posts for Mansion residents.

**Anti-goals (a failure even if it works):**
- A second or third NPC who is always right to add, whoever she is.
- Soldiers the Player must click for every week.
- People counted twice, or people who appear or vanish through training.
- A different week for a city with one NPC in each building and none in the Barracks.

## 4. Approaches

- **A, lead and helpers on the existing post (chosen).** An NPC keeps one post, as today; the post also says whether she leads. Every bonus goes through one shared rule.
- **B, equal stacking.** Simple, but placing people becomes counting. Turned down by the owner.
- **For soldiers: labels on Barracks workers (chosen).** Recruits and soldiers are workers of the Barracks with a label, so the population, the workforce and the raid keep their single count.
- **A separate army list.** Cleaner to read, but every rule for people (work, raids, release after losses) would need a second path, and one forgotten path would count people twice.

## 5. Places and the lead

| Building | Places |
|---|---|
| Watch House | 1 |
| Any other building with a post, level 1 | 2 |
| Any other building with a post, level 2 or 3 | 3 |

- The 16 building types with a post stay the same.
- **The first NPC at a building leads.** The Player can make another one lead at any time during Planning, free of charge.
- When the lead leaves the post, the helper with the highest skill for that building leads (a tie goes to the one who has the lower id), and the letter names her.
- **A lead who is not working** (Stress 100) keeps her title, and the helpers stay at half. The screen says so before End Week.

## 6. What a team gives

Each building uses the skill it uses today:

| Post | Skill | Today, one NPC | Full team, at most |
|---|---|---|---|
| Farm, Processor, Sheep Pasture, Herb Garden | management | output +1 % for each 5 points above 50, up to 10 % | +20 % (Farm and Processor +15 %, 2 places) |
| Logging, Mine, Quarry, Workshop, Weaver | technical | the same | +20 % |
| Town Market | negotiation | item prices −1 % for each 5 points above 50, up to 10 % | −20 % |
| Town Hall | negotiation | Authority +1 for each 10 points above 50, so up to 5 | +7 (2 places) |
| Military Barracks | combat | Security +1 for each 10 points above 50, up to 5 | +10 |
| Watch House | combat | the same | +5 (1 place) |
| Smithy; Hospital and Drug Store | technical; medical | one more order a week at 60, two at 80 | +4; Drug Store +3 (2 places) |

- **One rule for all:** the lead's part as today, plus half of each working helper's part; the sum is rounded down once.
- Item traits (Warden, Ledger) count from the lead only. Skill from clothes, tools and potions counts for everyone, as today.
- A post finds materials once a week for the building, as today, not once for each NPC.
- "Working" means what it means today: an NPC who is exhausted, resting by order, in training, or away with another man that week gives nothing.

## 7. Together at work

- **Meeting:** NPCs at one post meet every week, as residents of one home do. Closeness and rivalry grow by the P7-D rules.
- **A close friend (closeness 60) at home or at the post** halves the weekly rise of her Stress. It counts once, not twice.
- **A rival (rivalry 60) at home or at the post** adds 1 Stress a week. It also counts once.
- **Rivals at one post cost bonus:** while two rivals both work there, the smaller helper's part of the pair is lost. That is at most 5 points of output, and the building never falls below what its lead gives.
- The building's card names the reason: "Mira and Tess do not work together."

## 8. The Barracks

Workers of a Barracks are of three kinds. The number of places (4, or 8 at level 2) does not change.

| Kind | How he comes | Security |
|---|---|---|
| **Guard** | assigned by the Player, as today | as today: 2, or 3 with Barracks Drill |
| **Recruit** | a volunteer in training | the same as a guard |
| **Soldier** | a recruit after his training | 1 more: 3, or 4 with Barracks Drill |

- **Training needs a working NPC lead** in an operating Barracks. Without her nobody volunteers and training stands still; nothing already learned is lost, and soldiers stay soldiers.
- **Volunteers at End Week:** one, or two when the lead's combat is 70 or more. A volunteer takes an empty place if an idle Free resident exists; otherwise one of the guards of that Barracks signs up. So a full Barracks still trains, and no place has to be cleared by hand.
- **Training:** four weeks, or three while the lead's combat is 70 or more.
- **Fewer places used:** when the Player lowers the workers, or people leave the city, guards go first, then the newest recruits, then soldiers. Closing or replacing the Barracks sends everyone home and their training is lost; the screen asks once before that.
- **Raid:** the dead are counted as today (1, 2 or 3), less one for every four trained soldiers in the city, down to none. Watch House guards still fall first, then guards of the Barracks, recruits, and soldiers last. The letter names how many were saved.
- **Watch House:** an active, paid Watch House with a working NPC guard is not idle, even without workers. It still gives no Security of its own without workers.

**Pace** (model, not the game):

| Barracks | Weeks to all soldiers | with a lead of combat 70 | Security today (with Drill) | all soldiers (with Drill) |
|---|---|---|---|---|
| Level 1, 4 places | 8 | 5 | 11 (15) | 15 (19) |
| Level 2, 8 places | 12 | 7 | 22 (30) | 30 (38) |

At Crime 20 a raid comes in about 3 % of weeks, at Crime 60 in about 8 %, so soldiers usually live long enough to be worth training.

## 9. Screens

- **Work tab of an NPC:** the list of posts shows free places ("Mine · 1 of 3 places free · she would add +4 %"), and whether she would lead or help.
- **Building card:** its team with the lead marked, each part of the bonus in numbers, friends and rivals named, and **Make lead**.
- **Barracks card:** guards, recruits with their weeks left, soldiers, and one line on what training needs.
- **Letters and report:** volunteers, new soldiers, a changed lead, losses and lives saved in a raid.
- Keyboard and 375 px touch; every blocked button names its reason before the press; lists stay readable with 100 NPCs.
- First download is 235,431 B of 250,000 B today; new cards load when opened.

## 10. State, save and random streams

- **Ruleset 23.** New: whether a posted NPC leads; for each Barracks the number of soldiers and of recruits by weeks learned. Guards are the rest of its workers, so the total is stored once.
- **Upgrade from 22:** every posted NPC becomes the lead of her building; Barracks workers become guards. The old save is kept until the upgrade is checked, as before.
- **Checks on load:** exactly one lead in each building with NPCs; no more NPCs than places; recruits and soldiers together never more than the workers of an active Barracks.
- **No new random draw.** Volunteers and training follow fixed rules.
- Commands are all-or-nothing: `ASSIGN_NPC` accepts a free place, and `SET_POST_LEAD { npcId }` is new.
- With one NPC in each building and none in the Barracks or a Watch House, a week plays exactly as before, apart from the new fields.

## 11. Delivery

Two PRs, cut anew after Step 0 (owner, 2026-12-28, verbatim: "Duyệt file và test F1"): **F1** state, ruleset 23, places, leads and teams, with no new button; **F2** the Barracks, the Watch House and all screens. Before F1 is merged, at its exact final head: guard bot with 500 seeds and the new commands, sameness against `main`, and End Week with 100 posted NPCs in full teams below 50 ms on TUF. F2: first download below 250,000 B.

## 12. My calls, for the owner to check

1. Guards assigned by hand never train on their own; the weekly volunteer may be one of them. The frame knew only recruits and soldiers.
2. The Player cannot buy or force recruits; a good lead is the only way to be faster.
3. A volunteer from the street is an idle Free resident. A Bound worker becomes a soldier only when the Player first makes him a guard.
4. Closing a Barracks loses the training of everyone in it.
5. Friend and rival effects count once, even when two NPCs share both home and post.
6. A raid can end without a death when enough soldiers are trained: 4 for a minor raid, 12 for a severe one.
7. The market discount may reach 20 %, twice today's limit. It is the number I would watch first.
