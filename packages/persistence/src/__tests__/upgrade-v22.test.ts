import { withoutV24 } from '@haven/core/testing/npcs';
import { expect, it, vi } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import * as core from '@haven/core';
import * as saves from '../index.js';
import { NPC_TEST_KEYS, withNpcs, withoutV23 } from '@haven/core/testing/npcs';
import type { StoredRecord } from '../game-store.js';
const root = new URL('./fixtures/society-v22/', import.meta.url);
const upgrade = () => {
  const fn = Reflect.get(saves, 'upgradeV22Session');
  expect(fn, 'F1 v22 upgrader').toBeTypeOf('function');
  return fn;
};
it('upgrades every frozen v22 life checkpoint, preserving every old field and source byte', () => {
  const fn = upgrade();
  for (const file of readdirSync(root).filter(f => f.startsWith('life-'))) {
    const text = readFileSync(new URL(file, root), 'utf8'), old = JSON.parse(text), next = fn(old.state, old.state.city.world.week);
    expect(next, file).not.toBeNull();
    if (!next)
      throw Error(file);
    expect(next.city.society!.rulesetId).toBe('tile-society-24');
    expect(next.city.society!.garrison).toEqual({});
    const projected = withoutV23(structuredClone(next));
    Reflect.set(projected.city.society!, 'rulesetId', 'tile-society-22');
    expect(projected).toEqual(old.state);
    expect(readFileSync(new URL(file, root), 'utf8')).toBe(text);
    expect(saves.deserializeCharacterLifeSave(text)).toEqual({ success: true, state: next });
  }
});
function oldPosted() {
  const made = core.createCharacterLifeSession(42, { ...core.DEFAULT_PLAYER_DRAFT, currentName: 'Old Keeper' });
  if (!made.success)
    throw Error(made.error.message);
  const s = withNpcs(made.value, NPC_TEST_KEYS);
  s.npcs.forEach((n, i) => {
    n.postTileId = ['field-1', 'plain-1', 'spec-1'][i];
    Reflect.deleteProperty(n, 'postLead');
  });
  Reflect.deleteProperty(s.city.society!, 'garrison');
  Reflect.set(s.city.society!, 'rulesetId', 'tile-society-22');
  return withoutV24(s);
}
it('promotes each old posted NPC, adds no trained people, and appends keys', () => {
  const s = oldPosted(), before = JSON.stringify(s), next = upgrade()(s, 1);
  expect(next).not.toBeNull();
  if (!next)
    throw Error('Upgrade failed');
  expect(next.npcs.map((n: object) => Reflect.get(n, 'postLead'))).toEqual([true, true, true]);
  expect(Object.keys(next.npcs[0]).slice(-2)).toEqual(['postLead', 'raiders']);
  expect(next.npcs.every((n: object) => Reflect.get(n, 'raiders') === null)).toBe(true);
  expect(Object.keys(next.city.society!).at(-1)).toBe('garrison');
  expect(JSON.stringify(s)).toBe(before);
  expect(saves.recordsToSession(saves.sessionToRecords('old', s))).toEqual(next);
});
it.each(['garrison', 'postLead'])('refuses an existing own %s without overwriting source', key => {
  const s = oldPosted();
  if (key === 'garrison')
    Reflect.set(s.city.society!, 'garrison', {});
  else
    Reflect.set(s.npcs[0], 'postLead', false);
  const before = JSON.stringify(s);
  expect(upgrade()(s, 1)).toBeNull();
  expect(JSON.stringify(s)).toBe(before);
});
it('refuses duplicate old posts rather than repairing them into a team', () => {
  const s = oldPosted();
  s.npcs[1].postTileId = 'field-1';
  const before = JSON.stringify(s);
  expect(upgrade()(s, 1)).toBeNull();
  expect(JSON.stringify(s)).toBe(before);
});

function currentPosted() {
  const next = saves.upgradeV22Session(oldPosted(), 1);
  if (!next) throw Error('Valid v22 fixture failed to upgrade');
  return next;
}

function versioned(session: core.CharacterLifeSessionState, version: string) {
  const copy = structuredClone(session);
  if (version === 'v22') {
    withoutV23(copy);
    Reflect.set(copy.city.society!, 'rulesetId', 'tile-society-22');
  }
  return copy;
}

function storedNpc(rows: StoredRecord[], id: string): core.WorldNpc {
  const row = rows.find(row => row.table === 'characters' && row.id === id);
  if (!row) throw Error('Missing fixture row');
  return (row.value as { npc: core.WorldNpc }).npc;
}

