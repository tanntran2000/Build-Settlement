# Correction 4 oracle review

All 45 D1-edited and five D1-new test files were read before further test execution. The snippets below retain line numbers after the two approved ordering edits. They are an inspection aid; no automated replacement was applied to any other file.

## packages/core/src/mansion/__tests__/shape.test.ts

No Player road/session bonds construction or key pin.

## packages/core/src/trial/__tests__/crime.test.ts

No Player road/session bonds construction or key pin.

## packages/core/src/trial/__tests__/crisis.test.ts

No Player road/session bonds construction or key pin.

## packages/core/src/trial/__tests__/items.test.ts

No Player road/session bonds construction or key pin.

## packages/core/src/trial/__tests__/law.test.ts

No Player road/session bonds construction or key pin.

## packages/core/src/trial/__tests__/order.test.ts

No Player road/session bonds construction or key pin.

## packages/core/src/trial/__tests__/outside.test.ts

No Player road/session bonds construction or key pin.

## packages/core/src/trial/__tests__/society-p7b.test.ts

No Player road/session bonds construction or key pin.

## packages/core/src/trial/__tests__/society.test.ts

No Player road/session bonds construction or key pin.

## packages/core/src/world/__tests__/session.test.ts

No Player road/session bonds construction or key pin.

## packages/core/src/character/__tests__/validate.test.ts

```ts
24:   profile.appearance = { ...profile.appearance, presentation: 'androgynous', measurements: { chestCm: 86, waistCm: 68, hipsCm: 92, disclosure: 'known' } };
25:   profile.private = { intimateHistory: { value: 'some', disclosure: 'known' } };
26:   return { character: playerCharacter(), profile, purse: { moneyMilli: 0, levyPercent: 0, donatedThisWeekMilli: 0, robbery: null }, needs: { lust: 0, arousal: 0, graceEndsWeek: 9, trainingSkill: null }, actions: { week: 1, entries: [], pending: null }, road: { light: 0, dark: 0, trait: null } };
27: };
28: const lifeSession = () => { const r = createNpcWorldSession(0); if (!r.success) throw Error(r.error.message); return withNpcs({ ...r.value, player: player(), profiles: [] as CharacterProfile[] }, NPC_TEST_KEYS); };
214: 
215:     const accessorTargets: [string, (s: Mutable) => [Mutable, string]][] = [
216:       ...['city', 'outside', 'npcs', 'bonds', 'player', 'profiles'].map(key =>
217:         [key, (s: Mutable): [Mutable, string] => [s, key]] as [string, (s: Mutable) => [Mutable, string]]),
218:       ['city tiles', s => [s.city, 'tiles']],
```

## packages/core/src/interaction/__tests__/npc-interaction-data.test.ts

```ts
147: });
148: 
149: it('new game appends the Player road and generated NPC intent arc and secret', () => {
150:   const made = core.createCharacterLifeSession(42, { ...core.DEFAULT_PLAYER_DRAFT, currentName: 'Synthetic Keeper' });
151:   expect(made.success).toBe(true); if (!made.success) throw Error(made.error.message);
152:   expect(Object.keys(made.value.player)).toStrictEqual(['character', 'profile', 'purse', 'needs', 'actions', 'road']);
153:   expect(Reflect.get(made.value.player, 'actions')).toStrictEqual({ week: 1, entries: [], pending: null });
154:   for (const source of ['guild', 'auction-house', 'slave-market'] as const) {
```

## packages/core/src/world/__tests__/npc-life.test.ts

No Player road/session bonds construction or key pin.

## packages/core/src/world/__tests__/npc-generator.test.ts

```ts
128:       }
129:     }
130:     expect([...seen].sort()).toStrictEqual(['ashfield', 'greywater', 'northreach', 'saltmere', 'sunroad']);
131:     expect(grannies).toBe(46);
132:     expect(measurementRows).toBeGreaterThan(0);
245: 
246:   const rejected = [
247:     [['originCulture', 'frontier'], undefined, 'originCulture.frontier: expected northreach | saltmere | greywater | ashfield | sunroad'],
248:     [['originCulture', 'frontier'], 'unknown', 'originCulture.frontier: expected northreach | saltmere | greywater | ashfield | sunroad'],
249:     [['cultures', 'northreach', 'given'], [], 'northreach.given: expected nonempty dense array'],
250:     [['cultures', 'northreach', 'epithets'], ['Alder', 'Alder'], 'northreach.epithets: expected unique entries'],
```

## packages/core/src/__tests__/catalog-data.test.ts

No Player road/session bonds construction or key pin.

## packages/persistence/src/__tests__/character-life-save.test.ts

No Player road/session bonds construction or key pin.

## packages/persistence/src/__tests__/item-records.test.ts

No Player road/session bonds construction or key pin.

## packages/persistence/src/__tests__/items-rebuild-order.test.ts

No Player road/session bonds construction or key pin.

## packages/persistence/src/__tests__/npc-life-records.test.ts

No Player road/session bonds construction or key pin.

## packages/persistence/src/__tests__/session-records.test.ts

