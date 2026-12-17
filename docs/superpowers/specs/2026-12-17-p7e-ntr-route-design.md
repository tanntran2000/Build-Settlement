# P7-E — NPC ↔ city men: the NTR route (design spec v0.1)

**Status:** v0.1 draft for G1. This document alone does not authorise code, a push or a PR. The implementation plan comes after G1.

- **Base:** `main` `d363679` (MAINT-01 #140). Ruleset today `tile-society-17`.
- **Direction:** `2026-11-17-p7-npc-direction.md` v0.5 §5.5 (neglect), §6.3 (gossip), §7 (NTR route), §9 (P7-E row), §12 (homes). P7-C spec `2026-12-07-p7c-npc-player-design.md`; P7-D spec `2026-12-12-p7d-intents-bonds-design.md`.

All NPCs are female adults (18+). Adult content is mechanics only: stats, counters, outcomes and short non-graphic report lines. UI and data text is English. Public text never names other games. Every number marked TRIAL is a starting value for balance and lives in a data file.

## 1. Intent

P7-C gave the Player a weekly budget of attention and counts the weeks an NPC goes without it. P7-D gave NPCs their own wants, friends and rivals. P7-E closes the loop: an NPC who is close to the Player, lives outside the Mansion, and is left alone too long starts to look elsewhere. A named man from the city appears, the Player sees clues, and he can win her back, confront it, or accept it. If he does nothing, she eventually leaves the city with that man.

The Player should feel: "Every NPC I keep close costs me attention. If I spread myself too thin, I lose someone — and I could see it coming."

## 2. Authority (owner decisions, verbatim)

Earlier decisions this spec builds on (Tân, 2026-11-17 unless noted):
1. P7 focus: "Tập trung mạnh vào việc tương tác giữa NPC - Player, NPC-NPC, NPC với người dân trong thành (NTR Route)".
2. NTR trigger = a close bond plus neglect (direction §5.5). NTR setting: "Always on" (no off switch).
3. NTR only for NPCs living outside the Mansion: "NTR chỉ diễn ra đối với các NPC nằm ngoài mainson".
4. House rule: "Keep Free/Faithful (Recommended)".
5. Lost = defection to the bandits (direction §7.10), which needs P7-G.
6. P7 split v0.2, P7-E row: "Approve v0.2 split (Recommended)".
7. Roadmap order after A1 (2026-12-16): "road-map -> gói dọn -> P7-E còn voice từ từ tính".

P7-E G0 dialog (Tân, 2026-12-17):
8. Scope: "Đủ vòng NTR, 'Lost' chờ P7-G (Recommended)".
9. Timings: "Chậm hơn (x2)" — every TRIAL week count in direction §5.5 and §7.2 is doubled.
10. Brothel: "Mở Brothel + nơi hẹn hò (Recommended)" — buildable, a meeting venue and a Player date venue; posting NPCs to work there waits for P7-F.
11. Lost until P7-G: "Bỏ trốn khỏi thành (Recommended)" — she leaves the city with her rival; P7-G later turns this into defection to the bandits.

## 3. Goals, non-goals, anti-goals

**Goals**
1. An NTR stage per NPC, 0–5, driven by `weeksNeglected`, Arousal and seeded rolls (§5).
2. A named rival from the city's classes, with a `hold` the Player must beat (§6).
3. The `seekMan` intent switched on, with outsider-event outcomes (§7).
4. Clues in the week report; discovery by Watch, gossip or the Open stage (§8).
5. Player responses: win back, confront, accept (§9), and a per-NPC house rule Free/Faithful (§10).
6. The Brothel: buildable in the Slum, a venue for `seekMan` and Dark NPCs, and a Player date venue (§11).
7. Lost: she leaves the city with her rival (§5.3).

**Non-goals (later phases)**
- Defection to the bandits, rescue missions, kidnap (P7-G).
- Posting NPCs to work at the Brothel, Brothel income (P7-F work slots).
- Wandering women and netori (P7-H). NPC descriptions and outfits (P7-DESC). Illustrations (P7-ART).
- Mansion stages Maid → Concubine → Wife raising the weight of a betrayal (Mansion sub-project; Mansion NPCs are never at risk anyway).

**Anti-goals (a failure even if it works)**
- An NPC lost with no clue the Player could have seen first.
- Graphic text in any report line, letter or label.
- A Mansion NPC, or an NPC with no bond to the Player, entering the route.
- Any change to the result of a week for a save with no NPC at risk (determinism of existing play).

## 4. Who is at risk

An NPC enters or stays on the route only while both hold:
- **She lives outside the Mansion:** `household.home` is a Retainers' Hall, not the Mansion plot.
- **She has a bond to the Player:** bond = the integer mean of `affection` and `attraction` (TRIAL) is at least 40.

If either stops holding (she moves into the Mansion, or her bond drops below 40), her stage returns to Content and any rival is removed, with one report line. An NPC with no bond whose Mind is Dark may still visit the Brothel by her own intent (§11); that is behaviour, not NTR.

## 5. Stages (TRIAL, doubled per decision 9)

| # | Stage | Enters when | Visible to the Player |
|---|---|---|---|
| 0 | **Content** | default; any attention while Longing | — |
| 1 | **Longing** | `weeksNeglected` reaches her threshold (§5.1) | a vague clue line (§8) |
| 2 | **Temptation** | 4 more weeks in Longing without attention, or Arousal 100 while Longing | a rival appears (§6); a clue line |
| 3 | **Secret affair** | a seeded weekly roll while Tempted (§5.2) | clues only; true stage hidden until discovered |
| 4 | **Open** | 8 weeks in Secret affair without discovery | she no longer hides: stage and rival shown |
| 5 | **Lost** | 8 weeks in Open | she leaves the city (§5.3) |

### 5.1 Neglect thresholds

| Bond | Weeks without attention before Longing |
|---|---|
| very close (≥ 80) | 4 |
| close (60–79) | 6 |
| warm (40–59) | 10 |
| below 40 | never (§4) |

The P7-C trait **impatient** (her neglect threshold is 1 week shorter) applies to this table.

### 5.2 The affair roll
Each week while Tempted: chance = base 15 % (TRIAL) − 10 % if her Mind is Light − `shame` / 10 % + 10 % if her Mind is Dark, clamped to [2 %, 60 %]. The roll uses its own seeded stream so it does not shift any existing stream.

### 5.3 Lost (until P7-G)
At Lost she leaves the city with her rival in the same End Week:
- she is removed from the roster, her post and her bed are freed, her bonds are removed;
- she stays in the departed list by name, as sold NPCs do today, with the reason "left the city with {rival}";
- the week report carries one letter from the household.

Lost cannot be undone in P7-E. P7-G replaces this step with defection to the bandits and a rescue option.

## 6. The rival

At Temptation a **named man** is drawn by seed: a class from the city's five classes (Free, Makers, Luminaries, Merchants, Bound), weighted by class size and by her venue — Tavern favours Merchants and Luminaries, Brothel favours Makers and Bound (TRIAL weights) — and a name from a data list.

- Record: `{ name, class, hold }`, `hold` 0–100, one rival per NPC at a time.
- `hold` +10 each week of Secret affair or Open, +5 for each outsider event (TRIAL).
- The rival is removed when she returns to Longing or Content.

## 7. Outsider time (`seekMan` intent)

`seekMan` is switched on in the intent data for NPCs at Temptation or later (house rule Faithful) and for NPCs on house rule Free. Its venue is the Tavern, or the Brothel if one is built. Weights use her Arousal, Lust and Mind (TRIAL).

Each outsider event (direction §7.8):
- Arousal → 0; her `intimacy` need is met;
- Sex-exp +5–10 to one part; the history counter "with outsiders" for that part +1;
- rival `hold` + (§6); from Secret affair on, affection to the Player −2;
- a Light NPC gains `shame` +5;
- a Dark NPC adds city Corruption +1, capped at +3 per week for the whole city (TRIAL);
- the Player's other close NPCs (affection ≥ 60) gain `jealousy` +2, only if the affair is discovered.

## 8. Clues and discovery

- Each stage adds one short clue line to the week report. Clues for Longing and Temptation are vague ("She waited for you again."); clues for Secret affair are concrete ("She came back late from the Tavern."). Text lives in data.
- `discovered` turns true by any of:
  - **Watch her** — a new Player action, 1 action point: reveals her true stage and the rival's name;
  - **gossip** — each week a close friend (bond closeness ≥ 60, P7-D) has a 25 % seeded chance (TRIAL) to reveal it;
  - reaching **Open**.
- Before discovery, the NPC sheet shows the clue only, never the stage number.

## 9. Player responses

| Stage | Response | Effect (TRIAL) |
|---|---|---|
| Longing | any attention | back to Content |
| Temptation | a date or intimacy | back to Longing; rival removed |
| Secret affair (discovered) | **Win back** = each attention action on her | rival `hold` −15 per action; at 0 she returns to Content and the rival is removed |
| | **Confront** (1 action point) | `hold` −40 at once; trust −5, resentment +8 |
| Open | Win back | `hold` −8 per action (double cost) |
| | **Accept it** (no cost) | house rule set to Free (§10): the route ends, no further loss |
| Lost | — | none in P7-E |

The existing Discipline action (P7-C) still works on her; it has no NTR-specific effect.

## 10. House rule per NPC

| Rule | Effect |
|---|---|
| **Faithful** (default) | outsider time is betrayal: §5 stages run |
| **Free** | outsider time is allowed: no stages, no clues, no rival, no loss; outsider events still apply §7 except affection loss and jealousy; this is netorase |

Changing the rule is a free command (no action point), refused while a refusal or notice is pending. Switching Free → Faithful starts her at Content.

## 11. The Brothel

- `brothel` loses `reserved` and becomes buildable in the Slum ring with a TRIAL cost and upkeep in data.
- It is a venue for `seekMan` (§7) and for the Dark-NPC visit intent (no bond needed).
- It is a new Player date venue, with its own hobby match left empty (TRIAL).
- Posting NPCs to work there, and any income, wait for P7-F.

This changes the building catalog and the ruleset, so it bumps the ruleset once (to `tile-society-18`).

## 12. Order inside End Week

After the P7-D intent and bond steps, before the report is built:
1. Risk check (§4): reset NPCs who left the route.
2. Stage advance from `weeksNeglected`, Arousal and the affair roll (§5).
3. Rival draw at Temptation; `hold` growth (§6).
4. Outsider events from this week's `seekMan` intents (§7).
5. Gossip discovery (§8).
6. Lost departures (§5.3).
7. Clue lines into the report.

Player actions during planning (attention, Watch, Confront, Accept, house rule) apply at once, as P7-C actions do.

## 13. UI (PC first)

- **NPC sheet:** an NTR line on the Profile tab — the clue only before discovery; after discovery the stage name, the rival's name and class, and `hold` as a bar. House rule toggle. Buttons Watch her, Confront, Accept it where they apply, using the P7-C action pattern and its refusal rules.
- **Week report:** clue lines grouped under the NPC, in the P7-D letter style; the Lost letter.
- **Build menu:** the Brothel in the Slum list. **Date:** the Brothel as a venue.
- Keyboard and focus follow the existing sheet; the E09 focus-ring audit covers the new buttons at 1280 and 1600 px.

## 14. Data, save and checks

- **New per-NPC state:** `ntr: { stage 0–5, weeksInStage, discovered, houseRule 'faithful' | 'free', rival: { name, class, hold } | null }`. One save version bump in E1, with a migration that gives every NPC Content, Faithful, no rival.
- **Data file** `npc-ntr.json` with validator (DATA-01 pattern): thresholds, roll chances, rival weights and names, `hold` steps, outcomes, clue texts.
- **Invariants:** stage in 0–5; a rival exists only at stages 2–4; a Mansion NPC is always at stage 0; `hold` clamped to [0, 100]; house rule Free implies stage 0; all stats stay clamped.
- **A1 guard bot:** gains the new commands and the invariants above; the 500-seed run reports how many NPCs reach each stage per seed, as a balance check (report only).
- Save size: the new state is about 60 bytes per NPC; 100 NPCs stay far inside the 1 MiB cap.

## 15. Delivery (4 PRs, the P7-D pattern)

| PR | Content |
|---|---|
| **E1** | state, save bump and migration, data file and validator, invariants; no behaviour change |
| **E2** | End Week rules: risk check, stages, rival, `seekMan` outcomes, gossip, Lost departure |
| **E3** | Player commands (Watch, Confront, Accept, win-back effect, house rule) and the Brothel unlock with the ruleset bump |
| **E4** | UI: sheet line and buttons, report clue lines and Lost letter, build menu, date venue |

Each PR follows the WP flow (Step 0 HOLD, RED first, shared runner, Tester, Astra, §6 evidence).

## 16. Risks

- **Balance:** doubled timings may make the route rare in short games. Mitigation: the A1 bot's stage counts per 500 seeds; all numbers are TRIAL in data.
- **Determinism:** the new rolls must use their own seeded streams so existing saves without NPCs at risk keep their results; E2 adds a golden check for this.
- **Lost is final in P7-E:** a Player can lose an NPC with no way back until P7-G. The 8 + 8 weeks of Secret affair and Open, with clues, are the guard.
- **Text tone:** every clue and letter line is reviewed for non-graphic wording.

## 17. Calls made by Claude (check while reading)

1. Bond for risk = mean of affection and attraction, threshold 40 (direction §5.5 "affection + attraction").
2. "Doubled" applies to week counts only (thresholds 4/6/10, +4, 8, 8), not to chances or `hold` steps.
3. Lost only by 8 weeks in Open; the direction's "failed win-back" path to Lost is left out, because win-back has no fail state here.
4. The direction's **Forbid** response is covered by the Faithful default and is not a separate action; **Punish** stays the existing Discipline action.
5. Watch and Confront cost 1 action point each; Accept and the house rule cost none.
6. Corruption from Dark outsider events is capped at +3 per city per week.
7. Jealousy from outsider events applies only after discovery, so hidden affairs leave no trace on other NPCs.
8. The Brothel gets no hobby match as a date venue for now.

## 18. Open questions for the owner (G1)

None beyond approving the spec and the calls in §17.
