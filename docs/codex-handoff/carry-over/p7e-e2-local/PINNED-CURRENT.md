# Pinned current source

Origin/main `e762c9d0ca3025347f17b38caba02ae9addec0d8`, tree `3a986f020969da8e5793260ae29d3a55758a3dbc`. Every excerpt below is read from the committed blob using git show, never the older checkout. The sed range is a reproducible reference form only: no sed or native text pipe was used for these extracts or any edit. Earlier read-only search displays did use PowerShell filters; authoritative extraction used subprocess git show and numbered range selection. All current text below is verbatim.

## packages/simulation/src/npc-interaction-week.ts:67

git show origin/main:packages/simulation/src/npc-interaction-week.ts | sed -n '67,92p'

Committed blob SHA-256: `2da6b4df78a6af562a62257b9acee65e025ddb0f8802adaa75ac1ba6989e2b31`

```text
67:   runNpcDrives(session);
68:   const { requests, unasked } = runIntentStep(session, input);
69:   for (const npc of ordered) {
70:     if (!npc.life.working && npc.life.stress <= P7A_TRIAL.stressResume) {
71:       npc.life.working = true;
72:       recordNpcLifeEvent(npc.life, input.week, 'recovered');
73:       recovered.push(npc.character.id);
74:     }
75:   }
76:   const bonds = runBondStep(session, input);
77:   const { arcs, trait } = runArcStep(session, input);
78:   const secrets = runSecretStep(session, input);
79:   for (const npc of ordered) npc.interaction.consentLocked = false;
80:   session.player.actions = createPlayerActionLog(input.week, session.player.needs.trainingSkill !== null);
81:   if (!actions.length && !requests.length && !expired.length && !unasked.length && !bonds.length && !arcs.length && !trait && !secrets.length) return { session, report: undefined, recovered };
82:   const report: InteractionReport = { actions, requests, expired, ...(unasked.length ? { unasked } : {}), ...(bonds.length ? { bonds } : {}),
83:     ...(arcs.length ? { arcs } : {}), ...(trait ? { trait } : {}), ...(secrets.length ? { secrets } : {}) };
84:   for (const row of actions) Object.freeze(row);
85:   Object.freeze(actions); Object.freeze(report.requests); Object.freeze(report.expired);
86:   if (report.unasked) Object.freeze(report.unasked);
87:   if (report.bonds) { for (const row of report.bonds) Object.freeze(row); Object.freeze(report.bonds); }
88:   if (report.arcs) { for (const row of report.arcs) Object.freeze(row); Object.freeze(report.arcs); }
89:   if (report.trait) Object.freeze(report.trait);
90:   if (report.secrets) Object.freeze(report.secrets);
91:   Object.freeze(report);
92:   return { session, report, recovered };
```

## packages/core/src/interaction/types.ts:18

git show origin/main:packages/core/src/interaction/types.ts | sed -n '18,26p'

Committed blob SHA-256: `945ba3038a24026989b0eeace6670aa774dae7838f98b4c3ec8d22939d3d82f3`

```text
18: export interface InteractionReport {
19:   actions: { npcId: string; action: LogAction; outcome: ActionOutcome }[];
20:   requests: string[]; expired: string[];
21:   unasked?: string[];
22:   bonds?: { a: string; b: string; kind: 'friend' | 'closeFriend' | 'rival' | 'lovers' | 'loversEnded' }[];
23:   arcs?: { npcId: string; stage: number; road: 'light' | 'dark' | null }[];
24:   trait?: LordRoad['trait'];
25:   secrets?: string[];
26: }
```

## packages/core/src/index.ts:55

git show origin/main:packages/core/src/index.ts | sed -n '55,72p'

Committed blob SHA-256: `fdee4ae082de0d8d50b48e544a98d5a6a13d8f773b2d6a57395f12ea679a4fa1`

```text
55: export * from './interaction/types.js';
56: export * from './interaction/catalog.js';
57: export * from './interaction/invariants.js';
58: export * from './interaction/rules.js';
59: export { validateNpcInteraction } from './data/validate.js';
60: export * from './bonds/types.js';
61: export * from './bonds/catalog.js';
62: export * from './bonds/invariants.js';
63: export * from './bonds/secrets.js';
64: export { validateNpcBonds } from './data/validate.js';
65: export * from './bonds/rules.js';
66: export { deepFreeze } from './data/validate.js';
67: export { createSeededRandom } from './world/random.js';
68: export * from './ntr/catalog.js';
69: export { validateNpcNtr, CatalogError } from './data/validate.js';
70: export * from './ntr/types.js';
71: export * from './ntr/invariants.js';
72: export * from './ntr/body.js';
```

## packages/core/package.json:1

git show origin/main:packages/core/package.json | sed -n '1,15p'

Committed blob SHA-256: `9b7b2ed3bcdd361ef3f86a73206fc7c69627f95719fa38e9f20769d72aa15b2d`

```text
1: {
2:   "name": "@haven/core",
3:   "version": "0.1.0",
4:   "type": "module",
5:   "main": "./dist/index.js",
6:   "types": "./dist/index.d.ts",
7:   "scripts": {
8:     "build": "tsc",
9:     "test": "vitest run"
10:   },
11:   "exports": {
12:     ".": "./src/index.ts",
13:     "./testing/npcs": "./src/__tests__/helpers/npcs.ts"
14:   }
15: }
```

## packages/core/src/trial/items.ts:187

git show origin/main:packages/core/src/trial/items.ts | sed -n '187,198p'

Committed blob SHA-256: `fe3fea026cfec5393897de4e9857cd4a5039c3259ab27e7300ee9643752e5c36`

```text
187: export function buildItemWeekContext(session:CharacterLifeSessionState):ItemWeekContext {
188:   const equipped=session.city.society!.items.equipped;
189:   const definitions=(id:string)=>Object.values(Object.hasOwn(equipped,id)?equipped[id]:{}).map(i=>ITEM_CATALOG[i.defId]);
190:   const player=definitions(session.player.character.id),postSkills:Record<string,Skills>={},postTraits:Record<string,string[]>={};
191:   const traits=(defs:ItemDefinition[],socialClass:string|null)=>defs.filter(d=>applies(d,socialClass)&&d.trait).map(d=>d.trait!);
192:   for(const npc of session.npcs)if(npc.postTileId&&npcCityPostActive(npc)&&npc.life.working){
193:     const worn=definitions(npc.character.id),socialClass=npc.character.socialClass;
194:     postSkills[npc.postTileId]=effectiveSkills(npc.character.skills,worn,socialClass);postTraits[npc.postTileId]=traits(worn,socialClass);
195:   }
196:   return {postSkills,postTraits,playerSkills:effectiveSkills(session.player.character.skills,player,null),playerTraits:traits(player,null),
197:     playerRegen:player.filter(d=>d.kind==='player'&&applies(d,null)).reduce((n,d)=>n+(d.regen??0)*(d.slot==='set'?ITEM_TRIAL.setMultiplier:1),0)};
198: }
```

## packages/simulation/src/workshop-operation.ts:10

git show origin/main:packages/simulation/src/workshop-operation.ts | sed -n '10,20p'

Committed blob SHA-256: `25ea5a158d9f98c8c453726d2efbae7b87bb744f3420a0ffde6cadab2930ac33`

```text
10: // The panel has posted NPCs; End Week already has their effective item context.
11: // Both forms feed the same allocation below, without a Player dependency.
12: function postContext(state:TileTrialState,context:ItemWeekContext|readonly WorldNpc[]|undefined):PostContext|undefined {
13:   if(!context||'postSkills' in context)return context;
14:   const equipped=state.society!.items.equipped,postSkills:PostContext['postSkills']={},postTraits:PostContext['postTraits']={};
15:   for(const npc of context)if(npc.postTileId&&npcCityPostActive(npc)&&npc.life.working){
16:     const worn=Object.values(Object.hasOwn(equipped,npc.character.id)?equipped[npc.character.id]:{}).map(item=>ITEM_CATALOG[item.defId]);
17:     postSkills[npc.postTileId]=effectiveSkills(npc.character.skills,worn,npc.character.socialClass);
18:     postTraits[npc.postTileId]=worn.filter(d=>isWearable(d)&&isOpenItemSlot(d.slot)&&(!d.exclusiveClass||d.exclusiveClass===npc.character.socialClass)&&d.trait).map(d=>d.trait!);
19:   }
20:   return {postSkills,postTraits};
```

## packages/core/src/world/npc.ts:73

git show origin/main:packages/core/src/world/npc.ts | sed -n '73,99p'

Committed blob SHA-256: `b9bf052dbb7ce80b051e22b4616b519b9251db60a3100a9e5093114facea37c1`

```text
73:       if (!hasWeeklyKeys(npc, historical ? keys : [...keys, 'interaction', 'intent', 'arc', 'secret', 'ntr', 'body']) || !isNpcLife(npc.life)) return false;
74:       if (!historical && (!isNpcInteraction(npc.interaction) ||
75:           !(npc.interaction.lastRefusedWeek === null || npc.interaction.lastRefusedWeek <= city.world.week) ||
76:           !(npc.intent === null || isNpcIntent(npc.intent) && npc.intent.week <= city.world.week) ||
77:           !isNpcArc(npc.arc) || npc.arc.stageWeek > city.world.week ||
78:           !(npc.secret === null || isNpcSecret(npc.secret) && npc.secret.sinceWeek <= city.world.week) ||
79:           !isNpcNtr(npc.ntr, city.world.week) || !isNpcBody(npc.body))) return false;
80:       const household = npc.household;
81:       const validateHousehold = historical ? isHistoricalNpcHousehold : isNpcHousehold;
82:       if (!validateHousehold(household)) return false;
83:       const c = npc.character, traits = readDenseArray(npc.traits);
84:       if (!isNamedCharacterRecord(c) || c.gender !== 'female' || c.age < CHARACTER_LIMITS.ageMin ||
85:           npcAge(npc.life, city.world.week) < CHARACTER_LIMITS.ageMin || !Number.isInteger(c.relationshipToPlayer.affection) ||
86:           ids.has(c.id) || names.has(c.name)) return false;
87:       const ntr = npc.ntr as NpcNtr;
88:       if (!historical && ntr.planned !== null && (household.home === 'estate-1' ||
89:           Math.floor((c.relationshipToPlayer.affection + c.relationshipToPlayer.attraction) / 2) < NPC_NTR.gate.bondMin)) return false;
90:       if (c.legalStatus !== (household.status === 'slave' ? 'enslaved' : 'contract_bound') || household.boughtWeek > city.world.week) return false;
91:       if (!traits || !traits.every(t => oneOf(t, traitIds)) || new Set(traits).size !== traits.length) return false;
92:       const capacity = homeBeds(city, household.home);
93:       const used = (residents.get(household.home) ?? 0) + 1;
94:       if (used > capacity) return false;
95:       residents.set(household.home, used);
96:       const post = npc.postTileId;
97:       if (post !== null && (household.home === 'estate-1' || typeof post !== 'string' || !slots.includes(post) || posts.has(post))) return false;
98:       ids.add(c.id); names.add(c.name); if (post !== null) posts.add(post);
99:     }
```

## packages/simulation/src/mansion-command.ts:20

git show origin/main:packages/simulation/src/mansion-command.ts | sed -n '20,29p'