```ts
66:   current.city.society!.items.nextItemId = 2;
67:   current.city.society!.items.equipped[npcId] = { necklace: { id: 1, defId: 'rare-necklace' } };
68:   const rows = sessionToRecords('main', current).filter(row => !(row.table === 'world' && row.id === 'bonds'));
69:   const meta = rows.find(row => row.table === 'meta')!.value as { rulesetId: string };
70:   const city = rows.find(row => row.table === 'city')!.value as { society: { rulesetId: string; acquisition?: unknown; difficulty?: unknown; mansion?: unknown } };
74:   delete city.society.difficulty;
75:   delete city.society.mansion;
76:   const playerRow = rows.find(row => row.table === 'characters' && row.id === 'player')!.value as { player: { purse?: unknown; needs?: unknown; actions?: unknown; road?: unknown } };
77:   const { purse, needs, actions, road, ...historicalPlayer } = playerRow.player;
78:   playerRow.player = historicalPlayer;
79:   const historicalNpcs = current.npcs.map(value => { const { interaction, intent, arc, secret, household: { room, role, training, ...household }, ...npc } = value as typeof value & { intent?: unknown; arc?: unknown; secret?: unknown }; return { ...npc, household }; });
```

## packages/persistence/src/__tests__/society-new-game-fixture.test.ts

No Player road/session bonds construction or key pin.

## packages/persistence/src/__tests__/society-v9-fixture.test.ts

No Player road/session bonds construction or key pin.

## packages/persistence/src/__tests__/upgrade-v14.test.ts

```ts
50:     delete npc.household.training;
51:   }
52:   delete old.player.actions; delete old.player.road; delete old.bonds;
53:   delete old.player.needs;
54:   delete old.city.society.mansion;
73:   oldFields.city.society.rulesetId = 'tile-society-14';
74:   delete oldFields.city.society.mansion;
75:   delete oldFields.player.actions; delete oldFields.player.road; delete oldFields.bonds;
76:   delete oldFields.player.needs;
77:   for (const npc of oldFields.npcs) {
```

## packages/persistence/src/__tests__/upgrade-v15.test.ts

```ts
28:   const old = structuredClone(state) as Session;
29:   (old.city.society! as { rulesetId: string }).rulesetId = 'tile-society-15';
30:   Reflect.deleteProperty(old.player, 'actions'); Reflect.deleteProperty(old.player, 'road'); Reflect.deleteProperty(old, 'bonds');
31:   for (const npc of old.npcs) { Reflect.deleteProperty(npc, 'interaction'); for (const key of ['intent', 'arc', 'secret']) Reflect.deleteProperty(npc, key); }
32:   return old;
35:   const next = structuredClone(old) as Session, week = next.city.world.week;
36:   Reflect.set(next.city.society!, 'rulesetId', 'tile-society-17');
37:   next.player.actions = { week, entries: next.player.needs.trainingSkill ? [{ seq: 0, action: 'training', npcId: null, outcome: 'done' }] : [], pending: null }; Reflect.set(next.player, 'road', { light: 0, dark: 0, trait: null });
38:   for (const npc of next.npcs) { npc.interaction = structuredClone(EMPTY); Reflect.set(npc, 'intent', null); Reflect.set(npc, 'arc', { stage: 0, stageWeek: week, road: null }); const random = core.npcLifeRandom(next.city.world.worldMetadata.worldSeed, npc.character.id + ':secret'); const id = random() < 15 / 100 ? ['spy', 'debtor', 'noble', 'thief'][Math.floor(random() * 4)] : null; Reflect.set(npc, 'secret', id === null ? null : { id, sinceWeek: week, revealed: false, answer: null }); }
39:   return { city: next.city, outside: next.outside, npcs: next.npcs, bonds: [], player: next.player, profiles: next.profiles } as Session;
40: }
41: function restoreV15(next: core.CharacterLifeSessionState): string {
58:     const expected = expectedV17(old.state);
59:     expect(decoded.state).toStrictEqual(expected);
60:     expect(Object.keys(decoded.state.player)).toStrictEqual(['character', 'profile', 'purse', 'needs', 'actions', 'road']);
61:     const wanted = JSON.stringify({ ...old, cityRulesetId: 'tile-society-17', state: expected });
62:     expect(exportText(decoded.state)).toBe(wanted);
```

## packages/simulation/src/__tests__/craft-week.test.ts

No Player road/session bonds construction or key pin.

## packages/simulation/src/__tests__/crisis-fixtures.test.ts

No Player road/session bonds construction or key pin.

## packages/simulation/src/__tests__/household-week.test.ts

No Player road/session bonds construction or key pin.

## packages/simulation/src/__tests__/law-fixture.test.ts

No Player road/session bonds construction or key pin.

## packages/simulation/src/__tests__/npc-homes.test.ts

No Player road/session bonds construction or key pin.

## packages/simulation/src/__tests__/npc-interaction-imports.test.ts