it.each(['file', 'records'])('recovers a v22 wrong-kind known part through %s without changing source', format => {
  const state = oldPosted();
  state.npcs[1].ntr.strayed = true;
  state.npcs[1].ntr.planned = {
    week: 1, kind: 'harassment', laneId: 'strangers', venue: 'tavern', part: 'hand', absent: false,
  };
  state.npcs[1].ntr.choice = 'peek';
  const rows = saves.sessionToRecords('recover', state);
  const text = JSON.stringify({
    format: saves.CHARACTER_LIFE_SAVE_FORMAT, schemaVersion: 1, cityRulesetId: 'tile-society-22', state,
  });
  const before = JSON.stringify(rows);
  const result = format === 'file' ? saves.deserializeCharacterLifeSave(text)
    : { success: true, state: saves.recordsToSession(rows) };
  expect(result.success).toBe(true);
  if (!result.success) throw Error('Recoverable checkpoint was refused');
  expect(result.state.npcs[1].ntr.planned).toBeNull();
  expect(result.state.npcs[1].ntr.choice).toBeNull();
  expect(JSON.stringify(rows)).toBe(before);
  expect(JSON.parse(text).state).toEqual(state);
});

it.each(['file', 'records'])('does not recover a second malformed field through %s', format => {
  const state = oldPosted();
  state.npcs[1].ntr.strayed = true;
  state.npcs[1].ntr.planned = {
    week: 1, kind: 'harassment', laneId: 'strangers', venue: 'tavern', part: 'hand', absent: false,
  };
  state.npcs[1].ntr.choice = 'peek';
  state.npcs[1].character.health = -1;
  const rows = saves.sessionToRecords('recover', state), before = JSON.stringify(rows);
  if (format === 'file') {
    const text = JSON.stringify({
      format: saves.CHARACTER_LIFE_SAVE_FORMAT, schemaVersion: 1, cityRulesetId: 'tile-society-22', state,
    });
    expect(saves.deserializeCharacterLifeSave(text)).toMatchObject({
      success: false, error: { code: 'INCOMPATIBLE_SAVE' },
    });
  } else expectBadRow(rows, state.npcs[1].character.id);
  expect(JSON.stringify(rows)).toBe(before);
  expect(state.npcs[1].ntr.planned?.part).toBe('hand');
  expect(state.npcs[1].ntr.choice).toBe('peek');
});

function expectBadRow(rows: StoredRecord[], id: string) {
  const before = JSON.stringify(rows);
  let failure: unknown;
  try { saves.recordsToSession(rows); } catch (error) { failure = error; }
  expect(failure).toBeInstanceOf(saves.StoreRecordError);
  expect((failure as saves.StoreRecordError).ref).toBe('characters:' + id);
  expect(JSON.stringify(rows)).toBe(before);
}

function largeRoster(count: number) {
  const made = core.createCharacterLifeSession(42, { ...core.DEFAULT_PLAYER_DRAFT, currentName: 'Load Keeper' });
  if (!made.success) throw Error(made.error.message);
  const state = made.value;
  state.city.society!.wallRing = 3;
  for (const id of ['estate-2', 'house-5']) {
    state.city.tiles.find(tile => tile.id === id)!.building = {
      typeId: 'retainers-hall', level: 2, workers: 0, enabled: true,
    };
  }
  for (let i = 0; i < count; i++) {
    const { npc, profile } = core.generateNpc(42, 1, 'guild', i % 4, i % 8);
    npc.character.id = profile.id = 'load-resident-' + i;
    npc.character.name += ' ' + i;
    npc.household.home = i < 50 ? 'estate-2' : 'house-5';
    state.npcs.push(npc);
    state.profiles.push(profile);
  }
  expect(core.isCharacterLifeSessionState(state)).toBe(true);
  return state;
}

for (const version of ['current', 'v22']) {
  it.each(['room', 'name', 'home', 'bed', 'post'])('%s refusal names the first bad later row in ' + version, kind => {
    const state = kind === 'home' ? largeRoster(51) : currentPosted();
    if (kind === 'room' || kind === 'bed') {
      state.city.society!.mansion.rooms.push({ id: 'room-3', typeId: 'bedroom', level: 1, furniture: [] });
      state.city.society!.mansion.nextRoomSeq = 4;
      Object.assign(state.npcs[1].household, { home: 'estate-1', room: 'room-3' });
      state.npcs[1].postTileId = null;
      state.npcs[1].postLead = false;
    }
    expect(core.isCharacterLifeSessionState(state)).toBe(true);
    const rows = saves.sessionToRecords('bad-row', versioned(state, version));
    const index = kind === 'home' ? 50 : kind === 'room' || kind === 'post' && version === 'v22' ? 1 : 2;
    const id = state.npcs[index].character.id, npc = storedNpc(rows, id);
    if (kind === 'room') npc.household.room = 'room-999';
    if (kind === 'name') npc.character.name = state.npcs[0].character.name;
    if (kind === 'home') npc.household.home = 'estate-2';
    if (kind === 'bed') {
      Object.assign(npc.household, { home: 'estate-1', room: 'room-3' });
      npc.postTileId = null;
      if (version === 'current') npc.postLead = false;
    }
    if (kind === 'post') {
      storedNpc(rows, state.npcs[1].character.id).postTileId = 'field-1';
      if (version === 'current') {
        storedNpc(rows, state.npcs[1].character.id).postLead = false;
        npc.postTileId = 'field-1';
        npc.postLead = false;
      }
    }
    expectBadRow(rows, id);
  });

  it('builds one shared city index for 100 ' + version + ' NPC rows', () => {
    const state = versioned(largeRoster(100), version);
    const rows = saves.sessionToRecords('index', state);
    const build = vi.spyOn(core, 'createNpcValidationIndex');
    try {
      expect(saves.recordsToSession(rows).npcs).toHaveLength(100);
      expect(build).toHaveBeenCalledTimes(1);
    } finally { build.mockRestore(); }
  });
}

