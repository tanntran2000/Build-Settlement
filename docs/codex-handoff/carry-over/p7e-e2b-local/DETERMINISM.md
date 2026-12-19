# E2b deterministic streams and data contract

Base `origin/main d1265edd102df4185ddf4a36d9517952ca05f367`. Numbered source is embedded in BEFORE-AFTER.md. This is static analysis, not a replay result.

## Clock and ownership

`npc-ntr-week.ts:93` resolves eventWeek = input.week - 1; the interaction input is the closing checkpoint W+1, so work/outcome week is opening W. Existing plan salts use W+1 at :112–115. Post readers must use opening `city.world.week` and `world.worldMetadata.worldSeed`, never the UI clock or a second seed.

Keep C14's sorted two-pass roster: all due outcomes/gossip/tier/settling finish before any next-week chance uses the final city. Preserve the stored roster order. Use ephemeral per-event data until gossip/rendering completes; do not add a persistent event queue. Each NPC is owned before mutation; body partner/act/how writes retain the existing copy-before-publication rules. The clone pin remains 15 + 3 = 18.

## Stream and draw ledger

| Stream | Existing d1265edd position / proposed E2b use |
|---|---|
| `ntr-plan:<W+1>:<npcId>` | Existing :112–113 takes exactly five draws: 1 chance, 2 kind, 3 weighted lane, 4 venue, 5 part. Forced harassment still reserves all five. E2b changes no position. |
| `ntr-regular:<W>:<npcId>` | Existing :29–32 takes 1 familiar face, 2 class, 3 name before testing face. C12 changes only draw-1 threshold and draw-2 weights. Keep all three calls even on a failed familiar-face roll; max-three/non-stranger/non-harassment guards stay before stream creation. |
| `ntr-intervene:<W>:<npcId>` | Existing :47–55 draw 1 decides success for chosen Intervene. Success prevents outcome/discovery; no cover/gossip/view is fabricated. |
| `ntr-extra:<W>:<npcId>` | Existing :72–80 draw 1 inclusive XP range, draw 2 extra act. Unchanged, including the separate 30% extra-act pins. |
| `ntr-skip:<workWeek>:<npcId>` | Existing `rules.ts:27–32`: draw 1, Corrupted <0.25 or letGo <0.35, even with planned null. A due encounter returns absent without a skip draw. Pure/off-route instantiates none. The planner and both post readers recompute the same fresh pure stream, not a shared cursor. |
| `ntr-cover:<W>:<npcId>` | Approved new E2b stream, draw 1 only for hidden unapproved Peek; threshold 20% + 10% per Light catch. Strict draw < threshold. Covered Peek has lastView null, excuse, no per-view Player arousal. |
| `ntr-caught:<W>:<npcId>` | Approved stream, draw 1 after cover for hidden unapproved Peek, 15%; capped caught at 3. No public/approved catch. Keep this independent of view position and preserve the prior approved cover-then-catch contract. |
| `ntr-view:<W>:<npcId>` | Approved stream: draw 1 clear at <0.5, draw 2 equal thirds among the data's clear views. Public Peek forces clear while retaining draw-2 position; reserve draw 1. Covered Peek creates no view stream. Obscured post/slum = shadow, Tavern/Brothel = blur. |
| `ntr-excuse:<W>:<npcId>` | Approved stream, draw 1 chooses an existing data excuse when an event remains unseen. No new excuse number or text variant. |
| `ntr-gossip:<W>:<npcId>` | Approved stream, draw 1 at <0.25 once per eligible unresolved unapproved due event with at least one current close friend (closeness >=60). No draw per friend, no per-bond salt. Use the post-bond closeness, current roster only. |
| Distracted cut / tier loss / style / cards | **No draw.** Floor each effective equipped skill ×70/100 only when letGo and working; retain worn traits while working and omit both when absent. Tier losses, style, cap-five insertion and tier-up detection are deterministic. |
| `ntr-refuse:<week>:<npcId>:<seq>` | E3 only; not added or consumed in E2b. |

The E2a skip predicate derives encounter/current-tier/letGo absence; `planned.absent` is its event-only mirror at `npc-ntr-week.ts:115`, not a new independent random variable. Integrate the one pure predicate into both post entry points. Never invent an event when the plan roll fails. Regression coverage must compare same-week mirrors, event-free skip, mismatched plan week and non-mutating repeated reads.

## Why legacy draws do not move

`core/src/world/npc-life.ts:28–32` hashes seed+salt and makes a fresh local `createSeededRandom` closure; `world/random.ts:2–9` holds state only inside that closure. Adding one approved ntr-* stream cannot advance intent, bond-meet, lovers, secret-reveal, generation, act, item, crime, robbery or acquisition closures. No shared/global RNG is introduced.

