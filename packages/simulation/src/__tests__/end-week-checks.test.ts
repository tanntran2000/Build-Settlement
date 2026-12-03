import { beforeEach, expect, it, vi } from 'vitest';
import {
  createCharacterLifeSession, DEFAULT_PLAYER_DRAFT, isLiveCharacterLifeSessionState,
  isTileTrialState, isWorldNpcList, isWorldSessionState, type CharacterLifeSessionState,
} from '@haven/core';
import { executeCharacterLifeCommand } from '../character-life-command.js';
import { executeTileTrialCommand } from '../tile-trial.js';
import { executeWorldNpcCityCommand } from '../world-npc.js';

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

it('END_WEEK runs one full input check and one full output check', () => {
  const state = session();
  vi.clearAllMocks();
  const result = executeCharacterLifeCommand(state, { type: 'END_WEEK', expectedRevision: state.city.revision, expectedWeek: state.city.world.week });
  expect(result.success).toBe(true);
  expect(counts()).toEqual([2, 0, 0, 0]);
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