Committed blob SHA-256: `b848ddf2dfd34132f3e87d436e5e5f4c9e1966c1d7ae9dff6b4897c3ca674b6b`

```text
20: export function moveNpcToMansionRoom(state: NpcWorldSessionState, npc: WorldNpc, roomId: string): { code: RoomMoveErrorCode; message: string } | null {
21:   const room = state.city.society?.mansion.rooms.find(row => row.id === roomId);
22:   if (!room) return { code: 'INVALID_COMMAND', message: 'Select a Mansion room.' };
23:   const code = canMoveToMansionRoom(state.city, state.npcs, npc, room);
24:   if (code) return { code, message: moveMessages[code] };
25:   if (npc.household.home !== MANSION_TILE_ID) npc.household.training = null;
26:   npc.household.home = MANSION_TILE_ID;
27:   npc.household.room = room.id;
28:   npc.postTileId = null;
29:   return null;
```

## packages/simulation/src/world-npc.ts:30

git show origin/main:packages/simulation/src/world-npc.ts | sed -n '30,46p'

Committed blob SHA-256: `d826987a99f812d86dfb5f7362ebba3fb959742efd216c0e9b8c7eca44459d49`

```text
30:     if (!isNpcWorldSessionState(session)) return fail("INVALID_STATE", "World session is invalid; nothing was changed.");
31:     const next = structuredClone(session) as NpcWorldSessionState;
32:     next.npcs = next.npcs.map(npc => structuredClone(npc));
33:     const npc = next.npcs.find(n => n.character.id === c.npcId);
34:     if (!npc) return fail("UNKNOWN_NPC", "Select a known NPC.");
35:     if (npc.character.id === pendingNpcId) return fail("REFUSAL_OPEN", "Answer the pending refusal first.");
36:     if (c.type === "MOVE_NPC_HOME") {
37:       const home = c.homeTileId!, capacity = homeBeds(next.city, home);
38:       if (!capacity) return fail("NOT_A_HOME", "Select the Mansion or a Retainers' Hall.");
39:       if (mansion) {
40:         const failure = moveNpcToMansionRoom(next, npc, c.roomId!);
41:         if (failure) return { success: false, error: failure };
42:       } else if (home !== npc.household.home) {
43:         if (homeResidents(next.npcs, home) >= capacity) return fail("NO_BED", "That home has no free bed.");
44:         if (npc.household.home === MANSION_TILE_ID) Object.assign(npc.household, { room: null, role: null, training: null });
45:         npc.household.training = null;
46:         npc.household.home = home;
```

## packages/simulation/src/character-life-command.ts:134

git show origin/main:packages/simulation/src/character-life-command.ts | sed -n '134,155p'

Committed blob SHA-256: `82dab35815b9684c3f64fa04d4eaf82f558a3781db22ab81ffd534bbea9337c6`

```text
134:       const lifeWeek = runNpcLifeWeek(next.npcs, { week: next.city.world.week, authority: next.city.society!.order.authority, bonds: next.bonds });
135:       next.npcs = lifeWeek.npcs;
136:       if (lifeWeek.report.exhausted.length || lifeWeek.report.recovered.length || lifeWeek.report.birthdays.length) {
137:         Object.freeze(lifeWeek.report.exhausted); Object.freeze(lifeWeek.report.recovered); Object.freeze(lifeWeek.report.birthdays);
138:         report = Object.freeze({ ...report, npcLife: Object.freeze(lifeWeek.report) });
139:       }
140:       const { week, worldMetadata: { worldSeed } } = next.city.world;
141:       const householdWeek = runHouseholdWeek(next.npcs, { week, opening: householdOpening });
142:       next.npcs = householdWeek.npcs;
143:       if (householdWeek.leftIds.size) {
144:         for (const id of householdWeek.leftIds) dropNpcBonds(next, id);
145:         next.profiles = next.profiles.filter(profile => !householdWeek.leftIds.has(profile.id));
146:         settleDepartingEquipment(next, householdWeek.leftIds);
147:       }
148:       const interactionWeek = runInteractionWeek(next, { week, seed: worldSeed });
149:       if (interactionWeek.recovered.length) {
150:         const npcLife = { ...(report.npcLife ?? { exhausted: [], recovered: [], birthdays: [] }),
151:           recovered: [...new Set([...(report.npcLife?.recovered ?? []), ...interactionWeek.recovered])].sort() };
152:         Object.freeze(npcLife.exhausted); Object.freeze(npcLife.recovered); Object.freeze(npcLife.birthdays);
153:         report = Object.freeze({ ...report, npcLife: Object.freeze(npcLife) });
154:       }
155:       if (interactionWeek.report) report = Object.freeze({ ...report, interactions: interactionWeek.report });
```

## packages/simulation/src/character-life-command.ts:194

git show origin/main:packages/simulation/src/character-life-command.ts | sed -n '194,201p'

Committed blob SHA-256: `82dab35815b9684c3f64fa04d4eaf82f558a3781db22ab81ffd534bbea9337c6`

```text
194:     } else if (type === 'BUILD' || type === 'REPLACE' || type === 'SET_ENABLED') {
195:       const { week, worldMetadata: { worldSeed } } = next.city.world;
196:       next.city.society!.acquisition = drawAcquisition(worldSeed, week, next.city, next.npcs);
197:     }
198:     if (isLiveCharacterLifeSessionState(next)) return { ...result, next, ...(report ? { report } : {}) };
199:   } catch { return fail('EXECUTION_ERROR', 'The action failed validation; the original session was preserved.'); }
200:   return fail('EXECUTION_ERROR', 'The action failed validation; the original session was preserved.');
201: }
```

## packages/simulation/src/tile-trial-week.ts:115

git show origin/main:packages/simulation/src/tile-trial-week.ts | sed -n '115,120p'

Committed blob SHA-256: `4529a70f9cb731ad18b840c99cb9d4fc1fb92b5a08154e3252fd92766ee916f5`

```text
115:     activities.push(...releaseSocietyWorkers(s));
116:     const arrivals = Object.values(resolved.report.classes).reduce((total,c)=>trialSafe(total+c.arrivals),0);
117:     immigration = Object.freeze({...immigration, arrivals:trialSafe(arrivals+(resolved.report.eliteArrived===null?0:1)), populationAfter:societyPopulation(resolved.society)});
118:   }
119:   s.world.week = trialSafe(s.world.week + 1); s.phase = "report";
120:   let preparedCrime: ReturnType<typeof prepareCrimeWeek> | undefined;
```

## packages/simulation/src/tile-trial-week.ts:168

git show origin/main:packages/simulation/src/tile-trial-week.ts | sed -n '168,172p'

Committed blob SHA-256: `4529a70f9cb731ad18b840c99cb9d4fc1fb92b5a08154e3252fd92766ee916f5`

```text
168:     householdUpkeep.paidMilli = trialSafe(householdUpkeep.paidMilli + due);
169:   }
170:   const goods = Object.freeze({ demandMilli, servedMilli, fulfillmentBps, woodUsed, ironUsed, revenueMilli });
171:   return Object.freeze({ items, laws, crimeEvent, ...(crisis ? {crisis} : {}), order, outside, week: s.world.week - 1, before: Object.freeze(before), after: Object.freeze({ ...stocks }), taxMilli, farmBatchGoldMilli, farmExtraUpkeepMilli, upkeepPaidMilli, unpaidUpkeepMilli, foodDemandMilli, foodConsumedMilli, happinessBefore, happinessAfter: s.happiness, goods, ...(goodsStock ? { goodsStock } : {}), ...(societyReport ? { society:societyReport,luxuryImportedMilli,trainingGoldMilli } : {}), activities: Object.freeze(activities), ...(immigration ? { immigration } : {}), ...(householdUpkeep ? { householdUpkeep: Object.freeze(householdUpkeep) } : {}) });
172: }
```

## packages/simulation/src/world-npc-apply.ts:13

git show origin/main:packages/simulation/src/world-npc-apply.ts | sed -n '13,20p'

Committed blob SHA-256: `3578ae56782d10e05a5047d979865c49dd4c88a07cc5983ed773abd0331a5695`

```text
13:     const occupiedHomes = new Set((session.npcs as NpcWorldSessionState["npcs"]).map(npc => npc.household.home));
14:     const result = applyTileTrialCommand(session.city, raw,ctx,occupiedHomes,levyPenalty,mansion);
15:     if (!result.success) return fail(result.error.code, result.error.message);
16:     const city: TileTrialState = result.nextState, slots = managerSlotTileIds(city);
17:     const replaced = type === "REPLACE" ? Object.getOwnPropertyDescriptor(raw, "tileId")?.value : undefined;
18:     const npcs = session.npcs.map(npc => structuredClone(npc)), bonds = structuredClone(session.bonds);
19:     for (const npc of npcs) if (npc.postTileId !== null && (!slots.includes(npc.postTileId) || npc.postTileId === replaced)) npc.postTileId = null;
20:     return { success: true, next: { city, outside: structuredClone(session.outside) as NpcWorldSessionState["outside"], npcs, bonds }, ...(result.report ? { report: result.report } : {}) };
```

## packages/simulation/src/__tests__/end-week-checks.test.ts:95

git show origin/main:packages/simulation/src/__tests__/end-week-checks.test.ts | sed -n '95,111p'

Committed blob SHA-256: `8b3b75317882e9bc1a567880b7092be6a058918783729e62186b88c2a48854b7`

```text
95: // Filled from the recorded functional baseline before the Task 2 RED run.
96: const POST_TASK1_END_WEEK_CLONES = 15;
97: 
98: it('End Week makes no extra copy', () => {
99:   const state = life();
100:   expect(state.npcs).toHaveLength(3);
101:   const clone = vi.spyOn(globalThis, 'structuredClone');
102:   let result;
103:   let cloneCount: number;
104:   try {
105:     result = executeCharacterLifeCommand(state, { type: 'END_WEEK', expectedRevision: state.city.revision, expectedWeek: state.city.world.week });
106:     cloneCount = clone.mock.calls.length;
107:   } finally { clone.mockRestore(); }
108:   expect(result.success).toBe(true);
109:   // Correction 21 clones each NPC once.
110:   expect(cloneCount).toBe(POST_TASK1_END_WEEK_CLONES + state.npcs.length);
111: });
```

## packages/simulation/src/__tests__/end-week-checks.test.ts:153

git show origin/main:packages/simulation/src/__tests__/end-week-checks.test.ts | sed -n '153,160p'

Committed blob SHA-256: `8b3b75317882e9bc1a567880b7092be6a058918783729e62186b88c2a48854b7`

```text
153: it('two NPCs sharing one life record each get one weekly update', () => {
154:   const state = life();
155:   state.npcs[0].life.stress = 50;
156:   state.npcs[1].life = state.npcs[0].life;
157:   const result = executeCharacterLifeCommand(state, { type: 'END_WEEK', expectedRevision: state.city.revision, expectedWeek: state.city.world.week });
158:   if (!result.success) throw Error(JSON.stringify(result.error));
159:   expect([result.next.npcs[0].life.stress, result.next.npcs[1].life.stress]).toEqual([41, 41]);
160:   expect(state.npcs[0].life.stress).toBe(50);
```

## packages/simulation/src/__tests__/npc-interaction-week.test.ts:13

git show origin/main:packages/simulation/src/__tests__/npc-interaction-week.test.ts | sed -n '13,17p'

