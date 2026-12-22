# P7-DESC: body status, scent, outfits and descriptions (design spec v0.2)

**Status:** v0.2, G1 approved by the owner on 2026-12-22, verbatim: "Duyệt spec v0.2". The implementation plan (`docs/superpowers/plans/2026-12-22-p7desc-body-outfits.md`) lists 7 differences that he approved with it; where they differ from this text, the plan wins. v0.2 changes straying (§9) on the owner's comment to v0.1. The owner approved the frame on 2026-12-22, verbatim: "Duyệt khung P7-DESC". This spec does not authorise code, a push of code, or a PR. Base `main` `2d9baa3` (P7-E complete). Every number marked TRIAL lives in data and can change without a code change.

All NPCs are adult women (18 or older). Text is evocative but never graphic, and nothing is youth-coded.

## 1. Intent

The Player opens an NPC's sheet and sees at a glance what she has been through: how she looks, what she wears, how worn or rested each part of her body is, and how she smells. Those things then matter. They change how men in the city treat her, how she feels, and what she sells for, so the Player has a reason to look after her, or to accept the cost of not doing so.

## 2. Authority (owner decisions, 2026-12-22, verbatim unless marked)

1. Process: "về tính năng tiếp theo cần brainstorming với tôi để lên khung ý tưởng trước rồi mới bắt đầu triển khai".
2. Screen: "nên trỏ con chuột đến bộ phận nào thì cơ thể đó mới hiện ra". He sent a sample board: a dressed figure in the middle, dots on eight regions, a framed close-up per region, with the genitals shown as a locked book.
3. Condition: little harassment and little use keep a part fresh; much of it wears the part and changes its picture (paraphrased).
4. Recovery, rest and surgery: "tôi nghĩ cả 2", with ointments among the Drug items to speed it up. Heavy use with no time to recover "sẽ trở nên vĩnh viễn và chỉ đc khôi phục bằng thuốc hoặc phẫu thuật".
5. Scent: pleasant while fresh; an arousing pheromone for high Dark Mind or special items; heavy for frequent use. Scent can be improved, and clients differ in taste (paraphrased).
6. Pheromone: "Cả lợi lẫn hại".
7. Outfits: Work, Casual and Lewd, each with its own exposure. Work: "Nếu như làm nghề khác với đồ thì sẽ ko đc bonus buff". A Light Mind NPC dislikes Lewd outfits; a Dark one likes them.
8. Underwear has its own slot. A bought NPC arrives with rags, a plain bra and plain panties. Missing pieces give naked, braless or pantieless.
9. "bộ cơ bản đc quyền tháo ra / Player đc toàn quyền tháo outfit của NPC".
10. Tone: "Gợi hình".
11. Everyday harassment for every NPC who works outside the Mansion, and: "Nếu như NPC quá Horny và quá lâu ko quan hệ hoặc có sự quan tâm từ Player thì khả năng NPC sẽ tự kiếm đàn ông khác bên ngoài và tự từ từ đi vào NTR. Nhưng với độ thiện cảm cao >80% thì NPC chỉ làm masturbate chứ ko kiếm đàn ông ngoài. Lúc này event ham muốn Player sẽ xuất hiện".
12. With the frame he approved: P6-C (special underwear and adult accessories) moves to right after P7-DESC, before P7-H; delivery in five PRs.
13. On v0.1, about straying: "Tự đi tìm đàn ông: Ko cần có cảnh báo nhưng sẽ biểu thị trên lịch sử".

Earlier decisions this spec must respect:
- 2026-11-12: NPCs have no Health.
- 2026-11-17: NTR never touches NPCs who live in the Mansion.
- 2026-11-19: "Bộ phận cơ thể khi xấu đi có thể làm giảm giá thành bán slave đi. Nhưng hospital có thể phẫu thuật lại hoặc chỉnh sửa", and "Đừng dồn mọi thứ vô một ô script".
- 2026-11-12: higher Sex-exp raises the sale value.

## 3. Goals, non-goals, anti-goals

**Goals**
1. A body map on the NPC sheet: point at a region, see that region only.
2. A condition per body part that wears with use, recovers with rest, and can become permanent.
3. Scent with real effects.
4. Three kinds of outfit with exposure, plus the basic set and its missing-piece states.
5. Everyday harassment, and the horny rule of decision 11.
6. Ointments, perfume and Hospital surgery.
7. Short, evocative text per section that always matches her current state.

