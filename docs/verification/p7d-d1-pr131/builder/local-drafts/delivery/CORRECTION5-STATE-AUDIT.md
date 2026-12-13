# Correction 5 state/projection review

The failed file, eight remaining existing unit files and four e2e specs were read before further testing. Snippets below retain pre-fix line numbers. Historical snapshots and plain World-format inputs remain unchanged.


## packages/simulation/src/__tests__/character-life-command.test.ts

```ts
27:   }
28:   const world = { city, outside: s.outside, npcs: s.npcs };
29:   const r: delegates.WorldNpcCityResult = raw.type === 'ASSIGN_NPC' || raw.type === 'UNASSIGN_NPC'
31:   if (!r.success) return r;
32:   const next = { ...r.next, player: structuredClone(s.player), profiles: structuredClone(s.profiles) };
33:   if (raw.type === 'END_WEEK') next.player.actions = { week: next.city.world.week, entries: [], pending: null };
124:     expect(r).toEqual(expected);
125:     expect(Object.keys(r.next).sort()).toEqual(['city', 'npcs', 'outside', 'player', 'profiles']);
126:     expect(r.next.city.revision).toBe(s.city.revision + 1);
237:     const getter = vi.fn(() => { throw Error('must not run'); });
238:     for (const s of [life(), oldAction(life(), { type: 'END_WEEK', expectedWeek: 1 }), null, { player: null }]) {
239:       const before = structuredClone(s);
258: 
259:   it.each(['city', 'outside', 'npcs', 'bonds', 'player', 'profiles'] as const)('rejects invalid %s before supported command fields/revision', key => {
260:     const s = { ...life(), [key]: null }, before = structuredClone(s);
311:   expect({ ...s.city, tiles: undefined }).toEqual({ ...before.city, tiles: undefined });
312:   expect({ outside: s.outside, npcs: s.npcs, player: s.player, profiles: s.profiles })
313:     .toEqual({ outside: before.outside, npcs: before.npcs, player: before.player, profiles: before.profiles });
314: });
324:     const r = success(executeCharacterLifeCommand(s, raw));
325:     if (action.type === 'ASSIGN_NPC') expect(spy).toHaveBeenCalledExactlyOnceWith({ city: s.city, outside: s.outside, npcs: s.npcs, bonds: Reflect.get(s, 'bonds') }, raw);
326:     else expect(spy).toHaveBeenCalledExactlyOnceWith({ city: s.city, outside: s.outside, npcs: s.npcs, bonds: Reflect.get(s, 'bonds') }, raw, undefined, 0, undefined);
327:     expect(spy.mock.calls[0][1]).toBe(raw);
352:     invalid.npcs[0].character.age = 17;
353:     const output = { success: true as const, next: { city: invalid.city, outside: invalid.outside, npcs: invalid.npcs, bonds: Reflect.get(invalid, 'bonds') } };
354:     if (handler === 'executeWorldNpcCommand') vi.spyOn(delegates, handler).mockReturnValueOnce(output);
```

## packages/simulation/src/__tests__/end-week-checks.test.ts

```ts
67:   });
68:   expect(executeWorldNpcCityCommand({ city: {}, outside: {}, npcs: [] }, { type: 'END_WEEK' })).toEqual({
69:     success: false, error: { code: 'INVALID_STATE', message: 'World session is invalid; nothing was changed.' },
173: it.each([
174:   ['the NPC handler', (s: CharacterLifeSessionState, c: unknown) => executeWorldNpcCommand({ city: s.city, outside: s.outside, npcs: s.npcs, bonds: Reflect.get(s, 'bonds') }, c)],
175:   ['the Character Life dispatcher', (s: CharacterLifeSessionState, c: unknown) => executeCharacterLifeCommand(s, c)],
```

## packages/simulation/src/__tests__/mansion-needs-week.test.ts

```ts
45:   s.player.needs.graceEndsWeek = 1;
46:   const cityOnly = executeWorldNpcCityCommand({ city: s.city, npcs: s.npcs, outside: s.outside, bonds: Reflect.get(s, 'bonds') },
47:     { type: 'END_WEEK', expectedWeek: 1, expectedRevision: s.city.revision }, buildItemWeekContext(s));
```

## packages/simulation/src/__tests__/npc-acquisition.test.ts

```ts
111:     const s = town(), raw = { type: 'END_WEEK', expectedRevision: s.city.revision, expectedWeek: 1 };
112:     const baseline = executeWorldNpcCityCommand({ city: s.city, outside: s.outside, npcs: s.npcs, bonds: Reflect.get(s, 'bonds') }, raw, buildItemWeekContext(s));
113:     expect(baseline.success).toBe(true); if (!baseline.success) throw Error(baseline.error.message);
```