Committed blob SHA-256: `937aa6f722bc0780eda75bf2f01283646a1b4c61e2f2291e5642b6a1a1d57b78`

```text
13: function fixture(count=1,status:core.NpcStatus='servant'):S {
14:   const s=town(42);populate(s,Array<string>(count).fill('estate-2'));
15:   if(status==='slave'){const g=core.generateNpc(42,1,'slave-market',0);s.npcs[0]=g.npc;s.profiles[0]=g.profile;}else if(status==='lifelong')npc(s).household.status='lifelong';
16:   Object.assign(stock(s),{gold:1000000,food:1000000,wheat:1000000,wood:1000000,iron:1000000});s.city.society!.stocksMilli={stone:1000000,wool:1000000,cloth:1000000,herbs:1000000};s.player.actions={week:s.city.world.week,entries:[],pending:null};s.player.needs.arousal=0;
17:   for(const n of s.npcs){Object.assign(n.household,{home:'estate-2',room:null,role:null,training:null,obedience:50,notice:null});n.household.contract=n.household.status==='servant'?{weeksLeft:100,wageMilli:1000,unpaidWeeks:0,stressHits:0}:null;n.household.will={preference:{id:'privacy',strength:0},flaw:{id:'impatient',strength:0}};for(const key of core.REQUIRED_RELATIONSHIP)n.character.relationshipToPlayer[key]=50;Object.assign(n.character.relationshipToPlayer,{attraction:100,resentment:0});Object.assign(n.character.emotions,{shame:0,jealousy:0});Object.assign(n.life,{mind:50,stress:50,lust:0,arousal:0,working:true,hobbies:['reading','cooking']});n.character.needs.intimacy=40;for(const part of Object.keys(n.life.sexExp) as core.SexPart[])n.life.sexExp[part]={level:'novice',exp:0};n.life.history={counters:{},recent:[]};n.interaction=core.createNpcInteraction();n.arc={stage:0,stageWeek:s.city.world.week,road:null};n.secret=null;}
```

## packages/simulation/src/__tests__/npc-interaction-week.test.ts:33

git show origin/main:packages/simulation/src/__tests__/npc-interaction-week.test.ts | sed -n '33,41p'

Committed blob SHA-256: `937aa6f722bc0780eda75bf2f01283646a1b4c61e2f2291e5642b6a1a1d57b78`

```text
33: const notes=(actions:core.InteractionReport['actions']=[],requests:string[]=[],expired:string[]=[])=>({actions,requests,expired});
34: it('Seek Player can ask below the old Arousal and affection edges',()=>{ // W001
35:   for(const status of ['servant','slave','lifelong'] as const)for(const [arousal,affection,yes] of [[79,39,true],[79,40,true],[80,39,true],[80,40,true]] as const){const s=fixture(1,status);npc(s).life.arousal=arousal;npc(s).character.relationshipToPlayer.affection=affection;const r=step(s);expect(npc(r.session).household.notice).toBe(yes?'request':null);expect(r.report?.requests??[]).toStrictEqual(yes?[npc(s).character.id]:[]);}
36: });
37: it('request cap uses descending Seek Player score then ordinal id',()=>{ // W002
38:   const s=fixture(6),ids=s.npcs.map(n=>n.character.id);[80,100,90,90,99,79].forEach((arousal,i)=>npc(s,i).life.arousal=arousal);s.npcs.reverse();s.profiles.reverse();const order=s.npcs.map(n=>n.character.id),r=step(s);expect(r.report).toStrictEqual({...notes([],[ids[1],ids[4],ids[2]]),unasked:[ids[3],ids[0],ids[5]]});expect(r.session.npcs.map(n=>n.character.id)).toStrictEqual(order);expect(r.session.npcs.filter(n=>n.household.notice==='request').map(n=>n.character.id).sort()).toStrictEqual([ids[1],ids[2],ids[4]].sort());
39: });
40: it('another notice prevents a new request',()=>{ // W003
41:   for(const notice of ['renewal','lifelong'] as const){const s=fixture();npc(s).household.notice=notice;npc(s).life.arousal=100;npc(s).character.relationshipToPlayer.affection=100;const r=step(s);expect(npc(r.session).household.notice).toBe(notice);expect(r.report).toBeUndefined();}
```

## packages/simulation/src/__tests__/npc-interaction-week.test.ts:139

git show origin/main:packages/simulation/src/__tests__/npc-interaction-week.test.ts | sed -n '139,144p'

Committed blob SHA-256: `937aa6f722bc0780eda75bf2f01283646a1b4c61e2f2291e5642b6a1a1d57b78`

```text
139: it('interaction reports omit only all-empty and freeze exact arrays',()=>{ // W032
140:   expect(step(fixture()).report).toBeUndefined();const training=yard();training.player.needs.trainingSkill='technical';entry(training,0,'training');expect(step(training).report).toBeUndefined();const request=fixture();npc(request).life.arousal=80;expect(step(request).report).toStrictEqual(notes([],[npc(request).character.id]));const expiry=fixture();npc(expiry).household.notice='request';expect(step(expiry).report).toStrictEqual(notes([],[],[npc(expiry).character.id]));const both=fixture(2);npc(both).household.notice='request';npc(both).life.arousal=80;entry(both,1);entry(both,1);const r=end(both),a=r.report!.interactions!;expect(a).toStrictEqual(notes([{npcId:npc(both,1).character.id,action:'talk',outcome:'done'},{npcId:npc(both,1).character.id,action:'talk',outcome:'done'}],[npc(both).character.id],[npc(both).character.id]));expect([r.report,a,a.actions,a.requests,a.expired,...a.actions].map(Object.isFrozen)).toStrictEqual([true,true,true,true,true,true,true]);
141: });
142: it('complete C2 command replays preserve bytes and reports',()=>{ // W033
143:   function replay(){let s=staffedTavern(fixture(3));npc(s,2).household.notice='request';npc(s,2).life.arousal=80;s=imported(s);const reports:string[]=[];for(let week=0;week<4;week++){s=act(s,'talk');s=ok(s,'NPC_ACTION',{npcId:npc(s,1).character.id,action:'intimacy',part:'ass'}).next;if(s.player.actions.pending)s=ok(s,'ANSWER_REFUSAL',{choice:'force'}).next;s=npc(s,2).household.notice==='request'?ok(s,'ANSWER_NOTICE',{npcId:npc(s,2).character.id,choice:'accept',part:'mouth'}).next:ok(s,'NPC_ACTION',{npcId:npc(s,2).character.id,action:'praise'}).next;s=act(s,'date');if(s.player.actions.pending)s=ok(s,'ANSWER_REFUSAL',{choice:'accept'}).next;s=ok(s,'NPC_ACTION',{npcId:npc(s,1).character.id,action:npc(s,1).interaction.consentLocked?'praise':'intimacy',...(npc(s,1).interaction.consentLocked?{}:{part:'hand'})}).next;if(s.player.actions.pending)s=ok(s,'ANSWER_REFUSAL',{choice:'accept'}).next;const r=end(s);expect(r.next.npcs.length).toBe(3);reports.push(JSON.stringify(r.report));s=ok(r.next,'NEXT_WEEK').next;}expect(reports.length).toBe(4);return{bytes:bytes(s),reports};}expect(replay()).toStrictEqual(replay());
144: });
```

## packages/simulation/src/__tests__/npc-bonds-week.test.ts:98

git show origin/main:packages/simulation/src/__tests__/npc-bonds-week.test.ts | sed -n '98,105p'

Committed blob SHA-256: `1e095a29eec751fb519c055b426b6b80a290e04363b67609eca7a22b2514f7a3`

```text
98: it('applies a newly crossed friendship to the following weeks work only',()=>{ // B021
99:   let s=fixture();s.npcs[0].postTileId='field-1';s.npcs[0].life.stress=40;s.bonds=[pair(s,0,1,59)];const first=end(imported(s));expect(first.next.npcs[0].life.stress).toBe(40);expect(first.next.bonds).toStrictEqual([{...s.bonds[0],closeness:62}]);s=ok(first.next,'NEXT_WEEK').next;const second=end(s);expect([first.next.npcs[0].life.stress,second.next.npcs[0].life.stress]).toStrictEqual([40,38]);expect(second.next.bonds).toStrictEqual([{...s.bonds[0],closeness:65}]);
100: });
101: it('adds rival jealousy before cap halving and trait scaling',()=>{ // B022
102:   for(const [rivalry,count,self,strength,want] of [[60,1,false,0,24],[59,1,false,0,22],[60,1,true,0,22],[60,1,false,100,28],[60,5,false,0,30],[60,0,false,0,15]] as const){const s=fixture();s.bonds=[pair(s,0,1,10,rivalry)];s.npcs[0].character.relationshipToPlayer.affection=60;s.npcs[0].character.emotions.jealousy=20;s.npcs[0].household.will.flaw={id:'jealous',strength};for(let seq=0;seq<count;seq++)s.player.actions.entries.push({seq,action:'talk',npcId:s.npcs[1].character.id,outcome:'done'});if(self)s.player.actions.entries.push({seq:s.player.actions.entries.length,action:'talk',npcId:s.npcs[0].character.id,outcome:'done'});const r=interaction(s);expect(r.session.npcs[0].character.emotions.jealousy).toBe(want);expect(r.session.bonds[0].rivalry).toBe(Math.max(0,rivalry-1));}
103: });
104: it('uses old rivalry for jealousy before crossing the next band',()=>{ // B023
105:   const s=fixture();s.bonds=[pair(s,0,1,10,59)];s.npcs.forEach(n=>{n.character.relationshipToPlayer.affection=60;});s.npcs[0].character.emotions.jealousy=50;s.npcs[1].character.emotions.jealousy=55;s.player.actions.entries=[{seq:0,action:'talk',npcId:s.npcs[1].character.id,outcome:'done'}];const first=interaction(s);expect(first.session.bonds[0].rivalry).toBe(61);expect(first.session.npcs.map(n=>n.character.emotions.jealousy)).toStrictEqual([52,50]);expect(first.report).toStrictEqual({actions:[{npcId:s.npcs[1].character.id,action:'talk',outcome:'done'}],requests:[],expired:[],bonds:[{a:s.bonds[0].a,b:s.bonds[0].b,kind:'rival'}]});const next=structuredClone(first.session);next.city.phase='planning';next.player.actions.entries=[{seq:0,action:'talk',npcId:s.npcs[1].character.id,outcome:'done'}];expect(interaction(next).session.npcs[0].character.emotions.jealousy).toBe(56);
```

## packages/simulation/src/__tests__/npc-bonds-week.test.ts:137

git show origin/main:packages/simulation/src/__tests__/npc-bonds-week.test.ts | sed -n '137,151p'

Committed blob SHA-256: `1e095a29eec751fb519c055b426b6b80a290e04363b67609eca7a22b2514f7a3`

