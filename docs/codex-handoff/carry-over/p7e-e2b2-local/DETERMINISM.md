# E2b.2 deterministic streams
Pinned base: `000cf9744f44da28df01acddae0e29151889d37e`. These are source proofs and implementation constraints, not executed replay results. Current numbered source and blob IDs are in BEFORE-AFTER.md.

## Clock, phase and ownership
At `npc-ntr-week.ts:98–100`, `eventWeek = input.week - 1`; the dispatcher supplies closing week W+1, so due events and post work belong to opening W. Planning salts use W+1 at :118–121. Both post readers must read opening `city.world.week` and `worldMetadata.worldSeed`. No UI clock, second Clock, stored RNG cursor or new seed.

Keep the sorted two-pass roster at :100–125: all due outcomes, gossip, tier behaviour and settling precede every new plan. Keep stored NPC/bond order. Retain per-NPC ownership before any write (R-038), including aliased nested records, and the dispatcher clone control `15 + 3 = 18` (`end-week-checks.test.ts:96–110`). Use ephemeral resolved-event facts for discovery; add no saved queue.

## Draw ledger, before → after
| Stream | Current committed position | E2b.2 constraint |
|---|---|---|
| `ntr-plan:<W+1>:<npcId>` | `npc-ntr-week.ts:118–119`: exactly five calls; chance, kind, lane, venue, part | Same five positions, including Pure harassment and rejected plans. New effects can change later eligibility/chance, never the draw assignment. |
| `ntr-regular:<W>:<npcId>` | :27–38: face/class/name = calls 1/2/3, all consumed before threshold check | **Unchanged E2b.1 contract.** Pre-gain Strangers Live; no rounding; current own-post row. No new call or early return between draws. |
| `ntr-intervene:<W>:<npcId>` | :53–61: call 1, only selected Intervene | Same. Success stops the outcome and its discovery/cover/view/gossip work. |
| `ntr-extra:<W>:<npcId>` | :78–86: call 1 XP, call 2 extra act | Same inclusive XP arithmetic and separate 30% extra-act edge. |
| `ntr-skip:<workWeek>:<npcId>` | `rules.ts:27–32`: call 1, strict <25% Corrupted / <35% letGo; due encounter returns first | Reuse in planner and both post readers as fresh pure evaluations of the same salt. Pure/closed gate draws none. No invented event when planning fails. |
| `ntr-cover:<W>:<npcId>` | Not consumed yet; salt approved by plan Decision 4 | Call 1 only for hidden, unapproved Peek; strict <20%, plus 10 per existing Light catch. Edges 0.199999/0.2 at caught=0; 0.499999/0.5 at caught=3. |
| `ntr-caught:<W>:<npcId>` | Not consumed yet; Correction 1 | Call 1 after cover for hidden unapproved Peek, strict <15%; cap caught at 3. Snapshot event style before the catch. No public/approved catch. |
| `ntr-view:<W>:<npcId>` | Not consumed yet; Correction 2 | Call 1 clear at <50%, call 2 equal thirds over data clear views in order both/him/her. Reserve call 1 for public forced-clear Peek. Covered Peek creates no view stream. |
| `ntr-excuse:<W>:<npcId>` | Approved, currently unused | Call 1 selects an existing catalog excuse for an unseen event. No new string variant or number. |
| `ntr-gossip:<W>:<npcId>` | Approved, currently unused | Call 1 at <25% (0.249999/0.25), once per unresolved unapproved due event with a current friend closeness >=60. No per-friend draw or new salt. |
| Distracted skills / style / tier loss / card cap | No random operation | Still **zero draws**. Working letGo skill = floor(effective equipped skill ×70/100); absence omits skills and traits; working keeps traits. |
| `ntr-refuse:<week>:<npcId>:<seq>` | E3 only | Not introduced or consumed. |

