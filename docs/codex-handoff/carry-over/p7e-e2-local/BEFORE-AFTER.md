# E2 before → after inventory

Base origin/main e762c9d0, tree3a986f02. **Every current line below has a verbatim committed-source excerpt and SHA-256 in PINNED-CURRENT.md**; source snapshots are in main-source/. A new file is explicitly absent at main. No expectation has been edited. Proposed seeded rows below depend on the stated calendar/draw contract; no GREEN pin was guessed from an implementation run.

| Current file:line / text | Before → proposed after |
|---|---|
|core/src/interaction/types.ts:18–26, InteractionReport ends at secrets? |Append optional ntr array after secrets with npcId, line warning/excuse/event/tierUp/confrontation/letGo/peeked/caught, text; no property when empty|
|simulation/src/npc-interaction-week.ts:76–83 runBondStep, runArcStep, runSecretStep, clear locks, report emptiness|Insert owned-session runNtrStep after secrets and before lock clearing; include its nonempty rows in report emptiness / construction, preserve every previous field/key order|
|simulation/src/npc-interaction-week.ts:84–91 freeze current arrays/report|Freeze each new ntr row and its array before freezing report; existing freeze checks stay exact|
|core/src/index.ts:68–72 exports ntr catalog/types/invariants/body|Append export from ntr/rules.js; **outside literal plan allowlist**|
|core/src/trial/items.ts:192–195 working posted NPC adds effective skills/traits|Omit both when absent this opening work week; otherwise letGo applies floor(effectiveSkill*70/100) to each skill after gear; traits stay when she works|
|simulation/src/workshop-operation.ts:15–18 rawNPC postContext|Apply the same shared absence/skill rule at state.world.week; exact existing ItemWeekContext passthrough remains|
|simulation/src/mansion-command.ts:25–29 sets home/room/post only|After successful move eligibility, clear npc.ntr.planned and choice in the owned NPC; Core/lanes and spent actions unchanged. **Outside plan scope**, prerequisite for a valid move beforeEndWeek|
|core/src/world/npc.ts:88–89 rejects planned while Mansion or bond<40|Unchanged strict validator. Do not weaken the E1 assertion or feed an invalid state to the public dispatcher|
|simulation/src/__tests__/end-week-checks.test.ts:96,100,110 literals15 and3; count==15+npcs.length|**18 → 18**, unchanged. No new clone in runNtrStep; world-npc-apply.ts:18 already clones every NPC before writes. Validation count42 remains[2,1,0,0]|
|simulation/src/__tests__/npc-interaction-week.test.ts:38 W002 exact report notes(...),unasked...|Append exact two ntr warning rows, ids[0] thenids[4], without changing requests ids[1],ids[4],ids[2] or unasked ids[3],ids[0],ids[5]. Full proposed assertion below|
|same file:41,48,51,71,103,130,139–143 full objects / undefined / freeze checks|Preserve current literal values. Seed42single/two-NPC first planning rolls exceed their Pure chances; W033 multiweek compares two real deterministic runs, not a pinned old report. Add explicit ntr omission/row-freeze coverage in new tests|
|npc-bonds-week.test.ts:99,105,140–151 work/order/bond/report keys and full replay|Unchanged values: fixture resets attraction0 and affected means stay below40; isolated bond-step tests never callNTR. Preserve full JSON/reordered-roster comparisons|
|npc-arcs.test.ts:179,186–198 and npc-secrets.test.ts:228–232 exact raw report/key arrays|Unchanged. These fixtures have attraction0 and affection<=75 or Mansion homes. Add new explicit NTR-after-secret order case in new NTR tests; do not strip ntr from whole reports|
|npc-intents.test.ts:129–135 stress/work/post/order expectations|Unchanged existing one-week results; explicit high-bond seed42single-NPC planning draw is0.5180416249, above its first-tick Pure chance. Add new due-event / next-plan / post-time tests|
|npc-life-week.test.ts:140–145 exhausted postSkills{},postTraits{},Player context|Unchanged; extend coverage in new behaviour test for absence/letGo, do not rewrite existing post values|
|craft-week.test.ts:186–189 effective technical>=60<80, crafted3, queued3|**3 → 3** for current ordinary NPC. New tests assert no post skill while absent and floor70percent when letGo, with exact crafted/stock values in their separate fixtures|
|npc-interaction-simple.test.ts:392,396,445–457 current30Mansion+70Hall,affection50,100NPC/60report/two replay equality,600000ms|Keep this branch and all pins; extend the same existing long test with100Hall residents at bond80 and a second deterministic pair, plus raw tick timings. No new timeout or deadline change|
|persistence/src/__tests__/upgrade-v17.test.ts:278 expect(encode(state,18)).toBe(invalid)|Replace with ntr.letGo=false then exact successful decode of encode(state,18), for both current parameter cases; line279 exact INVALID rejection of the already-loaded letGo=true input stays|
|guard-bot/properties.ts:58–67 current live/save validatorP1|Add independent NTR/body checks (ordered lanes, refs, values/core, max3regulars/max5cards, planned gate/week, letGo constraints, valid parts/acts/partner/how sums); keep allP1–P6 behaviours|
|guard-bot/types.ts:7–15 current GuardResult; guard-bot/run.ts:90–92 current keys|Add optional per-seed NTR reached-tier diagnostic for deep runs with target40, observedThroughWeek and unique ever-reached thresholds; no RNG, gameplay write or changed replay version|
|guard-bot.test.ts:16–19,56–58 RunRecord|Copy new diagnostic to each relevant deep record; show counts in existing summary. Fixed12week records omit unavailable diagnostic. Existing raw tried/accepted counts are report-only, not fixed numeric thresholds|
|guard-bot.test.ts:150 records count*2;228–232 fixed4baselines/all48commands|Unchanged count*2,4baselines and48commands. E3 alone adds Player commands. Keep same determinism/hash/reload checks and existing deadlines|
|guard-bot-self.test.ts:14,17–21 local property/result schema|RetainP1–P6; add diagnostic shape and independent invalid-NTR/body/self-test cases, no existing oracle removed|
|all10 society-v18 fixtures, catalog-golden.json / path proofs|**Every byte and hash unchanged; old path diff empty**. All current scenarios have zeroNPCs. No existing fixture/golden regeneration|
|tests/e2e/first-download.spec.ts:7–8,49|250KB /250000B → same. E2 size delta uses its own e762c9d0 base, not the old d363679 base|
|UI/e2e exact report groups/lines, saved state, baseReport object|Unchanged in E2; see research/fixtures-audit.md for every material exact pin. NTR rendering is E4; no helper/UI/selector change is included|

