import { expect, it } from 'vitest';
import { createCharacterLifeSession, DEFAULT_PLAYER_DRAFT, type CharacterLifeSessionState } from '@haven/core';
import { executeCharacterLifeCommand } from '../character-life-command.js';
import { NPC_TEST_KEYS, withNpcs } from '@haven/core/testing/npcs';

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
function life(): CharacterLifeSessionState {
  const made = createCharacterLifeSession(0, { ...structuredClone(DEFAULT_PLAYER_DRAFT), currentName: 'Ana' });
  if (!made.success) throw Error(made.error.message);
  return withNpcs(made.value, NPC_TEST_KEYS);
}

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
  expect([result.next.npcs[0].life.stress, result.next.npcs[1].life.stress]).toEqual([45, 45]);
  expect(state.npcs[0].life.stress).toBe(50);
});
