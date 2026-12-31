import { expect, it } from 'vitest';
import * as core from '@haven/core';
import { serializeCharacterLifeSave } from '@haven/persistence';
import { admitNpc, runCampHomeWeek } from '../camp-home.js';
import { homeFixture, command, success, person } from './camp-home-fixture.js';

const T = core.NPC_CAMP_TEXT as Record<string, string>;
function hospitalTown() {
  const { s, id } = homeFixture();
  s.city.tiles.find(t => t.id === 'service-2')!.building = { typeId: 'hospital', level: 2, workers: core.buildingWorkerCap('hospital', 2), enabled: true };
  expect(core.isCharacterLifeSessionState(s)).toBe(true);
  return { s, id };
}
function endWeek(s: core.CharacterLifeSessionState) {
  const r = command(s, 'END_WEEK', { expectedWeek: s.city.world.week });
  if (!r.success) throw Error(r.error.code);
  return { next: r.next, lines: r.report!.camp?.lines ?? [] };
}
function caughtTown() {
  const { s, id } = homeFixture();
  s.camp.caught = { name: s.camp.leader!.name };
  expect(core.isCharacterLifeSessionState(s)).toBe(true);
  return { s, id };
}
it.each([[false, 69], [true, 72]])('a Hospital lead who rests %s leaves a hold of %i', (rests, hold) => {
  let { s, id } = hospitalTown(); const doctor = s.npcs.find(n => n.character.id !== id)!;
  doctor.postTileId = 'service-2'; doctor.postLead = true; doctor.character.skills.medical = 80; doctor.life.working = true;
  s = success(s, 'ADMIT_NPC', { npcId: id, tileId: 'service-2' });
  if (rests) s = success(s, 'NPC_ACTION', { npcId: doctor.character.id, action: 'orderRest' });
  expect(person(endWeek(s).next, id).raiders!.hold).toBe(hold);
});
it('a Hospital without Herbs treats nobody, takes no Money and says so once', () => {
  const { s: town, id } = hospitalTown(); town.city.society!.stocksMilli.herbs = 100000;
  const s = success(town, 'ADMIT_NPC', { npcId: id, tileId: 'service-2' });
  s.city.society!.stocksMilli.herbs = 0; const visitor = structuredClone(s); person(visitor, id).raiders!.patient = null;
  const { next, lines } = endWeek(s); expect(next.player.purse.moneyMilli).toBe(endWeek(visitor).next.player.purse.moneyMilli);
  expect(person(next, id).raiders).toMatchObject({ hold: 80, patient: 'service-2' });
  expect(T.hospitalIdle).toBe('The Hospital did not operate this week. Nobody was treated.');
  expect(lines.filter(line => line === T.hospitalIdle)).toHaveLength(1);
});
it('a patient whose Hospital loses its staff leaves it, and the letter names her', () => {
  let { s, id } = hospitalTown(); s = success(s, 'ADMIT_NPC', { npcId: id, tileId: 'service-2' });
  s.city.tiles.find(t => t.id === 'service-2')!.building!.workers = 0;
  const lines: string[] = []; runCampHomeWeek(s, 2, lines);
  expect(person(s, id).raiders!.patient).toBeNull();
  expect(T.discharged).toBe('{name} had to leave the Hospital.');
  expect(lines).toContain(T.discharged.replaceAll('{name}', person(s, id).character.name));
  expect(lines).not.toContain(T.hospitalIdle);
});
it.each(['training', 'attack'])('admission during her %s names the real reason and changes nothing', mode => {
  const { s, id } = hospitalTown();
  if (mode === 'training') person(s, id).household.training = 'medical';
  else s.camp.answer = { kind: 'attack', guards: 1, soldiers: 0, npcId: id, sell: [] };
  const before = JSON.stringify(s), r = admitNpc(s, { type: 'ADMIT_NPC', expectedRevision: s.city.revision, npcId: id, tileId: 'service-2' });
  expect(r).toEqual({ success: false, error: { code: 'NPC_BUSY', message: 'She is training or leading the attack this week.' } });
  expect(JSON.stringify(s)).toBe(before);
});
it('Keep her inside leaves her consent and the plans of the following week as they are today', () => {
  const { s, id } = homeFixture(), n = person(s, id);
  Object.assign(n.character.relationshipToPlayer, { affection: 90, attraction: 90 });
  expect(core.onRoute(s, n)).toBe(true);
  n.raiders!.inside = true; expect(core.onRoute(s, n)).toBe(true);
  n.raiders!.inside = false; n.raiders!.patient = 'service-2'; expect(core.onRoute(s, n)).toBe(false);
});
it('Discipline does not bring the hold back after a full recovery', () => {
  const { s, id } = homeFixture(); Object.assign(person(s, id).raiders!, { hold: 0, haunted: false });
  expect(core.isCharacterLifeSessionState(s)).toBe(true);
  const next = success(s, 'NPC_ACTION', { npcId: id, action: 'discipline' });
  expect(person(next, id).raiders!.hold).toBe(0);
  const { s: held, id: heldId } = homeFixture(1);
  expect(person(success(held, 'NPC_ACTION', { npcId: heldId, action: 'discipline' }), heldId).raiders!.hold).toBe(4);
});
it.each(['execute', 'jail', 'ransom'])('End Week waits for the captured leader until %s is chosen', choice => {
  const { s } = caughtTown(), before = JSON.stringify(s);
  expect(command(s, 'END_WEEK', { expectedWeek: s.city.world.week }))
    .toEqual({ success: false, error: { code: 'CARD_PENDING', message: 'Decide what happens to the bandit leader first.' } });
  expect(JSON.stringify(s)).toBe(before);
  const answered = success(s, 'ANSWER_LEADER', { choice });
  expect(serializeCharacterLifeSave(answered).success).toBe(true);
  expect(command(answered, 'END_WEEK', { expectedWeek: answered.city.world.week }).success).toBe(true);
});
it('a stale End Week, an open robbery and a fallen city are refused before the leader card', () => {
  const { s } = caughtTown();
  expect(command(s, 'END_WEEK', { expectedWeek: 1, expectedRevision: s.city.revision + 1 })).toMatchObject({ success: false, error: { code: 'STALE_COMMAND' } });
  const robbed = structuredClone(s); robbed.player.purse.moneyMilli = 100000;
  robbed.player.purse.robbery = { id: 'home-robbery', week: robbed.city.world.week, excessMilli: 1000 };
  expect(core.isCharacterLifeSessionState(robbed)).toBe(true);
  expect(command(robbed, 'END_WEEK', { expectedWeek: 1 })).toMatchObject({ success: false, error: { code: 'CARD_PENDING', message: 'Answer the robbery first.' } });
  const fallen = structuredClone(s); fallen.city.society!.crisis.stage = 'fallen'; fallen.city.society!.crisis.fallCause = 'wounds';
  expect(core.isCharacterLifeSessionState(fallen)).toBe(true);
  expect(command(fallen, 'END_WEEK', { expectedWeek: 1 })).toMatchObject({ success: false, error: { code: 'CITY_FALLEN' } });
});