```ts
33:   const old = structuredClone(state) as Session;
34:   (old.city.society! as { rulesetId: string }).rulesetId = 'tile-society-15';
35:   Reflect.deleteProperty(old.player, 'actions'); Reflect.deleteProperty(old.player, 'road'); Reflect.deleteProperty(old, 'bonds');
36:   for (const npc of old.npcs) { Reflect.deleteProperty(npc, 'interaction'); for (const key of ['intent', 'arc', 'secret']) Reflect.deleteProperty(npc, key); }
37:   return old;
40:   const next = structuredClone(old) as Session, week = next.city.world.week;
41:   Reflect.set(next.city.society!, 'rulesetId', 'tile-society-17');
42:   next.player.actions = { week, entries: next.player.needs.trainingSkill ? [{ seq: 0, action: 'training', npcId: null, outcome: 'done' }] : [], pending: null }; Reflect.set(next.player, 'road', { light: 0, dark: 0, trait: null });
43:   for (const npc of next.npcs) { npc.interaction = structuredClone(EMPTY); Reflect.set(npc, 'intent', null); Reflect.set(npc, 'arc', { stage: 0, stageWeek: week, road: null }); const random = core.npcLifeRandom(next.city.world.worldMetadata.worldSeed, npc.character.id + ':secret'); const id = random() < 15 / 100 ? ['spy', 'debtor', 'noble', 'thief'][Math.floor(random() * 4)] : null; Reflect.set(npc, 'secret', id === null ? null : { id, sinceWeek: week, revealed: false, answer: null }); }
44:   return { city: next.city, outside: next.outside, npcs: next.npcs, bonds: [], player: next.player, profiles: next.profiles } as Session;
45: }
46: function exportText(state: unknown): string {
206:     current.player.actions = { week: current.city.world.week, entries: current.npcs.slice(0, 5).map((npc, seq) => ({ seq, action: 'talk', npcId: npc.character.id, outcome: 'done' })), pending: null };
207:     const ids = current.npcs.map(npc => npc.character.id).sort();
208:     const bonds: { a: string; b: string; closeness: number; rivalry: number; lovers: boolean; since: number }[] = [];
209:     const add = (i: number, j: number) => {
210:       const [a, b] = [ids[i], ids[j]].sort();
217:     expect(new Set(bonds.map(bond => bond.a + '|' + bond.b)).size).toBe(250);
218:     expect(ids.map(id => bonds.filter(bond => bond.a === id || bond.b === id).length)).toStrictEqual(Array<number>(100).fill(5));
219:     Reflect.set(current, 'bonds', bonds);
220:     const text = exportText(current);
221:     expect(Buffer.byteLength(text, 'utf8')).toBeLessThanOrEqual(1048576);
```

## packages/simulation/src/__tests__/npc-interaction-simple.test.ts

No Player road/session bonds construction or key pin.

## packages/simulation/src/__tests__/smithy-data.test.ts

No Player road/session bonds construction or key pin.

## packages/simulation/src/__tests__/character-life-command.test.ts

```ts
257:   });
258: 
259:   it.each(['city', 'outside', 'npcs', 'bonds', 'player', 'profiles'] as const)('rejects invalid %s before supported command fields/revision', key => {
260:     const s = { ...life(), [key]: null }, before = structuredClone(s);
261:     const getter = vi.fn(() => { throw Error('must not run'); });
323:     const raw = freeze({ expectedRevision: s.city.revision, ...action });
324:     const r = success(executeCharacterLifeCommand(s, raw));
325:     if (action.type === 'ASSIGN_NPC') expect(spy).toHaveBeenCalledExactlyOnceWith({ city: s.city, outside: s.outside, npcs: s.npcs, bonds: Reflect.get(s, 'bonds') }, raw);
326:     else expect(spy).toHaveBeenCalledExactlyOnceWith({ city: s.city, outside: s.outside, npcs: s.npcs, bonds: Reflect.get(s, 'bonds') }, raw, undefined, 0, undefined);
327:     expect(spy.mock.calls[0][1]).toBe(raw);
328:     r.next.city.world.settlements.settlement_haven_01.inventory.gold = -1;
351:     const s = freeze(life()), before = structuredClone(s), invalid = life();
352:     invalid.npcs[0].character.age = 17;
353:     const output = { success: true as const, next: { city: invalid.city, outside: invalid.outside, npcs: invalid.npcs, bonds: Reflect.get(invalid, 'bonds') } };
354:     if (handler === 'executeWorldNpcCommand') vi.spyOn(delegates, handler).mockReturnValueOnce(output);
355:     else vi.spyOn(applies, handler).mockReturnValueOnce(output);
```

## packages/simulation/src/__tests__/end-week-checks.test.ts

```ts
172: 
173: it.each([
174:   ['the NPC handler', (s: CharacterLifeSessionState, c: unknown) => executeWorldNpcCommand({ city: s.city, outside: s.outside, npcs: s.npcs, bonds: Reflect.get(s, 'bonds') }, c)],
175:   ['the Character Life dispatcher', (s: CharacterLifeSessionState, c: unknown) => executeCharacterLifeCommand(s, c)],
176: ] as const)('%s reads an NPC command revision as often as main', (_, run) => {
```