```text
137: it('reports each newly crossed bond threshold exactly once and freezes all optional rows',()=>{ // B031
138:   for(const [closeness,rivalry,jealous,kind] of [[39,0,false,'friend'],[59,0,false,'closeFriend'],[10,59,true,'rival']] as const){const s=fixture();disjoint(s);s.bonds=[pair(s,0,1,closeness,rivalry)];if(jealous)s.npcs.forEach(n=>{n.character.emotions.jealousy=50;n.character.relationshipToPlayer.affection=60;});const r=run(s);expect(r.events).toStrictEqual([{a:s.bonds[0].a,b:s.bonds[0].b,kind}]);expect(run(planning(r.next)).events).toStrictEqual([]);}
139:   const combined=fixture();disjoint(combined);combined.bonds=[pair(combined,0,1,39,59)];combined.npcs.forEach(n=>{n.character.emotions.jealousy=50;n.character.relationshipToPlayer.affection=60;});expect(run(combined).events).toStrictEqual([{a:combined.bonds[0].a,b:combined.bonds[0].b,kind:'friend'},{a:combined.bonds[0].a,b:combined.bonds[0].b,kind:'rival'}]);
140:   const s=fixture();disjoint(s);s.bonds=[pair(s,0,1,39)];const r=interaction(s),want={actions:[],requests:[],expired:[],bonds:[{a:s.bonds[0].a,b:s.bonds[0].b,kind:'friend'}]};expect(r.report).toStrictEqual(want);expect([r.report,r.report!.actions,r.report!.requests,r.report!.expired,r.report!.bonds,...r.report!.bonds!].map(Object.isFrozen)).toStrictEqual([true,true,true,true,true,true]);expect(Object.keys(r.report!)).toStrictEqual(['actions','requests','expired','bonds']);
141: });
142: it('omits empty new report fields and rejects malformed imported bonds atomically',async()=>{ // B032 control
143:   const empty=town();expect(Object.hasOwn(end(empty).report!,'interactions')).toBe(false);let s=fixture(1);s=ok(s,'BUILD_ROOM',{typeId:'training-yard'}).next;s=ok(s,'SET_TRAINING',{npcId:'player',skill:'management'}).next;expect(Object.hasOwn(end(imported(s)).report!,'interactions')).toBe(false);
144:   const talked=fixture(1),id=talked.npcs[0].character.id,result=end(ok(imported(talked),'NPC_ACTION',{npcId:id,action:'talk'}).next);expect(result.report!.interactions).toStrictEqual({actions:[{npcId:id,action:'talk',outcome:'done'}],requests:[],expired:[]});
145:   const good=fixture(7),save=bytes(imported(good)),store=createMemoryGameStore();await store.replaceSlot('valid',sessionToRecords('valid',good));const rows=JSON.stringify(await store.read('valid'));
146:   for(const kind of ['orphan','sixth','duplicate']){const bad=JSON.parse(save) as {state:S};bad.state.bonds=kind==='sixth'?bad.state.npcs.slice(1).map((_,i)=>pair(bad.state,0,i+1)):kind==='duplicate'?[pair(bad.state),pair(bad.state)]:[{...pair(bad.state),b:'sold-npc'}];const before=JSON.stringify(bad);expect(deserializeCharacterLifeSave(before)).toStrictEqual(invalid);expect(JSON.stringify(bad)).toBe(before);expect(bytes(good)).toBe(save);expect(JSON.stringify(await store.read('valid'))).toBe(rows);}
147: });
148: it('repeats complete weekly intent and bond reports after codec reload and roster reordering',()=>{ // B033
149:   api<BondStep>(simulation,'runBondStep','simulation');
150:   function replay(reload:boolean,reverse:boolean){let s=fixture(4),ids=s.npcs.map(n=>n.character.id);if(reverse){s.npcs.reverse();s.profiles.reverse();}const reports:string[]=[];for(let week=0;week<3;week++){if(week===0){s.npcs.find(n=>n.character.id===ids[0])!.household.notice='request';s=ok(imported(s),'ANSWER_NOTICE',{npcId:ids[0],choice:'decline'}).next;}if(week===1)s=ok(s,'MOVE_NPC_HOME',{npcId:ids[1],homeTileId:'estate-1',roomId:'room-3'}).next;s=ok(s,'NPC_ACTION',{npcId:ids[0],action:'talk'}).next;if(reload)s=imported(s);const r=end(s);expect(r.next.npcs.every(n=>n.intent!==null)).toBe(true);if(week===0)expect(r.next.bonds.length).toBe(2);reports.push(JSON.stringify(r.report));s=ok(r.next,'NEXT_WEEK').next;if(reload)s=imported(s);}return {bytes:bytes(s),reports,npcs:s.npcs.map(n=>({id:n.character.id,intent:n.intent})).sort((a,b)=>a.id.localeCompare(b.id)),bonds:s.bonds};}
151:   const a=replay(false,false),b=replay(true,false);expect(b).toStrictEqual(a);const c=replay(true,true);expect(c.npcs).toStrictEqual(a.npcs);expect(c.bonds).toStrictEqual(a.bonds);expect(c.reports).toStrictEqual(a.reports);
```

## packages/simulation/src/__tests__/npc-arcs.test.ts:174

git show origin/main:packages/simulation/src/__tests__/npc-arcs.test.ts | sed -n '174,198p'

Committed blob SHA-256: `ed9e5b3ba88a658870406a684589ed379b4fa93f71f071e50d3f2219cbd21e54`

```text
174: it('uses this weeks bond Mind pull before choosing a road', () => { // A013
175:   arcApi();
176:   for (const [mind, partner, finalMind, stage, road] of [[41, 39, 40, 4, 'light'], [59, 61, 60, 4, 'dark'], [42, 40, 41, 3, null]] as const) {
177:     const s = staged(fixture(2), 3); n(s).life.mind = mind; n(s, 1).life.mind = partner; n(s).character.relationshipToPlayer.affection = 65;
178:     const [a, b] = s.npcs.map(npc => npc.character.id).sort(); s.bonds = [{ a, b, closeness: 61, rivalry: 0, lovers: false, since: 1 }];
179:     const r = end(imported(s)); expect(n(r.next).life.mind).toBe(finalMind); expect(n(r.next).arc).toStrictEqual({ stage, stageWeek: stage === 4 ? 31 : 20, road });
180:   }
181: });
182: it('checks arc gates before the closing Bedroom affection gain', () => { // A014
183:   arcApi(); const s = staged(fixture(), 2); n(s).character.relationshipToPlayer.affection = 49;
184:   s.city.society!.mansion.rooms.find(room => room.id === 'room-3')!.typeId = 'bedroom';
185:   Object.assign(n(s).household, { home: 'estate-1', room: 'room-3' }); s.city.society!.mansion.rooms.find(room => room.id === 'room-3')!.level = 3;
186:   const first = end(imported(s)); expect(n(first.next).character.relationshipToPlayer.affection).toBe(50); expect(n(first.next).arc).toStrictEqual({ stage: 2, stageWeek: 20, road: null });
187:   expect(first.report!.interactions?.arcs).toBe(undefined);
188:   const second = end(ok(first.next, 'NEXT_WEEK').next); expect(n(second.next).arc).toStrictEqual({ stage: 3, stageWeek: 32, road: null }); expect(second.report!.interactions!.arcs).toStrictEqual([row(second.next, 3)]);
189: });
190: it('omits empty arc events and freezes populated report fields', () => { // A015
191:   const fn = arcApi(), empty = fixture(); expect(fn(empty, input(empty))).toStrictEqual({ arcs: [], trait: undefined });
192:   expect(end(imported(empty)).report!.interactions).toBe(undefined);
193:   const s = staged(fixture(), 0); n(s).character.relationshipToPlayer.familiarity = 20;
194:   const r = end(imported(s)), report = r.report!.interactions!;
195:   expect(report).toStrictEqual({ actions: [], requests: [], expired: [], arcs: [row(s, 1)] });
196:   expect([report, report.actions, report.requests, report.expired, report.arcs, report.arcs![0]].map(Object.isFrozen)).toStrictEqual([true, true, true, true, true, true]);
197:   const complete = staged(fixture(), 4); n(complete).character.relationshipToPlayer.affection = 75;
198:   const c = end(imported(complete)).report!.interactions!; expect(c.trait).toStrictEqual({ road: 'light', tier: 1 }); expect(Object.isFrozen(c.trait)).toBe(true);
```

## packages/simulation/src/__tests__/npc-secrets.test.ts:225

git show origin/main:packages/simulation/src/__tests__/npc-secrets.test.ts | sed -n '225,233p'

Committed blob SHA-256: `f7b848d03fdad5d7d69caf4836a2d3a11b8127fcbd9fa309139651b49ed614bd`

```text
225: it('reports reveals after arcs and omits empty optional fields', () => { // S023
226:   revealApi(); const s = withSecret(fixture(), 'spy', false); n(s).arc.stageWeek = 20; n(s).character.relationshipToPlayer.familiarity = 20;
227:   const saved = imported(s), result = end(saved), report = result.report!.interactions!, npcId = n(s).character.id;
228:   expect(report).toStrictEqual({ actions: [], requests: [], expired: [], arcs: [{ npcId, stage: 1, road: null }], secrets: [npcId] });
229:   expect(Object.keys(report)).toStrictEqual(['actions', 'requests', 'expired', 'arcs', 'secrets']); expect([report, report.actions, report.requests, report.expired, report.arcs, report.arcs![0], report.secrets].map(Object.isFrozen)).toStrictEqual([true, true, true, true, true, true, true]);
230:   const next = end(ok(result.next, 'NEXT_WEEK').next); expect(next.report!.interactions).toBe(undefined);
231:   const completion = withSecret(fixture(), 'spy', false); n(completion).arc = { stage: 4, stageWeek: 20, road: 'dark' }; n(completion).life.mind = 60; n(completion).character.relationshipToPlayer.affection = 75;
232:   const full = end(imported(completion)).report!.interactions!; expect(Object.keys(full)).toStrictEqual(['actions', 'requests', 'expired', 'arcs', 'trait', 'secrets']); expect(full.trait).toStrictEqual({ road: 'dark', tier: 1 }); expect(Object.isFrozen(full.trait)).toBe(true);
233: });
```

## packages/simulation/src/__tests__/npc-intents.test.ts:124

git show origin/main:packages/simulation/src/__tests__/npc-intents.test.ts | sed -n '124,140p'

Committed blob SHA-256: `b2c6aeb852c596bab2b4fcc1a7360046a951b9087380458170d5787c132a3ec5`

