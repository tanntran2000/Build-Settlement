# End Week: current order, proposed insertion and shared reads

Base 2d606fadaad33a3de147bddddb2e682a2e7ff289. W is the closed week. Outer command enters Planning W; runTileTrialWeek advances the sole world clock to W+1; the interaction input.week is W+1. New salt/history dates use W.

## Full current dispatch order and D2 result

Paths below are relative to packages/simulation/src unless noted. The table preserves chronological order. Calls not explicitly changed stay in their current positions.

| Order | Current call/text and base line | After D2 |
|---|---|---|
| Opening | character-life-command.ts:87–94 payNpcWages → opening/world → mansionTerms/stressPenalty | Prepare one opening work/item snapshot; retain wages and Mansion opening semantics. Preserve the source session on any failure. |
| City dispatch | character-life-command.ts:99 applyWorldNpcCityCommand(world, raw, buildItemWeekContext(opening), …) | Use the prepared context once; capture worked ids with opening active-post/working/training/rest/absence facts (active definition awaits decision 5). No new npcLifeRandom invocation for worked. |
| City validation/operation | tile-trial-apply.ts:106–108 validates expectedWeek then runTileTrialWeek | Unchanged. |
| Production | tile-trial-week.ts:21 resolveWorkshopOperation; :26 stocks; :35 facilities; :42 resolveLawGold; :45–96 trade, processing, cloth, goods, revenue | Unchanged. Silent straying later cannot reduce output of W. |
| Population | tile-trial-week.ts:103–117 allocation, immigration, resolveSocietyWeek, finishOutsideLand, releaseSocietyWorkers | Unchanged. Keep opening work membership even if land cleanup removes a building after it operated. |
| Clock | tile-trial-week.ts:119 world.week +1, phase report | Unchanged; no new clock. |
| Order, laws, incidents | tile-trial-week.ts:126 optional prepared crime; :132 resolveOrderWeek; :138 law promise; :141 resolveCrimeWeek; :143 crisis | Unchanged; NTR/body see this closing city Corruption later. |
| Items/craft/upkeep | tile-trial-week.ts:144 resolveItemWeek; :145 completeCraftOrders; :150 spoilOutsideStocks; :154–168 household upkeep; :171 frozen report | Unchanged. |
| NPC ownership | world-npc-apply.ts:18–19 detached NPCs/bonds, clear lost/replaced posts; character-life-command.ts:105–113 detached Player/profiles and post history | Unchanged; new condition writes are per-NPC owned, never shared aliases. |
| Health/roster | character-life-command.ts:119–137 Wife sacrifice/death/health | Unchanged; departed NPC is removed before body. |
| Life | character-life-command.ts:139 runNpcLifeWeek; npc-life-week.ts:21–44 work/rest Stress, exhaustion/recovery, Arousal rise; :52 birthday | Unchanged; this is before household, intents and new body. |
| Household | character-life-command.ts:146 runHouseholdWeek, :148–151 departure bonds/profiles/equipment | Unchanged; removed/renewal-refusing NPCs cannot be harassed or stray. |
| Interaction entry | character-life-command.ts:153 runInteractionWeek(next,{week,seed}) | Pass worked. This still precedes Mansion effects. |
| Pending/action facts | npc-interaction-week.ts:15 acceptPendingRefusal; :18 ordered ids; :19–26 attention/letGo and action report | Unchanged; old paid log retained until body has read attention. |
| Existing rest/jealousy | npc-interaction-week.ts:28 dark obedience; :32–42 ordered-rest Stress/recovery/clear flag; :44–58 jealousy | Unchanged. Worked must already exclude ordered rest before :41 clears it. |
| Neglect/notices | npc-interaction-week.ts:60–63 neglect; :65–72 request expiry/affection/sadness | Unchanged. Body sees new neglect and post-expiry affection, not opening affection. |
| Drives/intent | npc-interaction-week.ts:74 runNpcDrives; :75 runIntentStep; :76–81 recovery | Add horny request priorities at the existing intent call. Keep ordinary intent choice and tie stream positions. |
| Relationships | npc-interaction-week.ts:83 runBondStep; :84 runArcStep; :85 runSecretStep | Unchanged. New requests do not reorder these steps. |
| NTR resolution | npc-interaction-week.ts:86 runNtrStep; npc-ntr-week.ts:173–195 due outcome/settle/tier observation | Add shared tally. Every resolved harassment/Encounter contributes facts and load; stopped/cancelled outcomes do not. Affection floor becomes min(old floor,current affection). |
| NTR planning | npc-ntr-week.ts:197–206 next-week plan and warnings after all NTR outcomes | Keep all five plan draws. Above-80 protection excludes disallowed Encounter by the selected lane's Boundaries; its affection snapshot is owner decision 4. A due Encounter still resolves. Next-plan/stray collision is owner decision 3. |
| New body | No base call | Immediately after NTR: clear strayed only with qualifying actual attention/Live; evaluate final horny relief/stray; everyday harassment; apply wear/worn/permanent; D3 outfit stage is inert; expire perfume/marks. Call clearNtrPlanOutsideRoute for every NPC immediately afterward (plan Decision 7). |
| Final interaction | npc-interaction-week.ts:87 locks clear; :88 new action log; :89–100 report omission/build/freeze | Add body to omission check/build/freeze. Old log clears after attention/body load use. |
| Reports/Mansion | character-life-command.ts:154–173 recovery, interaction, acquisition/household rows; :174–177 closing terms and runMansionWeek | Unchanged. Body cannot read future Mansion relief/affection. |
| Late recovery | character-life-command.ts:178–188 recovery after Mansion | Keep existing recovery behavior. No new exhaustion pass is proposed; preserve current timing. |
| Money/market/final validation | character-life-command.ts:190 levy; :191 robbery; :192 donations reset; :195 report purse; :196 acquisition redraw; :203 isLiveCharacterLifeSessionState | Unchanged. Transaction error at :204–205 discards the entire detached result. |

