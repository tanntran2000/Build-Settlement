import { beforeEach, expect, it, vi } from 'vitest';
import * as core from '@haven/core';
import { homeFixture, person, success, advanceCamp } from './camp-home-fixture.js';
import { takeNpc } from '../camp-move.js';
import { serializeCharacterLifeSave, deserializeCharacterLifeSave } from '@haven/persistence';

const rolls = vi.hoisted(() => ({ values: [] as number[] }));
vi.mock('../../../core/src/world/npc-life.js', async load => {
  const real = await load<typeof import('@haven/core')>();
  return { ...real, npcLifeRandom: (seed: number, salt: string) => salt.startsWith('camp-call:') ? () => 0 :
    salt.startsWith('camp-attack:') ? () => rolls.values.shift() ?? 0 : real.npcLifeRandom(seed, salt) };
});
beforeEach(() => { rolls.values = [.99, 0]; });
function hundred() {
  let { s, id } = homeFixture(95); advanceCamp(s);
  s = success(s, 'ANSWER_CALL', { npcId: id, answer: 'follow' });
  expect(person(s, id).raiders!.hold).toBe(100);
  const card = person(s, id).ntr.confrontations[0];
  s = success(s, 'NTR_CONFRONT', { npcId: id, confrontationId: card.id, answer: 'plead' });
  return { s, id };
}
it('a command-produced hold of 100 joins on recapture and remains loadable', () => {
  const { s, id } = hundred(); takeNpc(s, id);
  expect(s.camp.held.find(h => h.npc.character.id === id)?.joined).toBe(true);
  expect(core.isCharacterLifeSessionState(s)).toBe(true);
  const save = serializeCharacterLifeSave(s); expect(save.success).toBe(true);
  if (save.success) expect(deserializeCharacterLifeSave(save.text).success).toBe(true);
});
it('a lost attack can recapture its leader at hold 100 without an execution error', () => {
  let { s, id } = hundred();
  s = success(success(s, 'END_WEEK', { expectedWeek: s.city.world.week }), 'NEXT_WEEK');
  if (s.player.purse.robbery) s = success(s, 'ANSWER_ROBBERY', { option: 'let-go' });
  takeNpc(s, s.npcs.find(n => n.character.id !== id)!.character.id);
  s = success(s, 'CAMP_ANSWER', { answer: { kind: 'attack', guards: 1, soldiers: 0, npcId: id, sell: [] } });
  const next = success(s, 'END_WEEK', { expectedWeek: s.city.world.week });
  expect(next.camp.held.find(h => h.npc.character.id === id)?.joined).toBe(true);
  expect(core.isLiveCharacterLifeSessionState(next)).toBe(true);
});
