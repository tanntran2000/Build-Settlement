import { withoutV23 } from '@haven/core/testing/npcs';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { expect, expectTypeOf, it, vi } from 'vitest';
import * as core from '@haven/core';
import * as persistence from '../index.js';

// Catches destructive upgrade, new-state smuggling in v20, missing readers, and save-size overflow.
const source = (): core.CharacterLifeSessionState => JSON.parse(readFileSync(new URL('../../../core/src/lipstick/__tests__/fixtures/occupied-v20.json', import.meta.url), 'utf8'));
function feature<T>(name: string): T { const fn = Reflect.get(persistence, name); expect(fn, name).toBeTypeOf('function'); return fn as T; }
const upgrade = (raw: unknown, week = 7) => feature<(raw: unknown, week: number) => core.CharacterLifeSessionState | null>('upgradeV20Session')(raw, week);
const encode = (state: unknown, version = 20) => JSON.stringify({ format: persistence.CHARACTER_LIFE_SAVE_FORMAT, schemaVersion: 1, cityRulesetId: 'tile-society-' + version, state });
function removeNew(state: core.CharacterLifeSessionState) {
  const copy = withoutV23(structuredClone(state)); Reflect.set(copy.city.society!, 'rulesetId', 'tile-society-20');
  for (const key of ['prints', 'scene', 'wander']) Reflect.deleteProperty(copy.player, key);
  for (const npc of copy.npcs) {
    for (const key of ['lipstick', 'prints', 'smearWeek']) Reflect.deleteProperty(npc.condition, key);
    for (const key of ['tsundere', 'noticed']) Reflect.deleteProperty(npc.interaction, key);
    for (const key of ['lastSceneWeek', 'doorstep']) Reflect.deleteProperty(npc.ntr, key);
  }
  return copy;
}
it('L1.2 upgrades v20 atomically, deterministically and only by the approved fields', () => {
  const old = source(), before = JSON.stringify(old), next = upgrade(old)!;
  expect(next).not.toBeNull(); expect(upgrade(old)).toStrictEqual(next); expect(removeNew(next)).toStrictEqual(old);
  expect(core.isCharacterLifeSessionState(next)).toBe(true); expect(next.player).toMatchObject({ prints: [], scene: null });
  for (const npc of next.npcs) {
    expect(npc.condition).toMatchObject({ lipstick: null, prints: [], smearWeek: null });
    expect(npc.interaction).toMatchObject({ tsundere: core.drawTsundere(next.city.world.worldMetadata.worldSeed, npc.character.id), noticed: null });
    expect(npc.ntr).toMatchObject({ lastSceneWeek: null, doorstep: null });
  }
  expect(JSON.stringify(old)).toBe(before); expect(upgrade(old, 8)).toBeNull();
  expect(next.npcs[0].condition.prints).not.toBe(next.npcs[1].condition.prints);
  expect(persistence.deserializeCharacterLifeSave(encode(old))).toStrictEqual({ success: true, state: next });
  expect(persistence.recordsToSession(persistence.sessionToRecords('l1', old))).toStrictEqual(next);
  expect(persistence.recordsToSession(persistence.sessionToRecords('l1', next))).toStrictEqual(next);
});
it('L1.2 supplies the city, world and NPC-world upgrade siblings and world reader', () => {
  const old = source(), next = upgrade(old)!, { city, outside, npcs, bonds } = old;
  expect(feature<(raw: unknown) => unknown>('upgradeV20City')(city)).toStrictEqual(next.city);
  expect(feature<(raw: unknown) => unknown>('upgradeV20WorldSession')({ city, outside })).toStrictEqual({ city: next.city, outside });
  expect(feature<(raw: unknown) => unknown>('upgradeV20NpcWorldSession')({ city, outside, npcs, bonds })).toStrictEqual({ city: next.city, outside, npcs: next.npcs, bonds });
  expect(persistence.deserializeWorldSessionSave(JSON.stringify({ format: persistence.WORLD_SESSION_SAVE_FORMAT, schemaVersion: 1, cityRulesetId: 'tile-society-20', state: { city, outside } })))
    .toStrictEqual({ success: true, state: { city: next.city, outside } });
});
it('L1.2 upgrades ten frozen v20 saves and the chain from v14 without rewriting fixtures', () => {
  for (const name of readdirSync(new URL('./fixtures/society-v20/', import.meta.url))) {
    const text = readFileSync(new URL('./fixtures/society-v20/' + name, import.meta.url), 'utf8'), old = JSON.parse(text);
    if (name === 'new-game.json') expect(feature<(raw: unknown) => core.TileTrialState>('upgradeV20City')(old.state).society!.rulesetId).toBe('tile-society-24');
    else { const loaded = persistence.deserializeCharacterLifeSave(text); expect(loaded.success, name).toBe(true); if (loaded.success) expect(removeNew(loaded.state)).toStrictEqual(old.state); }
  }
  const v14 = readFileSync(new URL('./fixtures/society-v14/life-new-game.json', import.meta.url), 'utf8');
  const loaded = persistence.deserializeCharacterLifeSave(v14); expect(loaded.success).toBe(true);
  if (loaded.success) expect(loaded.state).toMatchObject({ city: { society: { rulesetId: 'tile-society-24' } }, player: { prints: [], scene: null } });
});
it.each<[string, (state: core.CharacterLifeSessionState) => void]>([
  ['lipstick in consumables', s => { s.city.society!.items.consumables = [{ id: 1, defId: 'cherry-lipstick' }]; s.city.society!.items.nextItemId = 2; }],
  ['lipstick in storage', s => { s.city.society!.items.storage = [{ item: { id: 1, defId: 'peach-lipstick' }, expiresWeek: 9 }]; s.city.society!.items.nextItemId = 2; }],
  ['a bathe action', s => { s.player.actions = { week: 7, entries: [{ seq: 0, action: 'bathe', npcId: null, outcome: 'done' }], pending: null }; }],
  ['a sceneFollow action', s => { s.player.actions = { week: 7, entries: [{ seq: 0, action: 'sceneFollow', npcId: s.npcs[0].character.id, outcome: 'done' }], pending: null }; }],
  ...['lipstick', 'prints', 'smearWeek'].map(key => ['condition.' + key, (s: core.CharacterLifeSessionState) => { Reflect.set(s.npcs[0].condition, key, null); }] as [string, (state: core.CharacterLifeSessionState) => void]),
  ...['tsundere', 'noticed'].map(key => ['interaction.' + key, (s: core.CharacterLifeSessionState) => { Reflect.set(s.npcs[0].interaction, key, null); }] as [string, (state: core.CharacterLifeSessionState) => void]),
  ...['lastSceneWeek', 'doorstep'].map(key => ['ntr.' + key, (s: core.CharacterLifeSessionState) => { Reflect.set(s.npcs[0].ntr, key, null); }] as [string, (state: core.CharacterLifeSessionState) => void]),
  ...['prints', 'scene'].map(key => ['player.' + key, (s: core.CharacterLifeSessionState) => { Reflect.set(s.player, key, null); }] as [string, (state: core.CharacterLifeSessionState) => void]),
])('L1.2 refuses v20 carrying %s and preserves its original text', (_label, damage) => {
  const old = source(); damage(old); const text = encode(old), before = JSON.stringify(old);
  expect(upgrade(old)).toBeNull(); expect(persistence.deserializeCharacterLifeSave(text).success).toBe(false);
  expect(() => persistence.recordsToSession(persistence.sessionToRecords('l1', old))).toThrow();
  expect(JSON.stringify(old)).toBe(before); expect(encode(old)).toBe(text);
});
it('L1.2 refuses active accessors without invoking them', () => {
  const old = source(); let reads = 0;
  Object.defineProperty(old.npcs[0].condition, 'lipstick', { enumerable: true, get() { reads++; throw Error('accessor'); } });
  expect(upgrade(old)).toBeNull(); expect(reads).toBe(0);
});
it('L1.2 rejects an open scene with a missing NPC or lane through stored records', () => {
  const s = upgrade(source())!;
  const scene = { npcId: s.npcs[0].character.id, kind: 'away' as const, laneId: 'strangers' as const, week: 7, mood: 'light' as const,
    colour: null, lips: null, act: 'kissing' as const, answer: null, view: null };
  s.player.scene = scene;
  expect(persistence.recordsToSession(persistence.sessionToRecords('l1', s))).toStrictEqual(s);
  for (const patch of [{ npcId: 'missing' }, { laneId: 'r3' as const }]) {
    s.player.scene = { ...scene, ...patch };
    expect(core.isCharacterLifeSessionState(s)).toBe(false);
    expect(() => persistence.recordsToSession(persistence.sessionToRecords('l1', s))).toThrow();
  }
});
it('L1.2 exports a valid 100-NPC save with lipstick and six prints each within 1 MiB', () => {
  const created = core.createCharacterLifeSession(2026, { ...structuredClone(core.DEFAULT_PLAYER_DRAFT), currentName: 'Trial Lord' });
  if (!created.success) throw Error(created.error.message);
  const s = created.value;
  s.city.society!.wallRing = 3;
  for (const id of ['estate-2', 'house-5']) s.city.tiles.find(tile => tile.id === id)!.building = { typeId: 'retainers-hall', level: 2, workers: 0, enabled: true };
  for (let i = 0; i < 100; i++) {
    const generated = core.generateNpc(2026, 1, 'auction-house', 0, i % 4), id = 'size-' + i;
    generated.npc.character.id = generated.profile.id = id; generated.npc.character.name += ' ' + i;
    generated.npc.household.home = i < 50 ? 'estate-2' : 'house-5';
    generated.npc.condition.lipstick = { colour: 'peach', untilWeek: 4 };
    generated.npc.condition.prints = Array.from({ length: 6 }, (_, j) => ({ from: 'departed-' + j, name: 'Mira ' + j, colour: 'peach', region: 'hand', untilWeek: 2 }));
    s.npcs.push(generated.npc); s.profiles.push(generated.profile);
  }
  s.player.prints = Array.from({ length: 6 }, (_, j) => ({ from: 'departed-' + j, name: 'Mira ' + j, colour: 'peach', region: 'cheek', untilWeek: 2 }));
  expect(core.isCharacterLifeSessionState(s)).toBe(true);
  const saved = persistence.serializeCharacterLifeSave(s); expect(saved.success).toBe(true);
  if (!saved.success) throw Error(saved.error.message);
  const bytes = new TextEncoder().encode(saved.text).byteLength;
  expect(bytes).toBeLessThanOrEqual(1048576); expect(persistence.deserializeCharacterLifeSave(saved.text)).toStrictEqual({ success: true, state: s });
  if (process.env.LIPSTICK_MEASURE_DIR) {
    writeFileSync(process.env.LIPSTICK_MEASURE_DIR + '/save-100-npcs.json', saved.text);
    writeFileSync(process.env.LIPSTICK_MEASURE_DIR + '/save-size.json', JSON.stringify({ npcs: 100, printsPerNpc: 6, playerPrints: 6, bytes, limit: 1048576 }, null, 2) + '\n');
  }
});


