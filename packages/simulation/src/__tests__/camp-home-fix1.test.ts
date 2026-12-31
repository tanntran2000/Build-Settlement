import { beforeEach, expect, it, vi } from 'vitest';
import * as core from '@haven/core';
import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '@haven/persistence';
import { takeNpc } from '../camp-move.js';
import { homeFixture, advanceCamp, command, success, person } from './camp-home-fixture.js';

// Each prefix of a salt can be given its draws; everything else rolls as in the game.
const rolls = vi.hoisted(() => ({ fixed: {} as Record<string, number[]> }));
vi.mock('../../../core/src/world/npc-life.js', async load => {
  const real = await load<typeof import('@haven/core')>();
  return { ...real, npcLifeRandom: (seed: number, salt: string) => {
    const key = Object.keys(rolls.fixed).find(prefix => salt.startsWith(prefix));
    if (key === undefined) return real.npcLifeRandom(seed, salt);
    const draws = [...rolls.fixed[key]]; return () => draws.shift() ?? 0;
  } };
});
beforeEach(() => { rolls.fixed = {}; });
type S = core.CharacterLifeSessionState;
const T = core.NPC_CAMP_TEXT, named = (text: string, s: S, id: string) => text.replaceAll('{name}', person(s, id).character.name);
const valid = (s: S) => core.isCharacterLifeSessionState(s);
const other = (s: S, id: string) => s.npcs.find(n => n.character.id !== id)!.character.id;
function hospital(s: S, id: string, level = 1) {
  s.city.tiles.find(t => t.id === id)!.building = { typeId: 'hospital', level, workers: core.buildingWorkerCap('hospital', level), enabled: true };
}
function end(s: S) {
  const r = command(s, 'END_WEEK', { expectedWeek: s.city.world.week }); if (!r.success) throw Error(`END_WEEK: ${r.error.code}`);
  return { next: r.next, lines: r.report!.camp?.lines ?? [] };
}
function reload(s: S) {
  const saved = serializeCharacterLifeSave(s); if (!saved.success) throw Error('save refused');
  const loaded = deserializeCharacterLifeSave(saved.text); if (!loaded.success) throw Error('load refused'); return loaded.state;
}
function twoReturned() {
  const { s, id } = homeFixture(), second = other(s, id), n = person(s, second);
  n.raiders = { ...structuredClone(person(s, id).raiders!) }; n.ntr.lanes.push({ id: 'leader', live: 0, core: 0 });
  hospital(s, 'service-1'); hospital(s, 'service-2'); expect(valid(s)).toBe(true);
  return { s, id, second };
}