Spec §15:273–279 fixes the internal body order. Mark/perfume expiry is last; keep a mark with untilWeek == W during W, then remove before returning the W+1 save (retain only untilWeek >= input.week). A mark created in W for duration d uses untilWeek=W+d−1, covering its seeded2–4 closed weeks including W. A forced mark uses the same boundary convention.

## Which reader sees which version

| Shared value | Existing/current read/write | D2 reads and resulting visibility |
|---|---|---|
| Arousal | Player action sets 0 during Planning; life adds floor(lust/divisor) at npc-life-week.ts:44; seekNpcPartner halves at bonds-week.ts:40; NTR harassment adds or Encounter resets at ntr-week.ts:75/80 | Request priority reads the value at intent entry, before chosen intent outcomes. Horny relief/stray reads final post-NTR Arousal. Example: an initially horny lover can ask earlier and be below 80 after partner relief; a later harassment can cross 80 after request allocation. Planner sees pre-body Arousal; next End Week sees body result. |
| Stress | Life work/rest/exhaustion; ordered rest; intent rest/hobby; NTR Pure stress/showoff | Everyday +3/+1 reads the resulting Mind after bonds/arcs and adds to post-NTR Stress. Existing late Mansion relief/recovery sees new Stress. Current work output/earlier exhaustion sees old Stress. Preserve current exhaustion timing; do not add another life pass. |
| Affection | Wage failure may lower; request expiry lowers before intent; arcs may change; NTR tier loss before planner | Horny band for requests sees post-expiry/pre-arc/pre-NTR; body loyalty sees post-NTR/pre-Mansion. Above-80 plan protection is unresolved at 81-entry →80-after-loss (owner decision 4). Bedroom affection is later and cannot retroactively protect her this End Week. |
| Bond to Player | floor((affection+attraction)/2), not the NPC-to-NPC bond record | NTR entry gate uses current post-arc relationship; tier floor never raises affection; final cleanup sees body/flag effects and cancels out-of-route planned/choice. strayed is an alternate Hall gate only. |
| NPC-to-NPC bonds | Life Stress and jealousy see opening bands; runBondStep mutates closeness/rivalry/lovers/Mind; NTR gossip sees closing friend set | Leave sequence unchanged. Horny request addition does not replace chosen intents or draw a new tie. Body uses closing Mind for Dark Stress. |
| planned/choice | Opening work absence reads due W event; NTR resolves W then creates W+1 plan | Tally preserves W facts after planned is overwritten/cleared. Body must not classify W using the new W+1 plan. First low-bond stray opens route only for a future planner invocation. Decision 3 settles simultaneous new plan + stray. |
| neglect | Actual attention resets or increment/Light parity at interaction-week.ts:62–63 | Request priority has the updated counter; straying uses >=6 updated weeks, so opening 5 can become 6. To clear strayed inspect real W attention, not merely counter==0. |
| Corruption cap | City operation/crime/order precede NTR; outcome dark gain spends local cityGain <=3 before planner | Replace local counter with tally.cityGain. Body continues remaining allowance; no second allowance. Harassment probability reads post-stray city Corruption because straying comes first. Planner remains pre-body Corruption, per fixed call order. |
| load | No weekly write today; new successful Player actions accumulate during W | NTR Encounter adds before body; stray adds before wear; all five parts are processed once and load reset. Planning save/reload keeps load. Neither UI nor action-log inference writes it. |
| working/orderedRest/post | Production reads opening state; life/household and intent may recover, rest flag clears at :41; demolition/cleanup can clear post | Worked records opening eligibility, avoiding a recovered NPC being retroactively harassed. Closing roster/home still gates immunity and departure. Do not demand closing life.working or post to re-prove a recorded W job. |

