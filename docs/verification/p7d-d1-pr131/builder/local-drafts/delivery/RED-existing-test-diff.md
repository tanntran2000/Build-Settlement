# Existing test edits at D1 RED

Exact tracked diff against c0061fe55cccb49171a696103fa358d15d30fe69. New files are listed and hashed in RED-REPORT.md.

```diff
diff --git a/packages/core/src/character/__tests__/validate.test.ts b/packages/core/src/character/__tests__/validate.test.ts
index 8151b960..47e70135 100644
--- a/packages/core/src/character/__tests__/validate.test.ts
+++ b/packages/core/src/character/__tests__/validate.test.ts
@@ -23,7 +23,7 @@ const player = () => {
   profile.traits = { ...profile.traits, intimacyKnowledge: 40 };
   profile.appearance = { ...profile.appearance, presentation: 'androgynous', measurements: { chestCm: 86, waistCm: 68, hipsCm: 92, disclosure: 'known' } };
   profile.private = { intimateHistory: { value: 'some', disclosure: 'known' } };
-  return { character: playerCharacter(), profile, purse: { moneyMilli: 0, levyPercent: 0, donatedThisWeekMilli: 0, robbery: null }, needs: { lust: 0, arousal: 0, graceEndsWeek: 9, trainingSkill: null }, actions: { week: 1, entries: [], pending: null } };
+  return { character: playerCharacter(), profile, purse: { moneyMilli: 0, levyPercent: 0, donatedThisWeekMilli: 0, robbery: null }, needs: { lust: 0, arousal: 0, graceEndsWeek: 9, trainingSkill: null }, actions: { week: 1, entries: [], pending: null }, road: { light: 0, dark: 0, trait: null } };
 };
 const lifeSession = () => { const r = createNpcWorldSession(0); if (!r.success) throw Error(r.error.message); return withNpcs({ ...r.value, player: player(), profiles: [] as CharacterProfile[] }, NPC_TEST_KEYS); };
 const character = (age = 27) => ({ ...npcSession().npcs[0].character, age });
@@ -213,7 +213,7 @@ describe('live Character Life validation', () => {
     });
 
     const accessorTargets: [string, (s: Mutable) => [Mutable, string]][] = [
-      ...['city', 'outside', 'npcs', 'player', 'profiles'].map(key =>
+      ...['city', 'outside', 'npcs', 'bonds', 'player', 'profiles'].map(key =>
         [key, (s: Mutable): [Mutable, string] => [s, key]] as [string, (s: Mutable) => [Mutable, string]]),
       ['city tiles', s => [s.city, 'tiles']],
       ['NPC array entry', s => [s.npcs, '0']],
diff --git a/packages/core/src/interaction/__tests__/npc-interaction-data.test.ts b/packages/core/src/interaction/__tests__/npc-interaction-data.test.ts
index 09dacdaf..8c5e2db1 100644
--- a/packages/core/src/interaction/__tests__/npc-interaction-data.test.ts
+++ b/packages/core/src/interaction/__tests__/npc-interaction-data.test.ts
@@ -31,7 +31,7 @@ const EXPECTED = {
   },
   history: HISTORY,
 };
-const EMPTY_INTERACTION = { weeksNeglected: 0, consentLocked: false, forcedThisTerm: 0, orderedRest: false, lastActionWeek: {} };
+const EMPTY_INTERACTION = { weeksNeglected: 0, consentLocked: false, forcedThisTerm: 0, orderedRest: false, lastActionWeek: {}, lastRefusedWeek: null };
 
 function required<T>(name: string): T {
   const value: unknown = Reflect.get(core, name);
@@ -146,14 +146,14 @@ it('mutation probe catches a wrong diagnostic path and a changed shipped numeric
   expect(actual).toStrictEqual(EXPECTED);
 });
 
-it('new game appends a week-one Player log and generated NPC interaction last', () => {
+it('new game appends the Player road and generated NPC intent arc and secret', () => {
   const made = core.createCharacterLifeSession(42, { ...core.DEFAULT_PLAYER_DRAFT, currentName: 'Synthetic Keeper' });
   expect(made.success).toBe(true); if (!made.success) throw Error(made.error.message);
-  expect(Object.keys(made.value.player)).toStrictEqual(['character', 'profile', 'purse', 'needs', 'actions']);
+  expect(Object.keys(made.value.player)).toStrictEqual(['character', 'profile', 'purse', 'needs', 'actions', 'road']);
   expect(Reflect.get(made.value.player, 'actions')).toStrictEqual({ week: 1, entries: [], pending: null });
   for (const source of ['guild', 'auction-house', 'slave-market'] as const) {
     const first = core.generateNpc(42, 1, source, 0).npc, second = core.generateNpc(42, 1, source, 0).npc;
-    expect(Object.keys(first)).toStrictEqual(['character', 'traits', 'postTileId', 'life', 'household', 'interaction']);
+    expect(Object.keys(first)).toStrictEqual(['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret']);
     expect(Reflect.get(first, 'interaction')).toStrictEqual(EMPTY_INTERACTION);
     const interaction = Reflect.get(first, 'interaction') as { weeksNeglected: number; lastActionWeek: Data };
     interaction.weeksNeglected = 1; interaction.lastActionWeek.talk = 1;
diff --git a/packages/core/src/mansion/__tests__/shape.test.ts b/packages/core/src/mansion/__tests__/shape.test.ts
index 7b0d0882..304adf11 100644
--- a/packages/core/src/mansion/__tests__/shape.test.ts
+++ b/packages/core/src/mansion/__tests__/shape.test.ts
@@ -11,7 +11,7 @@ function newGame() {
 
 it('starts v16 with two empty rooms and eight weeks of grace', () => {
   const state = newGame();
-  expect(state.city.society!.rulesetId).toBe('tile-society-16');
+  expect(state.city.society!.rulesetId).toBe('tile-society-17');
   expect(state.city.society!.mansion).toEqual({
     rooms: [
       { id: 'room-1', typeId: 'master-suite', level: 1, furniture: [] },
@@ -24,7 +24,7 @@ it('starts v16 with two empty rooms and eight weeks of grace', () => {
 
 function bedroom() {
   const state = withNpcs(newGame(), NPC_TEST_KEYS);
-  expect(state.city.society!.rulesetId).toBe('tile-society-16');
+  expect(state.city.society!.rulesetId).toBe('tile-society-17');
   const room: core.MansionRoom = { id: 'room-3', typeId: 'bedroom', level: 1, furniture: ['single-bed', 'single-bed', 'single-bed', 'bookshelf', 'armchair'] };
   state.city.society!.mansion.rooms.push(room);
   state.city.society!.mansion.nextRoomSeq = 4;
@@ -62,7 +62,7 @@ it.each(['hall-with-room', 'estate-without-room', 'unknown-room', 'too-many-resi
 
 it('rejects five Concubines in a valid Maids’ Quarters placement', () => {
   const state = newGame();
-  expect(state.city.society!.rulesetId).toBe('tile-society-16');
+  expect(state.city.society!.rulesetId).toBe('tile-society-17');
   const history = Array.from({ length: 5 }, (_, i) => ({ week: i + 1, source: 'guild' as const, slot: 0 as const }));
   state.city.world.week = 9;
   const populated = withNpcs(state, history);
diff --git a/packages/core/src/trial/__tests__/crime.test.ts b/packages/core/src/trial/__tests__/crime.test.ts
index f1edbdc2..d2f8470b 100644
--- a/packages/core/src/trial/__tests__/crime.test.ts
+++ b/packages/core/src/trial/__tests__/crime.test.ts
@@ -4,7 +4,7 @@ it.each([[0,5],[50,30],[100,55]])('chance %s', (n,e)=>expect(crimeChancePercent(
 it.each([[33,'minor'],[34,'serious'],[66,'serious'],[67,'severe']] as const)('severity %s',(n,e)=>expect(crimeSeverity(n)).toBe(e));
 it.each([[0,-10],[50,0],[54,0],[55,1],[100,10]])('standing term %s',(n,e)=>expect(standingAuthorityTerm(n)).toBe(e));
 it('replays seeded streams',()=>{const draws=(seed:number)=>{const r=crimeRandom(seed,1);return Array.from({length:20},()=>r());};expect(draws(1)).toEqual(draws(1));expect(draws(1)).not.toEqual(draws(2));});
-it('starts v6 with neutral standing and no fall cause',()=>{const s=createSocietyState().society!;expect([s.rulesetId,s.standing,s.crisis.fallCause]).toEqual(['tile-society-16',50,null]);});
+it('starts v6 with neutral standing and no fall cause',()=>{const s=createSocietyState().society!;expect([s.rulesetId,s.standing,s.crisis.fallCause]).toEqual(['tile-society-17',50,null]);});
 it('uses the validated session seed',()=>{const s=createWorldSession(20261028);expect(s.success).toBe(true);if(s.success)expect(s.value.city.world.worldMetadata.worldSeed).toBe(20261028);});
 it.each([101,1.5,-1,NaN,Infinity])('refuses standing %s',standing=>{const s=createSocietyState().society!;Object.assign(s,{standing});expect(isSocietyState(s)).toBe(false);});
 it.each([['none','rebellion'],['fallen',null],['fallen','other']] as const)('refuses inconsistent fall %s %s',(stage,fallCause)=>{const s=createSocietyState().society!;Object.assign(s.crisis,{stage,fallCause});expect(isSocietyState(s)).toBe(false);});
diff --git a/packages/core/src/trial/__tests__/crisis.test.ts b/packages/core/src/trial/__tests__/crisis.test.ts
index 7f70be31..c40f6f82 100644
--- a/packages/core/src/trial/__tests__/crisis.test.ts
+++ b/packages/core/src/trial/__tests__/crisis.test.ts
@@ -3,7 +3,7 @@ import { cardId, isPendingCard, crisisOptions, createSocietyState, isSocietyStat
 
 it('starts v4 calm with no card', () => {
  const s=createSocietyState().society!;
- expect(s.rulesetId).toBe('tile-society-16');
+ expect(s.rulesetId).toBe('tile-society-17');
  expect(s.crisis).toEqual({fallCause:null,stage:'none',weeksInStage:0,hungerStreak:0,calmStreak:0,promise:null,lastChoice:null});
  expect(s.pendingCard).toBeNull();
 });
diff --git a/packages/core/src/trial/__tests__/items.test.ts b/packages/core/src/trial/__tests__/items.test.ts
index 80a1bb2c..dadb56fd 100644
--- a/packages/core/src/trial/__tests__/items.test.ts
+++ b/packages/core/src/trial/__tests__/items.test.ts
@@ -6,7 +6,7 @@ import * as api from '../items.js';
 import { crimeRandom } from '../crime.js';
 const base={management:50,technical:50,medical:50,combat:50,negotiation:50};
 it('starts society v9 with a deterministic 4/2/2 market and an empty inventory',()=>{
- expect(createSocietyState().society!.rulesetId).toBe('tile-society-16');
+ expect(createSocietyState().society!.rulesetId).toBe('tile-society-17');
  const s=api.createItemsState(42);expect(s).toEqual(api.createItemsState(42));expect(s.inventory).toEqual([]);expect(api.isItemsState(s,['player'])).toBe(true);
  for(const [r,n] of Object.entries({common:4,rare:2,epic:2}))expect(s.market.filter(o=>api.ITEM_CATALOG[o.defId].rarity===r)).toHaveLength(n);
 });
diff --git a/packages/core/src/trial/__tests__/law.test.ts b/packages/core/src/trial/__tests__/law.test.ts
index c4b0bd6f..c5622a1c 100644
--- a/packages/core/src/trial/__tests__/law.test.ts
+++ b/packages/core/src/trial/__tests__/law.test.ts
@@ -9,7 +9,7 @@ const staffed = () => {
 };
 it('initializes v6 laws and refuses v5', () => {
   const society = createSocietyState().society!;
-  expect(society.rulesetId).toBe('tile-society-16');
+  expect(society.rulesetId).toBe('tile-society-17');
   expect(society.laws).toEqual({ active: [], votedWeek: null, repealedUntil: {}, promise: null });
   expect(isSocietyState({ ...society, rulesetId: 'tile-society-05' })).toBe(false);
 });
diff --git a/packages/core/src/trial/__tests__/order.test.ts b/packages/core/src/trial/__tests__/order.test.ts
index 610ec10b..d29eee37 100644
--- a/packages/core/src/trial/__tests__/order.test.ts
+++ b/packages/core/src/trial/__tests__/order.test.ts
@@ -30,7 +30,7 @@ it.each([[30, 50, 5, 35], [30, 27, 5, 27], [50, 0, 3, 47], [30, 30, 5, 30]])('dr
 it.each([[0,'Low'],[33,'Low'],[34,'Fair'],[66,'Fair'],[67,'High'],[100,'High']])('bands %s as %s', (v,e) => expect(orderBand(Number(v))).toBe(e));
 it('creates isolated v3 order and three research topics', () => {
  const s = createSocietyState();
- expect(s.society!.rulesetId).toBe('tile-society-16');
+ expect(s.society!.rulesetId).toBe('tile-society-17');
  expect(s.society!.order).toEqual({ security: 30, crime: 10, authority: 50 });
  expect(RESEARCH_TOPICS).toEqual(['deep-mining','watch-patrols','barracks-drill']);
  expect(s.society!.research.progressMilli).toEqual({'deep-mining':0,'watch-patrols':0,'barracks-drill':0});
diff --git a/packages/core/src/trial/__tests__/outside.test.ts b/packages/core/src/trial/__tests__/outside.test.ts
index 02f869a5..597c3ace 100644
--- a/packages/core/src/trial/__tests__/outside.test.ts
+++ b/packages/core/src/trial/__tests__/outside.test.ts
@@ -18,7 +18,7 @@ it('creates isolated society v3 outside state, full deposits and zero stocks', (
  const city=createSocietyState(), s=city.society!;
  expect(city.tiles).toHaveLength(75);
  expect(city.tiles.slice(0,30).map(t=>t.id)).toEqual(OUTSIDE_PLOTS.map(p=>p.id));
- expect(s.rulesetId).toBe('tile-society-16');
+ expect(s.rulesetId).toBe('tile-society-17');
  expect(s.stocksMilli).toEqual({stone:0,wool:0,cloth:0,herbs:0});
  expect(s.research).toEqual({topic:null,progressMilli:{'deep-mining':0,'watch-patrols':0,'barracks-drill':0},paid:[],completed:[]});
  for(const p of OUTSIDE_PLOTS) {
diff --git a/packages/core/src/trial/__tests__/society-p7b.test.ts b/packages/core/src/trial/__tests__/society-p7b.test.ts
index 1f7d5455..848eb27d 100644
--- a/packages/core/src/trial/__tests__/society-p7b.test.ts
+++ b/packages/core/src/trial/__tests__/society-p7b.test.ts
@@ -89,7 +89,7 @@ it.each([10, 11])('uses the v16 ruleset and refuses the v%i checkpoint unchanged
   const encoded = serializeCharacterLifeSave(fresh.value);
   if (!encoded.success) throw Error(encoded.error.message);
   const envelope = JSON.parse(encoded.text);
-  expect([envelope.cityRulesetId, envelope.state.city.society.rulesetId]).toStrictEqual(['tile-society-16', 'tile-society-16']);
+  expect([envelope.cityRulesetId, envelope.state.city.society.rulesetId]).toStrictEqual(['tile-society-17', 'tile-society-17']);
   const source = readFileSync(oldSave(version), 'utf8');
   expect(deserializeCharacterLifeSave(source)).toStrictEqual({
     success: false, error: { code: 'INCOMPATIBLE_SAVE', message: 'This checkpoint is from an older version of Haven and can no longer be played. Start a New Game.' },
diff --git a/packages/core/src/trial/__tests__/society.test.ts b/packages/core/src/trial/__tests__/society.test.ts
index 13b751dc..bbc210cf 100644
--- a/packages/core/src/trial/__tests__/society.test.ts
+++ b/packages/core/src/trial/__tests__/society.test.ts
@@ -5,7 +5,7 @@ import { createSocietyState,isSocietyState,SOCIETY_TRIAL,societyPopulation } fro
 it('creates the spec section 3 new game', () => {
   const s = createSocietyState();
   expect(s.society).toEqual({
-    rulesetId: 'tile-society-16', difficulty: 'normal', standing:50,
+    rulesetId: 'tile-society-17', difficulty: 'normal', standing:50,
     acquisition: { week: 0, stock: [], lots: [], departures: [] },
     mansion: {"rooms":[{"id":"room-1","typeId":"master-suite","level":1,"furniture":[]},{"id":"room-2","typeId":"throne-room","level":1,"furniture":[]}],"nextRoomSeq":3},
     items: {
diff --git a/packages/core/src/world/__tests__/npc-generator.test.ts b/packages/core/src/world/__tests__/npc-generator.test.ts
index 172fa957..5ad06904 100644
--- a/packages/core/src/world/__tests__/npc-generator.test.ts
+++ b/packages/core/src/world/__tests__/npc-generator.test.ts
@@ -57,8 +57,8 @@ describe('seeded NPC generation', () => {
     const generated = generator()(seed, week, source, slot);
     expect([generated.npc.character.id, generated.npc.character.name, generated.npc.character.age, generated.npc.life.origin])
       .toStrictEqual([id, name, age, origin]);
-    expect(generated.npc.interaction).toStrictEqual({ weeksNeglected: 0, consentLocked: false, forcedThisTerm: 0, orderedRest: false, lastActionWeek: {} });
-    const { interaction, ...npc } = generated.npc;
+    expect(generated.npc.interaction).toStrictEqual({ weeksNeglected: 0, consentLocked: false, forcedThisTerm: 0, orderedRest: false, lastActionWeek: {}, lastRefusedWeek: null });
+    const { interaction, intent, arc, secret, ...npc } = generated.npc as core.WorldNpc & { intent?: unknown; arc?: unknown; secret?: unknown };
     expect(sha({ ...generated, npc })).toBe(hash);
     expect(api.npcValueMilli(generated.npc, source, slot === 'lot')).toBe(price);
   });
diff --git a/packages/core/src/world/__tests__/npc-life.test.ts b/packages/core/src/world/__tests__/npc-life.test.ts
index def9d535..351bb1a9 100644
--- a/packages/core/src/world/__tests__/npc-life.test.ts
+++ b/packages/core/src/world/__tests__/npc-life.test.ts
@@ -91,7 +91,7 @@ describe('seeded life and ages', () => {
     expect(first.npcs).toEqual(before);
     expect(first.npcs.map(n => api.npcAge(n.life, 1))).toEqual(first.npcs.map(n => n.character.age));
     for (const npc of first.npcs) {
-      expect(Object.keys(npc)).toEqual(['character', 'traits', 'postTileId', 'life', 'household', 'interaction']);
+      expect(Object.keys(npc)).toEqual(['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret']);
       expect(api.isNpcLife(npc.life)).toBe(true);
       expect(api.isNpcHousehold(npc.household)).toBe(true);
     }
diff --git a/packages/core/src/world/__tests__/session.test.ts b/packages/core/src/world/__tests__/session.test.ts
index 18349f7a..d653a673 100644
--- a/packages/core/src/world/__tests__/session.test.ts
+++ b/packages/core/src/world/__tests__/session.test.ts
@@ -29,7 +29,7 @@ it.each([
     { defId: 'rare-set', priceMilli: 15000 },
     { defId: 'epic-ring-npc', priceMilli: 40000 },
     { defId: 'epic-shoes-npc', priceMilli: 40000 },
-  ] } } }); expect(WORLD_SESSION_CITY_RULESET).toBe('tile-society-16');
+  ] } } }); expect(WORLD_SESSION_CITY_RULESET).toBe('tile-society-17');
   expect(s.outside.actors).toEqual(['player', 'ai-1', 'ai-2']);
   const lootIds = loot.split(' ');
   expect(s.outside.tiles).toHaveLength(90);
diff --git a/packages/persistence/src/__tests__/character-life-save.test.ts b/packages/persistence/src/__tests__/character-life-save.test.ts
index 3566cbc5..9c3cc986 100644
--- a/packages/persistence/src/__tests__/character-life-save.test.ts
+++ b/packages/persistence/src/__tests__/character-life-save.test.ts
@@ -17,7 +17,7 @@ it('round-trips a valid session as detached data in its own format', () => {
   const before = structuredClone(s), text = encode(s);
   expect(CHARACTER_LIFE_SAVE_FORMAT).toBe('haven.character-life-session.save');
   const { format, schemaVersion, cityRulesetId } = JSON.parse(text);
-  expect({ format, schemaVersion, cityRulesetId }).toEqual({ format: CHARACTER_LIFE_SAVE_FORMAT, schemaVersion: 1, cityRulesetId: 'tile-society-16' });
+  expect({ format, schemaVersion, cityRulesetId }).toEqual({ format: CHARACTER_LIFE_SAVE_FORMAT, schemaVersion: 1, cityRulesetId: 'tile-society-17' });
   expect(Object.keys(JSON.parse(text))).toEqual(['format', 'schemaVersion', 'cityRulesetId', 'state']);
   const loaded = deserializeCharacterLifeSave(text);
   expect(loaded).toEqual({ success: true, state: before });
@@ -91,6 +91,6 @@ it('gives identical results on repeated operations', () => {
 
 it('keeps the generic incompatible message for a v3 envelope with the wrong format', () => {
  const value=envelope();value.format='wrong.format';
- expect(value.cityRulesetId).toBe('tile-society-16');
+ expect(value.cityRulesetId).toBe('tile-society-17');
  expect(deserializeCharacterLifeSave(JSON.stringify(value))).toEqual({success:false,error:{code:'INCOMPATIBLE_SAVE',message:INCOMPATIBLE}});
 });
diff --git a/packages/persistence/src/__tests__/items-rebuild-order.test.ts b/packages/persistence/src/__tests__/items-rebuild-order.test.ts
index 4f58380f..7f547510 100644
--- a/packages/persistence/src/__tests__/items-rebuild-order.test.ts
+++ b/packages/persistence/src/__tests__/items-rebuild-order.test.ts
@@ -56,7 +56,7 @@ it.each(mutations)('refuses byte-changing %s while its canonical counterpart rou
   if (exported.success) assertExactBytes(s);
   expect(isItemsState(s.city.society!.items, ['player', ...s.npcs.map(n => n.character.id)])).toBe(false);
   expect(exported).toMatchObject({ success: false, error: { code: 'INVALID_SAVE_STATE' } });
-  const checkpoint = JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-16', state: s });
+  const checkpoint = JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-17', state: s });
   expect(deserializeCharacterLifeSave(checkpoint)).toMatchObject({ success: false, error: { code: 'INVALID_SAVE_STATE' } });
   expect(JSON.stringify(s)).toBe(unchanged);
 });
diff --git a/packages/persistence/src/__tests__/npc-life-records.test.ts b/packages/persistence/src/__tests__/npc-life-records.test.ts
index 3614284e..98905afc 100644
--- a/packages/persistence/src/__tests__/npc-life-records.test.ts
+++ b/packages/persistence/src/__tests__/npc-life-records.test.ts
@@ -61,13 +61,13 @@ it('pins the original bytes of all ten historical v12 checkpoints', () => {
   expect(hash.digest('hex')).toBe('f21b183ab20596596c19357e620213b295bebd539e0ae19fa1f96652c78b8255');
 });
 
-it('matches v15 and v16 checkpoint filenames and round-trips every current life checkpoint byte-identically', () => {
+it('matches v16 and v17 checkpoint filenames and round-trips every current life checkpoint byte-identically', () => {
   const current = new URL('./fixtures/society-v16/', import.meta.url), historical = new URL('./fixtures/society-v15/', import.meta.url);
   const files = readdirSync(current).sort(); expect(files).toEqual(readdirSync(historical).sort()); expect(files).toHaveLength(10);
   for (const file of files.filter(name => name.startsWith('life-'))) {
     const bytes = readFileSync(new URL(file, current), 'utf8'), decoded = deserializeCharacterLifeSave(bytes);
     expect(decoded.success).toBe(true); if (!decoded.success) throw Error(decoded.error.message);
-    expect(decoded.state.city.society!.rulesetId).toBe('tile-society-16');
+    expect(decoded.state.city.society!.rulesetId).toBe('tile-society-17');
     expect(decoded.state.npcs).toStrictEqual([]);
     expect(decoded.state.npcs.every(npc => Object.hasOwn(npc, 'life'))).toBe(true);
     const rows = sessionToRecords('main', decoded.state), before = JSON.stringify(rows);
@@ -78,7 +78,7 @@ it('matches v15 and v16 checkpoint filenames and round-trips every current life
 
 it('round-trips exhausted life, levels and full history without resetting state in the current checkpoint', () => {
   const state = life(), npc = state.npcs[0];
-  expect(state.city.society!.rulesetId).toBe('tile-society-16');
+  expect(state.city.society!.rulesetId).toBe('tile-society-17');
   npc.life.working = false; npc.life.stress = 95;
   npc.life.sexExp.hand = { level: 'professional', exp: 200 }; npc.life.sexExp.ass = { level: 'expert', exp: 300 };
   npc.life.history = { counters: { exhausted: 2, birthday: 20 }, recent: Array.from({ length: 20 }, (_, i) => ({ week: i + 1, kind: 'birthday' })) };
diff --git a/packages/persistence/src/__tests__/session-records.test.ts b/packages/persistence/src/__tests__/session-records.test.ts
index 5cf3f93f..be22b2da 100644
--- a/packages/persistence/src/__tests__/session-records.test.ts
+++ b/packages/persistence/src/__tests__/session-records.test.ts
@@ -12,7 +12,7 @@ for (const version of readdirSync(root)) {
       const before = serializeCharacterLifeSave(s);
       const decoded = recordsToSession(sessionToRecords('main', s));
       const after = serializeCharacterLifeSave(decoded);
-      if (version === 'society-v14' || version === 'society-v15') {
+      if (version === 'society-v14' || version === 'society-v15' || version === 'society-v16') {
         const upgraded = deserializeCharacterLifeSave(readFileSync(new URL(version + '/' + file, root), 'utf8'));
         expect(before.success).toBe(false);
         expect(upgraded.success).toBe(true);
@@ -22,7 +22,7 @@ for (const version of readdirSync(root)) {
         expect(serializeCharacterLifeSave(recordsToSession(sessionToRecords('main', decoded)))).toEqual(after);
         return;
       }
-      if (version === 'society-v16') {
+      if (version === 'society-v17') {
         expect(before.success).toBe(true); expect(after.success).toBe(true);
         if (!before.success || !after.success) throw Error('Current fixture must serialize successfully');
         expect(after.text).toBe(before.text);
@@ -65,7 +65,7 @@ it('rebuilds v12 detached rows with household NPCs and refuses the checkpoint wi
   const npcId = current.npcs[0].character.id;
   current.city.society!.items.nextItemId = 2;
   current.city.society!.items.equipped[npcId] = { necklace: { id: 1, defId: 'rare-necklace' } };
-  const rows = sessionToRecords('main', current);
+  const rows = sessionToRecords('main', current).filter(row => !(row.table === 'world' && row.id === 'bonds'));
   const meta = rows.find(row => row.table === 'meta')!.value as { rulesetId: string };
   const city = rows.find(row => row.table === 'city')!.value as { society: { rulesetId: string; acquisition?: unknown; difficulty?: unknown; mansion?: unknown } };
   meta.rulesetId = 'tile-society-12';
@@ -73,10 +73,10 @@ it('rebuilds v12 detached rows with household NPCs and refuses the checkpoint wi
   delete city.society.acquisition;
   delete city.society.difficulty;
   delete city.society.mansion;
-  const playerRow = rows.find(row => row.table === 'characters' && row.id === 'player')!.value as { player: { purse?: unknown; needs?: unknown; actions?: unknown } };
-  const { purse, needs, actions, ...historicalPlayer } = playerRow.player;
+  const playerRow = rows.find(row => row.table === 'characters' && row.id === 'player')!.value as { player: { purse?: unknown; needs?: unknown; actions?: unknown; road?: unknown } };
+  const { purse, needs, actions, road, ...historicalPlayer } = playerRow.player;
   playerRow.player = historicalPlayer;
-  const historicalNpcs = current.npcs.map(({ interaction, household: { room, role, training, ...household }, ...npc }) => ({ ...npc, household }));
+  const historicalNpcs = current.npcs.map(value => { const { interaction, intent, arc, secret, household: { room, role, training, ...household }, ...npc } = value as typeof value & { intent?: unknown; arc?: unknown; secret?: unknown }; return { ...npc, household }; });
   const npcRows = rows.filter(row => row.table === 'characters' && row.id !== 'player');
   npcRows.forEach((row, index) => { (row.value as { npc: unknown }).npc = historicalNpcs[index]; });
   const before = structuredClone(rows);
diff --git a/packages/persistence/src/__tests__/society-new-game-fixture.test.ts b/packages/persistence/src/__tests__/society-new-game-fixture.test.ts
index cc550faf..76553d8d 100644
--- a/packages/persistence/src/__tests__/society-new-game-fixture.test.ts
+++ b/packages/persistence/src/__tests__/society-new-game-fixture.test.ts
@@ -5,11 +5,11 @@ import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '../ind
 
 it('pins the society new-game tile save bytes', () => {
  const state = createSocietyState();
- if(process.env.GENERATE_SOCIETY_FIXTURES==='1')writeFileSync(new URL('./fixtures/society-v16/new-game.json',import.meta.url),JSON.stringify({format:'haven.tile-trial.save',schemaVersion:1,rulesetId:'tile-society-16',state}),'utf8');
+ if(process.env.GENERATE_SOCIETY_FIXTURES==='1')writeFileSync(new URL('./fixtures/society-v16/new-game.json',import.meta.url),JSON.stringify({format:'haven.tile-trial.save',schemaVersion:1,rulesetId:'tile-society-17',state}),'utf8');
  const bytes = readFileSync(new URL('./fixtures/society-v16/new-game.json', import.meta.url), 'utf8');
  const expected = JSON.parse(bytes) as { state: unknown };
  expect(state).toEqual(expected.state);
- const encoded = ({ success: true, text: JSON.stringify({ format: 'haven.tile-trial.save', schemaVersion: 1, rulesetId: 'tile-society-16', state }) });
+ const encoded = ({ success: true, text: JSON.stringify({ format: 'haven.tile-trial.save', schemaVersion: 1, rulesetId: 'tile-society-17', state }) });
  expect(encoded.success).toBe(true);
  if (!encoded.success) throw Error('Export failed');
  expect(encoded.text).toBe(bytes);
diff --git a/packages/persistence/src/__tests__/society-v9-fixture.test.ts b/packages/persistence/src/__tests__/society-v9-fixture.test.ts
index 382a75f6..dbaaffdb 100644
--- a/packages/persistence/src/__tests__/society-v9-fixture.test.ts
+++ b/packages/persistence/src/__tests__/society-v9-fixture.test.ts
@@ -4,7 +4,7 @@ import { expect, it } from 'vitest';
 import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '../index.js';
 import { recordsToSession, sessionToRecords } from '../session-records.js';
 
-it('uses ruleset 15 for current factories', () => expect(SOCIETY_RULESET).toBe('tile-society-16'));
+it('uses ruleset 17 for current factories', () => expect(SOCIETY_RULESET).toBe('tile-society-17'));
 
 const older='This checkpoint is from an older version of Haven and can no longer be played. Start a New Game.';
 const files=['life-laws.json','life-new-game.json','life-5-weeks.json','life-demand-card.json','life-rebellion-last-week.json','life-crime-robbery.json','life-crime-raid.json','life-crime-wound.json','life-crime-death.json'];
diff --git a/packages/persistence/src/__tests__/upgrade-v14.test.ts b/packages/persistence/src/__tests__/upgrade-v14.test.ts
index a48b811d..0e394f75 100644
--- a/packages/persistence/src/__tests__/upgrade-v14.test.ts
+++ b/packages/persistence/src/__tests__/upgrade-v14.test.ts
@@ -10,12 +10,12 @@ const lifeText = () => fixture('life-new-game.json');
 const parsed = () => JSON.parse(lifeText());
 const encode = (state: unknown) => JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-14', state });
 
-it.each(readdirSync(v14).filter(name => name.startsWith('life-')))('loads %s as v16 with grace from its saved week', name => {
+it.each(readdirSync(v14).filter(name => name.startsWith('life-')))('loads %s as v17 with grace from its saved week', name => {
   const text = fixture(name), old = JSON.parse(text);
   const loaded = persistence.deserializeCharacterLifeSave(text);
   expect(loaded.success).toBe(true);
   if (!loaded.success) throw Error(loaded.error.message);
-  expect(loaded.state.city.society?.rulesetId).toBe('tile-society-16');
+  expect(loaded.state.city.society?.rulesetId).toBe('tile-society-17');
   expect(loaded.state.player.needs.graceEndsWeek).toBe(old.state.city.world.week + 8);
   expect(isCharacterLifeSessionState(loaded.state)).toBe(true);
   expect(fixture(name)).toBe(text);
@@ -26,7 +26,7 @@ it('converts the city-only fixture through its city reader', () => {
   const old = JSON.parse(fixture('new-game.json')).state;
   const before = JSON.stringify(old);
   const city = persistence.upgradeV14City(old);
-  expect(city?.society?.rulesetId).toBe('tile-society-16');
+  expect(city?.society?.rulesetId).toBe('tile-society-17');
   expect(isTileTrialPlanningState(city)).toBe(true);
   expect(JSON.stringify(old)).toBe(before);
 });
@@ -44,12 +44,12 @@ function occupiedV14(level: number, residents: number) {
   old.profiles.reverse();
   for (const [index, npc] of old.npcs.entries()) {
     npc.household.home = index === 0 ? 'estate-2' : 'estate-1';
-    delete npc.interaction;
+    delete npc.interaction; delete npc.intent; delete npc.arc; delete npc.secret;
     delete npc.household.room;
     delete npc.household.role;
     delete npc.household.training;
   }
-  delete old.player.actions;
+  delete old.player.actions; delete old.player.road; delete old.bonds;
   delete old.player.needs;
   delete old.city.society.mansion;
   old.city.society.rulesetId = 'tile-society-14';
@@ -72,10 +72,10 @@ it.each([[1, 3, [3]], [3, 30, [10, 10, 4, 4, 2]]] as const)('places %i-level Man
   const oldFields = JSON.parse(JSON.stringify(upgraded));
   oldFields.city.society.rulesetId = 'tile-society-14';
   delete oldFields.city.society.mansion;
-  delete oldFields.player.actions;
+  delete oldFields.player.actions; delete oldFields.player.road; delete oldFields.bonds;
   delete oldFields.player.needs;
   for (const npc of oldFields.npcs) {
-    delete npc.interaction;
+    delete npc.interaction; delete npc.intent; delete npc.arc; delete npc.secret;
     const { household } = npc;
     delete household.room;
     delete household.role;
diff --git a/packages/persistence/src/__tests__/upgrade-v15.test.ts b/packages/persistence/src/__tests__/upgrade-v15.test.ts
index 233009bb..b5a2dba1 100644
--- a/packages/persistence/src/__tests__/upgrade-v15.test.ts
+++ b/packages/persistence/src/__tests__/upgrade-v15.test.ts
@@ -5,14 +5,14 @@ import * as persistence from '../index.js';
 
 interface Entry { seq: number; action: core.LogAction; npcId: string | null; outcome: core.ActionOutcome }
 interface ActionLog { week: number; entries: Entry[]; pending: { seq: number; npcId: string; action: 'date' | 'intimacy'; part: core.SexPart | null } | null }
-interface Interaction { weeksNeglected: number; consentLocked: boolean; forcedThisTerm: number; orderedRest: boolean; lastActionWeek: Record<string, number> }
+interface Interaction { weeksNeglected: number; consentLocked: boolean; forcedThisTerm: number; orderedRest: boolean; lastActionWeek: Record<string, number>; lastRefusedWeek: number | null }
 type Session = Omit<core.CharacterLifeSessionState, 'player' | 'npcs'> & {
   player: core.PlayerCharacter & { actions: ActionLog };
   npcs: (core.WorldNpc & { interaction: Interaction })[];
 };
 type Upgrade = (raw: unknown, week: number) => core.CharacterLifeSessionState | null;
 interface Envelope { format: string; schemaVersion: number; cityRulesetId: string; state: Session }
-const EMPTY = { weeksNeglected: 0, consentLocked: false, forcedThisTerm: 0, orderedRest: false, lastActionWeek: {} };
+const EMPTY = { weeksNeglected: 0, consentLocked: false, forcedThisTerm: 0, orderedRest: false, lastActionWeek: {}, lastRefusedWeek: null };
 const OLD = { success: false, error: { code: 'INCOMPATIBLE_SAVE', message: 'This checkpoint is from an older version of Haven and can no longer be played. Start a New Game.' } };
 const root = new URL('./fixtures/', import.meta.url);
 const source = (name: string, version = 15) => readFileSync(new URL(`society-v${version}/${name}`, root), 'utf8');
@@ -27,16 +27,16 @@ function upgrader(): Upgrade {
 function v15(state: core.CharacterLifeSessionState): Session {
   const old = structuredClone(state) as Session;
   (old.city.society! as { rulesetId: string }).rulesetId = 'tile-society-15';
-  Reflect.deleteProperty(old.player, 'actions');
-  for (const npc of old.npcs) Reflect.deleteProperty(npc, 'interaction');
+  Reflect.deleteProperty(old.player, 'actions'); Reflect.deleteProperty(old.player, 'road'); Reflect.deleteProperty(old, 'bonds');
+  for (const npc of old.npcs) { Reflect.deleteProperty(npc, 'interaction'); for (const key of ['intent', 'arc', 'secret']) Reflect.deleteProperty(npc, key); }
   return old;
 }
-function expectedV16(old: core.CharacterLifeSessionState): Session {
+function expectedV17(old: core.CharacterLifeSessionState): Session {
   const next = structuredClone(old) as Session, week = next.city.world.week;
-  next.city.society!.rulesetId = 'tile-society-16';
+  Reflect.set(next.city.society!, 'rulesetId', 'tile-society-17'); Reflect.set(next.player, 'road', { light: 0, dark: 0, trait: null });
   next.player.actions = { week, entries: next.player.needs.trainingSkill ? [{ seq: 0, action: 'training', npcId: null, outcome: 'done' }] : [], pending: null };
-  for (const npc of next.npcs) npc.interaction = structuredClone(EMPTY);
-  return next;
+  for (const npc of next.npcs) { npc.interaction = structuredClone(EMPTY); Reflect.set(npc, 'intent', null); Reflect.set(npc, 'arc', { stage: 0, stageWeek: week, road: null }); const random = core.npcLifeRandom(next.city.world.worldMetadata.worldSeed, npc.character.id + ':secret'); const id = random() < 15 / 100 ? ['spy', 'debtor', 'noble', 'thief'][Math.floor(random() * 4)] : null; Reflect.set(npc, 'secret', id === null ? null : { id, sinceWeek: week, revealed: false, answer: null }); }
+  return { city: next.city, outside: next.outside, npcs: next.npcs, bonds: [], player: next.player, profiles: next.profiles } as Session;
 }
 function restoreV15(next: core.CharacterLifeSessionState): string {
   return JSON.stringify(v15(next));
@@ -47,20 +47,20 @@ function exportText(state: unknown): string {
   if (!encoded.success) throw Error(encoded.error.message);
   return encoded.text;
 }
-it('upgrades each v15 fixture to v16 with only version and appended interaction fields', () => {
+it('upgrades each v15 fixture to v17 with only version and appended interaction fields', () => {
   const names = readdirSync(new URL('society-v15/', root)).sort();
   expect(names).toStrictEqual(['life-5-weeks.json', 'life-crime-death.json', 'life-crime-raid.json', 'life-crime-robbery.json', 'life-crime-wound.json', 'life-demand-card.json', 'life-laws.json', 'life-new-game.json', 'life-rebellion-last-week.json', 'new-game.json']);
   for (const name of names.filter(file => file.startsWith('life-'))) {
     const bytes = source(name), old = parse(bytes), before = JSON.stringify(old.state);
     const decoded = persistence.deserializeCharacterLifeSave(bytes);
     expect(decoded.success, name).toBe(true); if (!decoded.success) throw Error(decoded.error.message);
-    expect(decoded.state.city.society!.rulesetId, name).toBe('tile-society-16');
-    const expected = expectedV16(old.state);
+    expect(decoded.state.city.society!.rulesetId, name).toBe('tile-society-17');
+    const expected = expectedV17(old.state);
     expect(decoded.state).toStrictEqual(expected);
-    expect(Object.keys(decoded.state.player)).toStrictEqual(['character', 'profile', 'purse', 'needs', 'actions']);
-    const wanted = JSON.stringify({ ...old, cityRulesetId: 'tile-society-16', state: expected });
+    expect(Object.keys(decoded.state.player)).toStrictEqual(['character', 'profile', 'purse', 'needs', 'actions', 'road']);
+    const wanted = JSON.stringify({ ...old, cityRulesetId: 'tile-society-17', state: expected });
     expect(exportText(decoded.state)).toBe(wanted);
-    expect(Buffer.byteLength(wanted, 'utf8') - Buffer.byteLength(bytes, 'utf8')).toBe(49);
+    expect(Buffer.byteLength(wanted, 'utf8') - Buffer.byteLength(bytes, 'utf8')).toBe(101);
     expect(restoreV15(decoded.state)).toBe(before);
     expect(JSON.stringify(old.state)).toBe(before); expect(source(name)).toBe(bytes);
     const rows = persistence.sessionToRecords('v15', old.state), rowsBefore = JSON.stringify(rows);
@@ -72,7 +72,7 @@ it('upgrades each v15 fixture to v16 with only version and appended interaction
   const worldText = JSON.stringify({ format: 'haven.world-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-15', state: oldWorld });
   const world = persistence.deserializeWorldSessionSave(worldText);
   expect(world.success).toBe(true); if (!world.success) throw Error(world.error.message);
-  expect(world.state).toStrictEqual({ ...oldWorld, city: { ...oldWorld.city, society: { ...oldWorld.city.society, rulesetId: 'tile-society-16' } } });
+  expect(world.state).toStrictEqual({ ...oldWorld, city: { ...oldWorld.city, society: { ...oldWorld.city.society, rulesetId: 'tile-society-17' } } });
   expect(Object.keys(world.state)).toStrictEqual(['city', 'outside']);
   expect(JSON.stringify(oldWorld)).toBe(JSON.stringify({ city: cityOnly.state, outside: parse(source('life-new-game.json')).state.outside }));
 });
@@ -83,7 +83,7 @@ it('preserves a trained Player and reserves exactly one point when upgrading v15
   old.city.society!.mansion.rooms.push({ id: 'room-3', typeId: 'training-yard', level: 1, furniture: [] });
   old.city.society!.mansion.nextRoomSeq = 4; old.player.needs.trainingSkill = 'management';
   const before = JSON.stringify(old), actual = upgrade(old, 6);
-  expect(actual).toStrictEqual(expectedV16(old));
+  expect(actual).toStrictEqual(expectedV17(old));
   expect(Reflect.get(actual!.player, 'actions')).toStrictEqual({ week: 6, entries: [{ seq: 0, action: 'training', npcId: null, outcome: 'done' }], pending: null });
   const left: unknown = Reflect.get(core, 'actionPointsLeft');
   expect(typeof left, 'Missing core export actionPointsLeft').toBe('function');
diff --git a/packages/simulation/src/__tests__/character-life-command.test.ts b/packages/simulation/src/__tests__/character-life-command.test.ts
index 89923481..6a02f05a 100644
--- a/packages/simulation/src/__tests__/character-life-command.test.ts
+++ b/packages/simulation/src/__tests__/character-life-command.test.ts
@@ -256,7 +256,7 @@ describe('own data and prototype taxonomy precedes session and revision', () =>
     expect(getter).not.toHaveBeenCalled();
   });
 
-  it.each(['city', 'outside', 'npcs', 'player', 'profiles'] as const)('rejects invalid %s before supported command fields/revision', key => {
+  it.each(['city', 'outside', 'npcs', 'bonds', 'player', 'profiles'] as const)('rejects invalid %s before supported command fields/revision', key => {
     const s = { ...life(), [key]: null }, before = structuredClone(s);
     const getter = vi.fn(() => { throw Error('must not run'); });
     const hostile = Object.defineProperty(life(), key, { enumerable: true, get: getter });
@@ -322,8 +322,8 @@ describe('success detaches all five parts', () => {
     const spy = action.type === 'ASSIGN_NPC' ? vi.spyOn(delegates, 'executeWorldNpcCommand') : vi.spyOn(applies, 'applyWorldNpcCityCommand');
     const raw = freeze({ expectedRevision: s.city.revision, ...action });
     const r = success(executeCharacterLifeCommand(s, raw));
-    if (action.type === 'ASSIGN_NPC') expect(spy).toHaveBeenCalledExactlyOnceWith({ city: s.city, outside: s.outside, npcs: s.npcs }, raw);
-    else expect(spy).toHaveBeenCalledExactlyOnceWith({ city: s.city, outside: s.outside, npcs: s.npcs }, raw, undefined, 0, undefined);
+    if (action.type === 'ASSIGN_NPC') expect(spy).toHaveBeenCalledExactlyOnceWith({ city: s.city, outside: s.outside, npcs: s.npcs, bonds: Reflect.get(s, 'bonds') }, raw);
+    else expect(spy).toHaveBeenCalledExactlyOnceWith({ city: s.city, outside: s.outside, npcs: s.npcs, bonds: Reflect.get(s, 'bonds') }, raw, undefined, 0, undefined);
     expect(spy.mock.calls[0][1]).toBe(raw);
     r.next.city.world.settlements.settlement_haven_01.inventory.gold = -1;
     r.next.outside.tiles[0].knownBy.push('tampered');
@@ -350,7 +350,7 @@ describe('success detaches all five parts', () => {
   it.each(['executeWorldNpcCommand', 'applyWorldNpcCityCommand'] as const)('revalidates invalid successful output from %s', handler => {
     const s = freeze(life()), before = structuredClone(s), invalid = life();
     invalid.npcs[0].character.age = 17;
-    const output = { success: true as const, next: { city: invalid.city, outside: invalid.outside, npcs: invalid.npcs } };
+    const output = { success: true as const, next: { city: invalid.city, outside: invalid.outside, npcs: invalid.npcs, bonds: Reflect.get(invalid, 'bonds') } };
     if (handler === 'executeWorldNpcCommand') vi.spyOn(delegates, handler).mockReturnValueOnce(output);
     else vi.spyOn(applies, handler).mockReturnValueOnce(output);
     const raw = handler === 'executeWorldNpcCommand'
diff --git a/packages/simulation/src/__tests__/craft-week.test.ts b/packages/simulation/src/__tests__/craft-week.test.ts
index 25b9fb17..b56af010 100644
--- a/packages/simulation/src/__tests__/craft-week.test.ts
+++ b/packages/simulation/src/__tests__/craft-week.test.ts
@@ -37,7 +37,7 @@ it.each([0, 42, 20261028])('preserves all no-order reports and item states for s
     itemStates.push(structuredClone(city.society!.items));
     city.phase = 'planning';
   }
-  expect(city.society!.rulesetId).toBe('tile-society-16');
+  expect(city.society!.rulesetId).toBe('tile-society-17');
   const { priorCity, ...expected } = noOrderBaseline[seed];
   expect({ reports:hash(reports),items:hash(itemStates),city:hash({ ...city, society: { ...city.society, rulesetId: 'tile-society-15' } }) }).toEqual(expected);
   expect(city.society!.acquisition).toStrictEqual({ week: 0, stock: [], lots: [], departures: [] });
diff --git a/packages/simulation/src/__tests__/end-week-checks.test.ts b/packages/simulation/src/__tests__/end-week-checks.test.ts
index ed436cc7..920799fa 100644
--- a/packages/simulation/src/__tests__/end-week-checks.test.ts
+++ b/packages/simulation/src/__tests__/end-week-checks.test.ts
@@ -171,7 +171,7 @@ function staleOnThirdRead(state: CharacterLifeSessionState) {
 }
 
 it.each([
-  ['the NPC handler', (s: CharacterLifeSessionState, c: unknown) => executeWorldNpcCommand({ city: s.city, outside: s.outside, npcs: s.npcs }, c)],
+  ['the NPC handler', (s: CharacterLifeSessionState, c: unknown) => executeWorldNpcCommand({ city: s.city, outside: s.outside, npcs: s.npcs, bonds: Reflect.get(s, 'bonds') }, c)],
   ['the Character Life dispatcher', (s: CharacterLifeSessionState, c: unknown) => executeCharacterLifeCommand(s, c)],
 ] as const)('%s reads an NPC command revision as often as main', (_, run) => {
   const state = life();
diff --git a/packages/simulation/src/__tests__/household-week.test.ts b/packages/simulation/src/__tests__/household-week.test.ts
index 5b455ae2..a7965873 100644
--- a/packages/simulation/src/__tests__/household-week.test.ts
+++ b/packages/simulation/src/__tests__/household-week.test.ts
@@ -28,7 +28,7 @@ function roundTrip(s: CharacterLifeSessionState) {
   const encoded = serializeCharacterLifeSave(s);
   if (!encoded.success) throw Error(encoded.error.message);
   expect(deserializeCharacterLifeSave(encoded.text)).toStrictEqual({ success: true, state: s });
-  expect(JSON.parse(encoded.text).cityRulesetId).toBe('tile-society-16');
+  expect(JSON.parse(encoded.text).cityRulesetId).toBe('tile-society-17');
 }
 
 it('pays in NPC order before tile operations and home upkeep, clamps unpaid stats, and preserves input', () => {
diff --git a/packages/simulation/src/__tests__/mansion-needs-week.test.ts b/packages/simulation/src/__tests__/mansion-needs-week.test.ts
index 7f358200..652ee7a9 100644
--- a/packages/simulation/src/__tests__/mansion-needs-week.test.ts
+++ b/packages/simulation/src/__tests__/mansion-needs-week.test.ts
@@ -43,7 +43,7 @@ it('retains the grace boundary from the real v14 upgrade on a v15 round trip', (
 it('preserves Order, crime draws and Gold bytes at zero penalty and threads opening stress into the targets', () => {
   const s = town();
   s.player.needs.graceEndsWeek = 1;
-  const cityOnly = executeWorldNpcCityCommand({ city: s.city, npcs: s.npcs, outside: s.outside },
+  const cityOnly = executeWorldNpcCityCommand({ city: s.city, npcs: s.npcs, outside: s.outside, bonds: Reflect.get(s, 'bonds') },
     { type: 'END_WEEK', expectedWeek: 1, expectedRevision: s.city.revision }, buildItemWeekContext(s));
   if (!cityOnly.success) throw Error(cityOnly.error.message);
   for (const stress of [39, 40]) {
diff --git a/packages/simulation/src/__tests__/npc-acquisition.test.ts b/packages/simulation/src/__tests__/npc-acquisition.test.ts
index 46da987c..e56fbca6 100644
--- a/packages/simulation/src/__tests__/npc-acquisition.test.ts
+++ b/packages/simulation/src/__tests__/npc-acquisition.test.ts
@@ -109,7 +109,7 @@ describe('P7-B weekly acquisition', () => {
 
   it('keeps an empty no-market report byte-identical to the city week plus Mansion and purse', () => {
     const s = town(), raw = { type: 'END_WEEK', expectedRevision: s.city.revision, expectedWeek: 1 };
-    const baseline = executeWorldNpcCityCommand({ city: s.city, outside: s.outside, npcs: s.npcs }, raw, buildItemWeekContext(s));
+    const baseline = executeWorldNpcCityCommand({ city: s.city, outside: s.outside, npcs: s.npcs, bonds: Reflect.get(s, 'bonds') }, raw, buildItemWeekContext(s));
     expect(baseline.success).toBe(true); if (!baseline.success) throw Error(baseline.error.message);
     const result = succeeded(s, 'END_WEEK', { expectedWeek: 1 });
     expect(JSON.stringify(result.report)).toBe(JSON.stringify({ ...baseline.report, mansion: { comfortSupply: 0, comfortNeed: 0, upkeepMilli: 2000, upkeepPaid: true, authority: 0, stress: { before: 20, after: 19 }, arousal: { before: 0, after: 0 }, lust: 0, lustRequirement: 1, lustPoints: 0, graceActive: true, training: [] }, purse: { levyPercent: 0, levyDueMilli: 0, levyPaidMilli: 0, donationsMilli: 0, donationGoldMilli: 0, moneyAfterMilli: 0 } }));
diff --git a/packages/simulation/src/__tests__/npc-homes.test.ts b/packages/simulation/src/__tests__/npc-homes.test.ts
index 5d2807f4..aa0f0218 100644
--- a/packages/simulation/src/__tests__/npc-homes.test.ts
+++ b/packages/simulation/src/__tests__/npc-homes.test.ts
@@ -115,7 +115,7 @@ describe('NPC homes and v16 saves', () => {
     }
     expect([homeBeds(session.city, 'estate-1'), homeBeds(session.city, 'estate-2')]).toStrictEqual([10, 25]);
     const loaded = roundTrip(session);
-    expect([JSON.parse(loaded.text).cityRulesetId, loaded.state.city.society!.rulesetId]).toStrictEqual(['tile-society-16', 'tile-society-16']);
+    expect([JSON.parse(loaded.text).cityRulesetId, loaded.state.city.society!.rulesetId]).toStrictEqual(['tile-society-17', 'tile-society-17']);
   });
 
   it('rejects 45000 in generator data once the live tuning is 120000', () => {
diff --git a/packages/simulation/src/__tests__/npc-interaction-imports.test.ts b/packages/simulation/src/__tests__/npc-interaction-imports.test.ts
index dff6148d..858ff9bf 100644
--- a/packages/simulation/src/__tests__/npc-interaction-imports.test.ts
+++ b/packages/simulation/src/__tests__/npc-interaction-imports.test.ts
@@ -8,14 +8,14 @@ import { market, populate, succeeded, town } from './acquisition-fixture.js';
 
 interface Entry { seq: number; action: core.LogAction; npcId: string | null; outcome: core.ActionOutcome }
 interface ActionLog { week: number; entries: Entry[]; pending: { seq: number; npcId: string; action: 'date' | 'intimacy'; part: core.SexPart | null } | null }
-interface Interaction { weeksNeglected: number; consentLocked: boolean; forcedThisTerm: number; orderedRest: boolean; lastActionWeek: Record<string, number> }
+interface Interaction { weeksNeglected: number; consentLocked: boolean; forcedThisTerm: number; orderedRest: boolean; lastActionWeek: Record<string, number>; lastRefusedWeek: number | null }
 type Session = Omit<core.CharacterLifeSessionState, 'player' | 'npcs'> & {
   player: core.PlayerCharacter & { actions: ActionLog };
   npcs: (core.WorldNpc & { interaction: Interaction })[];
 };
 type Upgrade = (raw: unknown, week: number) => core.CharacterLifeSessionState | null;
 interface Envelope { format: string; schemaVersion: number; cityRulesetId: string; state: Session }
-const EMPTY = { weeksNeglected: 0, consentLocked: false, forcedThisTerm: 0, orderedRest: false, lastActionWeek: {} };
+const EMPTY = { weeksNeglected: 0, consentLocked: false, forcedThisTerm: 0, orderedRest: false, lastActionWeek: {}, lastRefusedWeek: null };
 const EMPTY_INTERACTION = EMPTY;
 const INVALID = { success: false, error: { code: 'INVALID_SAVE_STATE', message: 'Checkpoint must contain a valid complete Character Life session in Planning.' } };
 const OLD = { success: false, error: { code: 'INCOMPATIBLE_SAVE', message: 'This checkpoint is from an older version of Haven and can no longer be played. Start a New Game.' } };
@@ -32,16 +32,16 @@ function upgrader(): Upgrade {
 function v15(state: core.CharacterLifeSessionState): Session {
   const old = structuredClone(state) as Session;
   (old.city.society! as { rulesetId: string }).rulesetId = 'tile-society-15';
-  Reflect.deleteProperty(old.player, 'actions');
-  for (const npc of old.npcs) Reflect.deleteProperty(npc, 'interaction');
+  Reflect.deleteProperty(old.player, 'actions'); Reflect.deleteProperty(old.player, 'road'); Reflect.deleteProperty(old, 'bonds');
+  for (const npc of old.npcs) { Reflect.deleteProperty(npc, 'interaction'); for (const key of ['intent', 'arc', 'secret']) Reflect.deleteProperty(npc, key); }
   return old;
 }
-function expectedV16(old: core.CharacterLifeSessionState): Session {
+function expectedV17(old: core.CharacterLifeSessionState): Session {
   const next = structuredClone(old) as Session, week = next.city.world.week;
-  next.city.society!.rulesetId = 'tile-society-16';
+  Reflect.set(next.city.society!, 'rulesetId', 'tile-society-17'); Reflect.set(next.player, 'road', { light: 0, dark: 0, trait: null });
   next.player.actions = { week, entries: next.player.needs.trainingSkill ? [{ seq: 0, action: 'training', npcId: null, outcome: 'done' }] : [], pending: null };
-  for (const npc of next.npcs) npc.interaction = structuredClone(EMPTY);
-  return next;
+  for (const npc of next.npcs) { npc.interaction = structuredClone(EMPTY); Reflect.set(npc, 'intent', null); Reflect.set(npc, 'arc', { stage: 0, stageWeek: week, road: null }); const random = core.npcLifeRandom(next.city.world.worldMetadata.worldSeed, npc.character.id + ':secret'); const id = random() < 15 / 100 ? ['spy', 'debtor', 'noble', 'thief'][Math.floor(random() * 4)] : null; Reflect.set(npc, 'secret', id === null ? null : { id, sinceWeek: week, revealed: false, answer: null }); }
+  return { city: next.city, outside: next.outside, npcs: next.npcs, bonds: [], player: next.player, profiles: next.profiles } as Session;
 }
 function exportText(state: unknown): string {
   const encoded = persistence.serializeCharacterLifeSave(state);
@@ -117,7 +117,7 @@ it('chains v14 Mansion conversion into v15 interaction conversion for portable a
     const bytes = source(name, 14), old = parse(bytes).state;
     const decoded = persistence.deserializeCharacterLifeSave(bytes);
     expect(decoded.success, name).toBe(true); if (!decoded.success) throw Error(decoded.error.message);
-    expect(decoded.state.city.society!.rulesetId, name).toBe('tile-society-16');
+    expect(decoded.state.city.society!.rulesetId, name).toBe('tile-society-17');
     expect(decoded.state.player.needs.graceEndsWeek).toBe(old.city.world.week + 8);
     expect(Reflect.get(decoded.state.player, 'actions')).toStrictEqual({ week: old.city.world.week, entries: [], pending: null });
     const rows = persistence.sessionToRecords('v14', old), before = JSON.stringify(rows);
@@ -128,12 +128,12 @@ it('chains v14 Mansion conversion into v15 interaction conversion for portable a
     const old = occupiedV14(level, residents), before = JSON.stringify(old);
     const actual = persistence.upgradeV14Session(old, 35) as Session | null;
     expect(actual).not.toBeNull(); if (!actual) throw Error('Occupied v14 source must upgrade');
-    expect(actual.city.society!.rulesetId).toBe('tile-society-16');
+    expect(actual.city.society!.rulesetId).toBe('tile-society-17');
     expect(actual.city.society!.mansion.rooms.slice(2).map(room => actual.npcs.filter(npc => npc.household.room === room.id).length)).toStrictEqual(counts);
     expect(actual.npcs[0].household.room).toBeNull();
     for (const npc of actual.npcs) {
       expect(npc.interaction).toStrictEqual(EMPTY);
-      expect(Object.keys(npc)).toStrictEqual(['character', 'traits', 'postTileId', 'life', 'household', 'interaction']);
+      expect(Object.keys(npc)).toStrictEqual(['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret']);
     }
     expect(actual.player.actions).toStrictEqual({ week: 35, entries: [], pending: null });
     const restored = v15(actual); (restored.city.society! as { rulesetId: string }).rulesetId = 'tile-society-14';
@@ -149,7 +149,7 @@ it('chains v14 Mansion conversion into v15 interaction conversion for portable a
 });
 
 it('refuses forged v15 fields and invalid current logs without repairing or refilling', () => {
-  const current = expectedV16(parse(source('life-new-game.json')).state);
+  const current = expectedV17(parse(source('life-new-game.json')).state);
   const entries: Entry[] = Array.from({ length: 5 }, (_, seq) => ({ seq, action: 'training', npcId: null, outcome: 'done' }));
   for (const log of [
     { week: 1, entries: [...entries, { ...entries[0], seq: 5 }], pending: null },
@@ -157,7 +157,7 @@ it('refuses forged v15 fields and invalid current logs without repairing or refi
     { week: 1, entries: [entries[0]], pending: { seq: 0, npcId: 'npc_w1_guild_0', action: 'date', part: null } },
   ]) {
     const candidate = structuredClone(current); candidate.player.actions = log as core.PlayerActionLog;
-    const bytes = envelope(candidate, 16), before = JSON.stringify(candidate);
+    const bytes = envelope(candidate, 17), before = JSON.stringify(candidate);
     expect(persistence.deserializeCharacterLifeSave(bytes)).toStrictEqual(INVALID);
     expect(JSON.stringify(candidate)).toBe(before);
     const rows = persistence.sessionToRecords('invalid-log', candidate), rowBytes = JSON.stringify(rows);
@@ -198,12 +198,25 @@ it('round-trips 100 NPCs with full histories and interaction state within one Mi
     const current = state as Session;
     for (const npc of current.npcs) {
       const before = JSON.stringify(npc), projected = structuredClone(npc); Reflect.deleteProperty(projected, 'interaction');
-      expect(Buffer.byteLength(before, 'utf8') - Buffer.byteLength(JSON.stringify(projected), 'utf8')).toBe(116);
-      npc.interaction = { weeksNeglected: 12, consentLocked: false, forcedThisTerm: 2, orderedRest: false, lastActionWeek: { talk: 1, gift: 2, date: 3, intimacy: 4, praise: 5, discipline: 6, orderRest: 7 } };
+      expect(Buffer.byteLength(before, 'utf8') - Buffer.byteLength(JSON.stringify(projected), 'utf8')).toBe(139);
+      npc.interaction = { weeksNeglected: 12, consentLocked: false, forcedThisTerm: 2, orderedRest: false, lastActionWeek: { talk: 1, gift: 2, date: 3, intimacy: 4, praise: 5, discipline: 6, orderRest: 7 }, lastRefusedWeek: null };
       for (const key of Object.keys(npc.life.history.counters)) npc.life.history.counters[key] = 1000;
       npc.life.history.recent = Array.from({ length: 20 }, (_, index) => ({ week: index + 1, kind: 'post-cleared' }));
     }
     current.player.actions = { week: current.city.world.week, entries: current.npcs.slice(0, 5).map((npc, seq) => ({ seq, action: 'talk', npcId: npc.character.id, outcome: 'done' })), pending: null };
+    const ids = current.npcs.map(npc => npc.character.id).sort();
+    const bonds: { a: string; b: string; closeness: number; rivalry: number; lovers: boolean; since: number }[] = [];
+    const add = (i: number, j: number) => {
+      const [a, b] = [ids[i], ids[j]].sort();
+      bonds.push({ a, b, closeness: 10, rivalry: 0, lovers: false, since: 1 });
+    };
+    for (let i = 0; i < 100; i++) { add(i, (i + 1) % 100); add(i, (i + 2) % 100); }
+    for (let i = 0; i < 50; i++) add(i, i + 50);
+    bonds.sort((a, b) => a.a < b.a ? -1 : a.a > b.a ? 1 : a.b < b.b ? -1 : a.b > b.b ? 1 : 0);
+    expect(bonds.length).toBe(250);
+    expect(new Set(bonds.map(bond => bond.a + '|' + bond.b)).size).toBe(250);
+    expect(ids.map(id => bonds.filter(bond => bond.a === id || bond.b === id).length)).toStrictEqual(Array<number>(100).fill(5));
+    Reflect.set(current, 'bonds', bonds);
     const text = exportText(current);
     expect(Buffer.byteLength(text, 'utf8')).toBeLessThanOrEqual(1048576);
     const decoded = persistence.deserializeCharacterLifeSave(text);
diff --git a/packages/simulation/src/__tests__/npc-interaction-simple.test.ts b/packages/simulation/src/__tests__/npc-interaction-simple.test.ts
index d13def44..71bff529 100644
--- a/packages/simulation/src/__tests__/npc-interaction-simple.test.ts
+++ b/packages/simulation/src/__tests__/npc-interaction-simple.test.ts
@@ -7,7 +7,7 @@ import { populate, stock, town } from './acquisition-fixture.js';
 type Action = 'talk' | 'gift' | 'praise' | 'discipline' | 'orderRest';
 interface Entry { seq: number; action: core.LogAction; npcId: string | null; outcome: core.ActionOutcome }
 interface Log { week: number; entries: Entry[]; pending: { seq: number; npcId: string; action: 'date' | 'intimacy'; part: core.SexPart | null } | null }
-interface Interaction { weeksNeglected: number; consentLocked: boolean; forcedThisTerm: number; orderedRest: boolean; lastActionWeek: Record<string, number> }
+interface Interaction { weeksNeglected: number; consentLocked: boolean; forcedThisTerm: number; orderedRest: boolean; lastActionWeek: Record<string, number>; lastRefusedWeek: number | null }
 type Session = Omit<core.CharacterLifeSessionState, 'player' | 'npcs'> & {
   player: core.PlayerCharacter & { actions: Log };
   npcs: (core.WorldNpc & { interaction: Interaction })[];
@@ -15,7 +15,7 @@ type Session = Omit<core.CharacterLifeSessionState, 'player' | 'npcs'> & {
 interface InteractionReport { actions: { npcId: string; action: string; outcome: string }[]; requests: string[]; expired: string[] }
 type Report = core.TileTrialReport & { interactions?: InteractionReport };
 type Success = Extract<CharacterLifeCommandResult, { success: true }> & { next: Session; report?: Readonly<Report> };
-const EMPTY = { weeksNeglected: 0, consentLocked: false, forcedThisTerm: 0, orderedRest: false, lastActionWeek: {} };
+const EMPTY = { weeksNeglected: 0, consentLocked: false, forcedThisTerm: 0, orderedRest: false, lastActionWeek: {}, lastRefusedWeek: null };
 const TEXT: Record<Action, string> = {
   talk: 'You talked with her.', gift: 'You gave her a gift.', praise: 'You praised her.',
   discipline: 'You disciplined her.', orderRest: 'You ordered her to rest.',
@@ -68,16 +68,16 @@ function bytes(state: Session): string {
   return encoded.text;
 }
 function imported(state: Session): Session {
-  const text = JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-16', state });
+  const text = JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-17', state });
   const decoded = deserializeCharacterLifeSave(text);
-  expect(decoded.success, 'Valid v16 hand-authored fixture must import through the real codec').toBe(true);
+  expect(decoded.success, 'Valid v17 hand-authored fixture must import through the real codec').toBe(true);
   if (!decoded.success) throw Error(decoded.error.message);
   expect(decoded.state).toStrictEqual(state);
   return decoded.state as Session;
 }
-function handAuthoredV16(state: Session): Session {
+function handAuthoredV17(state: Session): Session {
   const next = structuredClone(state);
-  next.city.society!.rulesetId = 'tile-society-16';
+  Reflect.set(next.city.society!, 'rulesetId', 'tile-society-17');
   if (!next.player.actions) next.player.actions = { week: next.city.world.week, entries: [], pending: null };
   for (const npc of next.npcs) if (!npc.interaction) npc.interaction = structuredClone(EMPTY);
   return next;
@@ -312,7 +312,7 @@ it('Player Training Yard join spends one point and leaving refunds none', () =>
 });
 
 it('a valid imported full log cannot refill through clear rejoin or reload', () => {
-  const candidate = handAuthoredV16(yard());
+  const candidate = handAuthoredV17(yard());
   candidate.player.actions = { week: candidate.city.world.week, entries: Array.from({ length: 5 }, (_, seq) => ({ seq, action: 'talk' as const, npcId: candidate.npcs[0].character.id, outcome: 'done' as const })), pending: null };
   const state = imported(candidate), before = bytes(state);
   expect(points(state)).toBe(0);
@@ -377,7 +377,7 @@ it('refuses stale revision and invalid payload atomically', () => {
     expect(bytes(state)).toBe(before);
   }
   const report = end(state).next; refuse(report, 'NPC_ACTION', { npcId, action: 'talk' }, 'FORBIDDEN');
-  const candidate = handAuthoredV16(yard(fixture(2)));
+  const candidate = handAuthoredV17(yard(fixture(2)));
   candidate.player.actions = { week: candidate.city.world.week, entries: [{ seq: 0, action: 'date', npcId: candidate.npcs[0].character.id, outcome: 'refused' }], pending: { seq: 0, npcId: candidate.npcs[0].character.id, action: 'date', part: null } };
   const pending = imported(candidate);
   for (const npc of pending.npcs) refuse(pending, 'NPC_ACTION', { npcId: npc.character.id, action: 'talk' }, 'REFUSAL_OPEN');
@@ -453,7 +453,7 @@ it('preserves deterministic complete End Week for 100 NPCs across60 weeks', () =
 
 it('ANSWER_NOTICE on an imported request follows C2 choice rules atomically', () => {
   for (const status of ['servant', 'slave', 'lifelong'] as const) {
-    const candidate = handAuthoredV16(fixture());
+    const candidate = handAuthoredV17(fixture());
     if (status === 'slave') {
       candidate.npcs[0].household.source = 'slave-market'; candidate.npcs[0].household.status = 'slave';
       candidate.npcs[0].household.contract = null; candidate.npcs[0].character.legalStatus = 'enslaved';
diff --git a/packages/simulation/src/__tests__/npc-life-week.test.ts b/packages/simulation/src/__tests__/npc-life-week.test.ts
index 558b0a7a..cafca2b3 100644
--- a/packages/simulation/src/__tests__/npc-life-week.test.ts
+++ b/packages/simulation/src/__tests__/npc-life-week.test.ts
@@ -224,7 +224,7 @@ describe('item context and Character Life integration', () => {
     for (const id of Object.keys(equipped)) if (id !== 'player') delete equipped[id];
     expect(isCharacterLifeSessionState(s)).toBe(true);
     const raw = { type: 'END_WEEK', expectedRevision: 0, expectedWeek: 1 };
-    const old = executeWorldNpcCityCommand({ city: s.city, outside: s.outside, npcs: [] }, raw, buildItemWeekContext(s));
+    const old = executeWorldNpcCityCommand({ city: s.city, outside: s.outside, npcs: [], bonds: [] }, raw, buildItemWeekContext(s));
     expect(old.success).toBe(true); if (!old.success) throw Error(old.error.message);
     const player = structuredClone(s.player);
     player.character.emotions.stress = 19;
diff --git a/packages/simulation/src/__tests__/smithy-data.test.ts b/packages/simulation/src/__tests__/smithy-data.test.ts
index e1062d40..18c260d3 100644
--- a/packages/simulation/src/__tests__/smithy-data.test.ts
+++ b/packages/simulation/src/__tests__/smithy-data.test.ts
@@ -19,7 +19,7 @@ function refused(state:TileTrialState,command:Record<string,unknown>,code:string
 }
 // Catches reserved Smithy, wrong tier/cost, and caps that do not follow level.
 it('starts ruleset 09 with the exact active Specialist Smithy staffed by Makers',()=>{
-  expect(createSocietyState().society!.rulesetId).toBe('tile-society-16');
+  expect(createSocietyState().society!.rulesetId).toBe('tile-society-17');
   expect(TRIAL_BUILDINGS.smithy).toEqual({name:'Smithy',operation:'society',terrain:['town'],maxLevel:2,maxWorkers:1,cost:{gold:10000,wood:6000,iron:6000},upkeepMilli:1000});
   expect(SOCIETY_BUILDINGS.smithy).toEqual({tier:'specialist',staff:'makers',reserved:false});
 });
diff --git a/packages/ui/src/__tests__/character-life-session.test.ts b/packages/ui/src/__tests__/character-life-session.test.ts
index a3453443..902b85c5 100644
--- a/packages/ui/src/__tests__/character-life-session.test.ts
+++ b/packages/ui/src/__tests__/character-life-session.test.ts
@@ -98,7 +98,7 @@ it.each(['stale', 'NPC-world session', 'invalid player', 'invalid profiles', 're
   if (kind === 'invalid profiles') loaded.profiles.reverse();
   if (kind === 'report phase') loaded.city.phase = 'report';
   const before = structuredClone(live), saved = structuredClone(loaded);
-  const input = kind === 'NPC-world session' ? { city: loaded.city, outside: loaded.outside, npcs: loaded.npcs }
+  const input = kind === 'NPC-world session' ? { city: loaded.city, outside: loaded.outside, npcs: loaded.npcs, bonds: Reflect.get(loaded, 'bonds') }
     : kind === 'original get' ? new Proxy(loaded, { get() { throw Error('must not run'); } }) : loaded;
   const result = prepareCharacterLifeLoad(live, input, expected);
   expect(result.success).toBe(kind === 'original get');
diff --git a/packages/ui/src/__tests__/npc-interaction-forecast.test.ts b/packages/ui/src/__tests__/npc-interaction-forecast.test.ts
index 2b95f021..b9478e8a 100644
--- a/packages/ui/src/__tests__/npc-interaction-forecast.test.ts
+++ b/packages/ui/src/__tests__/npc-interaction-forecast.test.ts
@@ -11,7 +11,7 @@ import { projectMansionWeek } from '../mansion-projection.js';
 
 interface Entry { seq: number; action: core.LogAction; npcId: string | null; outcome: core.ActionOutcome }
 interface Log { week: number; entries: Entry[]; pending: { seq: number; npcId: string; action: 'date' | 'intimacy'; part: core.SexPart | null } | null }
-interface Interaction { weeksNeglected: number; consentLocked: boolean; forcedThisTerm: number; orderedRest: boolean; lastActionWeek: Record<string, number> }
+interface Interaction { weeksNeglected: number; consentLocked: boolean; forcedThisTerm: number; orderedRest: boolean; lastActionWeek: Record<string, number>; lastRefusedWeek: number | null }
 type Session = Omit<core.CharacterLifeSessionState, 'player' | 'npcs'> & {
   player: core.PlayerCharacter & { actions: Log };
   npcs: (core.WorldNpc & { interaction: Interaction })[];
@@ -19,7 +19,7 @@ type Session = Omit<core.CharacterLifeSessionState, 'player' | 'npcs'> & {
 interface InteractionReport { actions: { npcId: string; action: string; outcome: string }[]; requests: string[]; expired: string[] }
 type Report = core.TileTrialReport & { interactions?: InteractionReport };
 type Success = Extract<CharacterLifeCommandResult, { success: true }> & { next: Session; report?: Readonly<Report> };
-const EMPTY = { weeksNeglected: 0, consentLocked: false, forcedThisTerm: 0, orderedRest: false, lastActionWeek: {} };
+const EMPTY = { weeksNeglected: 0, consentLocked: false, forcedThisTerm: 0, orderedRest: false, lastActionWeek: {}, lastRefusedWeek: null };
 
 function fixture(count = 1): Session {
   const state = town(); populate(state, Array<string>(count).fill('estate-2'));
@@ -54,17 +54,17 @@ function bytes(state: Session): string {
 }
 
 function imported(state: Session): Session {
-  const text = JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-16', state });
+  const text = JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-17', state });
   const decoded = deserializeCharacterLifeSave(text);
-  expect(decoded.success, 'Valid v16 hand-authored fixture must import through the real codec').toBe(true);
+  expect(decoded.success, 'Valid v17 hand-authored fixture must import through the real codec').toBe(true);
   if (!decoded.success) throw Error(decoded.error.message);
   expect(decoded.state).toStrictEqual(state);
   return decoded.state as Session;
 }
 
-function handAuthoredV16(state: Session): Session {
+function handAuthoredV17(state: Session): Session {
   const next = structuredClone(state);
-  next.city.society!.rulesetId = 'tile-society-16';
+  Reflect.set(next.city.society!, 'rulesetId', 'tile-society-17');
   if (!next.player.actions) next.player.actions = { week: next.city.world.week, entries: [], pending: null };
   for (const npc of next.npcs) if (!npc.interaction) npc.interaction = structuredClone(EMPTY);
   return next;
@@ -97,7 +97,7 @@ it('ordered rest forecasts use the same paid-wage opening as End Week', () => {
   template.city.society!.items.equipped[npcId] = { necklace: { id: itemId, defId: 'ledger-of-plenty' } };
   expect(template.npcs[0].household.contract!.wageMilli).toBe(2000);
   for (const [gold, wages, capacity, completed, retained] of [[1999, 0, 1, 1, 2], [2000, 2000, 0, 0, 3], [2001, 2000, 0, 0, 3], [1000000, 2000, 1, 1, 2]]) {
-    const candidate = handAuthoredV16(template); candidate.npcs[0].interaction.orderedRest = true; stock(candidate).gold = gold;
+    const candidate = handAuthoredV17(template); candidate.npcs[0].interaction.orderedRest = true; stock(candidate).gold = gold;
     const state = imported(candidate), before = bytes(state), opening = payNpcWages(state).session;
     const context = core.buildItemWeekContext(opening);
     expect({ postSkills: context.postSkills, postTraits: context.postTraits }).toStrictEqual({ postSkills: {}, postTraits: {} });
diff --git a/packages/ui/src/__tests__/v14-load.test.ts b/packages/ui/src/__tests__/v14-load.test.ts
index 7363b6f3..f5f37bb3 100644
--- a/packages/ui/src/__tests__/v14-load.test.ts
+++ b/packages/ui/src/__tests__/v14-load.test.ts
@@ -18,11 +18,11 @@ it('prepares decoded World and NPC World v14 states with their own shapes', () =
   if (!live) throw Error('World fixture refused.');
   const before = JSON.stringify(world);
   const prepared = prepareWorldSessionLoad(live, world, live.city.revision);
-  expect(prepared.success ? prepared.next.city.society?.rulesetId : null).toBe('tile-society-16');
-  const preparedNpc = prepareNpcWorldSessionLoad({ ...live, npcs: [] }, { ...world, npcs: [] }, live.city.revision);
+  expect(prepared.success ? prepared.next.city.society?.rulesetId : null).toBe('tile-society-17');
+  const preparedNpc = prepareNpcWorldSessionLoad({ ...live, npcs: [], ...{ bonds: [] } }, { ...world, npcs: [] }, live.city.revision);
   expect(preparedNpc.success).toBe(true);
   if (!preparedNpc.success) throw Error(preparedNpc.message);
-  expect(Object.keys(preparedNpc.next)).toEqual(['city', 'outside', 'npcs']);
+  expect(Object.keys(preparedNpc.next)).toEqual(['city', 'outside', 'npcs', 'bonds']);
   expect(preparedNpc.next.npcs).toEqual([]);
   expect(JSON.stringify(world)).toBe(before);
 });
@@ -62,7 +62,7 @@ it.each(['legacy', 'rows', 'detached rows'] as const)('loads v14 %s without writ
   expect(removals).toBe(0);
   expect(await saveLocalCharacterLife(loaded.state, deps)).toEqual({ success: true, replaced: medium !== 'legacy' });
   const meta = (await store.read('main'))?.find(row => row.table === 'meta')?.value as { rulesetId?: unknown } | undefined;
-  expect(meta?.rulesetId).toBe('tile-society-16');
+  expect(meta?.rulesetId).toBe('tile-society-17');
 });
 
 it.each(['legacy', 'rows'] as const)('rejects damaged v14 %s without adding a migration marker', async medium => {
@@ -80,7 +80,7 @@ it.each(['missing', 'current'] as const)('does not mark a damaged nested v14 che
   const envelope = parsed(), store = persistence.createMemoryGameStore();
   envelope.state.player.purse.moneyMilli = -1;
   if (version === 'missing') delete envelope.cityRulesetId;
-  else envelope.cityRulesetId = 'tile-society-16';
+  else envelope.cityRulesetId = 'tile-society-17';
   const originalText = JSON.stringify(envelope);
   const deps = { store, legacy: { getItem: () => originalText, removeItem: () => { throw Error('Unexpected localStorage write'); } } };
   const result = await readLocalCharacterLife(deps);
@@ -121,13 +121,13 @@ it('preserves a damaged v14 slot installed after the preliminary read', async ()
   expect(result).toEqual({ success: false, message: oldLocalMessage });
 });
 
-it.each(['intact v14', 'v14 missing city', 'v15 missing city', 'v16 missing city'] as const)(
+it.each(['intact v14', 'v14 missing city', 'v15 missing city', 'v16 missing city', 'v17 missing city'] as const)(
   'R3-01 preserves %s with metadata inserted after the preliminary read in memory',
   async incoming => {
     const backup = readFileSync(new URL('society-v16/life-new-game.json', fixtures), 'utf8');
     const state = incoming === 'v15 missing city'
       ? JSON.parse(readFileSync(new URL('society-v15/life-new-game.json', fixtures), 'utf8')).state
-      : incoming === 'v16 missing city' ? JSON.parse(backup).state : parsed().state;
+      : incoming === 'v16 missing city' ? JSON.parse(readFileSync(new URL('society-v16/life-new-game.json', fixtures), 'utf8')).state : incoming === 'v17 missing city' ? (() => { const current = JSON.parse(backup).state; current.city.society.rulesetId = 'tile-society-17'; current.bonds = []; current.player.road = { light: 0, dark: 0, trait: null }; return current; })() : parsed().state;
     const rows = persistence.sessionToRecords('main', state).filter(row => incoming === 'intact v14' || row.table !== 'city');
     const store = persistence.createMemoryGameStore();
     const wrapped = { ...store, async read(slot: string) {
diff --git a/packages/ui/src/__tests__/world-session.test.ts b/packages/ui/src/__tests__/world-session.test.ts
index 4ad63636..251fbe8e 100644
--- a/packages/ui/src/__tests__/world-session.test.ts
+++ b/packages/ui/src/__tests__/world-session.test.ts
@@ -92,7 +92,7 @@ it.each(['city getter', 'outside getter', 'toJSON', 'cycle', 'revoked', 'invalid
 it('T-4: keeps preparing a valid decoded checkpoint at the byte cap even when canonical encoding expands', () => {
   const loaded = session(), settlement = loaded.city.world.settlements.settlement_haven_01;
   settlement.inventory.gold = 1000; settlement.name = 'x';
-  const text = () => JSON.stringify({ format: 'haven.world-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-16', state: loaded });
+  const text = () => JSON.stringify({ format: 'haven.world-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-17', state: loaded });
   settlement.name = 'x'.repeat(TILE_SAVE_MAX_BYTES - new TextEncoder().encode(text()).length + 2);
   const compact = text().replace('"gold":1000', '"gold":1e3');
   expect(new TextEncoder().encode(compact).length).toBe(TILE_SAVE_MAX_BYTES);
diff --git a/tests/e2e/mansion-rooms.spec.ts b/tests/e2e/mansion-rooms.spec.ts
index 1d8a266b..7bdd5191 100644
--- a/tests/e2e/mansion-rooms.spec.ts
+++ b/tests/e2e/mansion-rooms.spec.ts
@@ -71,7 +71,7 @@ test('imports a real v14 file at the title and opens the existing Report from th
   await keyActivate(page, rooms.getByRole('button', { name: 'Open Report' }));
   await expect(page.locator('#life-nav-report')).toHaveAttribute('aria-current', 'page');
   await expect(page.locator('#life-reports-heading')).toBeFocused();
-  expect((await exportLife(page)).city.society?.rulesetId).toBe('tile-society-16');
+  expect((await exportLife(page)).city.society?.rulesetId).toBe('tile-society-17');
 });
 
 test('keeps both checkpoint copies when a v14 upgrade fails or a v16 file is damaged', async ({ page }) => {
@@ -134,7 +134,7 @@ test('continues a v14 IndexedDB slot with NPCs, workshop rows and an existing mi
   Object.assign(savedNpc.household, { home: 'estate-1', room: 'room-3' });
 
   // Project the current detached rows to the archived v14 writer layout.
-  const rows = sessionToRecords('main', state);
+  const rows = sessionToRecords('main', state).filter(row => !(row.table === 'world' && row.id === 'bonds'));
   for (const row of rows) {
     if (row.table === 'meta') Object.assign(row.value as object, { rulesetId: 'tile-society-14' });
     if (row.table === 'city') {
@@ -144,9 +144,9 @@ test('continues a v14 IndexedDB slot with NPCs, workshop rows and an existing mi
     }
     if (row.table === 'characters') {
       const value = row.value as { kind: 'player'; player: Record<string, unknown> } | { kind: 'npc'; npc: { household: Record<string, unknown>; interaction?: unknown } };
-      if (value.kind === 'player') { delete value.player.needs; delete value.player.actions; }
+      if (value.kind === 'player') { delete value.player.needs; delete value.player.actions; delete value.player.road; }
       else {
-        delete value.npc.interaction;
+        delete value.npc.interaction; for (const key of ['intent', 'arc', 'secret']) Reflect.deleteProperty(value.npc, key);
         const { household } = value.npc;
         delete household.room;
         delete household.role;
@@ -167,7 +167,7 @@ test('continues a v14 IndexedDB slot with NPCs, workshop rows and an existing mi
   await page.getByRole('button', { name: 'Continue', exact: true }).click();
   expect(await readStoredRecords(page)).toEqual(before);
   const loaded = await exportLife(page);
-  expect(loaded.city.society?.rulesetId).toBe('tile-society-16');
+  expect(loaded.city.society?.rulesetId).toBe('tile-society-17');
   expect(loaded.player.needs.graceEndsWeek).toBe(state.city.world.week + 8);
   expect(loaded.npcs).toEqual(state.npcs);
   expect(loaded.city.society?.items.workshops?.['spec-2']).toEqual(workshop);
@@ -189,7 +189,7 @@ test('successfully imports a v14 checkpoint in game without writing the local sl
   const loaded = await exportLife(page);
   expect(loaded.outside.seed).toBe(saved.outside.seed);
   expect(loaded.city.world.week).toBe(saved.city.world.week);
-  expect(loaded.city.society?.rulesetId).toBe('tile-society-16');
+  expect(loaded.city.society?.rulesetId).toBe('tile-society-17');
   expect(loaded.player.needs.graceEndsWeek).toBe(saved.city.world.week + 8);
   expect(await activity()).toEqual({ readwrite: 0, writes: [] });
   expect(await readStoredRecords(page)).toEqual(before);
@@ -345,7 +345,7 @@ for (const incoming of ['intact v14', 'v14 missing city', 'v15 missing city', 'v
     });
 
     if (incoming === 'intact v14') {
-      expect(result.success ? result.state.city.society?.rulesetId : null).toBe('tile-society-16');
+      expect(result.success ? result.state.city.society?.rulesetId : null).toBe('tile-society-17');
     } else {
       expect(result).toEqual({
         success: false,
diff --git a/tests/e2e/society.spec.ts b/tests/e2e/society.spec.ts
index 72dd6d89..ce411537 100644
--- a/tests/e2e/society.spec.ts
+++ b/tests/e2e/society.spec.ts
@@ -14,7 +14,7 @@ function rich(){const s=makeLife(20261028);Object.assign(s.city.world.settlement
 for(const url of ['/','/?mode=weekly','/?mode=tiles','/?mode=population','/?mode=world','/?mode=world-npc','/?mode=world-life']){
  test(`one society New Game at ${url}`,async({page})=>{
   await page.goto(url);await expect(button(page,'New Game')).toBeVisible();await button(page,'New Game').click();await page.getByLabel('Name',{exact:true}).fill('Synthetic Keeper');await page.getByRole('tab',{name:'Review',exact:true}).click();await button(page,'Create character').click();
-  const saved=await exportLife(page);expect(saved.city.society!.rulesetId).toBe('tile-society-16');
+  const saved=await exportLife(page);expect(saved.city.society!.rulesetId).toBe('tile-society-17');
   const dialog=await population(page);
   for(const [id,count,limit] of [['free',55,70],['makers',20,25],['luminaries',12,18],['merchants',13,15],['bound',0,0]] as const){const row=dialog.getByTestId(`society-class-${id}`);await expect(row).toContainText(`Count: ${count}`);await expect(row).toContainText('Satisfaction: 80 / 100');await expect(row).toContainText(`Housing (planned): ${count} / ${limit}`);}
  });
diff --git a/tests/e2e/tile-save.spec.ts b/tests/e2e/tile-save.spec.ts
index 3f26ef72..cd6e9e96 100644
--- a/tests/e2e/tile-save.spec.ts
+++ b/tests/e2e/tile-save.spec.ts
@@ -9,7 +9,7 @@ test('exports a real file, restores a multiweek plan and resumes the same econom
  let s=await boot(page,fundedLife());
  for(const [tileId,typeId,workers] of [['forest-1','logging',2],['ore-1','mine',1],['plain-2','workshop',1],['spec-2','town-market',0]] as const){s=await act(page,s,'BUILD',{tileId,typeId});if(workers)s=await act(page,s,'SET_WORKERS',{tileId,workers});}
  s=await week(page,s);s=await act(page,s,'UPGRADE',{tileId:'spec-2'});s=await week(page,s);s=await act(page,s,'REPLACE',{tileId:'spec-2',typeId:'counting-house'});s=await act(page,s,'SET_ENABLED',{tileId:'forest-1',enabled:false});
- const text=await encoded(page),saved=JSON.parse(text);expect({format:saved.format,schemaVersion:saved.schemaVersion,cityRulesetId:saved.cityRulesetId,phase:saved.state.city.phase,week:saved.state.city.world.week}).toEqual({format:'haven.character-life-session.save',schemaVersion:1,cityRulesetId:'tile-society-16',phase:'planning',week:3});
+ const text=await encoded(page),saved=JSON.parse(text);expect({format:saved.format,schemaVersion:saved.schemaVersion,cityRulesetId:saved.cityRulesetId,phase:saved.state.city.phase,week:saved.state.city.world.week}).toEqual({format:'haven.character-life-session.save',schemaVersion:1,cityRulesetId:'tile-society-17',phase:'planning',week:3});
  const resolved=executeCharacterLifeCommand(s,{type:'END_WEEK',expectedRevision:s.city.revision,expectedWeek:3});if(!resolved.success||!resolved.report)throw Error();await page.getByTestId('life-end-week').click();await expectReport(page,resolved.report);await go(page,'session');await expect(page.getByRole('button',{name:'Export checkpoint',exact:true})).toBeDisabled();await expect(page.getByLabel('Import checkpoint',{exact:true})).toBeDisabled();await go(page,'reports');await page.getByRole('button',{name:'Plan next week',exact:true}).click();await put(page,text);await expect(notice(page)).toContainText('Checkpoint imported');await expect(page.getByTestId('trial-tile-forest-1')).toContainText('Paused');await expect(page.getByTestId('trial-tile-spec-2')).toContainText('Counting House');
  await page.getByTestId('life-end-week').click();await expectReport(page,resolved.report);await page.reload();await expect(page.getByRole('button',{name:'New Game',exact:true})).toBeVisible();await put(page,text);const restored=await exportLife(page);expect({...restored,city:{...restored.city,revision:s.city.revision}}).toEqual(s);
 });
diff --git a/tests/e2e/world-session.spec.ts b/tests/e2e/world-session.spec.ts
index b0f11b32..a440735f 100644
--- a/tests/e2e/world-session.spec.ts
+++ b/tests/e2e/world-session.spec.ts
@@ -20,7 +20,7 @@ const settle=(page:Page)=>page.evaluate(()=>new Promise(resolve=>setTimeout(reso
 async function observed(page:Page){return {phase:await page.locator('aside').evaluate(el=>{const copy=el.cloneNode(true) as Element;copy.querySelectorAll('[data-life-error]').forEach(n=>n.remove());return copy.textContent;}),stocks:await page.getByTestId('trial-stocks').textContent(),outside:await page.locator('[aria-label="Outside world"]').textContent(),revision:await page.getByTestId('life-shell').getAttribute('data-revision'),report:await reportRegion(page).textContent()};}
 async function fresh(page:Page){await page.goto('/?mode=world');await page.getByRole('button',{name:'New Game',exact:true}).click();await page.getByLabel('Name',{exact:true}).fill('Synthetic Keeper');await page.getByRole('tab',{name:'Review',exact:true}).click();await page.getByRole('button',{name:'Create character',exact:true}).click();}
 test('U7: fresh seeds differ but summary and rendered metadata reveal no hidden world data',async({page})=>{
- await page.addInitScript(()=>{Object.defineProperty(crypto,'getRandomValues',{value:(array:Uint32Array)=>{const draw=Number(sessionStorage.getItem('test-world-seed-draw')??'0');sessionStorage.setItem('test-world-seed-draw',String(draw+1));array[0]=draw===0?0:4294967295;return array;}});});await fresh(page);const region=page.getByRole('region',{name:'Outside world',exact:true});const disclosure=region.locator('summary');await disclosure.click();const summary=await region.innerText(),a=await exportLife(page);expect(summary).toContain('90');expect(summary).toContain('80');expect(summary).toContain('Exploration is not available yet.');expect(a.city.society!.rulesetId).toBe('tile-society-16');expect(a.city.goodsStock!.amountMilli).toBe(30000);expect(a.outside.tiles.filter(t=>t.owner!==null)).toHaveLength(10);await go(page,'city');const metadata=await region.evaluate(root=>[root,...root.querySelectorAll('*')].flatMap(el=>[...el.attributes].filter(a=>a.name.startsWith('data-')||a.name.startsWith('aria-')||a.name==='title').map(a=>a.value)));expect(metadata.join(' ')).not.toMatch(/o\d{2}|seed|loot|deposit|wheat|wood|iron/i);expect(metadata).not.toContain(String(a.outside.seed));expect(summary).not.toMatch(/o\d{2}|seed|loot|deposit|wheat|wood|iron/i);await page.reload();await fresh(page);await page.getByRole('region',{name:'Outside world',exact:true}).locator('summary').click();expect(await region.innerText()).toBe(summary);const b=await exportLife(page);expect(b.outside.seed).not.toBe(a.outside.seed);
+ await page.addInitScript(()=>{Object.defineProperty(crypto,'getRandomValues',{value:(array:Uint32Array)=>{const draw=Number(sessionStorage.getItem('test-world-seed-draw')??'0');sessionStorage.setItem('test-world-seed-draw',String(draw+1));array[0]=draw===0?0:4294967295;return array;}});});await fresh(page);const region=page.getByRole('region',{name:'Outside world',exact:true});const disclosure=region.locator('summary');await disclosure.click();const summary=await region.innerText(),a=await exportLife(page);expect(summary).toContain('90');expect(summary).toContain('80');expect(summary).toContain('Exploration is not available yet.');expect(a.city.society!.rulesetId).toBe('tile-society-17');expect(a.city.goodsStock!.amountMilli).toBe(30000);expect(a.outside.tiles.filter(t=>t.owner!==null)).toHaveLength(10);await go(page,'city');const metadata=await region.evaluate(root=>[root,...root.querySelectorAll('*')].flatMap(el=>[...el.attributes].filter(a=>a.name.startsWith('data-')||a.name.startsWith('aria-')||a.name==='title').map(a=>a.value)));expect(metadata.join(' ')).not.toMatch(/o\d{2}|seed|loot|deposit|wheat|wood|iron/i);expect(metadata).not.toContain(String(a.outside.seed));expect(summary).not.toMatch(/o\d{2}|seed|loot|deposit|wheat|wood|iron/i);await page.reload();await fresh(page);await page.getByRole('region',{name:'Outside world',exact:true}).locator('summary').click();expect(await region.innerText()).toBe(summary);const b=await exportLife(page);expect(b.outside.seed).not.toBe(a.outside.seed);
 });
 test('U2: End Week while import is pending rejects both halves and preserves all three slots',async({page})=>{
  const s=await boot(page);await seedOld(page);await save(page);const data=JSON.parse(await encoded(page));data.state.outside.tiles[10].owner='player';data.state.outside.tiles[10].knownBy=['player'];await delayReads(page);await put(page,JSON.stringify(data));await pending(page,1);await page.getByTestId('life-end-week').click();const before=await observed(page),bytes=await slots(page);await release(page,0);await expect(page.getByRole('alert')).toBeVisible();expect(await observed(page)).toEqual(before);expect(await slots(page)).toEqual(bytes);await go(page,'reports');await page.getByRole('button',{name:'Plan next week',exact:true}).click();const resolved=executeCharacterLifeCommand(s,{type:'END_WEEK',expectedRevision:s.city.revision,expectedWeek:1});if(!resolved.success)throw Error();const next=executeCharacterLifeCommand(resolved.next,{type:'NEXT_WEEK',expectedRevision:resolved.next.city.revision});if(!next.success)throw Error();expect(await exportLife(page)).toEqual(next.next);
```
<!-- RED-DIFF-END -->