## packages/simulation/src/__tests__/mansion-needs-week.test.ts

```ts
44:   const s = town();
45:   s.player.needs.graceEndsWeek = 1;
46:   const cityOnly = executeWorldNpcCityCommand({ city: s.city, npcs: s.npcs, outside: s.outside, bonds: Reflect.get(s, 'bonds') },
47:     { type: 'END_WEEK', expectedWeek: 1, expectedRevision: s.city.revision }, buildItemWeekContext(s));
48:   if (!cityOnly.success) throw Error(cityOnly.error.message);
```

## packages/simulation/src/__tests__/npc-acquisition.test.ts

```ts
110:   it('keeps an empty no-market report byte-identical to the city week plus Mansion and purse', () => {
111:     const s = town(), raw = { type: 'END_WEEK', expectedRevision: s.city.revision, expectedWeek: 1 };
112:     const baseline = executeWorldNpcCityCommand({ city: s.city, outside: s.outside, npcs: s.npcs, bonds: Reflect.get(s, 'bonds') }, raw, buildItemWeekContext(s));
113:     expect(baseline.success).toBe(true); if (!baseline.success) throw Error(baseline.error.message);
114:     const result = succeeded(s, 'END_WEEK', { expectedWeek: 1 });
```

## packages/simulation/src/__tests__/npc-life-week.test.ts

```ts
225:     expect(isCharacterLifeSessionState(s)).toBe(true);
226:     const raw = { type: 'END_WEEK', expectedRevision: 0, expectedWeek: 1 };
227:     const old = executeWorldNpcCityCommand({ city: s.city, outside: s.outside, npcs: [], bonds: [] }, raw, buildItemWeekContext(s));
228:     expect(old.success).toBe(true); if (!old.success) throw Error(old.error.message);
229:     const player = structuredClone(s.player);
```

## packages/ui/src/__tests__/npc-interaction-forecast.test.ts

No Player road/session bonds construction or key pin.

## packages/ui/src/__tests__/v14-load.test.ts

```ts
20:   const prepared = prepareWorldSessionLoad(live, world, live.city.revision);
21:   expect(prepared.success ? prepared.next.city.society?.rulesetId : null).toBe('tile-society-17');
22:   const preparedNpc = prepareNpcWorldSessionLoad({ ...live, npcs: [], ...{ bonds: [] } }, { ...world, npcs: [] }, live.city.revision);
23:   expect(preparedNpc.success).toBe(true);
24:   if (!preparedNpc.success) throw Error(preparedNpc.message);
25:   expect(Object.keys(preparedNpc.next)).toEqual(['city', 'outside', 'npcs', 'bonds']);
26:   expect(preparedNpc.next.npcs).toEqual([]);
27:   expect(JSON.stringify(world)).toBe(before);
128:     const state = incoming === 'v15 missing city'
129:       ? JSON.parse(readFileSync(new URL('society-v15/life-new-game.json', fixtures), 'utf8')).state
130:       : incoming === 'v16 missing city' ? JSON.parse(readFileSync(new URL('society-v16/life-new-game.json', fixtures), 'utf8')).state : incoming === 'v17 missing city' ? (() => { const current = JSON.parse(backup).state; current.city.society.rulesetId = 'tile-society-17'; current.bonds = []; current.player.road = { light: 0, dark: 0, trait: null }; return current; })() : parsed().state;
131:     const rows = persistence.sessionToRecords('main', state).filter(row => incoming === 'intact v14' || row.table !== 'city');
132:     const store = persistence.createMemoryGameStore();
```

## packages/ui/src/__tests__/world-session.test.ts

No Player road/session bonds construction or key pin.

## packages/ui/src/__tests__/character-life-session.test.ts

```ts
99:   if (kind === 'report phase') loaded.city.phase = 'report';
100:   const before = structuredClone(live), saved = structuredClone(loaded);
101:   const input = kind === 'NPC-world session' ? { city: loaded.city, outside: loaded.outside, npcs: loaded.npcs, bonds: Reflect.get(loaded, 'bonds') }
102:     : kind === 'original get' ? new Proxy(loaded, { get() { throw Error('must not run'); } }) : loaded;
103:   const result = prepareCharacterLifeLoad(live, input, expected);
```

## tests/e2e/mansion-rooms.spec.ts

```ts
135: 
136:   // Project the current detached rows to the archived v14 writer layout.
137:   const rows = sessionToRecords('main', state).filter(row => !(row.table === 'world' && row.id === 'bonds'));
138:   for (const row of rows) {
139:     if (row.table === 'meta') Object.assign(row.value as object, { rulesetId: 'tile-society-14' });
145:     if (row.table === 'characters') {
146:       const value = row.value as { kind: 'player'; player: Record<string, unknown> } | { kind: 'npc'; npc: { household: Record<string, unknown>; interaction?: unknown } };
147:       if (value.kind === 'player') { delete value.player.needs; delete value.player.actions; delete value.player.road; }
148:       else {
149:         delete value.npc.interaction; for (const key of ['intent', 'arc', 'secret']) Reflect.deleteProperty(value.npc, key);
```

