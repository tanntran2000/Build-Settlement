import { beforeEach, expect, it, vi } from 'vitest';
import {
  createCharacterLifeSession, DEFAULT_PLAYER_DRAFT, isLiveCharacterLifeSessionState,
  isTileTrialState, isWorldNpcList, isWorldSessionState, type CharacterLifeSessionState,
} from '@haven/core';
import { executeCharacterLifeCommand } from '../character-life-command.js';
import { executeTileTrialCommand } from '../tile-trial.js';
import { executeWorldNpcCityCommand, executeWorldNpcCommand } from '../world-npc.js';
import { NPC_TEST_KEYS, withNpcs } from '@haven/core/testing/npcs';
import { runNpcLifeWeek } from '../npc-life-week.js';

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

// Filled from the recorded functional baseline before the Task 2 RED run.
const POST_TASK1_END_WEEK_CLONES = 15;

it('End Week makes no extra copy', () => {
  const state = life();
  expect(state.npcs).toHaveLength(3);
  const clone = vi.spyOn(globalThis, 'structuredClone');
  let result;
  let cloneCount: number;
  try {
    result = executeCharacterLifeCommand(state, { type: 'END_WEEK', expectedRevision: state.city.revision, expectedWeek: state.city.world.week });
    cloneCount = clone.mock.calls.length;
  } finally { clone.mockRestore(); }
  expect(result.success).toBe(true);
  // Correction 21 clones each NPC once.
  expect(cloneCount).toBe(POST_TASK1_END_WEEK_CLONES + state.npcs.length);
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
