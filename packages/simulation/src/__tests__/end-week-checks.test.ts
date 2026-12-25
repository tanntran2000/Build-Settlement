import { beforeEach, expect, it, vi } from 'vitest';
import {
  copyData, createCharacterLifeSession, DEFAULT_PLAYER_DRAFT, isLiveCharacterLifeSessionState, ITEM_CATALOG,
  isTileTrialState, isWorldNpcList, isWorldSessionState, type CharacterLifeSessionState,
} from '@haven/core';
import { executeCharacterLifeCommand } from '../character-life-command.js';
import { executeTileTrialCommand } from '../tile-trial.js';
import { executeWorldNpcCityCommand, executeWorldNpcCommand } from '../world-npc.js';
import { NPC_TEST_KEYS, withNpcs } from '@haven/core/testing/npcs';
import { runNpcLifeWeek } from '../npc-life-week.js';
import { populate, town } from './acquisition-fixture.js';
import { serializeCharacterLifeSave } from '@haven/persistence';

vi.mock('@haven/core', async importOriginal => {
  const core = await importOriginal<typeof import('@haven/core')>();
  return { ...core,
    isLiveCharacterLifeSessionState: vi.fn(core.isLiveCharacterLifeSessionState),
    isTileTrialState: vi.fn(core.isTileTrialState),
    isWorldNpcList: vi.fn(core.isWorldNpcList),
    isWorldSessionState: vi.fn(core.isWorldSessionState),
  };
});

function session(): CharacterLifeSessionState {
  const made = createCharacterLifeSession(42, { ...structuredClone(DEFAULT_PLAYER_DRAFT), currentName: 'Synthetic Keeper' });
  if (!made.success) throw Error(made.error.message);
  const state = made.value;
  const inventory = state.city.world.settlements[state.city.world.activeSettlementId!].inventory;
  for (const key of ['gold', 'food', 'wood', 'iron'] as const) inventory[key] = 1000000;
  state.city.goodsStock!.amountMilli = 1000000;
  state.city.society!.stocksMilli = { stone: 100000, wool: 10000, cloth: 10000, herbs: 10000 };
  return state;
}

const counts = () => [isLiveCharacterLifeSessionState, isTileTrialState, isWorldNpcList, isWorldSessionState]
  .map(check => vi.mocked(check).mock.calls.length);
beforeEach(() => vi.clearAllMocks());

it('END_WEEK runs one full input check, the Tile Trial result check and one full output check', () => {
  const state = session();
  vi.clearAllMocks();
  const result = executeCharacterLifeCommand(state, { type: 'END_WEEK', expectedRevision: state.city.revision, expectedWeek: state.city.world.week });
  expect(result.success).toBe(true);
  expect(counts()).toEqual([2, 1, 0, 0]);
});

it('BUILD keeps the Tile Trial result check', () => {
  const state = session();
  vi.clearAllMocks();
  const result = executeCharacterLifeCommand(state, { type: 'BUILD', expectedRevision: state.city.revision, tileId: 'forest-1', typeId: 'logging' });
  expect(result.success).toBe(true);
  expect(counts()).toEqual([2, 1, 0, 0]);
});

it('SET_WORKERS over capacity still fails with INVALID_PLAN and changes nothing', () => {
  const state = session();
  const built = executeCharacterLifeCommand(state, { type: 'BUILD', expectedRevision: state.city.revision, tileId: 'forest-1', typeId: 'logging' });
  expect(built.success).toBe(true);
  if (!built.success) throw Error(built.error.message);
  const before = structuredClone(built.next);
  const result = executeCharacterLifeCommand(built.next, { type: 'SET_WORKERS', expectedRevision: built.next.city.revision, tileId: 'forest-1', workers: 3 });
  expect(result).toMatchObject({ success: false, error: { code: 'INVALID_PLAN' } });
  expect(built.next).toEqual(before);
});

it('exported city commands still reject a broken session', () => {
  expect(executeTileTrialCommand({}, { type: 'END_WEEK' })).toEqual({
    success: false, state: {}, error: { code: 'INVALID_STATE', message: 'Trial state is invalid; nothing was changed.' },
  });
  expect(executeWorldNpcCityCommand({ city: {}, outside: {}, npcs: [] }, { type: 'END_WEEK' })).toEqual({
    success: false, error: { code: 'INVALID_STATE', message: 'World session is invalid; nothing was changed.' },
  });
});