## tests/e2e/society.spec.ts

No Player road/session bonds construction or key pin.

## tests/e2e/tile-save.spec.ts

No Player road/session bonds construction or key pin.

## tests/e2e/world-session.spec.ts

No Player road/session bonds construction or key pin.

## packages/core/src/bonds/__tests__/npc-bonds-data.test.ts

```ts
25:   },
26:   "venues": { "tavern": "music" },
27:   "bonds": {
28:     "maxPerNpc": 5, "newPerWeek": 1, "startCloseness": 10, "met": 2, "sharedHobby": 1, "notMet": -1,
29:     "rivalJealousy": { "jealousyMin": 50, "affectionMin": 60, "add": 2 }, "rivalMind": { "gap": 40, "add": 1 }, "rivalDecay": -1,
39:     },
40:     "gates": [
41:       { "any": [["familiarity", 20]], "weeks": 2, "road": false },
42:       { "any": [["trust", 30], ["obedience", 40]], "weeks": 3, "road": false },
43:       { "any": [["affection", 50], ["obedience", 60]], "weeks": 4, "road": false },
44:       { "any": [["affection", 65], ["fear", 60]], "weeks": 4, "road": true },
45:       { "any": [["affection", 75], ["obedience", 80]], "weeks": 5, "road": true }
46:     ],
47:     "road": { "lightMax": 40, "darkMin": 60 }
48:   },
49:   "lordTraits": {
136:     'npc-bonds.json#arcs.gates: expected array of length 5');
137: });
138: it('keeps the light and dark road thresholds apart', () => { // D008
139:   const validate = validator();
140:   for (const lightMax of [60, 61]) exactError(validate,
141:     changed('arcs.road', { lightMax, darkMin: 60 }),
142:     'npc-bonds.json#arcs.road: expected lightMax < darkMin');
143: });
144: it('bounds the secret share to an integer percent', () => { // D009
```

## packages/core/src/bonds/__tests__/npc-bonds-state.test.ts