```text
124: it('does not create a request from the old thresholds alone',()=>{ // N019
125:   const s=fixture();Object.assign(s.npcs[0].life,{stress:100,working:false,arousal:80});s.npcs[0].character.relationshipToPlayer.affection=40;const r=interaction(s);expect(r.session.npcs[0].household.notice).toBe(null);expect(r.session.npcs[0].intent!.id).toBe('rest');expect(r.report?.requests??[]).toStrictEqual([]);
126: });
127: it('resumes work after intent relief and merges one recovered event',()=>{ // N020
128:   const s=fixture();Object.assign(s.npcs[0].life,{stress:80,working:false});s.npcs[0].postTileId='field-1';const input=imported(s),before=bytes(input),r=ok(input,'END_WEEK',{expectedWeek:input.city.world.week}),a=r.next.npcs[0],id=a.character.id;
129:   expect(a.life.stress).toBe(76);expect(a.life.working).toBe(true);expect(a.life.history).toStrictEqual({counters:{recovered:1},recent:[{week:r.next.city.world.week,kind:'recovered'}]});expect(r.report!.npcLife).toStrictEqual({exhausted:[],recovered:[id],birthdays:[]});expect(Object.isFrozen(r.report!.npcLife!.recovered)).toBe(true);expect(core.buildItemWeekContext(r.next).postSkills['field-1']).toStrictEqual(a.character.skills);expect(bytes(input)).toBe(before);
130:   const high=fixture();high.npcs[0].postTileId='field-1';Object.assign(high.npcs[0].life,{stress:100,working:false});const resting=ok(imported(high),'NPC_ACTION',{npcId:high.npcs[0].character.id,action:'orderRest'}).next;const closed=ok(resting,'END_WEEK',{expectedWeek:resting.city.world.week});expect([closed.next.npcs[0].life.stress,closed.next.npcs[0].life.working,closed.next.npcs[0].interaction.orderedRest,closed.next.npcs[0].life.history.counters.recovered]).toStrictEqual([72,true,false,1]);
131:   const unassigned=fixture();unassigned.npcs[0].postTileId='field-1';unassigned.npcs[0].life.stress=50;const ordered=ok(imported(unassigned),'NPC_ACTION',{npcId:unassigned.npcs[0].character.id,action:'orderRest'}).next;expect(core.actionPointsLeft(ordered)).toBe(4);const moved=ok(ordered,'UNASSIGN_NPC',{npcId:ordered.npcs[0].character.id}).next;const end=ok(moved,'END_WEEK',{expectedWeek:moved.city.world.week});expect([end.next.npcs[0].life.stress,end.next.npcs[0].postTileId,end.next.npcs[0].interaction.orderedRest]).toStrictEqual([26,null,false]);
132: });
133: it('resolves an imported locked pending refusal before late lock clearing',()=>{ // N021
134:   const s=fixture(),n=s.npcs[0];Object.assign(n.life,{stress:100,working:false,arousal:100});Object.assign(n.character.relationshipToPlayer,{affection:100,attraction:100});n.interaction.consentLocked=true;s.player.actions.entries=[{seq:0,action:'date',npcId:n.character.id,outcome:'refused'}];s.player.actions.pending={seq:0,action:'date',npcId:n.character.id,part:null};const r=ok(imported(s),'END_WEEK',{expectedWeek:s.city.world.week});
135:   expect(r.next.npcs[0].intent).toStrictEqual({id:'rest',week:r.next.city.world.week,hobby:null,factors:['high Stress','high Arousal','sad']});expect(r.next.player.actions.pending).toBe(null);expect(r.next.npcs[0].interaction.consentLocked).toBe(false);expect(r.report!.interactions).toStrictEqual({actions:[{npcId:n.character.id,action:'date',outcome:'refusalAccepted'}],requests:[],expired:[]});
136: });
137: it('keeps ties reloads and unrelated random streams deterministic',()=>{ // N022
138:   for(let seed=0;seed<16;seed++){const s=fixture(1,seed);s.npcs[0].life.stress=50;const id=s.npcs[0].character.id,w=s.city.world.week+1;
139:     const stream=()=>['consent','force','sexExp'].map(kind=>core.npcLifeRandom(seed,`act:${s.city.world.week}:0:${kind}`)());const draws=stream(),generated=JSON.stringify(core.generateNpc(seed,7,'guild',0)),secret=core.secretFor(seed,id);const r=run(s),again=run(imported(s));const choice=(['rest','hobby'] as const)[Math.floor(core.npcLifeRandom(seed,`intent:${w}:${id}`)()*2)];
140:     expect(r.next.npcs[0].intent).toStrictEqual({id:choice,week:w,hobby:choice==='hobby'?s.npcs[0].life.hobbies[w%2]:null,factors:choice==='rest'?['high Stress','sad','high Arousal']:['low Stress','a venue is open','high Arousal']});expect(JSON.stringify(again)).toBe(JSON.stringify(r));expect(stream()).toStrictEqual(draws);expect(JSON.stringify(core.generateNpc(seed,7,'guild',0))).toBe(generated);expect(core.secretFor(seed,id)).toBe(secret);
```

## packages/simulation/src/__tests__/npc-life-week.test.ts:135

git show origin/main:packages/simulation/src/__tests__/npc-life-week.test.ts | sed -n '135,145p'

Committed blob SHA-256: `b4c9f8f78750e758df5bb273b79c31c4ec78325984178daef769fd5606b5c6e7`

```text
135: describe('item context and Character Life integration', () => {
136:   it('excludes exhausted post skills and worn traits, preserving Player context and the assigned post', () => {
137:     const s = session(); s.npcs[0].postTileId = 'field-1';
138:     s.city.society!.items.equipped.npc_w1_guild_0 = { weapon: { id: 1, defId: 'wardens-oath' } };
139:     s.city.society!.items.nextItemId = 2;
140:     const active = buildItemWeekContext(s); expect(active.postTraits['field-1']).toEqual(['warden']);
141:     s.npcs[0].life.working = false;
142:     const before = structuredClone(s), exhausted = buildItemWeekContext(s);
143:     expect(exhausted.postSkills).toEqual({}); expect(exhausted.postTraits).toEqual({});
144:     expect(exhausted.playerSkills).toEqual(active.playerSkills); expect(exhausted.playerTraits).toEqual(active.playerTraits);
145:     expect(exhausted.playerRegen).toBe(active.playerRegen); expect(s).toEqual(before);
```

## packages/simulation/src/__tests__/craft-week.test.ts:181

git show origin/main:packages/simulation/src/__tests__/craft-week.test.ts | sed -n '181,203p'

Committed blob SHA-256: `35baba63ed98fe11ef53194e4c8ccd80c0dd92606359c9b49873a6fb942e975a`

```text
181: it('End Week integrates crafted rows after the old item steps using effective posted skill',()=>{
182:   const s=withNpcs(session(),NPC_TEST_KEYS.slice(0,1)),items=s.city.society!.items;
183:   s.npcs[0].postTileId='spec-2';s.npcs[0].character.skills.technical=59;
184:   const gear=add(items,'rare-hand');items.inventory=[];items.equipped.npc_w1_guild_0={hand:gear};
185:   items.workshops={'spec-2':{orders:Array.from({length:6},()=>order(items,'refine-silver')),ready:[]}};
186:   const effective=buildItemWeekContext(s).postSkills['spec-2'].technical;expect(effective).toBeGreaterThanOrEqual(60);expect(effective).toBeLessThan(80);
187:   const r=executeCharacterLifeCommand(s,{type:'END_WEEK',expectedRevision:0,expectedWeek:1});expect(r.success).toBe(true);if(!r.success)throw Error(r.error.code);
188:   expect(r.report!.items.crafted).toHaveLength(3);expect(r.next.city.society!.items.workshops!['spec-2'].orders).toHaveLength(3);
189:   expect(Object.hasOwn(r.report!.items,'workshopsIdle')).toBe(false);
190: });
191: it.each(['unpaid','disabled','no Herbs','partial staffing'])('End Week reports %s without completing Hospital orders',kind=>{
192:   const s=session(),b=s.city.tiles.find(t=>t.id==='service-1')!.building!;
193:   if(kind==='unpaid'){
194:     const settlement=s.city.world.settlements[s.city.world.activeSettlementId!];settlement.inventory.gold=0;settlement.cohorts[0].count=20;
195:     s.city.society!.classes.free=0;s.city.society!.classes.makers.common=0;s.city.society!.classes.merchants.common=0;
196:     s.city.tiles.find(t=>t.id==='spec-2')!.building!.workers=0;
197:   }
198:   if(kind==='disabled'){b.enabled=false;b.workers=0;}
199:   if(kind==='no Herbs')s.city.society!.stocksMilli.herbs=0;
200:   if(kind==='partial staffing')b.workers=1;
201:   s.city.society!.items.workshops={'service-1':{orders:[order(s.city.society!.items,'brew-heal-potion-1')],ready:[]}};
202:   const r=executeCharacterLifeCommand(s,{type:'END_WEEK',expectedRevision:0,expectedWeek:1});expect(r.success).toBe(true);if(!r.success)throw Error(r.error.code);
203:   expect(r.report!.items.workshopsIdle).toEqual(['service-1']);expect(r.report!.items.crafted).toBeUndefined();expect(r.next.city.society!.items.workshops!['service-1'].orders).toHaveLength(1);
```

## packages/simulation/src/__tests__/npc-interaction-simple.test.ts:389

git show origin/main:packages/simulation/src/__tests__/npc-interaction-simple.test.ts | sed -n '389,398p'

Committed blob SHA-256: `8a319389e40afafc75ef8dedea4f098f7dd7d3029f833b1f9f56aa475504870c`

```text
389: it('preserves deterministic complete End Week for 100 NPCs across60 weeks', () => {
390:   function replay() {
391:     let state = town() as Session;
392:     populate(state, [...Array<string>(30).fill('estate-1'), ...Array<string>(50).fill('estate-2'), ...Array<string>(20).fill('house-5')]);
393:     if (state.player.actions) state.player.actions.week = state.city.world.week;
394:     for (const npc of state.npcs) {
395:       npc.household.contract!.weeksLeft = 1000;
396:       npc.character.relationshipToPlayer.affection = 50;
397:       npc.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
398:     }
```

## packages/simulation/src/__tests__/npc-interaction-simple.test.ts:435

git show origin/main:packages/simulation/src/__tests__/npc-interaction-simple.test.ts | sed -n '435,457p'

Committed blob SHA-256: `8a319389e40afafc75ef8dedea4f098f7dd7d3029f833b1f9f56aa475504870c`

```text
435:     for (let index = 0; index < 60; index++) {
436:       const card = state.city.society!.pendingCard;
437:       if (card) state = ok(state, 'CHOOSE_CARD_OPTION', { cardId: card.id, option: 'pay' }).next;
438:       if (state.player.purse.robbery) state = ok(state, 'ANSWER_ROBBERY', { option: 'pay' }).next;
439:       if (posted !== null) state = ok(state, 'UNASSIGN_NPC', { npcId: posted }).next;
440:       posted = state.npcs[30 + index % 50].character.id;
441:       state = ok(state, 'ASSIGN_NPC', { npcId: posted, tileId: 'field-1' }).next;
442:       state = act(state, 'talk'); state = act(state, 'praise'); state = act(state, 'discipline');
443:       state = act(state, 'orderRest', { npcId: posted });
444:       expect(points(state)).toBe(0);
445:       const closed = end(state); expect(closed.next.npcs).toHaveLength(100);
446:       expect(core.isNpcBondList(closed.next.bonds, closed.next.npcs)).toBe(true);
447:       expect(closed.next.bonds.length <= 250).toBe(true);
448:       for (const npc of closed.next.npcs) expect(closed.next.bonds.filter(b => b.since === closed.next.city.world.week && (b.a === npc.character.id || b.b === npc.character.id)).length <= 1).toBe(true);
449:       expect(closed.next.player.actions).toStrictEqual({ week: state.city.world.week + 1, entries: [{ seq: 0, action: 'training', npcId: null, outcome: 'done' }], pending: null });
450:       reports.push(closed.report!); state = ok(closed.next, 'NEXT_WEEK').next;
451:     }
452:     expect(reports).toHaveLength(60);
453:     return { finalBytes: bytes(state), reports: JSON.stringify(reports) };
454:   }
455:   const first = replay(), second = replay();
456:   expect(second).toStrictEqual(first);
457: }, 600000);
```

## packages/persistence/src/__tests__/upgrade-v17.test.ts:266