## Proposed exact W002 expectation

Current assertion at npc-interaction-week.test.ts:38:

```ts
expect(r.report).toStrictEqual({...notes([],[ids[1],ids[4],ids[2]]),unasked:[ids[3],ids[0],ids[5]]});
```

After, conditional on accepting the proposed planWeek8/post fallback contract (names captured from the unmodified fixture before reversing the roster):

```ts
expect(r.report).toStrictEqual({
  ...notes([],[ids[1],ids[4],ids[2]]),
  unasked:[ids[3],ids[0],ids[5]],
  ntr:[
    {npcId:ids[0],line:'warning',text:`Someone keeps lingering near ${names[0]} at the Retainers' Hall.`},
    {npcId:ids[4],line:'warning',text:`Someone keeps lingering near ${names[4]} at the Retainers' Hall.`},
  ],
});
```

Static arithmetic using the committed FNV/Mulberry definitions, **not a test run**: seed42, planWeek8 first rolls by ids1–6 are0.1581428358,0.6200318458,0.5580452585,0.9257451699,0.0165790457,0.4847652027. Pure chances for this fixture are below25percent; only ids1 and5 plan. The first NPC has arousal80 and neglect1, so10+3+50/10+80/20=22percent; id5 has99arousal, so22.95percent. If the approved calendar/draw/fallback differs, resolve the new exact expectation before RED; do not silently replace a pin with output from the new implementation.

## Correction 10 exact replacement

```ts
// loaded was already decoded from the letGo=true invalid input above.
ntr.letGo = false;
expect(persistence.deserializeCharacterLifeSave(encode(state, 18))).toStrictEqual({ success: true, state });
expect(loaded).toStrictEqual(INVALID);
```

This retains the negative error and adds a non-tautological positive control with the same pending choice/card. It is the first later E2 edit; it is not applied in Step0.

## Whole-repository audit coverage

search/WHOLE-REPO.txt contains644matched source/doc lines across the tracked repository. Six scoped searches cover every tracked path under allpackages andtests/e2e: EndWeek466lines/121files; report/assertions3829/313; posts/workshops110/29; order/clones791/200; route setups1199/258; golden/fixtures1433/317. search/ASSERTION-INVENTORY.json preserves3068exact assertion-bearing lines in234test files, including whole-report, whole-NPC, Object.keys, lengths and serialized equality. No check was narrowed to the21proposed paths. Future unexpected misses outside this list require one collected HOLD, not assertion loosening.

Existing exact toEqual/toStrictEqual whole-NPC comparisons after non-EndWeek commands remain protected; existing empty-NTR comparisons after EndWeek stay full-value comparisons. No new string-argument toThrow, stringContaining or partial toMatchObject is proposed.