```ts
33:     Reflect.set(npc.interaction, 'lastRefusedWeek', null);
34:     Reflect.set(npc, 'intent', { id: 'hobby', week: 1, hobby: 'music', factors: ['low Stress', 'a venue is open', 'high Arousal'] });
35:     Reflect.set(npc, 'arc', { stage: 0, stageWeek: 1, road: null });
36:     Reflect.set(npc, 'secret', { id: 'spy', sinceWeek: 1, revealed: false, answer: null });
37:   }
38:   const ids = state.npcs.map(n => n.character.id).sort();
39:   Reflect.set(state, 'bonds', [{ a: ids[0], b: ids[1], closeness: 10, rivalry: 0, lovers: false, since: 1 }]);
40:   Reflect.set(state.player, 'road', structuredClone(ZERO_ROAD));
41:   return state;
42: }
45: const pair = (a: string, b: string, lovers = false): Bond => ({ a, b, closeness: 10, rivalry: 0, lovers, since: 1 });
46: 
47: it('appends empty bonds and the zero road to new games', () => { // S001
48:   const state = start();
49:   expect(Reflect.get(state, 'bonds')).toStrictEqual([]);
50:   expect(Reflect.get(state.player, 'road')).toStrictEqual(ZERO_ROAD);
51:   expect(Object.keys(state)).toStrictEqual(['city', 'outside', 'npcs', 'bonds', 'player', 'profiles']);
52:   expect(Object.keys(state.player)).toStrictEqual(['character', 'profile', 'purse', 'needs', 'actions', 'road']);
53:   const world = core.createNpcWorldSession(42); expect(world.success).toBe(true);
54:   if (!world.success) throw Error(world.error.message);
55:   expect(Object.keys(world.value)).toStrictEqual(['city', 'outside', 'npcs', 'bonds']);
56: });
57: it('preserves all v16 generator fields for fifty seeds and three sources', () => { // S002
67:     const secretFor = required<SecretFor>('secretFor'), id = secretFor(row.seed, made.npc.character.id);
68:     expect(Reflect.get(made.npc, 'intent')).toBe(null);
69:     expect(Reflect.get(made.npc, 'arc')).toStrictEqual({ stage: 0, stageWeek: 7, road: null });
70:     expect(Reflect.get(made.npc.interaction, 'lastRefusedWeek')).toBe(null);
71:     expect(Reflect.get(made.npc, 'secret')).toStrictEqual(id === null ? null : { id, sinceWeek: 7, revealed: false, answer: null });
105:   expect(check(getter)).toBe(false); expect(calls).toBe(0);
106: });
107: it('validates all six arc stages and road consistency', () => { // S005
108:   const check = required<Check>('isNpcArc');
109:   for (const stage of [0, 1, 2, 3]) expect(check({ stage, stageWeek: 7, road: null })).toBe(true);
110:   for (const stage of [4, 5]) for (const road of ['light', 'dark']) expect(check({ stage, stageWeek: 7, road })).toBe(true);
111:   for (const stage of [6, -1, 0.5, NaN]) expect(check({ stage, stageWeek: 7, road: null })).toBe(false);
112:   expect(check({ stage: 3, stageWeek: 7, road: 'light' })).toBe(false);
113:   expect(check({ stage: 4, stageWeek: 7, road: null })).toBe(false);
114:   for (const stageWeek of [-1, 0.5, Infinity]) expect(check({ stage: 0, stageWeek, road: null })).toBe(false);
115:   expect(check({ stage: 0, stageWeek: 7 })).toBe(false);
116:   expect(check({ stage: 0, stageWeek: 7, road: null, extra: 1 })).toBe(false);
117: });
118: it('allows an answer only on a revealed known secret', () => { // S006
149:   expect(JSON.stringify(five)).toBe(before);
150: });
151: it('validates road counts selected road and capped tier exactly', () => { // S009
152:   const check = required<Check>('isLordRoad'); expect(check(ZERO_ROAD)).toBe(true);
153:   for (const road of ['light', 'dark']) for (const [count, tier] of [[1, 1], [2, 2], [3, 3], [4, 3]])
154:     expect(check({ light: road === 'light' ? count : 0, dark: road === 'dark' ? count : 0, trait: { road, tier } })).toBe(true);
155:   expect(check({ light: 1, dark: 2, trait: { road: 'light', tier: 1 } })).toBe(true);
156:   expect(check({ light: 1, dark: 2, trait: { road: 'dark', tier: 2 } })).toBe(true);
157:   for (const bad of [{ light: 0, dark: 0, trait: { road: 'light', tier: 1 } }, { light: 1, dark: 0, trait: null },
158:     { light: 0, dark: 1, trait: { road: 'light', tier: 1 } }, { light: 1, dark: 0, trait: { road: 'light', tier: 2 } },
159:     { light: 1, dark: 0, trait: { road: 'unknown', tier: 1 } }]) expect(check(bad)).toBe(false);
160:   for (const count of [-1, 0.5, Number.MAX_SAFE_INTEGER + 1]) expect(check({ light: count, dark: 0, trait: { road: 'light', tier: 1 } })).toBe(false);
161: });
162: it('checks saved week bounds in planning and live session validators', () => { // S010
180:   const good = augmented(), before = JSON.stringify(good);
181:   expect(core.isCharacterLifeSessionState(good)).toBe(true);
182:   for (const path of ['npcs.0.intent', 'npcs.0.arc', 'npcs.0.secret', 'npcs.0.interaction.lastRefusedWeek', 'bonds', 'player.road']) {
183:     const bad = structuredClone(good); put(bad, path, undefined, true);
184:     expect(core.isCharacterLifeSessionState(bad)).toBe(false);
187:   const symbol = structuredClone(good); Reflect.set(symbol, Symbol('extra'), 1); expect(core.isCharacterLifeSessionState(symbol)).toBe(false);
188:   let calls = 0; const getter = structuredClone(good);
189:   Object.defineProperty(getter, 'bonds', { enumerable: true, get() { calls++; return []; } });
190:   expect(core.isCharacterLifeSessionState(getter)).toBe(false); expect(calls).toBe(0);
191:   expect(JSON.stringify(good)).toBe(before);
```

## packages/persistence/src/__tests__/upgrade-v16.test.ts