it('a leader captured in the week of a warning takes nobody, and the game goes on', () => {
  let { s, id } = homeFixture(); advanceCamp(s);
  takeNpc(s, other(s, id)); Object.assign(s.camp.held[0], { joined: true }); s.camp.held[0].npc.raiders!.hold = 100;
  s.camp.scouting = 3; s.camp.call = null; s.camp.event = null; s.camp.plan = { npcId: id, week: 2, guarded: false }; expect(valid(s)).toBe(true);
  s = success(s, 'CAMP_ANSWER', { answer: { kind: 'attack', guards: 8, soldiers: 0, npcId: null, sell: [] } });
  rolls.fixed = { 'camp-attack:': [0, 0, 0, 0], 'camp-take:': [0] };
  const { next, lines } = end(reload(s));
  expect(next.camp.caught).not.toBeNull(); expect(next.camp).toMatchObject({ held: [], plan: null, event: null, call: null });
  for (const text of [T.taken, T.safe, T.warning]) expect(lines).not.toContain(named(text, next, id));
  expect(success(reload(success(next, 'NEXT_WEEK')), 'ANSWER_LEADER', { choice: 'jail' }).camp.jailed).not.toBeNull();
});
it('a warned kidnap still happens after an attack that does not capture him', () => {
  let { s, id } = homeFixture(); advanceCamp(s);
  takeNpc(s, other(s, id)); Object.assign(s.camp.held[0], { joined: true }); s.camp.held[0].npc.raiders!.hold = 100;
  s.camp.call = null; s.camp.event = null; s.camp.plan = { npcId: id, week: 2, guarded: false };
  s = success(s, 'CAMP_ANSWER', { answer: { kind: 'attack', guards: 1, soldiers: 0, npcId: null, sell: [] } });
  rolls.fixed = { 'camp-attack:': [0.999, 0.999, 0.999, 0.999], 'camp-take:': [0] };
  const { next } = end(s); expect(next.camp.held.map(r => r.npc.character.id)).toContain(id);
});
it.each([false, true])('a Date never puts the bandit leader into a scene, jailed %s', jailed => {
  const { s, id } = homeFixture(), n = person(s, id);
  s.city.tiles.find(t => t.id === 'service-2')!.building = { typeId: 'tavern', level: 1, workers: core.buildingWorkerCap('tavern', 1), enabled: true };
  Object.assign(n.character.relationshipToPlayer, { affection: 65, attraction: 100, resentment: 0 }); n.life.stress = 0; n.ntr.lastTier = 'willing';
  Object.assign(n.ntr.lanes.find(l => l.id === 'leader')!, { live: 60 });
  if (jailed) { s.camp.jailed = { name: s.camp.leader!.name }; s.camp.quietUntil = 5; }
  expect(valid(s)).toBe(true); rolls.fixed = { 'scene-away:': [0, 0.999, 0, 0], 'act:': [0, 0, 0] };
  const next = success(s, 'NPC_ACTION', { npcId: id, action: 'date' });
  expect(next.player.scene).toMatchObject({ kind: 'away', laneId: 'strangers' });
  expect(person(next, id).ntr.lanes.find(l => l.id === 'leader')).toEqual({ id: 'leader', live: 60, core: 0 });
  expect(valid(next)).toBe(true);
});
const closures = [['SET_ENABLED', { enabled: false }], ['SET_WORKERS', { workers: 0 }], ['REPLACE', { typeId: 'tavern' }]] as const;
it.each(closures)('%s on her Hospital keeps her there until End Week, and the letter names her once', (type, fields) => {
  let { s, id } = homeFixture(); hospital(s, 'service-2'); s = success(s, 'ADMIT_NPC', { npcId: id, tileId: 'service-2' });
  s = reload(success(s, type, { tileId: 'service-2', ...fields })); const line = named(T.discharged, s, id);
  expect(person(s, id).raiders!.patient).toBe('service-2'); expect(core.campDangerous(s)).toEqual([]);
  expect(command(s, 'ASSIGN_NPC', { npcId: id, tileId: 'field-1' })).toMatchObject({ success: false, error: { code: 'NPC_BUSY' } });
  const first = end(s); expect(first.lines.filter(l => l === line)).toHaveLength(1);
  expect(first.lines).not.toContain(named(T.hospitalIdle, s, id)); expect(person(first.next, id).raiders).toMatchObject({ patient: null, hold: 80 });
  let after = reload(success(first.next, 'NEXT_WEEK')); if (after.player.purse.robbery) after = success(after, 'ANSWER_ROBBERY', { option: 'let-go' });
  expect(end(after).lines).not.toContain(line);
});
it('a Hospital that opens again before End Week keeps its patient', () => {
  let { s, id } = homeFixture(); hospital(s, 'service-2'); s = success(s, 'ADMIT_NPC', { npcId: id, tileId: 'service-2' });
  for (const enabled of [false, true]) s = reload(success(s, 'SET_ENABLED', { tileId: 'service-2', enabled }));
  s = success(s, 'SET_WORKERS', { tileId: 'service-2', workers: core.buildingWorkerCap('hospital', 1) });
  const { next, lines } = end(s); expect(person(next, id).raiders).toMatchObject({ patient: 'service-2', hold: 72 });
  expect(lines).toContain(named(T.treated, s, id)); expect(lines).not.toContain(named(T.discharged, s, id));
});
it('a patient whose Hospital closed and who is taken the same week has both lines in the letter', () => {
  let { s, id } = homeFixture(); hospital(s, 'service-2'); s.camp.plan = { npcId: id, week: 1, guarded: false }; expect(valid(s)).toBe(true);
  s = success(s, 'ADMIT_NPC', { npcId: id, tileId: 'service-2' }); s = reload(success(s, 'SET_ENABLED', { tileId: 'service-2', enabled: false }));
  rolls.fixed = { 'camp-take:': [0] }; const { next, lines } = end(s);
  expect(next.camp.held.map(r => r.npc.character.id)).toEqual([id]); expect(next.camp.held[0].npc.raiders!.patient).toBeNull();
  expect(lines.indexOf(named(T.discharged, s, id))).toBeGreaterThanOrEqual(0);
  expect(lines.indexOf(named(T.taken, s, id))).toBeGreaterThan(lines.indexOf(named(T.discharged, s, id)));
});
it.each(['ask', 'silent', 'follow'])('after a scene answered with %s she can still go to the Hospital', answer => {
  let { s, id } = homeFixture(); const n = person(s, id); hospital(s, 'service-2'); delete s.city.society!.garrison['service-1'];
  s.city.tiles.find(t => t.id === 'service-1')!.building = { typeId: 'tavern', level: 1, workers: core.buildingWorkerCap('tavern', 1), enabled: true };
  Object.assign(n.character.relationshipToPlayer, { affection: 65, attraction: 100, resentment: 0 }); n.life.stress = 0; n.ntr.lastTier = 'willing';
  Object.assign(n.ntr.lanes.find(l => l.id === 'leader')!, { live: 60 }); expect(valid(s)).toBe(true);
  rolls.fixed = { 'scene-away:': [0, 0, 0, 0], 'act:': [0, 0, 0] };
  s = success(s, 'NPC_ACTION', { npcId: id, action: 'date' }); expect(s.player.scene).toMatchObject({ npcId: id, answer: null });
  expect(command(s, 'ADMIT_NPC', { npcId: id, tileId: 'service-2' })).toMatchObject({ success: false, error: { code: core.SCENE_OPEN.code } });
  s = reload(success(s, 'ANSWER_SCENE', { answer })); if (s.player.actions.pending) s = success(s, 'ANSWER_REFUSAL', { choice: 'accept' });
  s = reload(success(s, 'ADMIT_NPC', { npcId: id, tileId: 'service-2' })); expect(person(s, id).raiders!.patient).toBe('service-2');
  const { next, lines } = end(s); expect(lines).toContain(named(T.treated, s, id)); expect(valid(success(next, 'NEXT_WEEK'))).toBe(true);
});
it('leaving the bed by choice is no discharge', () => {
  let { s, id } = homeFixture(); hospital(s, 'service-2'); s = success(s, 'ADMIT_NPC', { npcId: id, tileId: 'service-2' });
  s = success(s, 'ADMIT_NPC', { npcId: id, tileId: null }); expect(end(s).lines).not.toContain(named(T.discharged, s, id));
});
it('two Hospitals share one stock of Herbs at admission, in the order of End Week', () => {
  const { s, id, second } = twoReturned(); s.city.society!.stocksMilli.herbs = core.OUTSIDE_TRIAL.hospitalHerbsPerLevelMilli;
  expect(command(s, 'ADMIT_NPC', { npcId: id, tileId: 'service-2' })).toMatchObject({ success: false, error: { code: 'NO_SHOP' } });
  const { next, lines } = end(success(s, 'ADMIT_NPC', { npcId: second, tileId: 'service-1' }));
  expect(lines).toContain(named(T.treated, next, second)); expect(next.city.society!.stocksMilli.herbs).toBe(0);
});
it('Herbs that run short after admission are reported for the patient they concern', () => {
  const { s: town, id, second } = twoReturned();
  const s = success(success(town, 'ADMIT_NPC', { npcId: id, tileId: 'service-2' }), 'ADMIT_NPC', { npcId: second, tileId: 'service-1' });
  s.city.society!.stocksMilli.herbs = core.OUTSIDE_TRIAL.hospitalHerbsPerLevelMilli; const { next, lines } = end(s);
  expect(T.hospitalIdle).toBe("{name}'s Hospital did not operate this week. She was not treated.");
  expect(lines).toContain(named(T.hospitalIdle, next, id)); expect(lines).toContain(named(T.treated, next, second));
  expect(lines).not.toContain(named(T.hospitalIdle, next, second)); expect(person(next, id).raiders!.hold).toBe(80);
});
it('a meeting with the leader cannot be loaded as an encounter', () => {
  const { s, id } = homeFixture(); advanceCamp(s); s.camp.plan = null; s.camp.call = { npcId: id, week: 2 }; expect(valid(s)).toBe(true);
  for (const letGo of [false, true]) {
    const next = structuredClone(success(s, 'ANSWER_CALL', { npcId: id, answer: 'follow' })); person(next, id).ntr.letGo = letGo; expect(valid(next)).toBe(true);
    person(next, id).ntr.confrontations[0].kind = 'encounter'; expect(valid(next)).toBe(false); expect(serializeCharacterLifeSave(next).success).toBe(false);
  }
});
it('a returned NPC, her lane and the state of the leader must agree', () => {
  const { s, id } = homeFixture(), caught = structuredClone(s); caught.camp.caught = { name: caught.camp.leader!.name };
  const executed = success(caught, 'ANSWER_LEADER', { choice: 'execute' }), jailed = success(caught, 'ANSWER_LEADER', { choice: 'jail' }), ransomed = success(caught, 'ANSWER_LEADER', { choice: 'ransom' });
  for (const legal of [s, caught, executed, jailed, ransomed]) expect(valid(legal)).toBe(true);
  const lane = (n: core.WorldNpc) => { n.ntr.lanes.push({ id: 'leader', live: 70, core: 5 }); }, card = (n: core.WorldNpc) => { n.ntr.confrontations.push({ id: 'camp', laneId: 'leader', kind: 'harassment', week: 1 }); };
  const noLane = (n: core.WorldNpc) => { n.ntr.lanes = n.ntr.lanes.filter(l => l.id !== 'leader'); };
  for (const [from, corrupt] of [[s, (a: S) => { a.camp.leader = null; }], [s, (a: S) => noLane(person(a, id))], [jailed, (a: S) => noLane(person(a, id))],
    [executed, (a: S) => lane(person(a, id))], [caught, (a: S) => card(person(a, id))], [jailed, (a: S) => card(person(a, id))], [ransomed, (a: S) => card(person(a, id))]] as const) {
    const bad = structuredClone(from); corrupt(bad); expect(valid(bad)).toBe(false); expect(serializeCharacterLifeSave(bad).success).toBe(false);
  }
});
it('the NPC who leads an attack is no patient and is not in training, whatever comes first', () => {
  let { s, id } = homeFixture(); hospital(s, 'service-2'); takeNpc(s, other(s, id)); person(s, id).life.working = true; expect(valid(s)).toBe(true);
  const attack = { kind: 'attack', guards: 1, soldiers: 0, npcId: id, sell: [] } as const;
  const leading = success(s, 'CAMP_ANSWER', { answer: attack }), patient = success(s, 'ADMIT_NPC', { npcId: id, tileId: 'service-2' });
  expect(command(leading, 'ADMIT_NPC', { npcId: id, tileId: 'service-2' })).toMatchObject({ error: { code: 'NPC_BUSY' } });
  expect(command(patient, 'CAMP_ANSWER', { answer: attack })).toMatchObject({ error: { code: 'NPC_BUSY' } });
  const both = structuredClone(patient); both.camp.answer = { ...attack, sell: [] }; expect(valid(both)).toBe(false);
  const training = structuredClone(leading); person(training, id).household.training = 'medical'; expect(valid(training)).toBe(false);
});
