import { expect, it } from 'vitest';
import * as core from '@haven/core';
import * as persistence from '@haven/persistence';
import { command, populate, succeeded } from './acquisition-fixture.js';
import { wandering } from './wander-fixture.js';
import { runHouseholdWeek } from '../household-week.js';

function joined(later = false) {
  const s = wandering(), row = s.player.wander.known[0]; row.affection = 90; row.trust = 71; row.intimacy = {hand: 2};
  if (later) { s.city.world.week = 3; s.player.actions = core.createPlayerActionLog(3); }
  else for (let seq = 1; seq <= 2; seq++) s.player.actions.entries.push({ seq, action: 'visit', npcId: row.id, outcome: 'done' });
  const join = Reflect.get(core, 'joinNpc'); expect(join).toBeTypeOf('function');
  const result = join(s, row, 'estate-2', null);
  s.npcs.push(result.npc); s.profiles.push(result.profile); s.player.wander.known = [];
  return s;
}
function roundTrip(s: core.CharacterLifeSessionState) {
  expect(core.hasAcquisitionRosterProof(s.city, s.npcs)).toBe(true);
  const saved = persistence.serializeCharacterLifeSave(s); expect(saved.success).toBe(true);
  if (!saved.success) throw Error(saved.error.message);
  expect(persistence.deserializeCharacterLifeSave(saved.text)).toStrictEqual({success: true, state: s});
  expect(persistence.recordsToSession(persistence.sessionToRecords('city', s))).toStrictEqual(s);
}
it.each([false, true])('retains source, history, rival and roster proof when joined later=%s', later => {
  const s = joined(later), n = s.npcs[0];
  expect(n.household).toMatchObject({source: 'city', boughtWeek: later ? 3 : 1, status: 'servant', contract: {weeksLeft: 20}});
  expect(n.character.relationshipToPlayer).toMatchObject({affection: 90, trust: 71});
  expect(n.life.history.counters['withPlayer.hand']).toBe(2);
  expect(n.body.hand?.how.together).toBe(2);
  expect(n.ntr).toMatchObject({regulars: [{id: 'r1', name: 'Aldric', socialClass: 'free'}], discovered: ['r1']});
  expect(n.ntr.lanes[1]).toStrictEqual({id: 'r1', live: 20, core: 15}); roundTrip(s);
  roundTrip(succeeded(s, 'RELEASE_NPC', {npcId: n.character.id}).next);
});
it('never sells a city servant and rejects a sold city detached departure', () => {
  const s = joined(), n = s.npcs[0];
  s.city.tiles.find(t => t.id === 'slum-1')!.building = {typeId: 'slave-market', level: 1, workers: 0, enabled: true};
  expect(command(s, 'SELL_NPC', {npcId: n.character.id})).toMatchObject({success: false, error: {code: 'NOT_A_SLAVE'}});
  s.city.society!.acquisition = {...core.emptyAcquisition(), week: 1, departures: [{id: n.character.id, name: n.character.name, kind: 'sold'}]}; s.npcs = []; s.profiles = [];
  expect(core.hasAcquisitionRosterProof(s.city, s.npcs)).toBe(false);
});
it.each([false, true])('accepts a city death departure, same or later admission=%s', later => {
  const s = joined(later), n = s.npcs[0];
  s.npcs = []; s.profiles = [];
  s.city.society!.acquisition = {...core.emptyAcquisition(), week: s.city.world.week,
    departures: [{kind: 'died', id: n.character.id, name: n.character.name}]}; roundTrip(s);
});
it('returns to her husband at contract end only outside the Mansion with r1 leading at Willing', () => {
  const s = joined(), n = s.npcs[0]; n.household.contract!.weeksLeft = 1; n.ntr.lanes[1].live = 50;
  const result = runHouseholdWeek(s.npcs, {week: 2, opening: structuredClone(s.npcs)});
  expect(result.leftIds.has(n.character.id)).toBe(true);
  expect(Reflect.get(result, 'returned')).toHaveLength(1);
});
it('checks strict affection, the bed and roster cap before charging a persuasion point', () => {
  const s = wandering(), row = s.player.wander.known[0]; row.affection = 80;
  expect(command(s, 'PERSUADE', {id: row.id, homeTileId: 'estate-2'})).toMatchObject({success: false, error: {code: 'TOO_EARLY'}});
  row.affection = 81;
  const bytes = JSON.stringify(s);
  expect(command(s, 'PERSUADE', {id: row.id, homeTileId: 'missing'})).toMatchObject({success: false, error: {code: 'NO_BED'}});
  expect(JSON.stringify(s)).toBe(bytes);
  populate(s, Array.from({length: 100}, (_, i) => i < 50 ? 'estate-2' : 'house-5'));
  s.player.actions = core.createPlayerActionLog(s.city.world.week);
  row.lastMetWeek = s.city.world.week;
  expect(command(s, 'PERSUADE', {id: row.id, homeTileId: 'estate-1'})).toMatchObject({success: false, error: {code: 'NPC_CAP'}});
});
it.each(['meeting', 'card', 'wait'])('round-trips an open %s without rolling again', kind => {
  const s = wandering(), row = s.player.wander.known[0];
  if (kind === 'meeting') {row.affection = 20; s.player.wander.meeting = row; s.player.wander.known = [];}
  if (kind === 'card') {row.card = true; row.suspicion = 100; s.city.world.week = 2; s.player.actions = core.createPlayerActionLog(2);}
  if (kind === 'wait') row.askFrom = 3;
  roundTrip(s);
});
it('records returned in the real End Week report and persists the departed roster', () => {
  const s = joined(), n = s.npcs[0]; n.household.contract!.weeksLeft = 1; n.ntr.lanes[1].live = 50;
  const ended = succeeded(s, 'END_WEEK', {expectedWeek: 1});
  expect(ended.report?.interactions?.wander).toMatchObject([{line: 'returned'}]);
  roundTrip(succeeded(ended.next, 'NEXT_WEEK').next);
});
it.each([1, 3])('proves a week-one city resident released or dead in week %s through saves and detached rows', week => {
  for (const kind of ['released', 'died'] as const) {
    const s = joined(), n = s.npcs[0]; s.city.world.week = week; if (week !== 1) s.player.actions = core.createPlayerActionLog(week);
    expect(n.household.boughtWeek).toBe(1); roundTrip(s);
    if (kind === 'released') roundTrip(succeeded(s, 'RELEASE_NPC', {npcId: n.character.id}).next);
    else {s.npcs = []; s.profiles = []; s.city.society!.acquisition = {...core.emptyAcquisition(), week,
      departures: [{kind, id: n.character.id, name: n.character.name}]}; roundTrip(s);}
  }
});
it.each([1, 3])('persists a week-one city resident returning at the End Week %s contract boundary', week => {
  const s = joined(), n = s.npcs[0]; s.city.world.week = week; if (week !== 1) s.player.actions = core.createPlayerActionLog(week);
  n.household.contract!.weeksLeft = 1; n.ntr.lanes[1].live = 50; roundTrip(s);
  const ended = succeeded(s, 'END_WEEK', {expectedWeek: week});
  expect(ended.report?.interactions?.wander).toMatchObject([{line: 'returned'}]);
  roundTrip(succeeded(ended.next, 'NEXT_WEEK').next);
});
it.each(['curious', 'another man', 'Mansion', 'lifelong'])('keeps normal renewal behavior for %s', kind => {
  const s = joined(), n = s.npcs[0]; n.household.contract!.weeksLeft = 1; n.ntr.lanes[1].live = kind === 'curious' ? 25 : 50;
  if (kind === 'another man') {n.ntr.lanes.push({id: 'r2', live: 60, core: 0}); n.ntr.regulars.push({id: 'r2', name: 'Bram', socialClass: 'free'});}
  if (kind === 'Mansion') {n.household.home = 'estate-1'; n.household.room = 'room-3';}
  if (kind === 'lifelong') {n.household.status = 'lifelong'; n.household.contract = null;}
  const result = runHouseholdWeek(s.npcs, {week: 2, opening: structuredClone(s.npcs)});
  expect(result.leftIds.size).toBe(0); expect(Reflect.get(result, 'returned')).toHaveLength(0);
});
it('failed Persuade charges its point and numbers, then waits the current and next week', () => {
  let s = wandering();
  while (core.npcLifeRandom(s.outside.seed, 'persuade:1:1')() < 0.3) s = wandering(s.outside.seed + 1);
  s.player.wander.known[0].affection = 90; const id = s.player.wander.known[0].id;
  s = succeeded(s, 'PERSUADE', { id, homeTileId: 'estate-2' }).next;
  expect(s.player.wander.known[0]).toMatchObject({ affection: 80, suspicion: 20, askFrom: 3 });
  expect(s.player.actions.entries).toStrictEqual([{ seq: 0, action: 'goOut', npcId: null, outcome: 'done' }, { seq: 1, action: 'persuade', npcId: id, outcome: 'refused' }]);
  s.player.wander.known[0].affection = 81;
  for (const week of [1, 2]) {
    s.city.world.week = week; if (week !== 1) s.player.actions = core.createPlayerActionLog(week);
    expect(command(s, 'PERSUADE', { id, homeTileId: 'estate-2' })).toMatchObject({ success: false, error: { code: 'ASK_LATER' } });
  }
  s.city.world.week = 3; s.player.actions = core.createPlayerActionLog(3);
  expect(command(s, 'PERSUADE', { id, homeTileId: 'estate-2' }).success).toBe(true);
});
it('adds no light-road welcome bonus and plans no rival event in the Mansion', () => {
  let s = wandering();
  while (core.npcLifeRandom(s.outside.seed, 'persuade:1:1')() >= 0.3) s = wandering(s.outside.seed + 1);
  s.player.road = { light: 10, dark: 0, trait: { road: 'light', tier: 3 } };
  Object.assign(s.player.wander.known[0], { affection: 85, trust: 71 });
  s = succeeded(s, 'PERSUADE', { id: s.player.wander.known[0].id, homeTileId: 'estate-1' }).next;
  expect(s.npcs[0].character.relationshipToPlayer).toMatchObject({ affection: 85, trust: 71 });
  expect(succeeded(s, 'END_WEEK', { expectedWeek: 1 }).next.npcs[0].ntr.planned).toBeNull();
});
it.each([false, true])('round-trips the hundredth recruit, same-week release=%s', release => {
  let s = wandering();
  while (core.npcLifeRandom(s.outside.seed, 'persuade:1:1')() >= 0.3) s = wandering(s.outside.seed + 1);
  s.city.society!.wallRing = 3;
  for (const tileId of ['estate-2', 'house-5'])
    s.city.tiles.find(tile => tile.id === tileId)!.building = { typeId: 'retainers-hall', level: 2, workers: 0, enabled: true };
  const prototype = core.generateNpc(s.outside.seed, 1, 'guild', 0);
  for (let i = 0; i < 99; i++) {
    const { npc, profile } = structuredClone(prototype);
    npc.character.id = profile.id = 'resident-' + i; npc.character.name = 'Resident ' + i;
    npc.household.home = i < 50 ? 'estate-2' : 'house-5'; npc.household.room = null;
    s.npcs.push(npc); s.profiles.push(profile);
  }
  s.player.wander.known[0].affection = 85;
  const id = s.player.wander.known[0].id;
  s = succeeded(s, 'PERSUADE', { id, homeTileId: 'house-5' }).next;
  expect(s.npcs).toHaveLength(100);
  if (release) {
    s = succeeded(s, 'RELEASE_NPC', { npcId: id }).next;
    expect(s.npcs).toHaveLength(99);
  }
  roundTrip(s);
});
