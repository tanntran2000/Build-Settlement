import { expect, it } from 'vitest';
import { createCharacterLifeSession, DEFAULT_PLAYER_DRAFT, type CharacterLifeSessionState } from '@haven/core';
import { executeCharacterLifeCommand } from '../character-life-command.js';
import { executeWorldNpcCommand } from '../world-npc.js';
import { NPC_TEST_KEYS, withNpcs } from '@haven/core/testing/npcs';

function life(): CharacterLifeSessionState {
  const made = createCharacterLifeSession(0, { ...structuredClone(DEFAULT_PLAYER_DRAFT), currentName: 'Ana' });
  if (!made.success) throw Error(made.error.message);
  return withNpcs(made.value, NPC_TEST_KEYS);
}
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
  ['the NPC handler', (s: CharacterLifeSessionState, c: unknown) => executeWorldNpcCommand({ city: s.city, outside: s.outside, npcs: s.npcs }, c)],
  ['the Character Life dispatcher', (s: CharacterLifeSessionState, c: unknown) => executeCharacterLifeCommand(s, c)],
] as const)('%s reads an NPC command revision as often as main', (_, run) => {
  const state = life();
  const before = structuredClone(state);
  const result = run(state, staleOnThirdRead(state));
  if (!result.success) throw Error(JSON.stringify(result.error));
  expect(result.next.city.revision).toBe(state.city.revision + 1);
  expect(state).toEqual(before);
});