Retain `npc-ntr-c14.test.ts:209–220`: bond-meet:5 draw 0.088946778094396; lovers:5 pair draw 0.037930839229375124; secret-reveal draws 0.4146388142835349 / 0.20174984051845968 / 0.5113143234048039; the three plan salts stay in ordinal NPC order. Retain the no-event exact factory-call pin at `npc-ntr-week.test.ts:223`. Add exact cover/catch/view/gossip prefix/position checks, reload-between-command equality, reversed roster/bond storage equality and full frozen-oracle comparison. Active new gameplay may causally change later eligibility/values; that is distinct from moving an existing draw position.

## C12 long contact — proposed exact data, owner decision 2

Replace `regulars.familiarFacePercent: 30` with:

~~~json
"familiarFace": {
  "basePercent": 10,
  "liveDivisor": 4,
  "postBonusPercent": 15,
  "capPercent": 60
}
~~~

Threshold = min(capPercent, basePercent + current Strangers Live / liveDivisor + ownPostBonus). Recommendation: use the pre-outcome Live that exists at `npc-ntr-week.ts:31`, before `outcome:67` writes the gain or reroutes it into a new regular. No RNG factory or cursor changes.

| Strangers Live | Unposted / venue % | Actual own-post % |
|---:|---:|---:|
| 0 | 10 | 25 |
| 4 | 11 | 26 |
| 40 | 20 | 35 |
| 100 | 35 | 50 |

The 60% cap is a data guard; valid current Live and current parameters reach at most 50%. Do not use invalid Live 140 to manufacture a cap regression. No rounding of quarter percentages. Existing edge `[0.299999,true],[0.3,false]` becomes `[0.099999,true],[0.1,false]` for the current unposted fixture; a real own-post zero-Live edge is 0.249999/0.25. A divisor of 0 needs rejection, not Infinity/NaN gameplay.

## Proposed complete post-class weights

`world/npc-content.ts:5` lists 16 manager buildings. `trial/society-map.ts:22–23` and `society-facilities.ts:30–43` define actual staff pools. Order every row's keys as merchants, luminaries, free, makers, bound to keep weighted traversal deterministic.

| Manager building | Staff pool | Proposed nonzero entries (others 0) |
|---|---|---|
| farm | basic | free 1, bound 1 |
| processor | makers | makers 1 |
| logging | basic | free 1, bound 1 |
| mine | basic | free 1, bound 1 |
| workshop | makers | makers 1 |
| town-hall | merchants | merchants 1 |
| town-market | merchants | merchants 1 |
| quarry | basic | free 1, bound 1 |
| sheep-pasture | basic | free 1, bound 1 |
| herb-garden | basic | free 1, bound 1 |
| weaver | makers | makers 1 |
| watch-house | basic | free 1, bound 1 |
| military-barracks | basic | free 1, bound 1 |
| smithy | makers | makers 1 |
| hospital | luminaries | luminaries 1 |
| drug-store | null (buildings.json:688–691) | explicit proposed Slum fallback: makers 3, bound 3, free 1, merchants 1, luminaries 1 |

Drug-store is a valid manager post but has no staff pool. The Slum clientele fallback above is an explicit part of owner decision 2; it is not presented as an existing worker class or an already approved numerical choice. No catalog staff field is changed.

Use existing class counts (Free; common+elite for Makers/Luminaries/Merchants; all Bound), as E2a does, times these data weights. The existing employment system assigns Bound only into the basic pool, regardless of former class; do not invent specialised Bound workers. A zero total produces no named regular while preserving the three already-consumed draw positions. Venue rows retain their current positive 3/1 weights, order and population arithmetic. An unposted Hall resident retains Slum fallback: the current 29-bin histogram remains {free:1, makers:6, luminaries:3, merchants:4, bound:15}.

## Non-random implementation calls

Style uses Mind + existing preference/flaw ID values, without strength scaling; Dark catch growth uses raw Mind >=50 as ratified by C11's prior DETERMINISM contract. A computed score may exceed [0,100] because it is not saved as a character stat. Snapshot the event's style before the catch; public events never become caught midway through their own resolution.

For an eligible non-letGo NPC, weekly affection uses tier data and stops at the actual mean-bond gate: lower bound max(0, ceil(2*40 - attraction)); respect clamps at 0. No-route and letGo NPCs get no tier relationship loss. Willing jealousy halves the positive final gain toward other Player attention; it does not halve ordinary decay. Current pure-tier jealousy pins remain exact. Consent/refusal/letGo request and arc hooks remain E3.

A due event's ephemeral lane/kind/week/approval/view facts survive until gossip and reporting, then are discarded. A card can exist without an identified lane: do not force its lane into discovered when a view does not identify. Use one deterministic per-NPC/per-week short card ID (for example `ntr-<eventWeek>`, under the existing 64-character limit), one card per discovered unapproved event, deduplicate discovery sources, drop oldest beyond 5. Approved/letGo events create none. Keep discovered unique and ordinal, lastView null or a catalog key, caught <=3, and lastTier an existing tier. No new save key or migration.

The only proposed new catalog fields are C12's familiarFace/postClassWeights and the two owner-decision text keys. No new salt, random draw, save field, ruleset bump, dependency, timeout or performance threshold.
