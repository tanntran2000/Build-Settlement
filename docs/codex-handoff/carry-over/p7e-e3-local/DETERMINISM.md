# E3 streams, positions and persisted state

Pinned base: `618a0e9372e9496bcb6b5d7858adf40031d12794`, tree `a1132ace5cf36de7ed63fcad214ec5ec3c6b8628`. The source evidence is SOURCE-PINS.md. This is a source-level contract; no gameplay module, test, benchmark or runner was executed.

## Draw table

W is the saved planning/work week, not the following closing week. `npc-ntr-week.ts:167` resolves `eventWeek=input.week-1`; :200–203 plans for input.week. E3 selection only stores choice and consumes AP; it must not draw at selection and again at resolution.

| Stream | Current main and position | E3 contract |
|---|---|---|
| `ntr-intervene:<W>:<npcId>` | npc-ntr-week.ts:53–61 already draws1 only for due choice=intervene | **No new draw.** Reuse existing draw1 at resolution. Chance=clamp(70−15×tierIndex+trust/5,10,90), strict `<percent/100`, −5 Live floored by Core. All numbers already catalogued. |
| `ntr-refuse:<W>:<npcId>:<seq>` | Approved salt, unused at main | **New draw1** for valid on-route non-letGo Corrupted direct intimacy. Strict `<0.25`; miss proceeds to unchanged P7-C consent, hit writes existing paid refusal/pending only. No draw for date, non-Corrupted/closed gate/letGo, malformed/stale/unavailable commands, request completion or Force/Accept response. |
| `act:<W>:<seq>:consent` | interaction/rules.ts:92–93 local draw1, floor(draw×100) | Existing P7-C result on the evaluated path stays identical. New refusal can short-circuit this path without advancing any other closure. Do not change salt, percent rounding or position. |
| `act:<W>:<seq>:force` | same helper draw1; pending.seq supplied at npc-interaction-command.ts:136 | Unchanged. Corrupted refusal reuses existing pending entry; response consumes no new AP/seq and cannot reroll ntr-refuse. |
| `act:<W>:<seq>:sexExp` | completeConsentAction:57 draw1, gain5+floor(draw×6) | Unchanged for voluntary, request and successful Force. Do not replace with ntr-extra or consume extra values on this closure. |
| `ntr-extra:<W>:<npcId>` existing city encounter | npc-ntr-week.ts:78–86 draw1 XP, draw2 optional extra; both taken for each encounter | Protected. Existing draw1 XP and draw2 extra/threshold30% do not move. Harassment has no extra draw. |
| Same `ntr-extra:<W>:<npcId>` new Player body path | Not currently consumed by completeConsentAction | **Owner2 proposal:** instantiate independent closure, reserve draw1 and use draw2 for body extra only when a completed selected part has extras. Player XP remains act:sexExp. Mouth/vagina extra succeeds `<0.3`; hand/breast/ass write one base act with no extra stream. No seq/part/Player suffix added. |

The plan specifies the Player extra salt but not its ordinal. Reserving position1 keeps the established E2 meaning of draw2 as the extra; it is proposed explicitly, not claimed as an earlier owner decision. With this unsuffixed salt, all completed Player acts with an extra for the same NPC/week see the same deterministic draw2. This correlation is reported for approval; adding a seq suffix to remove it would be a new salt outside the plan. Creating another same-salt closure never advances the existing End Week closure.

## Where seq comes from and why reload keeps it

`npc-interaction-command.ts:188` takes `seq = next.player.actions.entries.length`, week from `player.actions.week`; :192 appends the paid entry. `interaction/invariants.ts:29–32` requires `entry.seq === index`; :39–40 requires a refusal pending to reference the last refused entry. These arrays and pending.seq are serialized into portable saves and the Player store record. Free NTR commands change revision but not seq. NTR_CHOOSE must add exactly one genuine paid entry and therefore intentionally changes the next command's seq; no hidden process-local counter is introduced.

After reload between selection/refusal/answer, the saved week, id, seed, entries.length, pending.seq and choice are the same. A subsequent command reconstructs its own local stream from those values. Import may increment city.revision at the UI boundary; expectedRevision is refreshed from the loaded state and is **not** part of an RNG salt. Test uninterrupted versus JSON/store reloaded outcomes and full next-state bytes, not only the chosen number.