Peek clear edges are 0.499999/0.5. Clear selection edges are 0, 1/3 and 2/3 at draw 2; obscured post/slum use shadow, Tavern/Brothel use blur. The data's arousal gains remain shadow 5, blur 10, both 15, him 10, her 15. Covered Peek gives the excuse, lastView null and no per-view gain. Gossip remains a later independent discovery source; deduplicate its card if another source already revealed the event.

## E2b.1 and E2a protection
`rules.ts:57–72` and `npc-ntr-week.ts:27–42` already implement the approved formula and weights. Do not replace them:
- threshold = min(60, 10 + pre-outcome Strangers Live / 4 + own-post 15);
- only an actual manager post for a post event gets +15; unposted Hall uses Slum weights;
- all 16 manager rows and venue class population multipliers keep their ordering;
- face/class/name always remain 1/2/3, including a rejected face roll.

`npc-ntr-week.test.ts:154–172` E2B1_REGULAR, :294–321 C16_CONTACT, :322–340 C16_POST_CLASSES and :342–355 C16_REGULAR_STREAM keep their exact selected regular/lane/body values. At Live 40/100 E2b.2 adds relationship/history/report effects outside those projections; it must not move their thresholds, supplied draws, post inputs or outcome gains. Their projection is already present at main; do not widen or weaken it.

`C16_REGULAR_STREAM:349–355` stays exactly positions 1/2/3 = 0.2/0.25/0.75, one salt `[42, ntr-regular:<W>:<id>]`, no regular, Strangers 4/Core 1 and one kissing record. No E2b.1 malformed-data value/error changes.

`npc-ntr-week.test.ts:226–233` keeps the exact no-event factory-call list containing only the existing plan salt. `npc-ntr-c14.test.ts:115–142` keeps event-free skip, future work-week mirror and closed-gate controls. :209–220 keeps the exact legacy trace and three ordinal planning salts:
~~~text
bond-meet:5 -> 0.088946778094396
lovers:5:npc_w1_guild_0:npc_w2_guild_0 -> 0.037930839229375124
secret-reveal:5:npc_w1_guild_0 -> 0.4146388142835349
secret-reveal:5:npc_w2_guild_0 -> 0.20174984051845968
secret-reveal:5:npc_w3_guild_0 -> 0.5113143234048039
~~~

`world/npc-life.ts:28–32` returns a new local seeded closure for each seed/salt. `world/random.ts:2–9` stores its cursor inside that closure. Thus the new approved NTR streams cannot advance an E2a or legacy closure. The regular/planning/extra/intervene declarations and call positions remain the same; changed future gameplay inputs are not permission to move them.

## Non-random rules retained from approved Step 0
Style = current Mind + existing preference/flaw ID values (no strength multiplier); Dark catch growth uses raw Mind >=50, as approved with the earlier DETERMINISM contract. Score may exceed 100 because it is derived and unsaved. Public is score >=50; public Peek shows off with Joy +10 / Stress -10, clamped.

For an eligible non-letGo NPC, tier affection loss stops at the actual integer-mean bond gate: floor at max(0, ceil(2×40 - attraction)); respect clamps at zero. Pure, closed gate and letGo get no tier relationship loss. Willing halves positive final jealousy gain after current modifiers; ordinary decay stays exact. E3 consent, refusal, request, neglect and arc hooks stay deferred.

After outcomes/gossip/tier/settling, eligible lastTier records the observed tier; emit tierUp only for an increase. Do not rewrite pure no-event or closed-gate history just to add output. Keep event lane/kind/week/approval/view in ephemeral data through gossip/reporting, use the effective rerouted lane for new regulars, insert at most one card per discovered unapproved event, and cap at five by dropping oldest. A non-identifying view can create a card with no discovered-lane entry. Keep lastView null or an existing view ID, caught <=3 and the unchanged save shape.

After release, exact regressions must cover stream prefix/position, reload, reversed roster and bond order, post reads repeated without mutation, mismatched plan week, event-free skip, shared/letGo controls and the complete frozen oracle. None was run in Step 0.