git show origin/main:packages/persistence/src/__tests__/upgrade-v17.test.ts | sed -n '266,280p'

Committed blob SHA-256: `1f8b2df7722617198600fc11ac733526261a64d451d9ccd779280c51d45c15ec`

```text
266: it.each(['choice', 'confrontation'] as const)('C9F3 rejects letGo with a pending %s through the save validator', kind => {
267:   const state = get(required<Upgrade>('upgradeV17Session'), source());
268:   const npc = state.npcs[0], ntr = npc.ntr, week = state.city.world.week;
269:   Object.assign(npc.character.relationshipToPlayer, { affection: 100, attraction: 100 });
270:   ntr.letGo = true;
271:   ntr.planned = { week, kind: 'encounter', laneId: 'strangers', venue: 'slum', part: 'mouth', absent: false };
272:   const control = encode(state, 18);
273:   expect(persistence.deserializeCharacterLifeSave(control)).toStrictEqual({ success: true, state });
274:   if (kind === 'choice') ntr.choice = 'peek';
275:   else ntr.confrontations.push({ id: 'c9-card', laneId: 'strangers', kind: 'encounter', week });
276:   const invalid = encode(state, 18);
277:   const loaded = persistence.deserializeCharacterLifeSave(invalid);
278:   expect(encode(state, 18)).toBe(invalid);
279:   expect(loaded).toStrictEqual(INVALID);
280: });
```

## packages/simulation/src/__tests__/guard-bot/properties.ts:55

git show origin/main:packages/simulation/src/__tests__/guard-bot/properties.ts | sed -n '55,85p'

Committed blob SHA-256: `00f5d709f143c993c84eaab7785ab6cdf936d19feabb3c265abf85317d5a52af`

```text
55: // This checker has no run position; the loop attaches its one-based step.
56: export function checkStep(before: CharacterLifeSessionState, beforeText: string,
57:   result: CharacterLifeCommandResult | { thrown: unknown }, observe: boolean): GuardFailure | null {
58:   if (!('thrown' in result) && result.success) {
59:     if (!isLiveCharacterLifeSessionState(result.next))
60:       return failure('P1', 'Successful command returned an invalid live session.');
61:     if (result.next.city.phase === 'planning') {
62:       try {
63:         const decoded = deserializeCharacterLifeSave(saveText(result.next));
64:         if (!decoded.success || !isLiveCharacterLifeSessionState(decoded.state))
65:           return failure('P1', 'Successful command returned a checkpoint that could not be loaded.');
66:       } catch (error) { return failure('P1', 'Successful command could not be saved: ' + String(error)); }
67:     }
68:   }
69:   if (JSON.stringify(before) !== beforeText) return failure('P2', 'Command changed its input.');
70:   if ('thrown' in result) {
71:     if (result.thrown instanceof TypeError && /read.?only|frozen|not extensible/i.test(result.thrown.message))
72:       return failure('P2', 'Command attempted to write frozen input.');
73:     return failure('P6', 'Command threw: ' + String(result.thrown));
74:   }
75:   if (!result.success) {
76:     if (typeof result.error?.code !== 'string' || !result.error.code.trim() ||
77:         typeof result.error?.message !== 'string' || !result.error.message.trim())
78:       return failure('P3', 'Refusal must contain a non-empty code and message.');
79:     return null;
80:   }
81:   if (observe) {
82:     try { observation.observeCharacterLife(result.next, result.report ?? null); }
83:     catch (error) { return failure('P6', 'Observation threw: ' + String(error)); }
84:   }
85:   return null;
```

## packages/simulation/src/__tests__/guard-bot/types.ts:4

git show origin/main:packages/simulation/src/__tests__/guard-bot/types.ts | sed -n '4,15p'

Committed blob SHA-256: `5a249ec86315c107d8d17b871e0282a48b4fafc4a0169e5ee3370153e936fe95`

```text
4: export type PropertyId = 'P1' | 'P2' | 'P3' | 'P4' | 'P5' | 'P6';
5: export interface GuardRun { seed: number; difficulty: DifficultyId; weeks: number }
6: export interface GuardFailure { property: PropertyId; step: number; message: string }
7: export interface GuardResult {
8:   commands: unknown[];
9:   hashes: string[];
10:   coverage: Record<string, { tried: number; accepted: number }>;
11:   weeksPlayed: number;
12:   fallen: boolean;
13:   failure: GuardFailure | null;
14:   reloadAt?: number;
15: }
```

## packages/simulation/src/__tests__/guard-bot/run.ts:89

git show origin/main:packages/simulation/src/__tests__/guard-bot/run.ts | sed -n '89,95p'

Committed blob SHA-256: `9dc444b00022e331d968aef745987cc0fe4694a55b34afc321c43d0fa42729d2`

```text
89:   const random = createSeededRandom(run.seed), execute = opts.execute ?? game.executeCharacterLifeCommand;
90:   const result: GuardResult = { commands: [], hashes: [], coverage: Object.fromEntries(
91:     [...commands.ALL_COMMAND_TYPES, 'MALFORMED'].map(type => [type, { tried: 0, accepted: 0 }])),
92:   weeksPlayed: 0, fallen: false, failure: null };
93:   if (opts.reloadAt !== undefined && (!Number.isSafeInteger(opts.reloadAt) || opts.reloadAt < 1))
94:     throw Error('reloadAt must be a positive step.');
95:   while (mustProbeFall || result.weeksPlayed < run.weeks) {
```

## packages/simulation/src/__tests__/guard-bot/run.ts:143

git show origin/main:packages/simulation/src/__tests__/guard-bot/run.ts | sed -n '143,164p'

Committed blob SHA-256: `9dc444b00022e331d968aef745987cc0fe4694a55b34afc321c43d0fa42729d2`

```text
143:     if (!('thrown' in outcome) && outcome.success) result.coverage[type].accepted++;
144:     if (!failure && !('thrown' in outcome) && outcome.success) state = outcome.next;
145:     result.hashes.push(properties.saveHash(state));
146:     if (failure) { result.failure = { ...failure, step }; break; }
147:     if (wasFallen && fallenRefusal) {
148:       result.fallen = true;
149:       break;
150:     }
151:     if (type === 'END_WEEK' && progressed) {
152:       result.weeksPlayed++;
153:       actions = 0;
154:       reportDrawn = false;
155:     } else if (before.city.phase === 'planning') actions++;
156:     if (type === 'NEXT_WEEK' && progressed) reportDrawn = false;
157:     mustProbeFall = state.city.society!.crisis.stage === 'fallen';
158:     if (mustProbeFall) result.fallen = true;
159:     if (step === opts.reloadAt) {
160:       if (state.city.phase !== 'planning') throw Error('reloadAt must end in Planning.');
161:       const decoded = deserializeCharacterLifeSave(properties.saveText(state));
162:       if (!decoded.success) throw Error('Guard reload failed: ' + decoded.error.code);
163:       state = decoded.state;
164:       result.reloadAt = step;
```

## packages/simulation/src/__tests__/guard-bot.test.ts:16

git show origin/main:packages/simulation/src/__tests__/guard-bot.test.ts | sed -n '16,36p'

Committed blob SHA-256: `6d2b7c6c0db412589fa29f83caba3a3e4f70eb97b6635c380729f0111613a503`

```text
16: interface RunRecord {
17:   run: GuardRun; role: string; milliseconds: number; steps: number; weeksPlayed: number; fallen: boolean;
18:   reloadAt?: number; failure: GuardResult['failure']; replay: ReplayFile | null;
19: }
20: const records: RunRecord[] = [];
21: const testTimes: { name: string; milliseconds: number }[] = [];
22: const coverage: Coverage = Object.fromEntries([...ALL_COMMAND_TYPES, 'MALFORMED'].map(type => [type, { tried: 0, accepted: 0 }]));
23: const reachTypes = ['ENACT_LAW', 'REPEAL_LAW', 'EXTEND_WALL', 'CLEAR', 'BUILD_DEEP_SHAFT',
24:   'PLACE_CRAFT_ORDER', 'CANCEL_CRAFT_ORDER', 'MOVE_TO_ROOM', 'SET_ROLE'];
25: type RefusalCount = { count: number; first: GuardRun & { step: number; message: string }; details?: Record<string, number> };
26: const refusals: Record<string, Record<string, RefusalCount>> =
27:   Object.fromEntries(reachTypes.map(type => [type, {}]));
28: const committed = import.meta.glob<ReplayFile>('./fixtures/guard-bot/*.json', { eager: true, import: 'default' });
29: // Four times each test's maximum in fixed-8/9/10, rounded up to ten seconds.
30: const FIXED_TIMEOUTS: Record<string, number> = {
31:   'fixed-1-normal': 20_000, 'fixed-1-easy': 20_000,
32:   'fixed-2-normal': 20_000, 'fixed-2-easy': 20_000,
33:   'determinism-1': 10_000,
34:   coverage: 10_000, 'committed-replays': 10_000,
35: };
36: const DEEP_TIMEOUT = 3_600_000; // Provisional until this task's first deep measurement.
```

## packages/simulation/src/__tests__/guard-bot.test.ts:53

git show origin/main:packages/simulation/src/__tests__/guard-bot.test.ts | sed -n '53,59p'

Committed blob SHA-256: `6d2b7c6c0db412589fa29f83caba3a3e4f70eb97b6635c380729f0111613a503`

```text
53: function record(run: GuardRun, result: GuardResult, role: string, milliseconds: number,
54:   reloadAt?: number, reference?: GuardResult) {
55:   const replay = result.failure ? toReplay(run, result, reference) : null;
56:   const row: RunRecord = { run, role, milliseconds, steps: result.commands.length,
57:     weeksPlayed: result.weeksPlayed, fallen: result.fallen, ...(reloadAt === undefined ? {} : { reloadAt }),
58:     failure: result.failure, replay };
59:   records.push(row);
```

## packages/simulation/src/__tests__/guard-bot.test.ts:137

git show origin/main:packages/simulation/src/__tests__/guard-bot.test.ts | sed -n '137,152p'

Committed blob SHA-256: `6d2b7c6c0db412589fa29f83caba3a3e4f70eb97b6635c380729f0111613a503`

```text
137:         }
138:       }
139:       const milliseconds = performance.now() - start;
140:       testTimes.push({ name: 'deep', milliseconds });
141:       const failures = records.filter(row => row.failure !== null);
142:       const failuresByProperty = Object.fromEntries(['P1', 'P2', 'P3', 'P4', 'P5', 'P6'].map(property =>
143:         [property, failures.filter(row => row.failure!.property === property).length]));
144:       const summary = { mode: 'deep', firstSeed: first, seedCount: count, weeks, runs: records.length,
145:         steps: records.reduce((sum, row) => sum + row.steps, 0), failuresByProperty, coverage, milliseconds,
146:         testTimes, replayFiles, records, refusals };
147:       if (output) writeFileSync(join(output, 'summary.json'), JSON.stringify(summary, null, 2) + '\n', 'utf8');
148:       emit('GUARD_DEEP_SUMMARY', summary);
149:       printCoverage();
150:       expect(records).toHaveLength(count * 2);
151:       expect(failures, 'See the complete GUARD_DEEP_SUMMARY above.').toEqual([]);
152:     }, DEEP_TIMEOUT);
```

## packages/simulation/src/__tests__/guard-bot.test.ts:205