```ts
20: function stripD1(state: core.CharacterLifeSessionState) {
21:   const old = structuredClone(state);
22:   Reflect.deleteProperty(old, 'bonds'); Reflect.deleteProperty(old.player, 'road');
23:   for (const npc of old.npcs) {
24:     for (const key of ['intent', 'arc', 'secret']) Reflect.deleteProperty(npc, key);
57:   const next = structuredClone(old), week = next.city.world.week;
58:   Reflect.set(next.city.society!, 'rulesetId', 'tile-society-17');
59:   Reflect.set(next, 'bonds', []); Reflect.set(next.player, 'road', structuredClone(ZERO_ROAD));
60:   for (const npc of next.npcs) {
61:     const id = secret(next.city.world.worldMetadata.worldSeed, npc.character.id);
62:     Reflect.set(npc.interaction, 'lastRefusedWeek', null);
63:     Reflect.set(npc, 'intent', null); Reflect.set(npc, 'arc', { stage: 0, stageWeek: week, road: null });
64:     Reflect.set(npc, 'secret', id === null ? null : { id, sinceWeek: week, revealed: false, answer: null });
65:   }
77:   const upgrade = required<Upgrade>('upgradeV16Session'), old = source(), before = JSON.stringify(old);
78:   const next = full(upgrade, old); expect(next).toStrictEqual(expected(old));
79:   expect(Object.keys(next)).toStrictEqual(['city', 'outside', 'npcs', 'bonds', 'player', 'profiles']);
80:   expect(Object.keys(next.player)).toStrictEqual(['character', 'profile', 'purse', 'needs', 'actions', 'road']);
81:   for (const npc of next.npcs) expect(Object.keys(npc)).toStrictEqual(['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret']);
82:   const restored = stripD1(next); Reflect.set(restored.city.society!, 'rulesetId', 'tile-society-16');
90:   expect(cityUpgrade(old.city)).toStrictEqual(wanted.city);
91:   expect(worldUpgrade({ city: old.city, outside: old.outside })).toStrictEqual({ city: wanted.city, outside: wanted.outside });
92:   expect(npcUpgrade({ city: old.city, outside: old.outside, npcs: old.npcs })).toStrictEqual({ city: wanted.city, outside: wanted.outside, npcs: wanted.npcs, bonds: [] });
93:   expect(JSON.stringify(old)).toBe(before);
94: });
132:   const upgrade = required<Upgrade>('upgradeV16Session'), next = full(upgrade, source());
133:   const ids = next.npcs.map(npc => npc.character.id).sort();
134:   const bonds: Bond[] = [{ a: ids[0], b: ids[1], closeness: 10, rivalry: 0, lovers: false, since: 1 }];
135:   Reflect.set(next, 'bonds', bonds);
136:   const bytes = text(next), rows = persistence.sessionToRecords('v17', next), rowBytes = JSON.stringify(rows);
137:   expect(rows.find(row => row.table === 'world' && row.id === 'bonds')).toStrictEqual({ slotId: 'v17', id: 'bonds', table: 'world', schemaVersion: 1, value: bonds });
138:   expect(persistence.deserializeCharacterLifeSave(bytes)).toStrictEqual({ success: true, state: next });
139:   expect(text(persistence.recordsToSession(rows))).toBe(bytes); expect(JSON.stringify(rows)).toBe(rowBytes);
142:   for (const missing of [true, false]) {
143:     const bad = structuredClone(rows);
144:     const index = bad.findIndex(row => row.table === 'world' && row.id === 'bonds');
145:     if (missing) bad.splice(index, 1); else bad[index].value = [{ ...bonds[0], b: 'sold-npc' }];
146:     const before = JSON.stringify(bad); let error: unknown;
147:     try { persistence.recordsToSession(bad); } catch (caught) { error = caught; }
161:   const upgrade = required<Upgrade>('upgradeV16Session'), old = source();
162:   const mutations: ((state: core.CharacterLifeSessionState) => void)[] = [
163:     state => { Reflect.set(state, 'bonds', []); },
164:     state => { Reflect.set(state.player, 'road', structuredClone(ZERO_ROAD)); },
165:     state => { Reflect.set(state.npcs[0], 'intent', null); },
166:     state => { Reflect.deleteProperty(state.npcs[0], 'interaction'); },
```

## packages/simulation/src/__tests__/npc-bonds-imports.test.ts

```ts
11:   state.player.actions.week = state.city.world.week;
12:   Reflect.set(state.city.society!, 'rulesetId', 'tile-society-17');
13:   Reflect.set(state.player, 'road', { light: 0, dark: 0, trait: null });
14:   for (const npc of state.npcs) {
15:     Reflect.set(npc.interaction, 'lastRefusedWeek', null);
16:     Reflect.set(npc, 'intent', null); Reflect.set(npc, 'arc', { stage: 0, stageWeek: state.city.world.week, road: null });
17:     Reflect.set(npc, 'secret', { id: 'spy', sinceWeek: state.city.world.week, revealed: false, answer: null });
18:     npc.life.arousal = 0;
19:   }
20:   const ids = state.npcs.map(n => n.character.id).sort();
21:   const bonds: Bond[] = [{ a: ids[0], b: ids[1], closeness: 10, rivalry: 0, lovers: false, since: 1 }];
22:   return { city: state.city, outside: state.outside, npcs: state.npcs, bonds, player: state.player, profiles: state.profiles };
23: }
45:   const bond = (a: string, b: string): Bond => ({ a, b, closeness: 10, rivalry: 0, lovers: false, since: 1 });
46:   const mutations: ((s: core.CharacterLifeSessionState) => void)[] = [
47:     s => { Reflect.set(s, 'bonds', [bond(ids[0], 'unknown-npc')]); },
48:     s => { Reflect.set(s, 'bonds', [bond(ids[0], 'sold-npc')]); },
49:     s => { Reflect.set(s.npcs[0], 'secret', { id: 'spy', sinceWeek: 1, revealed: false, answer: 'accept' }); },
50:     s => { Reflect.set(s, 'bonds', ids.slice(1).map(id => bond(ids[0], id))); },
51:   ];
52:   for (const mutate of mutations) {
58: });
59: it('preserves bonds through existing city and NPC commands', () => { // I002
60:   let state = imported(raw()), bonds = structuredClone(Reflect.get(state, 'bonds'));
61:   const npcId = state.npcs[0].character.id;
62:   for (const [type, fields] of [
65:   ] as [string, Record<string, unknown>][]) {
66:     state = act(state, type, fields).next;
67:     expect(Reflect.get(state, 'bonds')).toStrictEqual(bonds);
68:     expect(Reflect.get(state.player, 'road')).toStrictEqual({ light: 0, dark: 0, trait: null });
69:   }
70:   bonds = structuredClone(Reflect.get(state, 'bonds'));
71:   const before = text(state);
72:   expect(executeCharacterLifeCommand(state, { type: 'NPC_ACTION', expectedRevision: state.city.revision - 1, npcId, action: 'talk' })).toStrictEqual({
73:     success: false, error: { code: 'STALE_COMMAND', message: 'The plan changed. Refresh the action before retrying.' },
74:   });
75:   expect(text(state)).toBe(before); expect(Reflect.get(state, 'bonds')).toStrictEqual(bonds);
76: });
77: it('preserves interaction report bytes while only adding state fields', () => { // I003
78:   const state = imported(raw()), before = text(state), baseline = structuredClone(state);
79:   Reflect.set(baseline, 'bonds', []);
80:   const npcId = state.npcs[0].character.id;
81:   const end = (s: core.CharacterLifeSessionState) => act(act(s, 'NPC_ACTION', { npcId, action: 'talk' }).next, 'END_WEEK', { expectedWeek: s.city.world.week });
83:   expect(actual.report).toStrictEqual(control.report);
84:   expect(actual.report!.interactions).toStrictEqual({ actions: [{ npcId, action: 'talk', outcome: 'done' }], requests: [], expired: [] });
85:   for (const key of ['unasked', 'bonds', 'arcs', 'trait', 'secrets']) expect(Object.hasOwn(actual.report!.interactions!, key)).toBe(false);
86:   for (const training of [false, true]) {
87:     const input = structuredClone(state);
```