Open orders: next-week plan versus newly silent stray (decision 3), the above-80 protection snapshot (decision 4). Preserve existing exhaustion timing after body; new Stress 100 is handled by the next existing exhaustion evaluation. The regular NTR planner does not rerun after body; moving it would change the already approved order and stream traces.

## Every npcLifeRandom family reached by End Week

Source search is scoped to all core/simulation, not only the edited files. W/E below indicate closed event week and N the next week respectively.

| Salt template | Base call site | Current draws/guard; preservation requirement |
|---|---|---|
| intent:N:id | npc-bonds-week.ts:26 | One only on a working NPC's tied top intents; preserve ordinary selection, then add request priority without an extra tie draw. |
| bond-meet:N | npc-bonds-week.ts:83–86 | One stream, max(0,pairs−1) shuffle draws. Keep chosen intents/meeting calculation unchanged for identical inputs. |
| lovers:N:a:b | npc-bonds-week.ts:113 | One for each qualified, unpaired canonical bond. Keep ordering/guards. |
| secret-reveal:N:id | npc-arcs-week.ts:46 | One only when not auto-revealed and positive chance. Keep unchanged. |
| ntr-skip:W:id / ntr-skip:N:id | core/ntr/rules.ts:34 via opening ntrPostSkills and new plan absent | One when gated letGo/corrupted skip chance >0; due Encounter short-circuits true without a skip draw. Reuse opening context; no extra call to compute worked. |
| ntr-regular:W:id | npc-ntr-week.ts:29–30 | Exactly face/class/name = 3 when Strangers harassment and capacity available, even if face misses; full regulars list draws zero. |
| ntr-intervene:W:id | npc-ntr-week.ts:58 | One only for chosen intervention; success skips outcome/report. |
| ntr-extra:W:id | npc-ntr-week.ts:78–79 | Exactly XP then extra = 2 for each ordinary resolved Encounter, even when no extra part. Existing Player extras also instantiate this salt during Planning with a reserved first draw then extra second (:73–75 of interaction-command). Do not use it for the new stray. |
| ntr-cover:W:id | npc-ntr-week.ts:110 | One only for private/unapproved/retained Peek. |
| ntr-caught:W:id | npc-ntr-week.ts:111 | One beside cover; preserve even when capped catches. |
| ntr-view:W:id | npc-ntr-week.ts:115 | Exactly clear then part = 2 if uncovered Peek. |
| ntr-gossip:W:id | npc-ntr-week.ts:129 | One only if otherwise undiscovered/private/unapproved, not letGo, and has closing friend. |
| ntr-excuse:W:id | npc-ntr-week.ts:137 | One only when undiscovered. |
| ntr-plan:N:id | npc-ntr-week.ts:200–201 | Exactly happens/kind/lane/venue/part = 5 for an eligible unplanned NPC. Keep five even for the new high-affection Encounter exclusion. Authorized strayed gate adds future eligible stream instances; it must not consume different positions within an old stream. |
| npc_wW_source_slot (NPC generation identity) | core/world/npc-generator.ts:38,103; acquisition redraw at character-life-command.ts:196 | Existing generation body and draws unchanged; D2 does not edit these files. |
| id:name:attempt | core/world/npc-generator.ts:28 | Existing collision-name retry stream; untouched. |
| id:figure | core/world/npc-generator.ts:76 | Existing D1c bust/hips stream; untouched. |
| id:secret | core/bonds/secrets.ts:7 | Existing secret generation stream; untouched. |
| npc_wW_source_lot:rivals | core/trial/acquisition.ts:67 | Existing auction rival stream; untouched. |