it('a session without goodsStock fails as on main', () => {
  const state = session();
  delete state.city.goodsStock;
  const result = executeCharacterLifeCommand(state, { type: 'END_WEEK', expectedRevision: state.city.revision, expectedWeek: state.city.world.week });
  expect(result).toEqual({ success: false, error: { code: 'INVALID_STATE', message: 'World session is invalid; nothing was changed.' } });
});

it('a fallen city returns CITY_FALLEN first', () => {
  const state = session();
  state.city.society!.crisis.stage = 'fallen';
  state.city.society!.crisis.fallCause = 'rebellion';
  state.city.society!.pendingCard = null;
  const result = executeCharacterLifeCommand(state, { type: 'END_WEEK', expectedRevision: -1, expectedWeek: state.city.world.week });
  expect(result).toEqual({ success: false, error: { code: 'CITY_FALLEN', message: 'The city has fallen. Start a New Game.' } });
});

function life(): CharacterLifeSessionState {
  const made = createCharacterLifeSession(0, { ...structuredClone(DEFAULT_PLAYER_DRAFT), currentName: 'Ana' });
  if (!made.success) throw Error(made.error.message);
  return withNpcs(made.value, NPC_TEST_KEYS);
}

it('End Week makes no extra copy', () => {
  const state = life();
  expect(state.npcs).toHaveLength(3);
  const larger = town();
  populate(larger, Array<string>(20).fill('estate-2'));
  expect(larger.npcs).toHaveLength(20);
  const cloneCounts = [state, larger].map(input => {
    const clone = vi.spyOn(globalThis, 'structuredClone');
    let result;
    let count: number;
    try {
      result = executeCharacterLifeCommand(input, { type: 'END_WEEK', expectedRevision: input.city.revision, expectedWeek: input.city.world.week });
      count = clone.mock.calls.length;
    } finally { clone.mockRestore(); }
    expect(result.success).toBe(true);
    return count;
  });
  expect(cloneCounts).toEqual([9 + 3, 9 + 20]);
});

it('S_C01 copies a world of 20 NPCs with 14 worn pieces exactly as structuredClone', () => {
  const state = town();
  populate(state, Array<string>(20).fill('estate-2'));
  const items = state.city.society!.items;
  const definitions = ['common-weapon-npc', 'common-earrings-npc', 'common-necklace-npc', 'common-ring-npc',
    'common-hand-npc', 'common-top-npc', 'common-bottom-npc', 'common-shoes-npc',
    'nipple-barbell', 'bullet-vibrator', 'gem-buttplug', 'mouth-gag', 'satin-panties', 'satin-bra'];
  for (const npc of state.npcs) {
    items.equipped[npc.character.id] = Object.fromEntries(definitions.map(defId => [ITEM_CATALOG[defId].slot!, { id: items.nextItemId++, defId }]));
    expect(Object.keys(items.equipped[npc.character.id])).toHaveLength(14);
  }
  expect(isLiveCharacterLifeSessionState(state)).toBe(true);
  const expected = structuredClone(state), copy = copyData(state);
  expect(copy).toStrictEqual(expected);
  expect(JSON.stringify(copy)).toBe(JSON.stringify(expected));
  const saved = serializeCharacterLifeSave(expected);
  expect(saved.success).toBe(true);
  expect(serializeCharacterLifeSave(copy)).toStrictEqual(saved);
});

it('S_C04 shares no object with the input after End Week', () => {
  const objects = (value: unknown): object[] => value !== null && typeof value === 'object'
    ? [value, ...Object.values(value).flatMap(objects)] : [];
  const state = life(), before = structuredClone(state), originals = new Set(objects(state));
  const result = executeCharacterLifeCommand(state, { type: 'END_WEEK', expectedRevision: state.city.revision, expectedWeek: state.city.world.week });
  if (!result.success) throw Error(JSON.stringify(result.error));
  for (const object of objects(result.next)) expect(originals.has(object)).toBe(false);
  result.next.npcs[0].character.relationshipToPlayer.affection = 0;
  result.next.npcs[0].life.history.recent.push({ week: result.next.city.world.week, kind: 'birthday' });
  expect(state).toStrictEqual(before);
});