git show origin/main:packages/simulation/src/__tests__/guard-bot.test.ts | sed -n '205,234p'

Committed blob SHA-256: `6d2b7c6c0db412589fa29f83caba3a3e4f70eb97b6635c380729f0111613a503`

```text
205:         expect(plain.result.failure, JSON.stringify(plain.row.replay)).toBeNull();
206:         expect(eligible.length, 'A nonfallen fixed run must offer a Planning checkpoint.').toBeGreaterThan(0);
207:         expect(checks.length).toBe(targets.size);
208:         for (const check of checks) {
209:           expect(check.failure).toBeNull();
210:           expect(check.difference).toBeNull();
211:         }
212:         expect(plain.result.fallen || plain.result.weeksPlayed === 12).toBe(true);
213:       });
214:     }, FIXED_TIMEOUTS[`fixed-${run.seed}-${run.difficulty}`]);
215:     for (const seed of [1]) it(`seed ${seed} normal has the same commands and step hashes in a second generated run`, () => {
216:       measure('determinism-' + seed, () => {
217:         const plain = cache.get(seed + '-normal');
218:         expect(plain, 'The baseline must run before the determinism check.').toBeDefined();
219:         if (!plain) throw Error('Missing fixed baseline.');
220:         const { result, row } = measuredRun({ seed, difficulty: 'normal', weeks: 12 }, 'determinism');
221:         const difference = plain.result.failure || result.failure ? null : compareRuns(plain.result, result);
222:         if (difference) record(row.run, { ...result, failure: difference }, 'determinism-comparison', 0, undefined, plain.result);
223:         expect(plain.result.failure, JSON.stringify(plain.row.replay)).toBeNull();
224:         expect(result.failure, JSON.stringify(row.replay)).toBeNull();
225:         expect(difference).toBeNull();
226:       });
227:     }, FIXED_TIMEOUTS[`determinism-${seed}`]);
228:     it('tries all 48 command types across the four fixed baselines', () => {
229:       measure('coverage', () => {
230:         expect(cache.size).toBe(4);
231:         expect(Object.keys(coverage).sort()).toEqual([...ALL_COMMAND_TYPES, 'MALFORMED'].sort());
232:         for (const type of ALL_COMMAND_TYPES) expect(coverage[type].tried, type).toBeGreaterThanOrEqual(1);
233:       });
234:     }, FIXED_TIMEOUTS.coverage);
```

## packages/simulation/src/__tests__/catalog-golden.test.ts:7

git show origin/main:packages/simulation/src/__tests__/catalog-golden.test.ts | sed -n '7,31p'

Committed blob SHA-256: `074d9f44a54b5ada1953736a7e945c58da05931e755ae2f4d97f4a32be0dc592`

```text
7: it.each(CATALOG_SEEDS)('keeps seed %i byte-identical through 60 weeks of catalog commands', seed => {
8:   const actual = runCatalogScenario(seed);
9:   expect(actual).toEqual(golden.find(entry => entry.seed === seed));
10:   expect(actual.crimeEvents).toBeGreaterThan(0);
11:   expect(actual.crisisReports).toBe(60);
12:   expect(actual.outsideReports).toBe(60);
13: }, 20_000);
14: 
15: it('detects one extra milli of Hospital upkeep in a cloned catalog', async () => {
16:   vi.resetModules();
17:   vi.doMock('../../../core/src/trial/catalog.js', async importOriginal => {
18:     const original = await importOriginal<typeof import('@haven/core')>();
19:     const buildings = structuredClone(original.TRIAL_BUILDINGS);
20:     buildings.hospital.upkeepMilli += 1;
21:     return { ...original, TRIAL_BUILDINGS: buildings, trialBuilding: (id: string) => Object.hasOwn(buildings, id) ? buildings[id] : undefined };
22:   });
23:   try {
24:     const { runCatalogScenario: mutated } = await import('./fixtures/make-catalog-golden.js');
25:     const actual = mutated(CATALOG_SEEDS[0]);
26:     expect(actual.session).not.toBe(golden[0].session);
27:   } finally {
28:     vi.doUnmock('../../../core/src/trial/catalog.js');
29:     vi.resetModules();
30:   }
31: }, 20_000);
```

## packages/ui/src/report-letters.ts:284

git show origin/main:packages/ui/src/report-letters.ts | sed -n '284,320p'

Committed blob SHA-256: `cdc924eea572e1475c0a9192974414cad0d7127f37334e26959b3f1bf724838c`

```text
284: export function interactionReportGroups(report: Readonly<Pick<TileTrialReport, 'interactions'> & { week?: number }>, npcs: readonly WeekReportNpcContext[]) {
285:   const names = new Map(npcs.map(({ character }) => [character.id, character.name]));
286:   const contexts = new Map(npcs.map(npc => [npc.character.id, npc]));
287:   const groups = new Map<string, { npcId: string; name: string; lines: string[] }>();
288:   const add = (npcId: string, line: string) => {
289:     let group = groups.get(npcId);
290:     if (!group) { group = { npcId, name: names.get(npcId) ?? 'Unknown NPC', lines: [] }; groups.set(npcId, group); }
291:     group.lines.push(line);
292:   };
293:   for (const row of report.interactions?.actions ?? []) if (row.action !== 'training') add(row.npcId, INTERACTION_LABELS[row.action] + ' · ' + INTERACTION_OUTCOMES[row.outcome]);
294:   for (const id of report.interactions?.requests ?? []) add(id, 'Request made');
295:   for (const id of report.interactions?.expired ?? []) add(id, 'Request expired');
296:   for (const id of report.interactions?.unasked ?? []) add(id, 'Wanted you; did not ask.');
297:   const bondLines = { friend: 'now Friend.', closeFriend: 'now Close friend.', rival: 'now Rival.', lovers: 'now Lover.', loversEnded: 'no longer Lover.' };
298:   for (const row of report.interactions?.bonds ?? []) {
299:     add(row.a, (names.get(row.b) ?? 'Unknown NPC') + ' — ' + bondLines[row.kind]);
300:     add(row.b, (names.get(row.a) ?? 'Unknown NPC') + ' — ' + bondLines[row.kind]);
301:   }
302:   for (const row of report.interactions?.arcs ?? []) {
303:     const status = contexts.get(row.npcId)?.household?.status;
304:     if (!status) { add(row.npcId, 'Bond arc — now stage ' + row.stage + '.'); continue; }
305:     const template = NPC_BONDS.arcs.templates[status];
306:     const stage = row.stage === 0 ? 'Not started' : template.stages[row.stage - 1];
307:     add(row.npcId, template.name + ' — now ' + (stage.includes('|') ? stage.split('|')[row.road === 'dark' ? 1 : 0] : stage) + '.');
308:   }
309:   for (const id of report.interactions?.secrets ?? []) {
310:     const secret = contexts.get(id)?.secret;
311:     add(id, secret ? NPC_BONDS.secrets.reveal[secret.id] : 'Secret revealed.');
312:   }
313:   const intentLines = { rest: 'Rested', hobby: 'Pursued a hobby', seekPlayer: 'Wanted you', socialise: 'Socialised', seekNpcPartner: 'Sought her NPC partner', seekMan: 'Sought a man in the city' };
314:   for (const npc of npcs) {
315:     const intent = npc.intent;
316:     if (!intent || report.week === undefined || intent.week !== report.week + 1) continue;
317:     const hobby = intent.id === 'hobby' && intent.hobby ? ' — ' + NPC_HOBBIES[intent.hobby].name : '';
318:     add(npc.character.id, intentLines[intent.id] + hobby + ': ' + intent.factors.join(', ') + '.');
319:   }
320:   return [...groups.keys()].sort().map(id => groups.get(id)!);
```

## tests/e2e/character-life-navigation.helpers.ts:647

git show origin/main:tests/e2e/character-life-navigation.helpers.ts | sed -n '647,653p'

Committed blob SHA-256: `921615b6abd6b37223fedb42bc1d2696ef1e7b374271dd94d45c84131a0ad3b7`

```text
647:       graceActive: needsParts[8] === 'active',
648:       training: [],
649:     };
650:   }
651:   const { society, luxuryImportedMilli, trainingGoldMilli, ...baseReport } = expected;
652:   expect(actual).toEqual(baseReport);
653:   if (society) {
```

## tests/e2e/first-download.spec.ts:7

git show origin/main:tests/e2e/first-download.spec.ts | sed -n '7,8p'

Committed blob SHA-256: `02e299540055d98486c85c5e19ce35e02717d915743f676e2e5049490ceae8b3`

```text
7: // R-033: the 250 KB budget counts the first download (owner: "Lần tải đầu").
8: const BUDGET = 250_000;
```

## tests/e2e/first-download.spec.ts:49

git show origin/main:tests/e2e/first-download.spec.ts | sed -n '49,49p'

Committed blob SHA-256: `02e299540055d98486c85c5e19ce35e02717d915743f676e2e5049490ceae8b3`

```text
49: test('the first download is under 250,000 B gzip', async () => {
```

## packages/core/src/world/npc-life.ts:28

git show origin/main:packages/core/src/world/npc-life.ts | sed -n '28,32p'

Committed blob SHA-256: `a49aff7dc87f7275b98289e88d91518e36fd1eb554c4569c7ae4638c8f50b8db`

```text
28: export function npcLifeRandom(seed: number, salt: string): () => number {
29:   let hash = 2166136261;
30:   for (let i = 0; i < salt.length; i++) hash = Math.imul(hash ^ salt.charCodeAt(i), 16777619) >>> 0;
31:   return createSeededRandom((seed ^ hash ^ 0x4e504c31) >>> 0);
32: }
```

## packages/core/src/world/random.ts:1

git show origin/main:packages/core/src/world/random.ts | sed -n '1,10p'

Committed blob SHA-256: `f3856aef21ec12d6f0a2ab7f56822494031e59a3229307dde96d284820a34370`

```text
1: // Mulberry32, outside-gen-01. The caller supplies a validated uint32 seed.
2: export function createSeededRandom(seed: number): () => number {
3:   let state = seed;
4:   return () => {
5:     state = (state + 0x6d2b79f5) | 0;
6:     let word = Math.imul(state ^ (state >>> 15), state | 1);
7:     word ^= word + Math.imul(word ^ (word >>> 7), word | 61);
8:     return ((word ^ (word >>> 14)) >>> 0) / 4294967296;
9:   };
10: }
```

## packages/simulation/src/npc-bonds-week.ts:19

git show origin/main:packages/simulation/src/npc-bonds-week.ts | sed -n '19,29p'

Committed blob SHA-256: `1962957301dda239ede741f4b16d55363e1dd2f26cdaabf335af5c1f51586d56`

```text
19: export function runIntentStep(session: CharacterLifeSessionState, input: { week: number; seed: number }): { requests: string[]; unasked: string[] } {
20:   const candidates: { npc: WorldNpc; score: number }[] = [];
21:   for (const npc of [...session.npcs].sort(byId)) {
22:     const scores = intentScores(session, npc);
23:     const highest = Math.max(...scores.map(row => row.score));
24:     const tied = scores.filter(row => row.score === highest);
25:     const chosen = !npc.life.working ? scores.find(row => row.id === 'rest')! : tied.length === 1 ? tied[0]
26:       : tied[Math.floor(npcLifeRandom(input.seed, `intent:${input.week}:${npc.character.id}`)() * tied.length)];
27:     const venueHobby = npc.life.hobbies.find(hobby => session.city.tiles.some(({ building }) => building !== null &&
28:       building.enabled && NPC_BONDS.venues[building.typeId] === hobby && building.workers === buildingWorkerCap(building.typeId, building.level)));
29:     const hobby = chosen.id === 'hobby' ? venueHobby ?? npc.life.hobbies[input.week % npc.life.hobbies.length] : null;
```