act:week:seq:{consent,force,sexExp} and ntr-refuse:week:id:seq are existing Planning command streams, not normally executed inside End Week (acceptPendingRefusal does not force/complete). D2 action edits must keep them unchanged too. itemRandom/crimeRandom/world random are separate primitives and are not new draw sources.

## New namespaces and proof boundary

| New stream | Proposed draw schedule |
|---|---|
| harass:W:id | Exactly six reserved draws: happens, part, mark, region, kind, weeks. Eligibility gates occur before instantiation; hit uses mouth/breast/vagina/ass. The reserved region draw remains consumed, but the region is fixed to harassed part or leg for vagina by Decision 5. |
| mark:W:id | Implementation choice: mark-chance, kind, weeks (three) for resolved NTR harassment; region derives from that harassment part. |
| mark-forced:W:seq | Implementation choice: region, kind, weeks (three), no chance roll; only successful forced action. |
| stray:W:id | Approved exactly happens, venue, part (three). Additional independent XP/extra generation awaits the Orchestrator's stream clarification and owner decision 2. |

Static proof: git grep for npcLifeRandom with the four new prefixes in packages, tests/e2e, scripts returned no matches (exit 1). SEARCH-EVIDENCE.json records the command. None equals an existing explicit salt template; generated ids retain npc_w… identities. This is a namespace proof, not a claim that a 32-bit random seeding hash is injective.

Dynamic proof is a future test obligation: trace (seed,salt,instantiation,position,value) for old call sites, compare ordinary-event cases with pinned base expectations, and compare live cursors/codec replay/reversed storage. C14_F5 pins old cross-subsystem traces at npc-ntr-c14.test.ts:214–226; E2A_STREAMS and C16_REGULAR_STREAM remain exact. New routes can legitimately change *which* event instances occur in later weeks; no universal unchanged total-draw claim is possible across intentionally changed gameplay. Do not relabel that as a proved result in this read-only packet.

## Requested edge cases

