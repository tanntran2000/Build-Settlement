import { expect, it } from 'vitest';
import * as core from '@haven/core';
import { homeFixture, advanceCamp, command, success, person } from '../../../simulation/src/__tests__/camp-home-fixture.js';
import { npcNtrView } from '../npc-ntr-view.js';

function met() {
  const { s, id } = homeFixture(); advanceCamp(s); s.camp.plan = null; s.camp.call = { npcId: id, week: 2 };
  expect(core.isCharacterLifeSessionState(s)).toBe(true);
  return { s: success(s, 'ANSWER_CALL', { npcId: id, answer: 'follow' }), id };
}
it('a followed call reads as a meeting with the leader and offers no Allow', () => {
  const { s, id } = met(), view = npcNtrView(s, id)!, name = s.camp.leader!.name;
  expect(view.confrontations).toMatchObject([{ text: `${name} · Meeting · Week 2`, choices: [{ answer: 'plead', enabled: true }] }]);
  expect(view.confrontations[0].choices).toHaveLength(1);
  expect(view.boundaries.map(b => b.laneId)).not.toContain('leader');
  expect(view.lanes.map(l => l.name)).toContain(name);
  expect(JSON.stringify(view)).not.toMatch(/Encounter/);
});
it('after Let her go only the meeting with the leader can still be answered, as in the game', () => {
  const { s, id } = met(), n = person(s, id); n.ntr.letGo = true; expect(core.isCharacterLifeSessionState(s)).toBe(true);
  const [card] = npcNtrView(s, id)!.confrontations; expect(card.choices).toEqual([{ answer: 'plead', enabled: true, reason: null }]);
  expect(command(s, 'NTR_CONFRONT', { npcId: id, confrontationId: card.id, answer: 'plead' }).success).toBe(true);
});
