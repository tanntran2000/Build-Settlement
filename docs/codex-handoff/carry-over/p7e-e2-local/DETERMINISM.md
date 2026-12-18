# E2 deterministic streams and calendar contract

Current primitive: core/src/world/npc-life.ts:28–32 hashes a salt and constructs a fresh seeded closure; core/src/world/random.ts:2–9 holds only local state. Exact committed source is in PINNED-CURRENT.md. New ntr-* streams cannot advance any old cursor. Existing draws stay at intent:<week>:<npcId> (npc-bonds-week.ts:26), bond-meet:<week> (:83), lovers:<week>:<a>:<b> (:113), secret-reveal:<week>:<npcId> (npc-arcs-week.ts:45). Generation, act consent/force/XP, item, crime, robbery and acquisition streams are also untouched. Guard command RNG at guard-bot/run.ts:89 is separate and never used for gameplay.

**Proposed explicit scheduling contract, for Step0 review.** The binding lists salts but not intra-stream draw positions. No extra salt is proposed. Take each listed stream from npcLifeRandom(worldSeed,salt); never reuse an old random closure. Resolve and plan in ordinal NPC id order without reordering the stored NPC array.

Calendar: END_WEEK begins at world weekW. tile-trial-week.ts:119 advances to checkpointW+1; report.week isW at171; existing runInteractionWeek receivesW+1 at character-life-command.ts:140,148. Preserve those old arguments. NTR resolves planned.week==W, writes the next plan atW+1, and matches post absence to opening world weekW. Do not write W+2 by blindly adding1 to the closing checkpoint. Event outcome streams use the resolved event week; planning/skip streams use the scheduled work week. A valid future planned entry is preserved until due, not resolved or silently replaced early.

| Stream | Proposed local draw positions / condition |
|---|---|
|ntr-plan:<planWeek>:<npcId>|1chance,2kind,3lane weightedLive+10,4encounter venue,5part. Reserve positions even when a choice is forced; gate-closed NPCs instantiate none|
|ntr-regular:<eventWeek>:<npcId>|1familiar face,2class weighted by city class population and venue data,3seeded available name; only stranger harassment with fewer than3regulars|
|ntr-intervene:<eventWeek>:<npcId>|1success; only chosen intervene|
|ntr-cover:<eventWeek>:<npcId>|1cover; hidden unapproved Peek only|
|ntr-caught:<eventWeek>:<npcId>|1catch; hidden unapproved Peek, after cover, independent stream; public/approved never catch|
|ntr-view:<eventWeek>:<npcId>|1clear versus obscured,2one of3clear views; public is forced clear; covered Peek has no view|
|ntr-extra:<eventWeek>:<npcId>|1encounter XP within catalog range,2extra act chance; harassment has no XP draw|
|ntr-excuse:<eventWeek>:<npcId>|1data excuse index when a hidden event stays unseen|
|ntr-gossip:<eventWeek>:<npcId>|1friend disclosure when at least one closeness>=60friend exists and an unapproved unresolved discovery remains; no extra roll per friend|
|ntr-skip:<workWeek>:<npcId>|1skip roll for Corrupted or letGo; pure function reused by planner and both post readers; no old stream touched|

ntr-refuse:<week>:<npcId>:<seq> is E3 only. The complete11-prefix list comes from planDecision4 plusCorrections1/2;10belong toE2.

Required later proofs: spy exact old-prefix factory calls and byte-compare main no-route outputs; take old factory samples before/after NTR; compare generated NPC/profile, act XP, acquisition, item/crime/robbery values with frozen committed inputs; reload between steps and reverse roster/bond storage while preserving results and ordinal report order. Never derive the old expected result from the modified generator/dispatcher. For a mixed active world, intentional new state can affect later outcomes; stream-value isolation is not a claim that causal gameplay effects disappear.

## Binding gaps included in the single HOLD

- Skip without an event: planned.absent has no representation when planned is null, while spec8requires an independent Corrupted25percent skip. Recommended: derive the existing ntr-skip roll in the shared post helper even with no event; mirror absent into planned only when a real plan exists. Do not fabricate an encounter or change the save shape.
- Harassment at post has no classWeights.post, and a route-eligible unposted Hall resident has no post building. Proposed conservative fallback for owner review: class draw uses the existing Slum class weights for a post; warning venue displays the actual post building name or Retainers' Hall when unposted. Adding a new catalog key instead would require another explicit data/validator/pin scope amendment.
- A familiar-face draw creates the next r1/r2/r3 lane, records that event under the new regular and retains all earlier Strangers history; no history is transferred or lane replaced.
- Style uses the approved preference/flaw id values without strength scaling. Interpret Dark for catch-style growth by raw Mind>=publicMin, avoiding the impossible rule that only already-public NPCs gain a catch even though public events never catch. Keep these as explicit implementation calls for review, not hidden assumptions.
- Covered Peek: no view and no per-view Arousal award; data no longer has a root Arousal amount. Uncovered Peek writes the selected view, the data peeked/view text as peeked rows, and optional caught row; clear identification controls discovered lane separately from confrontation creation. These are proposed final expectations to ratify in the next binding/release.

All outputs in this file are proposals, not observed E2 runs. No test or baseline capture occurred in Step0.
