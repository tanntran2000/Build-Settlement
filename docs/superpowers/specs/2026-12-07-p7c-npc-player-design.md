# P7-C — NPC ↔ Player interactions (design spec v0.1)

**Status:** v0.1 **G1 approved** by the owner (Tân), 2026-12-07, verbatim: "Duyệt P7-C". Claude's calls in §15 stand as written. The implementation plan comes next; this document alone does not authorise code, a push or a PR.

- **Base:** `main` `4f31c51` (ROADMAP-01 #124). Ruleset today `tile-society-15`.
- **Direction:** `2026-11-17-p7-npc-direction.md` v0.5 §3, §5 (Axis 1) and §9 (P7-C row). P7-A sheet: `2026-11-17-p7a-npc-core-design.md`. P7-B status and obedience: `2026-11-19-p7b-acquisition-design.md` §7. Mansion Player needs and Training Yard: `2026-11-28-mansion-rooms-design.md` §7.

All NPCs are female adults (18+). Adult content is mechanics only: stats, counters, outcomes and short non-graphic report lines. UI and data text is English. Public text never names other games. Every number marked TRIAL is a starting value for balance and lives in a data file.

## 1. Intent

Attention is the scarce resource of P7 (direction §1). P7-C gives the Player his first way to spend it: a small weekly budget of actions on named NPCs, each with a visible effect, and a consent roll for the intimate ones. It also starts the bookkeeping that later sub-projects need: who got his attention this week, who is jealous, and how many weeks each NPC has waited for him (P7-E uses that count for the NTR route).

The Player should feel: "I have 5 actions and 12 women who want something from me. I can be kind, I can be harsh, I can force a slave, but each choice costs me something with her or with the others."

## 2. Authority (owner decisions, verbatim)

From the P7-C G0 dialog, 2026-12-07 (Tân):
1. Force on refusal, success chance: "khi ép tỉ lệ thành công dựa trên mind và obedience hoặc các yếu tố nào liên quan đến cảm tính và tâm trí. Càng cao càng khó nhưng nếu như quan hệ giữa NPC và Player cao thì có thể tăng tỉ lệ thành công".
2. Which stat makes forcing harder: "Mind không ảnh hưởng" (the chosen option: only obedience, the relationship to the Player, shame, resentment and Stress decide the chance; Mind is only pushed toward Dark after a force).
3. Who can be forced: "Slave và servant" (the chosen option: slaves and servants, not lifelong servants; a forced servant loses extra affection and is more likely to refuse renewal).
4. A failed force: "Như trên + khóa cả tuần" (the action point is spent, the action does not happen, stats are penalised, and she refuses every consent action from the Player until the week ends).
5. P7-DESC placement: "Sau P7-E (Recommended)".
6. P7-H placement: "Ngay sau P7-DESC (Recommended)".
7. Action points: "Cố định 5, nguồn tăng làm sau (Recommended)" (5 per week; the maximum 12 is stored in data; sources that raise it come later).
8. Preference and flaw effects: "Dùng cả bảng (Recommended)" (all of §8 below).
9. How actions resolve: "A. Chạy ngay (Recommended)" (approach A, §4).

Earlier decisions this spec builds on:
- 5 interactions per week in total, any split across NPCs, no per-NPC cap (character-life design, Addendum B3, owner-approved).
- One action = one turn for temporary effects (owner, 2026-11-03).
- Low Lust makes refusal likely, slaves included (owner, 2026-11-03).
- NTR is always on; house rule "Keep Free/Faithful (Recommended)" (owner, 2026-11-17). Both apply from P7-E.
- Obedience decides whether she follows orders, including accepting actions (direction §12.4, "Accept both (Recommended)").

Roadmap order after these answers: P7-C → P7-D → P7-E → **P7-DESC** → **P7-H** → P7-F → P7-G → P6-C. Updating `docs/MASTER_ROADMAP.md` on `main` is a separate docs PR.

## 3. Goals, non-goals, anti-goals

**Goals**
1. Action points: 5 per week, spent during Planning, never refilled by reload or import.
2. Seven Player actions on any owned NPC (Mansion or Retainers' Hall): Talk, Gift, Date, Intimacy, Praise, Discipline, Order rest (§5).
3. A consent roll for Date and Intimacy, with Accept or Force on refusal (§6).
4. Her requests: a per-NPC notice when her Arousal is high (§7).
5. Jealousy from attention spent on others, and the `weeksNeglected` counter (§9).
6. Effects of the P7-B preference and flaw traits (§8).
7. The Player's Training Yard place costs 1 action point (the fix the Mansion spec deferred to this budget).

**Non-goals (later sub-projects)**
- **Watch her:** it reveals the NTR stage and rival, which exist only from P7-E. It moves to P7-E (the P7-E row of the split already lists "Watch").
- Utility intents, "Seek Player" scoring, NPC ↔ NPC bonds, rare lovers: P7-D. P7-C requests use a simple threshold instead (§7).
- NTR stages, rival, clues, Longing thresholds, house rule effects: P7-E. P7-C only counts `weeksNeglected`.
- Brothel dates: the Brothel is still `reserved` on `main`; its date venue joins when it unlocks (P7-E, with Brothel netorase).
- Raising action points above 5: later (P6-C items, Mansion upgrades or research).
- Gift Mind push by item and gift–hobby matches: P6-C (no item maps to a hobby today).
- Descriptions, outfits, body condition: P7-DESC.

**Anti-goals (failure even if it works)**
- Forcing is ever free: every force costs the NPC's trust and raises resentment, and a failed force locks her for the week.
- A reload, an import or a repeated command changes a roll or refills action points (LAW-03, LAW-06).
- Any explicit or graphic text in data, UI or report lines.
- A partial action: a refused or invalid command changes nothing except what §6 lists (LAW-04).

## 4. Approaches (chosen: A)

| | Approach | Trade-off |
|---|---|---|
| **A (chosen)** | **Immediate.** Each action is a command during Planning. The roll and the effects apply at once; a refusal waits for Accept or Force. | Interactive; the Player reacts to a refusal. Needs a seeded roll per action so reload cannot reroll (same pattern as the P7-B auction bids). |
| B | **Queue.** The Player queues up to 5 actions with a pre-set "if refused" choice; all resolve at End Week; results in the report. | Matches the older character-life B3 queue, but the Player cannot react to a refusal, and forcing becomes a blind pre-commitment. |
| C (dropped) | Cheap actions immediate, consent actions queued. | Two flows for one system: harder to test and to understand. |

## 5. Action points and actions

### 5.1 Action points
- `actionPointsPerWeek` 5, `actionPointsMax` 12 (data, TRIAL). In P7-C the budget is always 5.
- The game stores the week's action log `{ week, entries: [{ seq, action, npcId, outcome }] }`. Remaining points = budget − entries (the Training Yard entry included). Remaining is derived, never stored, so loading cannot refill it.
- **Training Yard:** holding a trainee place costs 1 point per week, written as a `training` entry in the week's log. Joining writes it at once and is refused when no point is left. Each new week starts with that entry while he still holds the place. Leaving does not refund this week's entry; the point comes back from the next week.
- Unused points lapse at End Week; no carry-over.
- Points are spent when an action is attempted. A refused action still costs its point.

### 5.2 Actions (all effects TRIAL, in data)

| Action | Consent roll | Effect on her | Mind | Attention |
|---|---|---|---|---|
| **Talk** | no | familiarity +3, trust +2 | — | yes |
| **Gift** (one item from storage) | no | affection + by rarity: common 2, rare 4, epic 6, legendary 8; the item is consumed | — | yes |
| **Date** (venue: Tavern) | yes | affection +5, Stress −10, `intimacy` need met; ×2 affection if a hobby matches the venue (Tavern ↔ Music) | −1 (Light) | yes |
| **Intimacy** (Player picks one part) | yes | her Arousal → 0, `intimacy` need met, Lust +2, Sex-exp +5–10 (seeded) to the chosen part, history counter `withPlayer.<part>` +1; Player Arousal −25 | by part: Hand 0, Mouth 0, Breast 0, Vagina +1, Ass +2 | yes |
| **Praise** | no | respect +3, `recognition` need met | −2 | yes |
| **Discipline** | no | fear +5, resentment +4, obedience +3 | +2 | no |
| **Order rest** | no | her city post gives no effect this week and she counts as resting (the P7-A rest Stress drop applies), plus extra Stress −15 at End Week; at most once per NPC per week; only for an NPC with a city post | — | no |

- Any number of actions may target the same NPC in a week (no per-NPC cap), except Order rest.
- A Date needs an operating Tavern in the city; without one the button is disabled with a reason.
- "Need met" means the need is set to its satisfied end in the code's existing need scale.
- Every completed action adds a short, non-graphic history line and a report line.

## 6. Consent, refusal and force

### 6.1 Consent roll (Date and Intimacy)
`accept% = clamp(base + affection + attraction/2 + lust/2 + obedience/4 − stress/2 − resentment − shame − jealousy/2 + statusTerm + actionTerm + preferenceTerm, 5, 95)`

- TRIAL: `base` 0; `statusTerm` slave 0, servant +5, lifelong +10; `actionTerm` Date 0, Intimacy −15. `preferenceTerm` from §8.
- The roll draws from a stream keyed by (world seed, week, action seq), so the same save and commands always give the same answer.
- The UI shows a band (Likely ≥ 70, Uncertain 40–69, Unlikely < 40) and the top three factors in plain words, never only a colour.

### 6.2 On refusal
The refusal waits for one of two answers (other actions are disabled until it is answered; End Week treats an unanswered refusal as Accept):
- **Accept her answer:** trust +2. The point stays spent.
- **Force her** (slaves and servants only; not lifelong servants): a second roll from the same keyed stream.

`force% = clamp(base + obedience/2 + (affection + trust)/4 − shame/2 − resentment/2 − stress/4, 5, 90)` (TRIAL; `base` 10). Mind has no effect on the chance (owner decision 2).

### 6.3 Force outcomes
- **Success:** the action happens as in §5.2; then fear +5, resentment +8, trust −5, Mind +5 (Dark). A servant also loses affection −5 and gains `forcedThisTerm` +1. History counter `forcedByPlayer` +1. Forced intimacy counts as attention.
- **Failure:** the action does not happen; resentment +12, trust −8, obedience −5; she is **locked** until End Week (owner decision 4): Date, Intimacy and Accept on her request are disabled with the reason "She refuses you until the week ends". No point is spent on a locked NPC and no new refusal or force is possible. Her other actions (Talk, Gift, Praise, Discipline, Order rest) stay available.
- **Servant renewal:** a servant with `forcedThisTerm` ≥ 2 (TRIAL) at her term end refuses renewal and leaves, beside the P7-B reasons. `forcedThisTerm` resets with a new term.

## 7. Her requests

- At End Week, after the Arousal rule and after the P7-B renewal and lifelong notices, each NPC of any status (slaves included) with Arousal ≥ 80 and affection ≥ 40 (TRIAL) and no open notice gets a `request` notice. At most 3 per week (TRIAL): highest Arousal first, then NPC id.
- It uses the P7-B per-NPC notice (`notice` gains the value `request`; slaves may now hold it), shown on her sheet, on the Homes panel and in the report. It does not lock End Week. Renewal and lifelong notices take precedence: she cannot have two notices at once. If her term ends while a request is open, the renewal notice replaces it with no penalty. The notice answer command handles each kind separately, so an unanswered request never counts as an unanswered renewal.
- **Accept** (costs 1 point): an Intimacy action with no consent roll; the Player picks the part. It counts as attention.
- **Refuse** (free): affection −3; it is not attention.
- **Unanswered** at the next End Week: it expires; affection −3 (×2 with the impatient flaw, §8).

## 8. Preference and flaw effects

Each NPC has one preference and one flaw with a strength 0–100 (P7-B). Each effect below is scaled by strength / 100 and rounded down (TRIAL, in data).

| Trait | Effect |
|---|---|
| **privacy** | consent: Intimacy +10 if she lives in the Mansion, −10 in a Retainers' Hall; Date at the Tavern −10 |
| **tenderness** | Talk and Praise effects ×1.5; resentment from Discipline and from any force ×2 |
| **novelty** | consent −10 when the same action was done to her last week |
| **roleplay** | Date affection ×1.5 |
| **jealous** | jealousy gain ×2 (§9) |
| **lazy** | Order rest Stress relief ×1.5; her weekly Stress rise at work +50 % |
| **greedy** | Gift affection ×2; Talk effects ×0.5 |
| **impatient** | an unanswered or refused request costs ×2 affection; in P7-E her neglect threshold is 1 week shorter |
| **proud** | Praise effects ×1.5; resentment from Discipline ×2 |

## 9. Jealousy and neglect

- **Attention this week:** a completed Talk, Gift, Date, Intimacy (forced included), Praise or accepted request.
- **Jealousy** (the existing `jealousy` emotion), at End Week, for each NPC with affection ≥ 60 (TRIAL): if the Player gave attention to other NPCs this week, jealousy += min(10, 2 × attention actions on others), halved if she got attention herself; otherwise jealousy −5. Jealousy lowers consent (§6.1). Souring bonds between two women is P7-D.
- **`weeksNeglected`**, at End Week: +1 if she got no attention this week, else reset to 0. Shown on her sheet ("Weeks without your attention: 3"). In P7-C it has no other effect; P7-E reads it.

## 10. Order inside End Week

After the existing NPC rules (P7-A Stress and Arousal, P7-B wages and notices), in NPC id order: Order rest Stress relief, jealousy, `weeksNeglected`, expired requests, new requests, clear consent locks, clear the week's action log. All draws come from seeded streams (LAW-03).

## 11. UI (PC first)

- **Top bar in Planning:** "Actions 3/5" with a tooltip listing the week's actions.
- **NPC sheet, new Actions panel:** one button per action, each with its cost; Gift opens a storage item picker; Date shows the venue; Intimacy shows the five parts. Consent actions show the band and top three factors. Disabled buttons give a reason (no points, locked, no Tavern, no item, Order rest already used).
- **Refusal:** an inline card on the sheet: "She refuses." with **Accept her answer** and, for slaves and servants, **Force her** with its band.
- **Requests:** the existing notice card with **Accept (1 action)** and **Refuse**.
- **Profile:** jealousy band and "Weeks without your attention".
- **Weekly report:** a "With your household" section, one line per notable outcome, grouped by NPC.
- Keyboard path for every control; bands always have text labels.

```
┌ Sigrun Ironbrook · Servant · Retainers' Hall ──────┐
│ Actions left: 3 / 5                                │
│ [Talk] [Gift…] [Praise] [Discipline] [Order rest]  │
│ [Date · Tavern]   Uncertain: affection, Lust,      │
│                   jealousy                         │
│ [Intimacy…]       Unlikely: Stress, resentment     │
└────────────────────────────────────────────────────┘
```

## 12. Data, save and checks

- **New data file** `npc-interaction.json` with a validator and pins (DATA-01 pattern): action costs and effects, consent and force weights, bands, request thresholds, jealousy numbers, preference and flaw effects, Mind push per part, the Tavern ↔ Music match.
- **New state:** the Player's week action log; per NPC `weeksNeglected`, `consentLocked`, `forcedThisTerm`, `lastActionWeek` per action (for novelty), a pending refusal (one at a time), and `notice` value `request`.
- **Ruleset** `tile-society-15` → `16`. Claude's call, following the Mansion S1 upgrade: a v15 save is upgraded with an empty action log and zero counters; no other stat changes. Older saves stay refused as today.
- **Invariants (LAW-04):** never more entries than the budget; all stats clamped 0–100; a refused or invalid command changes nothing; Gift consumes exactly one item or nothing; a lifelong servant can never be forced.
- **Determinism (LAW-03):** same seed and commands give the same rolls, refusals, force results and requests; reload between commands does not change the next roll.
- **Tests:** each action's effects; consent at its clamp edges (5, 95) and band edges (39/40, 69/70); force at 5 and 90; lock after a failed force; Accept vs Force paths; servant renewal refused at `forcedThisTerm` 2; request threshold edges (Arousal 79/80, affection 39/40), cap of 3 and tie order; jealousy at affection 59/60, halving, decay, cap; `weeksNeglected` reset; every preference and flaw effect; Training Yard reserve; reload does not refill points; save round trip; 100 NPCs × 60 weeks under the tick budget; e2e at 1280 for the Actions panel, refusal card and request card; accessibility at 1280 and 1600.

## 13. Delivery (3 PRs, P7-A pattern)

| PR | Content | Player can |
|---|---|---|
| **C1** | data file, state, ruleset 16 and upgrade, action points, Talk, Gift, Praise, Discipline, Order rest, Training Yard reserve | spend 5 actions on simple actions |
| **C2** | consent roll, Date, Intimacy, refusal, force and lock, servant renewal rule, requests, jealousy, `weeksNeglected`, preference and flaw effects | date, be refused, force, answer requests |
| **C3** | UI: Actions panel, refusal card, request card, Profile fields, report section | do all of it from the NPC sheet |

Each PR: Step 0 read-only preflight HOLD, RED-first tests, Claude gates 1–7 + full smoke, Astra review, evidence under `docs/verification/p7c-pr<N>/`.

## 14. Risks

- **Balance:** consent and force weights are guesses; forcing may be too strong or useless until playtest.
- **Many notices:** with many NPCs at high Arousal, the 3-per-week cap may hide requests. P7-D's intent engine replaces the threshold.
- **Public repo:** part names and "Force her" appear in public code and data, as the P7-A 18+ tab already does.

## 15. Calls made by Claude (check while reading)

1. Consent roll only for Date and Intimacy; Talk, Gift, Praise, Discipline and Order rest need none (§5.2).
2. A refused action still costs its point; Accept gives trust +2 (§6.2).
3. Other actions wait while a refusal is open; End Week treats it as Accept (§6.2).
4. Watch her moves to P7-E; Brothel dates join when the Brothel unlocks (§3).
5. Requests use a threshold (Arousal ≥ 80, affection ≥ 40, max 3 a week) until P7-D (§7).
6. Mind push per Intimacy part, and Date at the Tavern pushes Light (§5.2).
7. Player Arousal −25 from Intimacy (§5.2).
8. Servant renewal refused at 2 forces per term (§6.3).
9. Ruleset 16 upgrades v15 saves instead of refusing them (§12).
10. Every TRIAL number in §5–§9.
11. The week lock after a failed force disables her consent actions and her request without spending points; no second force (§6.3).
12. Order rest touches only her city post; Mansion roles and Training Yard gains are unchanged; she gets the normal rest Stress drop too (§5.2).
13. The Training Yard point is a log entry: joining needs a free point, leaving refunds nothing this week (§5.1).
14. Slaves can make requests; a renewal notice replaces an open request with no penalty (§7).

## 16. Open questions for the owner (G1)

None. The builder check (2026-12-07) raised four points; Claude settled them as calls 11–14.