Retries of denied commands leave entries/revision/choice unchanged, so next successful command gets the same seq/result. Retrying an old expectedRevision after a successful command yields STALE_COMMAND without a draw. Repeated NTR_CHOOSE before resolution yields ALREADY_CHOSEN without another debit/draw. LetGo after paid selection clears choice without removing the paid entry; sale/release similarly does not refund it.

## Existing streams and closure proof

`core/world/npc-life.ts:28–32` FNV-1a hashes the salt and returns a fresh `createSeededRandom((seed^hash^0x4e504c31)>>>0)` closure. `world/random.ts:2–9` keeps its cursor inside that returned closure. There is no shared mutable generator state to consume by calling a different salt or by constructing a second same-salt closure.

| Existing stream/rule | Protected ordinal / condition |
|---|---|
| ntr-plan | npc-ntr-week.ts:200–201 positions1–5 = plan chance/kind/lane/venue/part, including failed plan. Two-pass resolve-all-before-plan-all ordering retained. |
| ntr-regular | :29–30 positions1/2/3 = familiar face/class/name, including a rejected face roll; pre-gain Strangers Live and own-post long-contact weights unchanged. |
| ntr-skip | core/ntr/rules.ts:29–35 draw1 for workWeek when Corrupted/letGo with no encounter; encounter already absent; zero draw distracted scaling. |
| ntr-cover / ntr-caught | npc-ntr-week.ts:108–112 draw1 each for hidden unapproved Peek; cover/catch order retained; public/approved/letGo excludes them. |
| ntr-view | :115–118 draw1 clear and draw2 equal-thirds clear-view selection; public still consumes both, covered Peek none. |
| ntr-gossip / ntr-excuse | :128–138 each draw1 in existing independent visibility conditions. |
| Legacy intent / bond-meet / lovers / secret-reveal / item/crime/generator | Existing salts/order/helper logic retained; E3 never borrows their random objects. Non-letGo/Pure/closed-gate fixtures retain old behavior and the frozen no-route oracle remains unchanged. |

This proves isolation of random cursors, **not unchanged gameplay after intentional E3 state changes**. Removing seekPlayer for letGo can change that NPC's intent tie/path, later pair inputs or later planning chances; adding a paid choice intentionally advances entries.length. Do not promise full legacy trace equality when inputs are deliberately changed. For identical unaffected inputs, preserve existing factory trace/ordinal pins and complete no-route bytes; for changed inputs, require same-head reload/replay equality and unchanged meanings of each existing stream ordinal.

## Every proposed data or persistence addition

| Category | Proposed change / approval status |
|---|---|
| Salt | ntr-refuse is newly used but already approved by Decision4; ntr-extra Player use already named there. No new salt or suffix. Player draw2 ordinal needs owner2. |
| Numeric value | None. All tier terms,25% refusal,30% extra,intervene/pleas/75 threshold/AP1 derive from existing approved data or Decision8. Sequence/index arithmetic is structural, not a new balance value. |
| Catalog field | None. Existing history.date text becomes the venue template `You spent time together at the {venue}.`; validator requires token. No generator/content draw changes. Template/path edits need owner1. |
| Save key | Optional date-only player.actions.pending.venue, absent→Tavern; emitted only when needed for Brothel so old default pending bytes stay exact. **New key needs owner1.** No NpcNtr/NpcBody key or ruleset bump. |
| Save enum / UI label | LogAction ntrChoose, outcome done, NPC id present; one paid entry; label Outside choice for type-complete existing report lookup. **Needs owner1.** No INTERACTION_ACTIONS addition or extra lastActionWeek field. |

## Later exact runtime checks

1. Pin refusal draw1 at0.249999/0.25 for same week/id/seq and all eligible/ineligible routes; pin Player extras draw2 at0.299999/0.3 and protect act:sexExp draw1.
2. Exercise each command with STALE_COMMAND and every Decision8 code; compare both raw input and encoded save bytes, AP count and RNG factory trace.
3. Reload through portable and store paths between choice/End Week, refusal/Accept or Force, repeated intimacy, confrontation/boundary changes and LetGo; compare complete results and next draws.
4. Keep all E2 regular/plan/Peek/catch/card/no-route trace pins and R-038 aliased-NPC controls; never recapture the oracle or reset a legacy stream to manufacture equality.
5. Run the existing across60/timing protocol only after a later release; no new timeout, seed, threshold, golden or fixture normalization.