// Same historical market pool as the crime witnesses; scoped to this generator only.
async function legacyCatalog(load: () => Promise<unknown>, key: 'definitions' | 'recipes') {
  const { default: data } = await load() as { default: Record<string, Record<string, unknown>> };
  const added = /^(common|rare|epic)-(labour|craft|trade|guard|care|lewd)-set$/;
  return { default: { ...data, [key]: Object.fromEntries(Object.entries(data[key]).filter(([id]) => !added.test(id.replace('upgrade-', '')))) } };
}
it('L1.2 builds the four crime fixtures through production commands and preserves their v20 twins', async () => {
  vi.resetModules();
  vi.doMock('../../../core/src/data/items.json', async load => legacyCatalog(load, 'definitions'));
  vi.doMock('../../../core/src/data/recipes.json', async load => legacyCatalog(load, 'recipes'));
  try {
  const core = await import('@haven/core'), persistence = await import('../index.js');
  const { executeCharacterLifeCommand } = await import('@haven/simulation');
  const folder = new URL('./fixtures/', import.meta.url);
  for (const name of ['robbery', 'raid', 'wound', 'death'] as const) {
    const old = JSON.parse(readFileSync(new URL('society-v20/life-crime-' + name + '.json', folder), 'utf8'));
    const made = core.createCharacterLifeSession(20261028, { ...structuredClone(core.DEFAULT_PLAYER_DRAFT), currentName: 'Synthetic Keeper' });
    if (!made.success) throw Error(made.error.message);
    let state = made.value;
    if (name === 'raid') for (const command of [{ type: 'BUILD', typeId: 'military-barracks', tileId: 'service-1' }, { type: 'SET_WORKERS', tileId: 'service-1', workers: 3 }]) {
      const result = executeCharacterLifeCommand(state, { ...command, expectedRevision: state.city.revision });
      if (!result.success) throw Error(result.error.message); state = result.next;
    }
    state.city.society!.order.crime = name === 'death' ? 100 : name === 'wound' ? 80 : 60;
    state.city.society!.order.security = 0;
    state.city.world.worldMetadata.worldSeed = old.state.city.world.worldMetadata.worldSeed;
    // The C1 shelf was added to these archived seeds at migration time.
    state.city.society!.items.drugShelf = core.drawDrugShelf(state.city.world.worldMetadata.worldSeed, state.city.world.week);
    const resolved = executeCharacterLifeCommand(state, { type: 'END_WEEK', expectedRevision: state.city.revision, expectedWeek: state.city.world.week });
    expect(resolved.success).toBe(true); if (!resolved.success) throw Error(resolved.error.message);
    const event = resolved.report!.crimeEvent!.event;
    expect(name === 'wound' ? event?.outcome === 'wounded' : name === 'death' ? event?.outcome === 'killed' : event?.kind === name).toBe(true);
    expect(removeNew(state)).toStrictEqual(old.state);
    const saved = persistence.serializeCharacterLifeSave(state); if (!saved.success) throw Error(saved.error.message);
    const file = new URL('society-v24/life-crime-' + name + '.json', folder);
    if (process.env.GENERATE_LIPSTICK_FIXTURES === '1') writeFileSync(file, saved.text);
    expect(saved.text).toBe(readFileSync(file, 'utf8'));
  }
  } finally {
    vi.doUnmock('../../../core/src/data/items.json'); vi.doUnmock('../../../core/src/data/recipes.json'); vi.resetModules();
  }
});
it('L1.2 preserves the exact v20 bytes of all ten new v21 fixtures after removing only L1 fields and ruleset', () => {
  const folder = new URL('./fixtures/', import.meta.url);
  const names = readdirSync(new URL('society-v20/', folder)).sort();
  expect(readdirSync(new URL('society-v22/', folder)).sort()).toStrictEqual(names);
  for (const name of names) {
    const old = readFileSync(new URL('society-v20/' + name, folder), 'utf8');
    const next = JSON.parse(readFileSync(new URL('society-v22/' + name, folder), 'utf8'));
    if (name === 'new-game.json') { next.rulesetId = next.state.society.rulesetId = 'tile-society-20'; }
    else { next.cityRulesetId = 'tile-society-20'; next.state = removeNew(next.state); }
    expect(JSON.stringify(next), name).toBe(old);
  }
});