| Edge | Deciding plan/spec/source line | Result / unresolved detail |
|---|---|---|
| Moves into Mansion during W, with a due plan or prior strayed | Review Focus 1 plan:35; core/ntr/rules.ts:18–22; mansion-command.ts:29 | Home immunity uses current home; move clears pending plan/choice. No NTR outcome, everyday roll, self-relief or stray there. Existing Player-action load still settles as ordinary wear. Do not erase historical body/strayed just because of a move. |
| Moves out of Mansion before W closes | Spec §8:176, §9:185; opening snapshot plan:99 | May hold a newly assigned active post and then qualify; no “lived there earlier” hidden cooldown. Otherwise no everyday harassment. Normal route gate/stray rules apply outside. |
| Absent for due Encounter, corrupted skip or letGo skip | plan:99,200; core/ntr/rules.ts:29–34 | Excluded from worked using the existing opening absence result; actual resolved Encounter also excludes straying. An upcoming W+1 absence cannot retroactively remove W output. |
| Resting/not working; ordered break; training; no post | plan:200; core/mansion/rules.ts:24–25 | Opening life.working false, orderedRest or active training/no post excludes everyday roll even if later recovered. Horny rule's explicit exemptions are Mansion/letGo; rest/no post alone does not suppress self-relief/straying. |
| Let her go | spec §9:185; interaction-week.ts:20–23,61; NTR plan remains existing P7-E behavior | No horny requests/relief/stray. Everyday harassment remains an outside-work rule and can still occur; it is separate from romance. Existing NTR outcomes remain as shipped. |
| Sold/released/contract departure/Wife sacrifice | interaction-week iterates survivors; character-life-command.ts:127,146–151 | No target is recreated; no body roll/write. Selling/releasing earlier removed post/record normally. Wages/household removal precede body. |
| Building paused or demolished/replaced before End Week | spec:176; world-npc-apply.ts:19 | Paused building not active; demolished/replaced post cleared; no everyday roll. |
| Building exhausts its land during W after actual production | tile-trial-week.ts:31,114–115; opening-work rule plan:99 | Preserve worked eligibility from opening, despite closing post cleanup. |
| Building enabled but partially staffed/resource-starved | Plan only says active; operation resolver and npcCityPostActive differ | Owner decision 5: existing active-post + enabled opening building versus actual operation. Recommend the former; no invented staff threshold and no second allocation/random read. |
| Due NTR harassment and everyday roll both possible | spec:178; plan:200 | If the NTR harassment resolved, tally suppresses everyday instantiation. Stopped/cancelled harassment adds no tally hit; an otherwise worked NPC can receive an everyday hit. |
| Stray when closed-week Encounter resolved | plan:211 | No stray roll; tally.encounters prevents it even if a fixture restores Arousal afterward. |
| Stray after next-week Encounter was just planned | plan:99,212 | Unsettled: owner decision 3. Distinguish from the preceding row. Never change W production/absence to mimic a new secret Encounter. |
| Full regulars | ntr-week.ts:28; core/ntr/rules.ts:61–63 | Ordinary NTR keeps existing full-cap behavior/no regular draw. Everyday does not touch regulars. Silent stray remains Strangers, never needs an empty regular slot. |
| Counter/load/body count at MAX_SAFE_INTEGER | workshop-operation.ts:25–27; core/ntr/body.ts:31–33 | Checked increment throws; dispatcher :204 rolls back the entire command/End Week byte-identically. Do not wrap, saturate, or drop the new history record. addBody failure similarly aborts. |
| Corruption allowance exhausted | ntr-week.ts:89–90; plan:99 | Remaining allowance 0; silent stray still applies other effects, city gains 0. At absolute Corruption 100, clamp; tally still follows the existing cap accounting. |
| All Live 24 vs one Live 25, with/without W attention | spec §9:202; plan:213 | Clear only every Live <25 AND completed attention that week. Sharing is not a lane; frozen/zero neglect alone is not attention. Final gate cleanup removes plan/choice if bond is now <40 and flag cleared. |
| New body Stress reaches 100 | npc-life-week.ts:42 vs body after NTR; no explicit extra exhaustion in plan | Preserve current evaluation timing; no new exhaustion pass or life/household reorder. Add a regression documenting this instead of silently fixing an adjacent subsystem. |

Affection boundary still open: NTR entry 81 with a Curious lane becomes 80 at tier loss before planning; owner decision 4 selects entry protection or final-value protection. The explicit 81/500-seed fixture must remain unchanged.