it.each(['outside actors', 'NPC hobbies'])('S_F01 direct city commands refuse a Proxy in %s', location => {
  const state = town();
  populate(state, ['estate-2']);
  if (location === 'outside actors') state.outside.actors = new Proxy(state.outside.actors, {
    get(target, key) { return key === '0' ? 'wrong' : Reflect.get(target, key); },
  });
  else state.npcs[0].life.hobbies = new Proxy(state.npcs[0].life.hobbies, {});
  expect(isLiveCharacterLifeSessionState(state)).toBe(true);
  const before = JSON.stringify(state);
  const { city, outside, npcs, bonds } = state;
  const result = executeWorldNpcCityCommand({ city, outside, npcs, bonds }, {
    type: 'SET_WORKERS', tileId: 'field-1', workers: 1, expectedRevision: city.revision,
  });
  expect(result).toMatchObject({ success: false, error: { code: 'EXECUTION_ERROR' } });
  expect(JSON.stringify(state)).toBe(before);
});

it.each(['END_WEEK', 'SET_WORKERS'])('S_F02 %s refuses NPC hobbies whose map returns the input', type => {
  const state = town();
  populate(state, ['estate-2']);
  const life = state.npcs[0].life;
  life.hobbies = new Proxy(life.hobbies, {
    get(target, key, receiver) { return key === 'map' ? () => receiver : Reflect.get(target, key, receiver); },
  });
  expect(isLiveCharacterLifeSessionState(state)).toBe(true);
  const before = JSON.stringify(state);
  const fields = type === 'END_WEEK' ? { expectedWeek: state.city.world.week } : { tileId: 'field-1', workers: 1 };
  const result = executeCharacterLifeCommand(state, { type, expectedRevision: state.city.revision, ...fields });
  expect(result).toMatchObject({ success: false, error: { code: 'EXECUTION_ERROR' } });
  expect(JSON.stringify(state)).toBe(before);
});

it('S_F04 End Week refuses a contract whose Proxy reads a different wage', () => {
  const state = town();
  populate(state, ['estate-2']);
  const household = state.npcs[0].household;
  if (!household.contract) throw Error('The fixture requires a contract');
  household.contract = new Proxy(household.contract, {
    get(target, key) { return key === 'wageMilli' ? 1 : Reflect.get(target, key); },
  });
  expect(isLiveCharacterLifeSessionState(state)).toBe(true);
  expect(household.contract.wageMilli).toBe(1);
  expect(Object.getOwnPropertyDescriptor(household.contract, 'wageMilli')?.value).toBe(2000);
  const before = JSON.stringify(state);
  const result = executeCharacterLifeCommand(state, {
    type: 'END_WEEK', expectedRevision: state.city.revision, expectedWeek: state.city.world.week,
  });
  expect(result).toMatchObject({ success: false, error: { code: 'EXECUTION_ERROR' } });
  expect(JSON.stringify(state)).toBe(before);
  expect(Object.getOwnPropertyDescriptor(household.contract, 'wageMilli')?.value).toBe(2000);
});

it.each(['STALE_COMMAND', 'WEEK_MISMATCH', 'FORBIDDEN', 'INVALID_COMMAND'] as const)('S_F05 direct city command keeps %s before copying a proxied NPC', code => {
  const state = town();
  populate(state, ['estate-2']);
  state.npcs[0].life.hobbies = new Proxy(state.npcs[0].life.hobbies, {});
  expect(isLiveCharacterLifeSessionState(state)).toBe(true);
  const { city, outside, npcs, bonds } = state;
  const commands = {
    STALE_COMMAND: { type: 'SET_WORKERS', tileId: 'field-1', workers: 1, expectedRevision: city.revision + 1 },
    WEEK_MISMATCH: { type: 'END_WEEK', expectedRevision: city.revision, expectedWeek: city.world.week - 1 },
    FORBIDDEN: { type: 'NEXT_WEEK', expectedRevision: city.revision },
    INVALID_COMMAND: { type: 'LOAD_TRIAL' },
  };
  const before = JSON.stringify(state);
  const result = executeWorldNpcCityCommand({ city, outside, npcs, bonds }, commands[code]);
  expect(result).toMatchObject({ success: false, error: { code } });
  expect(JSON.stringify(state)).toBe(before);
});