## packages/ui/src/__tests__/v16-load.test.ts

```ts
24:     if (version === 14) for (const key of ['room', 'role', 'training']) Reflect.deleteProperty(npc.household, key);
25:   }
26:   Reflect.deleteProperty(state, 'bonds'); Reflect.deleteProperty(state.player, 'road');
27:   if (version < 16) Reflect.deleteProperty(state.player, 'actions');
28:   if (version === 14) { Reflect.deleteProperty(state.player, 'needs'); Reflect.deleteProperty(state.city.society!, 'mansion'); }
40:   }
41:   Reflect.set(next.city.society!, 'rulesetId', 'tile-society-17');
42:   Reflect.set(next.player, 'road', { light: 0, dark: 0, trait: null });
43:   for (const npc of next.npcs) {
44:     const random = core.npcLifeRandom(next.city.world.worldMetadata.worldSeed, npc.character.id + ':secret');
45:     const id = random() < 15 / 100 ? ['spy', 'debtor', 'noble', 'thief'][Math.floor(random() * 4)] : null;
46:     Reflect.set(npc.interaction, 'lastRefusedWeek', null);
47:     Reflect.set(npc, 'intent', null); Reflect.set(npc, 'arc', { stage: 0, stageWeek: week, road: null });
48:     Reflect.set(npc, 'secret', id === null ? null : { id, sinceWeek: week, revealed: false, answer: null });
49:   }
50:   return { city: next.city, outside: next.outside, npcs: next.npcs, bonds: [], player: next.player, profiles: next.profiles };
51: }
52: const encode = (state: core.CharacterLifeSessionState, version: number) => JSON.stringify({
73:   expect(npc.next.city.society!.rulesetId).toBe('tile-society-17');
74:   const wanted = expected(old, 16); wanted.city.revision = Math.max(current.city.revision, old.city.revision) + 1;
75:   expect(npc).toEqual({ success: true, next: { city: wanted.city, outside: wanted.outside, npcs: wanted.npcs, bonds: [] } });
76:   expect(JSON.stringify(npc)).toBe(JSON.stringify({ success: true, next: { city: wanted.city, outside: wanted.outside, npcs: wanted.npcs, bonds: [] } }));
77:   expect(Object.keys(npc.next)).toStrictEqual(['city', 'outside', 'npcs', 'bonds']);
78:   const world = prepareWorldSessionLoad({ city: current.city, outside: current.outside }, { city: old.city, outside: old.outside }, current.city.revision);
79:   expect(world).toEqual({ success: true, next: { city: wanted.city, outside: wanted.outside } });
104:   const before = JSON.stringify([current, loaded]), stored = JSON.stringify(await store.read('main'));
105:   const mutations: ((s: core.CharacterLifeSessionState) => void)[] = [
106:     s => { Reflect.deleteProperty(s, 'bonds'); }, s => { Reflect.deleteProperty(s.player, 'road'); },
107:     s => { Reflect.deleteProperty(s.npcs[0], 'arc'); }, s => { s.outside.generator = 'unsupported'; },
108:   ];
```

Final review: three affected oracles were corrected: upgrade-v15:36–37 and
npc-interaction-imports:41–42 (actions then road), plus upgrade-v16:59,66
(return session bonds after npcs). The upgrade-v16 snippet above records the
pre-fix finding; exact final diff is in GREEN-REPORT.md and runner/green-c4-diff.txt.
The remaining 47 test files require no Correction 4 edit.

<!-- C4-AUDIT-END -->
