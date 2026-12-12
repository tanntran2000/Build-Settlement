# P7-D — NPC intents, NPC ↔ NPC bonds, bond arcs and hidden truths (design spec v0.1)

**Status:** v0.1 **G1 approved** by the owner (Tân), 2026-12-12, verbatim: "Duyệt P7-D, NPC-VOICE làm ngay sau P7-D". Claude's calls in §15 stand as written. The implementation plan comes next; this document alone does not authorise code, a push or a PR.

- **Base:** `main` `c0061fe` (R-037 #130). Ruleset today `tile-society-16`.
- **Direction:** `2026-11-17-p7-npc-direction.md` v0.5 §2–§4 (weekly loop, intents), §6 (bond graph), §9 (P7-D row). P7-C spec: `2026-12-07-p7c-npc-player-design.md`. Input proposal: `docs/proposals/PROPOSAL-NPC-VOICE-01.md` §2 V3 and V4 (local, not committed).

All NPCs are female adults (18+). Adult content is mechanics only: stats, counters, outcomes and short non-graphic report lines. UI and data text is English. Public text never names other games. Every number marked TRIAL is a starting value for balance and lives in a data file.

## 1. Intent

P7-C gave the Player a weekly budget of attention. P7-D makes the NPCs want things back. Each week every NPC picks one thing to do with her free time and the game says why. NPCs who meet each other form friendships, rivalries and, rarely, a lover's bond, and close friends pull each other's Mind toward Light or Dark. Over many weeks a relationship with the Player climbs through named stages, each announced by a letter; the road taken (Light or Dark) gives the lord a trait that changes how the whole household treats him. Some NPCs hide something; when it comes out, the Player decides what to do with it.

The Player should feel: "They have lives when I am not looking. I can read why she did what she did, I can see who her friends are, and the way I treat them shapes who I become."

P7-E (the NTR route) builds on this: it reads the intent engine (the "Seek man in the city" intent is defined here and switched off), the bond graph (gossip, rivals) and `weeksNeglected`.

## 2. Authority (owner decisions, verbatim)

From the NPC-VOICE proposal and the P7-D G0 dialog (Tân):
1. 2026-12-08, the 4-idea pack: "ok tôi đồng ý".
2. 2026-12-08, scope: "ok duyệt, đưa lõi V3 + V4 vào P7-D" (V4 core: `arcStage` 0–5, stage gates on existing stats and actions plus weeks, a letter on each stage up, the Light/Dark road trait with its downside; V3 core: a secret, reveal by weeks in the household or a skill check, accept/punish/use with simple effects; secrets from their own seeded stream; one ruleset bump).
3. 2026-12-12, secret catalog: "Giữ 4 loại, 15% là được" (spy, debtor on the run, noble in hiding, thief; 15 % of NPCs).
4. 2026-12-12, arc reward: "Chọn A" (the stage-5 lord trait changes how the whole household treats him, with a downside; §8).
5. 2026-12-12, delivery: "Chọn cách 1" (split by layer: one save bump in D1, then rules, then UI; §13).
6. 2026-12-12, G1 and NPC-VOICE placement: "Duyệt P7-D, NPC-VOICE làm ngay sau P7-D" (NPC-VOICE follows P7-D, before P7-E).

Earlier decisions this spec builds on:
- The P7 split v0.2, P7-D row: "Approve v0.2 split (Recommended)" (2026-11-17).
- NTR is always on (2026-11-17); it starts in P7-E.
- Stress 100 stops work only; no runaway. Stats clamp to [0, 100]. NPCs have no Health.
- Roadmap order P7-C → D → E → DESC → H → F → G → P6-C.

## 3. Goals, non-goals, anti-goals

**Goals**
1. A weekly leisure intent per NPC, chosen by an integer utility score, with its top three reasons stored and shown (§4).
2. "Seek Player" replaces P7-C's request threshold (§4.5).
3. A sparse NPC ↔ NPC bond graph: closeness, rivalry, rare lovers; Mind pull, Stress effects at a shared home, jealousy souring bonds (§5).
4. A bond arc per NPC: stages 0–5 with gates, a letter on each stage up, a road (Light or Dark) at the end (§6–§7).
5. A lord road trait from finished arcs that changes how the household treats him (§8).
6. Hidden truths: 15 % of NPCs carry one of four secrets, revealed by time or a skill check, answered by accept, punish or use (§9).
7. UI on the NPC sheet, the Homes panel, the Player profile and the weekly report (§11).

**Non-goals (later sub-projects)**
- The NTR route: "Seek man in the city" scoring, stages, rival, clues, Watch, gossip, house rules: P7-E. Here the intent exists in data with `enabled: false`.
- Voice lines, talk topics, topic points inside an arc stage, insight reveals, aftermath vignettes: NPC-VOICE.
- Crime hooks for spy and thief (kidnap, Black Market): P7-G. Here "use" has simple effects.
- Rivals lowering a building's NPC bonus: P7-F (work slots).
- New hobby venues: only the existing Tavern ↔ Music match counts as a venue (§4.2).
- Portrait close-up and expressions (proposal §4): the art track, ART-PORTRAIT-01 v0.4.

**Anti-goals (failure even if it works)**
- An NPC does something and the Player cannot find out why.
- The bond graph grows without bound or makes End Week slow (budget: < 50 ms per tick for 100 NPCs).
- A reload, an import or a repeated command changes an intent, a bond roll, an arc step or a secret (LAW-03, LAW-06).
- Existing NPC generation changes: names, stats, hobbies, fixtures and hashes of NPCs generated today stay identical (secrets use their own stream).
- Explicit or graphic text anywhere.

## 4. Weekly intents

### 4.1 The intents (weights TRIAL, in data)
At End Week each NPC scores every enabled intent and takes the highest. `score = base + Σ weight × factor`, all integers; factors are stats 0–100 or 0/100 flags. Ties break by a seeded draw keyed by (world seed, week, NPC id, `intent`).

| Intent | Rises with | Falls with | Outcome this week |
|---|---|---|---|
| **Rest** | Stress, `sadness` | Arousal | Stress −8 extra |
| **Hobby** | low Stress; +20 if a venue for one of her hobbies is operating (Tavern for Music) | Arousal | Stress −4, `joy` +5; she meets others with the same intent and hobby (§5.2). The week's hobby is the one with an operating venue; otherwise `hobbies[week % 2]` |
| **Seek Player** | Arousal, affection, attraction, unmet `intimacy` | resentment, fear, a refusal by the Player this week or last (new per-NPC `interaction.lastRefusedWeek`) | a request notice (§4.4) |
| **Socialise** | unmet `recognition`, number of friends (closeness ≥ 40) | Stress | `recognition` +10; she meets others at her home (§5.2) |
| **Seek NPC partner** | only with a lover bond (§5.3); both lonely (`weeksNeglected` ≥ 2) | rivalry | Arousal halved, `intimacy` met by half; does not reset `weeksNeglected` |
| **Seek man in the city** | (P7-E) | (P7-E) | disabled: `enabled: false` in data |

- An NPC who is not working (Stress reached 100 and has not yet fallen to the P7-A resume level) always takes Rest; no scoring.
- An NPC with `consentLocked` cannot take Seek Player this week.
- The chosen intent and its top three factors (by contribution, ties by factor order in data) are stored on the NPC until the next End Week: `intent: { id, week, factors: [string, string, string] }`.

### 4.2 Drives (direction §3 step 3)
Before scoring, at End Week: `needs.intimacy` and `needs.recognition` fall by 10 (TRIAL; P7-C actions still set them to 100 when met); `joy` and `sadness` move 5 toward 0; `sadness` +10 when her request was refused or expired this week. Without this the need factors would stay flat after the first time they are met.

### 4.3 Venue
"A venue for her hobby is operating" means an operating building whose type maps to one of her two hobbies in data. Today the map has one row, `tavern → music` (the P7-C Date match). New rows come with new venues.

### 4.4 Readability
Each factor id has a short English label in data ("high Arousal", "you refused her", "she is very close to you", "no friends here"). The sheet and report show: "Rested: high Stress, sad, low Arousal."

### 4.5 Requests from intent
- P7-C's threshold rule (Arousal ≥ 80, affection ≥ 40) is removed. A **Seek Player** intent creates the `request` notice instead, with the same Accept (1 action) and Refuse answers, expiry and penalties as P7-C §7.
- Cap: at most 3 new requests per week (TRIAL, as today): highest Seek Player score first, then NPC id. Others with Seek Player get no notice and their outcome line reads "Wanted you; did not ask."
- Renewal and lifelong notices still take precedence; an NPC with any open notice gets no new request.

## 5. NPC ↔ NPC bonds

### 5.1 Shape
A list on the session: `bonds: [{ a, b, closeness 0–100, rivalry 0–100, lovers: boolean, since: week }]`, `a < b` by NPC id, no duplicate pair, at most **5 bonds per NPC** (TRIAL). 100 NPCs keep ≤ 250 bonds.

### 5.2 Meeting and new bonds
- Two NPCs **meet** in a week when they share a home (Mansion or a Retainers' Hall), or both took Hobby with the same hobby, or both took Socialise and share a home.
- A first meeting creates a bond at closeness 10, rivalry 0, if both have fewer than 5 bonds. At most **1 new bond per NPC per week** (TRIAL), pairs taken in (a, b) id order with a seeded shuffle keyed by (seed, week, `bond-meet`). This caps the cost in a full hall.

### 5.3 Weekly drift (TRIAL, in data)
For each existing bond, at End Week:
- closeness +2 if they met this week; +1 more if they share a hobby; −1 if they did not meet.
- rivalry +2 if both have `jealousy` ≥ 50 and both have affection ≥ 60 to the Player (rivals for him); +1 if their Minds are ≥ 40 apart; −1 otherwise.
- A bond with closeness 0 and rivalry 0 is removed.
- **Lovers:** when closeness ≥ 80, both have `weeksNeglected` ≥ 3 (TRIAL; a stand-in for P7-E Longing), neither already has a lover, and a seeded weekly chance passes (10 %, TRIAL, key (seed, week, a, b, `lovers`)). Lovers end if closeness falls below 60.

### 5.4 What bonds do
- **Mind pull:** a pair with closeness ≥ 60 moves each Mind 1 point toward the other (both read the start-of-step values).
- **Stress at home:** friends (closeness ≥ 60) at the same home reduce each other's weekly work Stress rise by half; rivals (rivalry ≥ 60) at the same home add +1. The P7-A life step runs before the interaction step, so it reads the bonds stored at the end of the previous week.
- **Jealousy:** rivalry ≥ 60 adds +2 to each one's weekly jealousy gain when the Player gave the other attention (P7-C §9 deferred "souring bonds" to here). Jealousy runs before the bond step, so it reads the previous week's bonds.
- When an NPC leaves the household, all her bonds are removed.

### 5.5 Bands (UI)
Friend: closeness ≥ 40; Close friend: ≥ 60; Rival: rivalry ≥ 60; Lover. A bond can be both friend and rival ("Friend and rival").

## 6. Bond arcs (V4 core)

### 6.1 Templates
The arc template is derived from her status, never stored:

| Template | Who | Stage names (1–5) |
|---|---|---|
| **Bound** | slave | Wary, Compliant, Attached, Devoted / Broken (by road), Yours |
| **Retainer** | servant | Stranger, Trusted, Confidant, Loyal, Sworn |
| **Beloved** | lifelong servant | Fond, Close, Intimate, Beloved, Bound for life |

A change of status (servant → lifelong) keeps the stage number and switches the template.

### 6.2 State
Per NPC: `arc: { stage 0–5, stageWeek: week the stage was reached, road: 'light' | 'dark' | null }`.

### 6.3 Gates (TRIAL, in data)
A stage rises by one at End Week when all of its gate holds; at most one stage per week.

| To stage | Relationship gate | Minimum weeks in the current stage |
|---|---|---|
| 1 | familiarity ≥ 20 | 2 |
| 2 | trust ≥ 30 or obedience ≥ 40 | 3 |
| 3 | affection ≥ 50 or obedience ≥ 60 | 4 |
| 4 | affection ≥ 65 or fear ≥ 60; and Mind ≤ 40 or Mind ≥ 60 | 4 |
| 5 | affection ≥ 75 or obedience ≥ 80; and the road holds | 5 |

- **Road:** set on reaching stage 4: Mind ≤ 40 → Light, Mind ≥ 60 → Dark. Between 41 and 59 the stage waits. Stage 5 needs the same road to still hold (Light: Mind ≤ 40; Dark: Mind ≥ 60).
- A stage never falls in P7-D. (Points inside a stage, and losing them, come with NPC-VOICE topics.)
- An NPC who leaves the household keeps no arc; a returning NPC is a new NPC.

### 6.4 Letters
Each stage up adds a letter to the weekly report: "Sigrun Ironbrook: Retainer — now Confidant." Stage 5 letters name the road and the lord trait change (§8).

## 7. Ending an arc

- Stage 5 is the end of her arc; it adds one completion to the Player's tally for her road.
- The proposal's "one deliberate choice, confirmed twice, ends an arc for good" is not in P7-D: there is no player-chosen break yet. Selling or dismissing her removes her arc (§6.3).

## 8. Lord road trait (owner decision 4)

### 8.1 State
On the Player: `road: { light: count, dark: count, trait: { road: 'light' | 'dark', tier 1–3 } | null }`.
- After a stage-5 completion, the trait's road is the road just completed, and the tier is `min(3, completions on that road)`. A new trait replaces the old one; traits never stack. Counts never decrease.

### 8.2 Effects (TRIAL, in data; each value is per tier)

| Trait | Benefit (whole household) | Downside (whole household) |
|---|---|---|
| **Beloved Lord** (Light) | a newly acquired NPC starts with trust +5 and affection +5; `weeksNeglected` rises every 2nd week instead of every week at tier 3 (tiers 1–2: no change) | Discipline and any force raise resentment +2 in every other NPC with affection ≥ 60 |
| **Feared Master** (Dark) | slave consent +5 (P7-C §6.1 `statusTerm`); obedience +1 per week for every slave | jealousy gain ×(1 + tier/2) for every NPC; Praise and Gift affection ×(1 − tier/10) |

The Player profile shows the trait, its tier and both lines in plain words.

## 9. Hidden truths (V3 core)

### 9.1 Catalog (owner decision 3)
`spy`, `debtor` (on the run), `noble` (in hiding), `thief`. 15 % of NPCs carry one (TRIAL).

### 9.2 Assignment
- Drawn from a **new seeded stream** keyed by (world seed, NPC id, `secret`), never from the NPC generation stream: existing names, stats and fixtures stay identical. The draw is a pure function of seed and id, so it gives the same answer at acquisition, on upgrade and after reload.
- New NPCs get it when generated; NPCs in a v16 save get it during the upgrade (§12).
- Per NPC: `secret: { id, sinceWeek, revealed: boolean, answer: 'accept' | 'punish' | 'use' | null } | null`.

### 9.3 Reveal
At End Week, for each NPC with an unrevealed secret, in id order:
- **Time:** revealed after 8 weeks in the household (TRIAL), counted from `secret.sinceWeek`: the acquisition week, or the upgrade week for NPCs owned before ruleset 17, so an upgraded household does not reveal every secret at once.
- **Skill check:** from her 3rd week, if her trust ≥ 40 (TRIAL), a seeded chance of `negotiation / 4` % (the Player's negotiation skill; key (seed, week, NPC id, `secret-reveal`)).
- The reveal is a letter in the report ("Sigrun Ironbrook was a spy for a rival house.") and a choice card on her sheet. The card does not lock End Week; it waits until answered.

### 9.4 Answers (TRIAL, in data; applied once)

| Secret | Accept | Punish | Use |
|---|---|---|---|
| spy | trust +10 | fear +10, resentment +10 | Money +X once (false reports sold back); resentment +5, Mind +3 |
| debtor | Player pays her debt: Money −X, trust +15, affection +5 | fear +8, resentment +8 | obedience +15 (leverage); resentment +5 |
| noble | trust +10, respect +5 | fear +10, resentment +12 | Money +X once (her family pays for silence); resentment +10, Mind +3 |
| thief | trust +8 | fear +8, resentment +8, obedience +5 | Money +X once (she steals for you); Mind +5 |

- **X** is a fixed amount per secret, in Money milli, stored in data and pinned (TRIAL: spy 4, debtor 6, noble 8, thief 3 × the lowest Guild servant weekly wage, `wageMilli[0]` in `npc-generator.json`). Money uses the existing Player purse. "Accept" for the debtor is refused with a reason if the purse cannot pay; nothing changes (LAW-04).
- History counters record the answer. Secrets have no later effect in P7-D; P7-G may read them.

## 10. Order inside End Week

After the existing NPC rules (P7-A Stress and Arousal, P7-B wages and notices) and inside the P7-C interaction step, in NPC id order with seeded streams:
1. P7-C: Order rest relief, jealousy (with §5.4 rivalry term), `weeksNeglected`, expired requests.
2. **Intents** (§4): score, choose, apply outcomes; Seek Player creates requests (§4.5, replaces P7-C's threshold).
3. **Bonds** (§5): meetings, new bonds, drift, lovers, removal; then Mind pull and the Stress-at-home effect for next week's work.
4. **Arcs** (§6): gates, roads, stage ups, letters; then the lord trait (§8).
5. **Secrets** (§9): reveals.
6. P7-C: clear consent locks, clear the week's action log.

Cost: O(NPCs + bonds) per step; meeting is grouped by home and hobby with the 1-per-week cap.

## 11. UI (PC first)

- **NPC sheet:**
  - "This week" row: the intent and its three reasons ("Hobby — Music at the Tavern: low Stress, a venue is open").
  - "Bonds" section: up to 5 rows with name, band ("Close friend", "Rival", "Lover") and closeness/rivalry numbers.
  - "Bond arc" row: template, stage name, road, and the next gate in words ("Next: trust 30 or obedience 40; 1 more week").
  - Secret: hidden NPCs show nothing; a revealed, unanswered secret shows a card with **Accept**, **Punish**, **Use** and each effect; an answered one shows "Secret: spy — you used it."
- **Homes panel:** an icon-with-text marker on NPCs with an unanswered secret.
- **Player profile:** the lord trait, tier, benefit and downside lines; road counts.
- **Weekly report:** "With your household" gains lines for stage ups, new close friendships, rivalries, lovers, and secret reveals, grouped by NPC.
- Keyboard path for every control; bands have text labels. The sheet is already a lazy panel, so the first download stays under the 200,000 B cap.

```
┌ Sigrun Ironbrook · Servant · Retainers' Hall ─────────┐
│ This week: Hobby (Music, Tavern)                       │
│   low Stress · a venue is open · no friends here       │
│ Bond arc: Retainer — Confidant (3/5) · road: —         │
│   Next: affection 65 or fear 60, Mind ≤ 40 or ≥ 60     │
│ Bonds: Aud Fenwick — Close friend (64)                 │
│        Hild Marrow — Rival (61)                        │
│ ┌ Secret revealed: she was a spy ───────────────────┐  │
│ │ [Accept] trust +10   [Punish] fear, resentment +10│  │
│ │ [Use] Money +X, resentment +5, Mind +3            │  │
│ └───────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────┘
```

## 12. Data, save and checks

- **New data file** `npc-bonds.json` with a validator and pins (DATA-01 pattern): intent weights, factor labels, venue map, bond numbers, arc templates, stage names and gates, lord trait effects, secret catalog, share, reveal numbers and answer effects. P7-C's `requests.arousalMin` and `affectionMin` leave `npc-interaction.json`; `perWeek` stays.
- **New state:** per NPC (on `WorldNpc`, beside `interaction`) `intent`, `arc`, `secret`, and `interaction.lastRefusedWeek`; `bonds` beside `npcs` in every session state that holds them (NPC world and Character Life); on `PlayerCharacter` `road`.
- **Ruleset** `tile-society-16` → `17`. A v16 save is upgraded: `intent` null, `arc` stage 0 at the save's week, `bonds` empty, `road` zero with no trait, `lastRefusedWeek` null, `secret` drawn from §9.2 for each NPC already owned with `sinceWeek` = the save's week. No other stat changes. v14 and v15 saves keep their existing upgrade and then take the v16 → 17 step, in every load path that upgrades today (Character Life save, IndexedDB records, NPC world save). Older saves stay refused as today.
- **Invariants (LAW-04):** bonds unique, `a < b`, both NPCs owned, ≤ 5 per NPC, at most one lover each; stats clamped; stage 0–5 and never falls; a road is set iff stage ≥ 4; a trait iff some count > 0; a secret answer only when revealed; a refused command changes nothing.
- **Determinism (LAW-03):** same seed and commands give the same intents, meetings, lovers, reveals; reload between commands changes nothing; NPC generation output and hashes unchanged.
- **Tests:** each intent's score at its edges and tie break; Stress 100 forces Rest; consent lock blocks Seek Player; request cap and order; meeting rules, the 5-bond and 1-per-week caps; drift, removal, lovers chance and end; Mind pull; Stress at home; rivalry jealousy term; every arc gate edge and road edge (40/41, 59/60); template switch on lifelong; stage letter; lord trait replace and tier cap; every trait effect; secret share over many seeds near 15 %; generation hashes unchanged; reveal by time and by skill; each answer; debtor refused without Money; save round trip and v16 upgrade; 100 NPCs × 60 weeks under the tick budget; e2e at 1280 for the sheet rows and the secret card; accessibility at 1280 and 1600; first download under the cap.

## 13. Delivery (4 PRs, owner decision 5)

| PR | Content | Player can |
|---|---|---|
| **D1** | data file and validator, all new state, invariants, ruleset 17 and the v16 upgrade, secret assignment | nothing new on screen; saves upgrade |
| **D2** | intents, requests from intent, bonds (meeting, drift, lovers, Mind pull, Stress, jealousy term) | see effects in numbers and report text already wired |
| **D3** | arcs, letters, lord trait, secret reveal and answer commands | climb arcs, get a trait, answer secrets by command |
| **D4** | UI: sheet rows, bonds, arc, secret card, Homes marker, profile trait, report lines | do and read all of it on screen |

Each PR: Step 0 read-only preflight HOLD, RED-first tests (Claude dry-runs RED), Claude gates 1–7 + full smoke, Astra review, evidence under `docs/verification/p7d-pr<N>/`.

## 14. Risks

- **Balance:** every weight is a guess; Hobby or Rest may win too often until playtest.
- **Request flow change:** players used to the P7-C threshold may see fewer or different requests.
- **Tick budget:** bonds add work at End Week (median today ~29 ms); the meeting cap must hold.
- **Lord trait strength:** Beloved Lord tier 3 slows neglect, which slows P7-E's NTR route; P7-E must balance against it.
- **Public repo:** secret names and trait names appear in public data.

## 15. Calls made by Claude (check while reading)

1. Intent outcomes are small, fixed effects (§4.1); Hobby only counts the Tavern ↔ Music venue (§4.2).
2. Seek Player keeps P7-C's cap of 3 requests a week (§4.4).
3. Meeting needs a shared home or the same hobby intent; posts are one NPC per tile, so "same post" from the direction cannot happen (§5.2).
4. 1 new bond per NPC per week (§5.2).
5. Lovers use `weeksNeglected` ≥ 3 as a stand-in for P7-E Longing (§5.3).
6. Arc templates by status; no topic points; stages never fall in P7-D (§6).
7. The road is set at stage 4 from Mind ≤ 40 or ≥ 60 (§6.3).
8. No player-chosen arc break in P7-D (§7).
9. Lord trait tiers count finished arcs on a road, capped at 3; the latest road wins (§8.1).
10. Secret reveal after 8 weeks or by the Player's negotiation skill (§9.3); all answer effects (§9.4).
11. Ruleset 17 upgrades v16 saves and assigns secrets to owned NPCs; v14/v15 chain through it (§12).
12. Weekly drives: intimacy and recognition fall 10 a week; joy and sadness ease 5; sadness +10 on a refused or expired request (§4.2). This is the approved direction's step 3, not new scope.
13. The week's hobby: the one with an open venue, else `hobbies[week % 2]` (§4.1).
14. A new `lastRefusedWeek` field holds "refused this week or last" (§4.1).
15. A not-working NPC always rests (§4.1).
16. Secrets of upgraded NPCs count their 8 weeks from the upgrade (§9.3).
17. Money amounts for secrets are fixed multiples of the lowest Guild servant wage (§9.4).
18. Bond effects on work Stress and on jealousy use last week's bonds, because those steps run first (§5.4).
19. Every TRIAL number.

## 16. Open questions for the owner (G1)

The builder check (2026-12-12) raised eight points; Claude settled them as calls 11–18.

1. **NPC-VOICE placement** (proposal §6 Q2): answered, "NPC-VOICE làm ngay sau P7-D" (§2 item 6).
2. Proposal §6 Q3 (portrait size and expressions) belongs to the art track and is not asked here.