const expiryCases: { owner: 'lord-print' | 'npc-print' | 'lipstick'; colour: core.LipstickColour; weeks: number }[] = [
  { owner: 'lord-print', colour: 'cherry', weeks: 1 }, { owner: 'lord-print', colour: 'peach', weeks: 2 },
  { owner: 'npc-print', colour: 'cherry', weeks: 1 }, { owner: 'npc-print', colour: 'peach', weeks: 2 },
  { owner: 'lipstick', colour: 'cherry', weeks: 4 }, { owner: 'lipstick', colour: 'strawberry', weeks: 2 },
];
const expiryEdges = expiryCases.flatMap(row => [
  { ...row, edge: 'last valid', offset: row.weeks - 1, accepted: true },
  { ...row, edge: 'first invalid', offset: row.weeks, accepted: false },
]);

it.each(expiryEdges.flatMap(row => ['Import', 'detached rows'].map(route => ({ ...row, route }))))(
  'TASK-54 $owner $colour $edge week through $route', ({ owner, colour, offset, accepted, route }) => {
    const s = upgrade(source())!, untilWeek = s.city.world.week + offset;
    if (owner === 'lipstick') s.npcs[0].condition.lipstick = { colour, untilWeek };
    else {
      const print = { from: 'departed', name: 'Mira', colour, region: 'hand' as const, untilWeek };
      if (owner === 'lord-print') s.player.prints = [print];
      else s.npcs[0].condition.prints = [print];
    }
    const before = JSON.stringify(s);
    if (route === 'Import') {
      const text = encode(s, 24), loaded = persistence.deserializeCharacterLifeSave(text);
      if (accepted) expect(loaded).toStrictEqual({ success: true, state: s });
      else expect(loaded.success).toBe(false);
      expect(encode(s, 24)).toBe(text);
    } else {
      const rows = persistence.sessionToRecords('task-54', s), copy = structuredClone(rows);
      if (accepted) expect(persistence.recordsToSession(rows)).toStrictEqual(s);
      else expect(() => persistence.recordsToSession(rows)).toThrowError(persistence.StoreRecordError);
      expect(rows).toStrictEqual(copy);
    }
    expect(JSON.stringify(s)).toBe(before);
  }
);
it('TASK-54 refuses an expired Lord print by city week when the action clock is one week behind, without editing rows', () => {
  const s = upgrade(source())!, week = s.city.world.week;
  s.player.actions.week = week - 1;
  s.player.prints = [{ from: 'departed', name: 'Mira', colour: 'cherry', region: 'hand', untilWeek: week - 1 }];
  expect(core.isPlayerCharacter(s.player)).toBe(true);
  expect(core.isCharacterLifeSessionState(s)).toBe(false);
  expect(persistence.deserializeCharacterLifeSave(encode(s, 24)).success).toBe(false);
  const rows = persistence.sessionToRecords('task-54-clock', s), copy = structuredClone(rows);
  expect(() => persistence.recordsToSession(rows)).toThrowError('Invalid store record: characters:player');
  expect(rows).toStrictEqual(copy);
});
it('TASK-54 the v20 player guard narrows only fields that really exist', () => {
  const player: unknown = source().player;
  expect(persistence.isV20PlayerCharacter(player)).toBe(true);
  if (!persistence.isV20PlayerCharacter(player)) throw Error('Expected historical player');
  expectTypeOf(player).toEqualTypeOf<Omit<core.PlayerCharacter, 'prints' | 'scene'>>();
  expect(Object.hasOwn(player, 'prints')).toBe(false);
  expect(Object.hasOwn(player, 'scene')).toBe(false);
});