## packages/simulation/src/npc-bonds-week.ts:80

git show origin/main:packages/simulation/src/npc-bonds-week.ts | sed -n '80,85p'

Committed blob SHA-256: `1962957301dda239ede741f4b16d55363e1dd2f26cdaabf335af5c1f51586d56`

```text
80:     const a = ordered[i], b = ordered[j];
81:     if (!before.has(pairKey(a.character.id, b.character.id)) && met(a, b, input.week)) pairs.push([a.character.id, b.character.id]);
82:   }
83:   const random = npcLifeRandom(input.seed, `bond-meet:${input.week}`);
84:   for (let i = pairs.length - 1; i > 0; i--) {
85:     const j = Math.floor(random() * (i + 1));
```

## packages/simulation/src/npc-bonds-week.ts:110

git show origin/main:packages/simulation/src/npc-bonds-week.ts | sed -n '110,115p'

Committed blob SHA-256: `1962957301dda239ede741f4b16d55363e1dd2f26cdaabf335af5c1f51586d56`

```text
110:   for (const bond of canonical) {
111:     if (bond.lovers || bond.closeness < rules.lovers.closenessMin || paired.has(bond.a) || paired.has(bond.b) ||
112:       npcs.get(bond.a)!.interaction.weeksNeglected < rules.lovers.neglectMin || npcs.get(bond.b)!.interaction.weeksNeglected < rules.lovers.neglectMin) continue;
113:     if (npcLifeRandom(input.seed, `lovers:${input.week}:${bond.a}:${bond.b}`)() < rules.lovers.chancePercent / 100) {
114:       bond.lovers = true;
115:       paired.add(bond.a); paired.add(bond.b);
```

## packages/simulation/src/npc-arcs-week.ts:39

git show origin/main:packages/simulation/src/npc-arcs-week.ts | sed -n '39,49p'

Committed blob SHA-256: `96d378adb72c1ebbf1aedadf02ec3a24698a4bdc84acbad7675f447c122f6c93`

```text
39:     const secret = npc.secret;
40:     if (!secret || secret.revealed || secret.answer !== null) continue;
41:     const age = input.week - secret.sinceWeek;
42:     if (age < rules.revealWeeks) {
43:       if (age < rules.skill.fromWeek || npc.character.relationshipToPlayer.trust < rules.skill.trustMin) continue;
44:       const chance = session.player.character.skills.negotiation / rules.skill.divisor;
45:       if (chance <= 0 || npcLifeRandom(input.seed, `secret-reveal:${input.week}:${npc.character.id}`)() * 100 >= chance) continue;
46:     }
47:     secret.revealed = true;
48:     revealed.push(npc.character.id);
49:   }
```

## docs/INTERNAL_PROGRESS_TRACKER.md:105

git show origin/main:docs/INTERNAL_PROGRESS_TRACKER.md | sed -n '105,126p'

Committed blob SHA-256: `1069f48cea76421a825128210c96152eb58b6a238990eec2ad70591597fed593`

```text
105: - **Evidence.** [`docs/verification/p7d-d4-pr135/`](https://github.com/tanntran2000/Build-Settlement/tree/db9e776c08c2c661a20a668a9f4bf4b7d0c4c551/docs/verification/p7d-d4-pr135) on branch `docs/p7-npc-design`, at `db9e776` (169 files, `SHA256SUMS.txt`; one stopped 322 KB Tester log at `d54da92` kept local, hash listed in `builder/LOCAL-ONLY-ARTIFACTS.txt`).
106: - **Owner instructions** (verbatim; full table of 11 in `owner-approval-record.md`): "Giao Step 0 D4 đi"; "Dùng git show + git grep, làm tiếp (Recommended)"; "Duyệt cả 5 theo A (Recommended)"; "Sửa setup 3 test, làm tiếp (Recommended)"; "Nô lệ mua thật từ Chợ nô lệ (Recommended)"; "Đổi npcId null → 'a', làm tiếp (Recommended)"; "Fix it + add 1 test, C33 (Recommended)"; "Buy 2 at Slave Market (Recommended)"; "Give V035 a 20 s limit, C34 (Recommended)"; merge confirmed by the owner: "đã merg và xanh".
107: - **Disclosed.** Claude Tester's first gate 6 at `85b049f` failed once: V035 timed out at 5,372 ms against vitest's 5,000 ms default under full-suite load (1,003 ms alone); it went to the owner (Correction 34), and V035 now has an explicit 20 s limit. Astra P3 left open for a later cleanup: `SoloWeekReport.svelte` types its prop as full NPC records while it can now receive name-only departed entries (safe today); the focus test does not measure the outer focus outline. First-download headroom is 1,183 B. Repo is private on the free plan, so branch protection is not enforced; CI and up-to-date were checked by hand.
108: 
109: ## P7-D D3 (NPC bond arcs, lord road trait, hidden truths) — PR #134 G6 (2026-12-14 UTC)
110: 
111: **G6 PASS (Claude, Orchestrator/Tester).** `main` CI is green at the merge `f38a75e`. D3 adds weekly bond arcs, the lord road trait, and hidden truths that can be revealed and answered; the answer counter and the Light bystander gate now read their own copies, so no answer can write into a shared record. Unit tests rise to 4,054; smoke stays at 506. End Week with 100 NPCs on a quiet machine: median 45.04 / 47.39 ms (budget 50 ms). Next: P7-D D4 (UI) Step 0.
112: 
113: - **Merge.** PR #134 (`feat/p7d-d3-arcs-secrets`, three commits) was merged under G5 at 2026-12-14T08:56:14Z (GitHub account `tanntran2000`).
114:   - Merge commit: `f38a75ec7919ad41f7e4a8f1ee72dfe904dc123c` (parents `5e9c776`, `79fca36`).
115:   - Accepted head: `79fca36ea2cfe7266427bc8f782d59cbc6be96c9`. Base: `5e9c776` (D2 #132 merged). 15 files, +875/−15.
116: - **Trees.** The merge tree `2bc2d4834c56fd369a5402456f89d902ffe454fd` is identical to the accepted head tree `2bc2d4834c56fd369a5402456f89d902ffe454fd`. Claude checked this locally.
117: - **Main CI.** Quality Gate run [49248974453](https://github.com/tanntran2000/Build-Settlement/actions/runs/49248974453), job 151513931118 (push, at the merge SHA), SUCCESS at 2026-12-14T09:28:40Z: 197/197 unit test files (4,054 tests), 506/506 Chromium smoke (28.1 min).
118: - **Pre-merge:**
119:   - Builder (Codex gpt-6.1-sol xhigh, thread `mcp:98133222`): Step 0 HOLD → Correction 23; RED HOLD → Correction 24; GREEN HOLDs 1–3 → Corrections 25–27; Astra fix → Correction 28 (`e0b4fcc`); gates 1–7 exit 0, smoke 506/506 at `79fca36`.
120:   - Astra 6.2 high: round 1 FAIL at `fa660ca` (P1 ×2: within-NPC shared records; thread `mcp:029f0317`) → Correction 28; round 2 PASS at `79fca36` (thread `mcp:eb7a5f99`): no open P1/P2.
121:   - Claude Tester at `79fca36`: gates 1–7 exit 0 (154 architecture, 4,054 unit); `CI=1` smoke 506/506 (49.8 min), no re-run. PR CI quality-gate run 49226731365 success at the same head.
122: - **Evidence.** [`docs/verification/p7d-d3-pr134/`](https://github.com/tanntran2000/Build-Settlement/tree/6beebb925f3d65e15d9f64bacd0665dfdecfda5f/docs/verification/p7d-d3-pr134) on branch `docs/p7-npc-design`, at `6beebb9` (128 files, `SHA256SUMS.txt`; one stopped 301 KB Tester log at `fa660ca` kept local, hash listed in `builder/LOCAL-ONLY-ARTIFACTS.txt`).
123: - **Owner instructions** (verbatim; full table of 9 in `owner-approval-record.md`): "Giao Step 0 D3 đi"; "Duyệt cả 6 theo A (Recommended)"; "Sửa 3 test, làm tiếp (Recommended)"; "Đưa bước lộ bí mật vào D3.1 (Recommended)"; "Sửa setup A014, làm tiếp (Recommended)"; "Thêm file, sửa C033 (Recommended)"; "Sửa cả 2 P1 (Recommended)".
124: - **Disclosed.** Step 0 missed the A014 room fixture, the C033 whole-report oracle and the consent test; each became a HOLD to the owner (Corrections 26–27). Two tick runs on a loaded machine (another desktop app, the Astra thread) gave 59–63 ms and are kept as context; the quiet run met the budget, but headroom is about 3 ms. Astra P3 (two extra roster sorts in `npc-arcs-week.ts`) and the R-038 legacy clone sites are left for the later performance pass, per the owner's standing rule. Repo is private on the free plan, so branch protection is not enforced; CI and up-to-date were checked by hand.
125: 
126: ## P7-D D2 (NPC weekly intents and bonds) — PR #132 G6 (2026-12-14 UTC)
```

## docs/INTERNAL_PROGRESS_TRACKER.md:418

git show origin/main:docs/INTERNAL_PROGRESS_TRACKER.md | sed -n '418,425p'

Committed blob SHA-256: `1069f48cea76421a825128210c96152eb58b6a238990eec2ad70591597fed593`

```text
418:   - Accepted head: `afcfa575c063930f110f1a918e04097bd1d7745d`. Base: `e2f4b78` (DEPS-02 #115 merged).
419: - **Trees.** The merge tree `8a220bcbfdd2a088d12e9ea483dc1fcb6f7454af` is identical to the accepted head tree `8a220bcbfdd2a088d12e9ea483dc1fcb6f7454af`. Claude checked this locally.
420: - **Main CI.** Quality Gate run [47274575524](https://github.com/tanntran2000/Build-Settlement/actions/runs/47274575524), job 144845107478 (push, at the merge SHA), SUCCESS at 2026-12-04T05:56:11Z: npm audit pass (attempt 1/3), 3,716/3,716 unit tests (178 files), 469/469 Chromium smoke (22.1 min).
421: - **Pre-merge, at `afcfa57`:**
422:   - Claude Tester: gates 1–7 exit 0 (154 architecture, 3,716 unit), full smoke 469/469 with `CI=1` (2026-12-04T04:12:56Z–04:55:35Z, 42.5 min, quiet mean CPU 3.6 %); 0 host power events.
423:   - Predeclared perf rule D7 met (base vs head, 100 NPCs, interleaved pairs): median Normal 44.39 → 29.11 ms, Easy 44.35 → 29.07 ms; result hashes equal for base and head.
424:   - Bundle JS+CSS gzip 205,723 → 205,794 B (+71 B, within the 1,024 B budget).
425:   - PR CI: quality-gate run 47270264621 SUCCESS; claude-review run 47270264612 pass.
```