## packages/simulation/src/__tests__/npc-life-week.test.ts

```ts
11: type Notes = { exhausted: string[]; recovered: string[]; birthdays: string[] };
12: type Week = (npcs: WorldNpc[], input: { week: number; authority: number }) => { npcs: WorldNpc[]; report: Notes };
13: let weekly: Week | undefined;
17: });
18: function run(npcs: WorldNpc[], week = 2, authority = 0) {
19:   expect(weekly, 'The NPC weekly API must exist').toBeTypeOf('function');
223:     const equipped = s.city.society!.items.equipped;
224:     for (const id of Object.keys(equipped)) if (id !== 'player') delete equipped[id];
225:     expect(isCharacterLifeSessionState(s)).toBe(true);
226:     const raw = { type: 'END_WEEK', expectedRevision: 0, expectedWeek: 1 };
227:     const old = executeWorldNpcCityCommand({ city: s.city, outside: s.outside, npcs: [], bonds: [] }, raw, buildItemWeekContext(s));
228:     expect(old.success).toBe(true); if (!old.success) throw Error(old.error.message);
```

## packages/ui/src/__tests__/npc-interaction-forecast.test.ts

```ts
15: type Session = Omit<core.CharacterLifeSessionState, 'player' | 'npcs'> & {
16:   player: core.PlayerCharacter & { actions: Log };
17:   npcs: (core.WorldNpc & { interaction: Interaction })[];
18: };
```

## packages/ui/src/__tests__/v14-load.test.ts

```ts
15:   const old = parsed().state;
16:   const world = { city: old.city, outside: old.outside };
17:   const live = persistence.upgradeV14WorldSession(world);
21:   expect(prepared.success ? prepared.next.city.society?.rulesetId : null).toBe('tile-society-17');
22:   const preparedNpc = prepareNpcWorldSessionLoad({ ...live, npcs: [], ...{ bonds: [] } }, { ...world, npcs: [] }, live.city.revision);
23:   expect(preparedNpc.success).toBe(true);
24:   if (!preparedNpc.success) throw Error(preparedNpc.message);
25:   expect(Object.keys(preparedNpc.next)).toEqual(['city', 'outside', 'npcs', 'bonds']);
26:   expect(preparedNpc.next.npcs).toEqual([]);
129:       ? JSON.parse(readFileSync(new URL('society-v15/life-new-game.json', fixtures), 'utf8')).state
130:       : incoming === 'v16 missing city' ? JSON.parse(readFileSync(new URL('society-v16/life-new-game.json', fixtures), 'utf8')).state : incoming === 'v17 missing city' ? (() => { const current = JSON.parse(backup).state; current.city.society.rulesetId = 'tile-society-17'; current.bonds = []; current.player.road = { light: 0, dark: 0, trait: null }; return current; })() : parsed().state;
131:     const rows = persistence.sessionToRecords('main', state).filter(row => incoming === 'intact v14' || row.table !== 'city');
```

## packages/ui/src/__tests__/world-session.test.ts

```ts

```

## packages/ui/src/__tests__/character-life-session.test.ts

```ts
100:   const before = structuredClone(live), saved = structuredClone(loaded);
101:   const input = kind === 'NPC-world session' ? { city: loaded.city, outside: loaded.outside, npcs: loaded.npcs, bonds: Reflect.get(loaded, 'bonds') }
102:     : kind === 'original get' ? new Proxy(loaded, { get() { throw Error('must not run'); } }) : loaded;
```

## tests/e2e/mansion-rooms.spec.ts

```ts
136:   // Project the current detached rows to the archived v14 writer layout.
137:   const rows = sessionToRecords('main', state).filter(row => !(row.table === 'world' && row.id === 'bonds'));
138:   for (const row of rows) {
145:     if (row.table === 'characters') {
146:       const value = row.value as { kind: 'player'; player: Record<string, unknown> } | { kind: 'npc'; npc: { household: Record<string, unknown>; interaction?: unknown } };
147:       if (value.kind === 'player') { delete value.player.needs; delete value.player.actions; delete value.player.road; }
148:       else {
```

## tests/e2e/society.spec.ts

```ts

```

## tests/e2e/tile-save.spec.ts

```ts

```

## tests/e2e/world-session.spec.ts

```ts

```

Final review: only character-life-command.test.ts:28 (carry s.bonds) and :125
(add bonds to the sorted exact key list) need edits. The intentionally malformed
end-week state, genuine historical inputs and plain World-format states stay
unchanged; other current NPC-world projections already carry bonds.

<!-- C5-END -->