it('S_F03 End Week refuses a shared debt record without changing the input, as on main', () => {
  const state = town();
  state.city.society!.debtPressure = state.city.society!.classes.bound;
  const plain = JSON.parse(JSON.stringify(state)) as CharacterLifeSessionState;
  expect(isLiveCharacterLifeSessionState(state)).toBe(true);
  expect(isLiveCharacterLifeSessionState(plain)).toBe(true);
  const before = JSON.stringify(state);
  const run = (input: CharacterLifeSessionState) => executeCharacterLifeCommand(input, {
    type: 'END_WEEK', expectedRevision: input.city.revision, expectedWeek: input.city.world.week,
  });
  const result = run(state), control = run(plain);
  expect(result).toMatchObject({ success: false, error: { code: 'EXECUTION_ERROR' } });
  expect(control.success).toBe(true);
  expect(JSON.stringify(state)).toBe(before);
});

it.each([false, true])('S_F06 a roster whose map returns the input stays detached (inner Proxy: %s)', innerProxy => {
  const state = town();
  populate(state, ['estate-2']);
  const roster = state.npcs;
  if (innerProxy) roster[0].life.hobbies = new Proxy(roster[0].life.hobbies, {});
  state.npcs = new Proxy(roster, {
    get(target, key) { return key === 'map' ? () => target : Reflect.get(target, key); },
  });
  expect(isLiveCharacterLifeSessionState(state)).toBe(true);
  const objects = (value: unknown): object[] => value !== null && typeof value === 'object'
    ? [value, ...Object.values(value).flatMap(objects)] : [];
  const originals = new Set(objects(state)), before = JSON.stringify(state);
  const result = executeCharacterLifeCommand(state, {
    type: 'END_WEEK', expectedRevision: state.city.revision, expectedWeek: state.city.world.week,
  });
  if (innerProxy) expect(result).toMatchObject({ success: false, error: { code: 'EXECUTION_ERROR' } });
  else {
    expect(result.success).toBe(true);
    if (!result.success) throw Error(JSON.stringify(result.error));
    for (const object of objects(result.next)) expect(originals.has(object)).toBe(false);
    expect(result.next.npcs[0].household === roster[0].household).toBe(false);
  }
  expect(JSON.stringify(state)).toBe(before);
});

it.each([1, 2, 3, 4, 5, 6, 7, 8])('S_F07 ASSIGN_NPC never becomes an unassignment when type hides from descriptor read %i', hideFrom => {
  const state = town();
  populate(state, ['estate-2']);
  state.npcs[0].postTileId = 'plain-1';
  const { city, outside, npcs, bonds } = state;
  const world = { city, outside, npcs, bonds };
  const raw = { type: 'ASSIGN_NPC', npcId: npcs[0].character.id, tileId: 'field-1', expectedRevision: city.revision };
  expect(executeWorldNpcCommand(world, raw)).toMatchObject({ success: false, error: { code: 'ALREADY_ASSIGNED' } });
  let reads = 0;
  const command = new Proxy(raw, {
    getOwnPropertyDescriptor(target, key) {
      const descriptor = Reflect.getOwnPropertyDescriptor(target, key);
      return key === 'type' && ++reads >= hideFrom ? { ...descriptor, enumerable: false } : descriptor;
    },
  });
  const before = JSON.stringify(state);
  const result = executeWorldNpcCommand(world, command);
  expect(result.success).toBe(false);
  expect(npcs[0].postTileId).toBe('plain-1');
  expect(JSON.stringify(state)).toBe(before);
});