it.each([0, 2])('names the affected later team when it has %i leads', leads => {
  const state = currentPosted();
  state.npcs[0].postTileId = 'plain-1';
  state.npcs[1].postTileId = state.npcs[2].postTileId = 'field-1';
  state.npcs[2].postLead = false;
  const rows = saves.sessionToRecords('leads', state);
  storedNpc(rows, state.npcs[1].character.id).postLead = leads !== 0;
  storedNpc(rows, state.npcs[2].character.id).postLead = leads === 2;
  expectBadRow(rows, state.npcs[1].character.id);
});

it('loads a helper row before her lead and attributes duplicate names in record order', () => {
  const state = currentPosted();
  state.npcs[0].postTileId = 'plain-1';
  state.npcs[1].postTileId = state.npcs[2].postTileId = 'field-1';
  state.npcs[2].postLead = false;
  const rows = saves.sessionToRecords('order', state);
  const helper = rows.findIndex(row => row.id === state.npcs[2].character.id);
  const lead = rows.findIndex(row => row.id === state.npcs[1].character.id);
  [rows[helper], rows[lead]] = [rows[lead], rows[helper]];
  expect(saves.recordsToSession(rows)).toEqual(state);
  storedNpc(rows, state.npcs[2].character.id).character.name = state.npcs[1].character.name;
  expectBadRow(rows, state.npcs[1].character.id);
});

it.each(['file', 'records'])('keeps refusing a v21 wrong-kind known part through %s', format => {
  const state = oldPosted();
  Reflect.deleteProperty(state.player, 'wander');
  Reflect.set(state.city.society!, 'rulesetId', 'tile-society-21');
  const load = (value: typeof state) => {
    if (format === 'records') return saves.recordsToSession(saves.sessionToRecords('v21', value));
    const result = saves.deserializeCharacterLifeSave(JSON.stringify({
      format: saves.CHARACTER_LIFE_SAVE_FORMAT, schemaVersion: 1, cityRulesetId: 'tile-society-21', state: value,
    }));
    if (!result.success) throw Error(result.error.code);
    return result.state;
  };
  expect(load(state).npcs).toHaveLength(3);
  state.npcs[1].ntr.strayed = true;
  state.npcs[1].ntr.planned = {
    week: 1, kind: 'harassment', laneId: 'strangers', venue: 'tavern', part: 'hand', absent: false,
  };
  state.npcs[1].ntr.choice = 'peek';
  const before = JSON.stringify(state);
  if (format === 'file') expect(() => load(state)).toThrow('INCOMPATIBLE_SAVE');
  else expectBadRow(saves.sessionToRecords('v21', state), state.npcs[1].character.id);
  expect(JSON.stringify(state)).toBe(before);
});

for (const version of ['current', 'v22']) {
  it.each(['health', 'order', 'player', 'no player'])('names an earlier roster fault before a later %s fault in ' + version, later => {
    const state = currentPosted();
    const rows = saves.sessionToRecords('mixed', versioned(state, version));
    const player = rows.findIndex(row => row.table === 'characters' && row.id === core.PLAYER_CHARACTER_ID);
    storedNpc(rows, state.npcs[1].character.id).character.name = state.npcs[0].character.name;
    if (later === 'health') storedNpc(rows, state.npcs[2].character.id).character.health = -1;
    if (later === 'order') (rows.find(row => row.id === state.npcs[2].character.id)!.value as { order: number }).order = -1;
    if (later === 'player') {
      const [row] = rows.splice(player, 1);
      (row.value as { player: core.PlayerCharacter }).player.character.health = -1;
      rows.push(row);
    }
    if (later === 'no player') rows.splice(player, 1);
    expectBadRow(rows, state.npcs[1].character.id);
  });
}