**Non-goals**
- Brothel work, clients and their tastes in scent: P7-F.
- Special underwear and adult accessories: P6-C.
- Pictures: P7-ART. Every frame ships empty and must read well empty. Claude does not draw nude or sexual images or write prompts for them.
- Cosmetic changes by surgery ("chỉnh sửa"): recorded, not designed here.
- A comfort stat for NPCs. Comfort lowers Stress instead.
- Automatic outfit changes between work and rest.

**Anti-goals (a failure even if it works)**
- An NPC becomes permanently worn without the sheet having shown it coming.
- An owner of an older save finds NPCs naked, worn or on the NTR route because of the upgrade alone.
- Dressing, undressing or toggling a piece within one week gains or costs anything by itself.
- Buying, healing and reselling NPCs is a reliable profit.
- Any graphic text, or any change to a Mansion NPC through harassment or NTR.

## 4. Approaches

**How the work is delivered** (the owner approved A with the frame)
- **A, by layer, five PRs (chosen).** Data and save first, then rules, then the screens. One save change, small reviews. The owner sees the new screen only in the last PR.
- **B, by feature.** Outfits, then body, then scent, each with its screen. Something to see earlier, but the save format changes several times.

**How condition is kept** (Claude's call)
- **A, one wear number per part, updated at End Week (chosen).** Easy to read, test and balance. Needs new save keys.
- **B, computed from the body record.** No new keys, but the record keeps lifetime totals only, so rest and recovery could not exist.

## 5. Body condition

### 5.1 Regions
Five parts wear: hand, mouth, breast, vagina, ass (the existing Sex-exp and body-record parts). Three more regions carry marks only: armpit, belly, leg.

### 5.2 Wear and levels
Each of the five parts has `wear`, an integer 0–100.

| Wear | Level | Shown as |
|---|---|---|
| 0–24 | 1 | Fresh |
| 25–49 | 2 | Normal |
| 50–74 | 3 | Faded |
| 75–100 | 4 | Worn |

### 5.3 Weekly change (TRIAL)
At End Week each part gets a **load** for the week that just closed: 2 for each intimacy act (the Player's or another man's) and 1 for each extra act recorded with it.
- **Use:** load above 2 raises wear by (load − 2) × 3. Load 1 or 2 changes nothing.
- **Harassment:** each one adds 10 wear to the part it touched, whatever the load.
- **Rest:** in a week with no harassment at all, every part with load 0 recovers: −2 at levels 1–3, −1 at level 4.

What this gives:
- One intimate evening a week on the same part costs nothing. Five a week reach level 4 in about four weeks.
- From everyday harassment alone, over two years: at 10–20 % a week she stays Fresh; at 50 % (Lewd or naked, Alluring, corrupt city) her parts average about 42 and the worst about 70. Checked by simulation on 2026-12-22 with rest at −2 on every level, so level 4 lasts a little longer than that.

### 5.4 Permanent wear
A part at level 4 counts its consecutive weeks in which it was used or harassed. A week in which it was neither resets the count. At 4 weeks (TRIAL) the part becomes **permanent**: its wear cannot fall below 75 by rest. Only Ointment III or surgery clears it. The sheet shows the count from week 1 ("3 more weeks without rest will make this permanent"), and the week report names her when it reaches 3.

### 5.5 Marks
Bruises and scratches are a separate layer: `{ region, kind, untilWeek }`, at most 5 per NPC; a new one replaces the oldest. Sources (TRIAL): a forced action always leaves one; an everyday or NTR harassment leaves one 25 % of the time. They fade after 2–4 weeks, seeded. Marks change text and pictures only. They never touch Health and are never placed on the genitals.

### 5.6 Starting values
- A generated NPC starts from her past: wear = min(60, 4 × that part's recorded count). None starts at level 4.
- NPCs already owned in an older save start at 0 on every part.

## 6. Scent

Scent is computed, never stored. The first matching row wins:

| Order | Scent | When (TRIAL) |
|---|---|---|
| 1 | From perfume | a perfume is active: Fresh perfume gives Pleasant, Rose perfume gives Alluring |
| 2 | **Heavy** | any part is permanent, or the mean wear of the five parts is 50 or more |
| 3 | **Alluring** | Mind 80 or more |
| 4 | **Pleasant** | mean wear below 25 |
| 5 | Neutral | otherwise |

| Scent | Effects (TRIAL) |
|---|---|
| Pleasant | sale value +5 % |
| Alluring | everyday harassment +10 points; consent +5 for Date and Intimacy; accepted Intimacy gives affection +2 |
| Heavy | sale value −5 % |
| Neutral | none |

P7-F reads the scent for client tastes and Brothel earnings. That is where Heavy finds the clients who like it, and where Alluring earns more.

## 7. Outfits

### 7.1 Kinds
Every NPC outfit item gains `style`, `exposure` 0–4, `comfort` 0–3 and `beauty` 0–10. Player items do not change.

| Style | Benefit | Cost |
|---|---|---|
| **Work** (sets) | the set's skill bonus, only at a post in its group | nothing at other posts |
| **Casual** (separate top, bottom, shoes) | weekly Stress −comfort; Date affection + beauty / 5 | no skill bonus |
| **Lewd** (sets) | consent +5 for Intimacy; an Alluring NPC's bonus consent doubles | exposure 3; the Mind reaction in §7.4 |

Work groups follow the skill each post already uses:

| Group | Posts | Skill |
|---|---|---|
| Field | farm, processor, sheep pasture, herb garden | management |
| Labour | logging, mine, quarry | technical |
| Craft | workshop, weaver, smithy | technical |
| Trade | Town Market, Town Hall | negotiation |
| Guard | Watch House, Military Barracks | combat |
| Care | Hospital, Drug Store | medical |

### 7.2 The 12 existing NPC clothing items
- The 9 separate pieces (plain, fine and masterwork top, bottom, shoes) become **Casual**: they lose their skill bonus and gain comfort and beauty by rarity.
- The 3 sets become **Work** in the Field group (Travelling, Steward and Noble Set). Their main skill is management, which is what those posts use.
- Item ids, prices, recipes and slots stay, so saves and crafting keep working.
- 18 new sets: Labour, Craft, Trade, Guard and Care at common, rare and epic, and three Lewd sets. They join the Market draw and the cloth recipes.

This lowers the post bonus of NPCs who wear separate pieces today. The first week report after the upgrade says so once.

### 7.3 The basic set
Rags, a plain bra and plain panties belong to the NPC. They are flags on her record, not items: they take no inventory space, cannot be sold, and stay with her for good. An NPC always starts with all three on, also after an upgrade. Rags are covered while she wears an outfit. She counts as dressed with a set, with both a top and a bottom, or with her rags on.

The Player can take off or put on any piece at any time, free, with no consent roll. Taking off a normal item still needs a free inventory slot, as today.

### 7.4 Exposure, Mind and missing pieces (TRIAL, applied once at End Week from what she wears then)
Exposure: Work 0, Casual 0–1, rags 2, Lewd 3, only a top or only a bottom 3, naked 4. Braless adds 1. The cap is 4.

Light means Mind below 40, Dark means 60 or more.

| State | Light | Middle | Dark |
|---|---|---|---|
| Lewd outfit | Stress +4, obedience −1 | none | counts as Alluring unless Heavy |
| **Naked** | Stress +8, obedience −2 | Stress +4 | Arousal +5 |
| **Braless** | Stress +2 | none | none |
| **Pantieless** | Stress +3 | Stress +2 | Arousal +5 |

Naked replaces braless and pantieless. A lifelong servant in any of these three states also loses trust 2 and affection 1 a week, because she cannot be forced (P7-C) and yet cannot refuse this. The sheet shows the state as a badge.

## 8. Everyday harassment

- **Who:** an NPC who lives outside the Mansion and worked an active city post in the closed week. No bond is needed.
- **Chance per week (TRIAL):** 10 % + 5 % × exposure + 10 % if Alluring + city Corruption / 10, capped at 60 %.
- **At most one harassment a week.** If her NTR event that week was a harassment, no everyday one is rolled.
- **Effect:** one seeded part (mouth, breast, vagina or ass) is harassed (§5.3, wear +10); Stress +3, or +1 for a Dark NPC; a possible mark (§5.5); a history counter `harassed.<part>`.
- **What it never does:** move an NTR lane, create a regular or a Confrontation, or enter the body record. That record's "How it happened" (together, cheating, shared) does not fit an NPC who was simply bothered.
- **Report:** one line per week for the household, with names, not one line each. No warning and no choice: the Player answers it with clothes, scent, a different post or the Mansion.

## 9. The horny rule (changes P7-E)

**Horny** means Arousal 80 or more after the week's changes (TRIAL). It never applies in the Mansion or after "Let her go".

| Affection | What happens |
|---|---|
| **Above 80** | She relieves herself: Arousal halves, no wear. She asks for the Player, first among the week's requests |
| **40–80** | She asks for the Player, after the group above. With no attention for 6 weeks (TRIAL) she may also **stray** |
| **Below 40** | This rule adds no request. With no attention for 6 weeks she may **stray** |

- These requests are the existing request notice, with its cost, refusal and expiry. The limit of 3 a week stays, so a large household cannot lose affection over requests the Player never had a chance to see. An NPC with an open notice does not ask again.
- "Attention" is the existing `weeksNeglected` counter: 6 or more means no attention.
- **Chance to stray:** 30 % + 5 % per week beyond 6, capped at 70 % (TRIAL), rolled weekly, only when she had no P7-E Encounter in the closed week.

**Straying** is an Encounter with the Strangers lane that happens in that same End Week (owner decision 13):
- **No warning.** There is no warning line, excuse, report line or Confrontation, and no Intervene or Peek.
- **It shows in her history.** The History tab gains a dated entry, "Went looking for a man at the Tavern" (venue seeded, the man not named). The Body details count it as Strangers and "cheating", as they do for every Encounter today. History keeps only its most recent entries, so a counter keeps the total.
- **Outcome:** the P7-E Encounter outcome (lane gain, Arousal to 0, Sex-exp, body record, shame or city Corruption) and load 2 on the part (§5.3). She misses no work, so nothing else gives her away.
- **It opens the route.** It sets `strayed`, which lets the P7-E planner work on her from the next week even below bond 40. Those P7-E events keep their own warnings, choices and discovery, as already built. `strayed` clears once every lane's Live is below 25 and the Player gave her attention that week.

**Above 80 affection no Encounter is ever planned**, whatever her bond or tier, and she never strays: the P7-E planner may only plan a harassment for her. An Encounter planned while her affection was lower still runs. A request that is refused or ignored still costs affection 3, so a woman who is ignored for long loses this protection by herself.

**A trap for the plan:** the tier behaviour of P7-E keeps affection at or above a floor computed from the bond gate. For a strayed NPC below that gate the same formula would *raise* her affection. The weekly loss must never raise it.

## 10. Medicine and surgery

| Item (consumable) | Effect | Price, Money (TRIAL) |
|---|---|---|
| Ointment I | one part: wear −10 | 3 |
| Ointment II | one part: wear −20 | 8 |
| Ointment III | one part: wear −35, and clears permanent | 15 |
| Fresh perfume | Pleasant for 4 weeks | 5 |
| Rose perfume | Alluring for 4 weeks | 8 |

- Sold at the Drug Store and an operating Hospital, under the same conditions as Heal Potions. Ointments are also crafted there from green, red and purple leaves, like Heal Potions.
- One ointment per part per week. Applying one costs no action point.
- **Surgery:** at an operating Hospital, one patient per Hospital per week, 20 Money (TRIAL). One part returns to wear 0 and loses permanent. She misses her post in the next week and gains Stress 10.

## 11. Sale value

`conditionFactor` becomes live for **selling only**: 1.00 at mean wear 0–24, 0.95 at 25–49, 0.88 at 50–74, 0.80 at 75–100, then × 1.05 for Pleasant or × 0.95 for Heavy (TRIAL). Never below 0.76.
- Buying prices and auction lots do not change. Healing a cheap NPC to resell her is then no trick, and stock and lots in older saves stay valid.
- The sale uses her own Beauty. Outfit beauty never counts, because the clothes come back to the Player.

## 12. Descriptions

- One small function per section, one short text per section: Figure, Face, Hair and skin, Outfit, Scent, and one per body region. No section text is longer than two sentences.
- Text lives in a data file as templates chosen by her stored appearance, condition level, marks, outfit and scent. A seeded pick from her id keeps two NPCs in the same state from reading alike, and keeps the same NPC's text stable.
- The Outfit section names what she really wears. Today it names a job outfit whatever she has on.
- Intimate parts use restrained words about condition only, for example "Well rested. Her skin is smooth and evenly coloured." No act is described.
- The generator may roll every value the character catalog already has: 7 skin tones (3 today), 8 hair colours (3), 6 builds (2), and the full eye, hair, face and feature lists. Owned NPCs keep their looks.
- UI text is English.

## 13. Screens (PC first)

The **Body history** tab becomes **Body**. The map replaces the five-card grid from E4b, and the details page stays.

```
┌ Body ───────────────────────────────────────────┐
│ [Braless]  Scent: Pleasant                      │
│                              ┌ Breast ────────┐ │
│        (o)                   │  [ image ]     │ │
│    (o) NPC (●)──────────────>│ Normal · 31    │ │
│    (o)     (o)               │ One or two     │ │
│      (o) (o)                 │ sentences.     │ │
│        (o)                   │ [Ointment]     │ │
│                              │ [Open details] │ │
│                              └────────────────┘ │
└─────────────────────────────────────────────────┘
```
- Eight dots over the empty full-body frame. Dot positions are data, so P7-ART can move them.
- Pointing at or focusing a dot shows its card. A click or Enter pins it, Escape or a second click releases it. Only one card shows at a time, and leaving an unpinned dot hides it.
- Tab reaches every dot in a fixed order. A tap pins on a touch screen. Nothing is available by hover alone.
- A dot shows its level by shape and number as well as colour.
- The genital card uses a neutral cover frame.
- The Inventory tab gains the basic set: rags, bra and panties, each with "Take off" or "Put on", and it shows style, exposure, comfort and beauty on each outfit.
- The shop card shows the condition level and scent of an NPC on offer.

## 14. Data, save and determinism

- New per-NPC state: `condition` with, for each of the five parts, `wear`, `worn` (consecutive weeks) and `permanent`; `marks`; `perfume` (`kind`, `untilWeek`) or null; `surgeryWeek` or null; and `basics` (`rags`, `bra`, `panties`). `NpcNtr` gains `strayed`.
- The week's load is built from the action log and that week's resolved events. It is not stored.
- One ruleset bump, `tile-society-19`, with an upgrade from v18. The upgrade works on a copy; a failed upgrade leaves the old save untouched (LAW-06). Owned NPCs get wear 0, no marks, no perfume, the full basic set and `strayed: false`. Saves from v14 to v17 upgrade through the same chain.
- The current week's stock and an auction lot in progress from a v18 save must load and stay playable. NPCs on offer are redrawn from the seed, so their looks may change once after the upgrade. Name, skills, past, price and every other generated field must not.
- Every new roll uses its own named seeded stream (LAW-03). No existing stream gains or loses a draw.
- Commands are all-or-nothing (LAW-04). Every stat stays within 0–100.
- Limits: a 100-NPC save stays under 1 MiB, the median End Week with 100 NPCs stays under 50 ms, and the first download stays under 250,000 B gzip (209,862 B at P7-E). Section texts and the body map load with the NPC sheet, not at start.

## 15. Order inside End Week

After the P7-E NTR step, on final values:
1. The horny rule (§9): self-relief, or straying.
2. Everyday harassment (§8), then the weekly load from Player actions, NTR events and straying.
3. Wear, permanent count and marks (§5).
4. Outfit, exposure and missing-piece effects (§7.4).
5. Perfume and marks that end this week are removed.

The requests of §9 are chosen earlier, in the P7-D intent step that already fills the 3 weekly places, from her Arousal at that point.

## 16. Delivery (five PRs)

| PR | Content |
|---|---|
| **1** | Data, state, ruleset 19, upgrade, basic set flags, wider appearance lists. No behaviour change apart from the new looks of generated NPCs |
| **2** | Load, wear, permanent, marks, everyday harassment, the horny rule and the P7-E gate change |
| **3** | Outfit styles, work groups, exposure, missing pieces, scent, new sets and recipes, take off and put on |
| **4** | Ointments, perfume, surgery, sale value |
| **5** | Body map, descriptions, Inventory and shop card changes, badges, report lines |

Until PR 5 the new rules run without their screen. PRs 2–4 therefore each add their plain report lines, so no effect is silent. Straying is the exception: PR 2 adds its History entry instead.

## 17. Risks

- **Too much Stress.** Rags, harassment and missing pieces can stack until an NPC stops working. Mitigation: a 60-week simulation in PR 3 with default play must keep the share of exhausted NPCs within 5 points of today's.
- **Harassment as noise.** With 50 posted NPCs, weekly lines could flood the report, so it is one household line.
- **Players feel nerfed** by §7.2. Mitigation: the one-time report line, and Work sets that keep the three-times set bonus.
- **Size of the change.** Tests pinned to P7-E's gate, item bonuses and the Body history grid will change. Each is listed in the plan and approved there.

## 18. Calls made by Claude (check while reading)

1. Separate pieces become Casual, sets become Work or Lewd (§7.2).
2. Condition changes the sale value only, not the buying price (§11).
3. Everyday harassment has no warning and no choice, and stays out of the body record (§8).
4. Heavy scent wins over Alluring: a very worn Dark NPC smells Heavy unless she wears perfume (§6).
5. The Player's own use counts as wear, like anyone else's (§5.3).
6. Six weeks without attention before she may stray (§9).
7. Straying itself is silent and shows only in her history, but the P7-E events that follow keep their warnings; the limit of 3 requests a week also holds for the horny rule (§9).
8. Lifelong servants can be undressed, at a cost in trust and affection (§7.4).
9. Surgery costs Money and one week of work (§10).

## 19. Open questions

None block G1. Cosmetic surgery, client tastes and special underwear are recorded for their own phases.