it.each([false, true])('the input session is unchanged after END_WEEK (week mismatch: %s)', mismatch => {
  const state = life(), before = structuredClone(state);
  const result = executeCharacterLifeCommand(state, { type: 'END_WEEK', expectedRevision: state.city.revision, expectedWeek: state.city.world.week + Number(mismatch) });
  if (mismatch) expect(result).toMatchObject({ success: false, error: { code: 'WEEK_MISMATCH' } });
  else expect(result.success).toBe(true);
  expect(state).toEqual(before);
});

it('runNpcLifeWeek still leaves its input unchanged', () => {
  const state = life();
  for (const npc of state.npcs) npc.life.stress = 50;
  const before = structuredClone(state.npcs);
  const result = runNpcLifeWeek(state.npcs, { week: state.city.world.week + 1, authority: state.city.society!.order.authority });
  expect(result.npcs).not.toBe(state.npcs);
  expect(result.npcs[0].life).not.toBe(state.npcs[0].life);
  expect(result.npcs[0].life.stress).toBeLessThan(before[0].life.stress);
  expect(state.npcs).toEqual(before);
});

it('an NPC command on a reordered Planning map fails with INVALID_STATE as on main', () => {
  const state = life();
  [state.city.tiles[0], state.city.tiles[1]] = [state.city.tiles[1], state.city.tiles[0]];
  const before = structuredClone(state);
  const result = executeCharacterLifeCommand(state, { type: 'UNASSIGN_NPC', expectedRevision: state.city.revision, npcId: state.npcs[0].character.id });
  expect(result).toEqual({ success: false, error: { code: 'INVALID_STATE', message: 'World session is invalid; nothing was changed.' } });
  expect(state).toEqual(before);
});

it('an END_WEEK whose result breaks the city fails with INVALID_PLAN as on main', () => {
  const state = session();
  const cohorts = state.city.world.settlements[state.city.world.activeSettlementId!].cohorts;
  const middle = cohorts.find(c => c.id === 'weekly_middle')!;
  middle.count -= 1;
  cohorts.push({ ...structuredClone(middle), id: 'weekly_extra', count: 1 });
  const before = structuredClone(state);
  const result = executeCharacterLifeCommand(state, { type: 'END_WEEK', expectedRevision: state.city.revision, expectedWeek: state.city.world.week });
  expect(result).toMatchObject({ success: false, error: { code: 'INVALID_PLAN' } });
  expect(state).toEqual(before);
});

it('two NPCs sharing one life record each get one weekly update', () => {
  const state = life();
  state.npcs[0].life.stress = 50;
  state.npcs[1].life = state.npcs[0].life;
  const result = executeCharacterLifeCommand(state, { type: 'END_WEEK', expectedRevision: state.city.revision, expectedWeek: state.city.world.week });
  if (!result.success) throw Error(JSON.stringify(result.error));
  expect([result.next.npcs[0].life.stress, result.next.npcs[1].life.stress]).toEqual([41, 41]);
  expect(state.npcs[0].life.stress).toBe(50);
});

// A command whose revision turns stale on its third read: main reads it twice, so the action succeeds.
function staleOnThirdRead(state: CharacterLifeSessionState) {
  let reads = 0;
  return new Proxy({ type: 'UNASSIGN_NPC', expectedRevision: state.city.revision, npcId: state.npcs[0].character.id }, {
    get(target, key, receiver) {
      if (key === 'expectedRevision') return ++reads > 2 ? -1 : target.expectedRevision;
      return Reflect.get(target, key, receiver);
    },
  });
}

it.each([
  ['the NPC handler', (s: CharacterLifeSessionState, c: unknown) => executeWorldNpcCommand({ city: s.city, outside: s.outside, npcs: s.npcs, bonds: Reflect.get(s, 'bonds') }, c)],
  ['the Character Life dispatcher', (s: CharacterLifeSessionState, c: unknown) => executeCharacterLifeCommand(s, c)],
] as const)('%s reads an NPC command revision as often as main', (_, run) => {
  const state = life();
  const before = structuredClone(state);
  const result = run(state, staleOnThirdRead(state));
  if (!result.success) throw Error(JSON.stringify(result.error));
  expect(result.next.city.revision).toBe(state.city.revision + 1);
  expect(state).toEqual(before);
});
