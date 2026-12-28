import { expect, it } from 'vitest';
import * as core from '@haven/core';
import { NPC_TEST_KEYS, seedFixtureMansionBeds, withNpcs } from '@haven/core/testing/npcs';
import { deserializeCharacterLifeSave, serializeCharacterLifeSave, recordsToSession, sessionToRecords } from '@haven/persistence';
import { executeCharacterLifeCommand } from '../character-life-command.js';
import { releaseSocietyWorkers } from '../society-facilities.js';
import { resolveCrimeWeek } from '../crime-week.js';
import { drawCommand } from './guard-bot/commands.js';
import { checkPostTeams } from './guard-bot/properties.js';
type S = core.CharacterLifeSessionState;
function start() {
  const made = core.createCharacterLifeSession(42, { ...core.DEFAULT_PLAYER_DRAFT, currentName: 'Team Keeper' });
  if (!made.success)
    throw Error(made.error.message);
  return withNpcs(made.value, NPC_TEST_KEYS);
}
function ok(s: S, type: string, fields: Record<string, unknown> = {}) {
  const r = executeCharacterLifeCommand(s, { type, expectedRevision: s.city.revision, ...fields });
  expect(r.success, r.success ? '' : r.error.code).toBe(true);
  if (!r.success)
    throw Error(r.error.message);
  return r;
}
function posted() {
  let s = start();
  for (const n of s.npcs.slice(0, 2))
    s = ok(s, 'ASSIGN_NPC', { npcId: n.character.id, tileId: 'field-1' }).next;
  return s;
}
const flags = (s: S) => s.npcs.map(n => Reflect.get(n, 'postLead'));
function denied(s: S, type: string, fields: Record<string, unknown>, code: string) {
  const before = JSON.stringify(s), r = executeCharacterLifeCommand(s, { type, expectedRevision: s.city.revision, ...fields });
  expect(r).toMatchObject({ success: false, error: { code } });
  expect(JSON.stringify(s)).toBe(before);
}
it('assigns two places, transfers the lead freely and refuses the third unchanged', () => {
  const s = posted();
  expect(flags(s)).toEqual([true, false, false]);
  denied(s, 'ASSIGN_NPC', { npcId: s.npcs[2].character.id, tileId: 'field-1' }, 'POST_OCCUPIED');
  const r = ok(s, 'SET_POST_LEAD', { npcId: s.npcs[1].character.id });
  expect(flags(r.next)).toEqual([false, true, false]);
  expect(r.next.player.actions).toEqual(s.player.actions);
  expect(r.next.player.purse).toEqual(s.player.purse);
  denied(r.next, 'SET_POST_LEAD', { npcId: s.npcs[1].character.id }, 'ALREADY_LEAD');
  denied(s, 'SET_POST_LEAD', { npcId: 'missing' }, 'UNKNOWN_NPC');
  denied(s, 'SET_POST_LEAD', { npcId: s.npcs[2].character.id }, 'NO_CITY_POST');
  denied(s, 'SET_POST_LEAD', { npcId: s.npcs[1].character.id, expectedRevision: -1 }, 'STALE_COMMAND');
});
it('allows three at level two, rejects no lead, two leads and lead without post', () => {
  let s = ok(start(), 'BUILD', { tileId: 'ore-1', typeId: 'mine' }).next;
  s.city.world.settlements[s.city.world.activeSettlementId!].inventory.gold = 1000000;
  s = ok(s, 'UPGRADE', { tileId: 'ore-1' }).next;
  for (const n of s.npcs)
    s = ok(s, 'ASSIGN_NPC', { npcId: n.character.id, tileId: 'ore-1' }).next;
  expect(flags(s)).toEqual([true, false, false]);
  expect(core.isLiveCharacterLifeSessionState(s)).toBe(true);
  for (const mode of ['none', 'two', 'postless']) {
    const bad = structuredClone(s);
    Reflect.set(bad.npcs[0], 'postLead', mode !== 'none');
    if (mode === 'two')
      Reflect.set(bad.npcs[1], 'postLead', true);
    if (mode === 'postless')
      bad.npcs[0].postTileId = null;
    expect(core.isLiveCharacterLifeSessionState(bad)).toBe(false);
  }
});
it.each(['UNASSIGN_NPC', 'RELEASE_NPC', 'MOVE_NPC_HOME', 'MOVE_TO_ROOM'])('settles a replacement lead after %s and round-trips', type => {
  let s = posted();
  const id = s.npcs[0].character.id;
  seedFixtureMansionBeds(s.city);
  if (type === 'MOVE_TO_ROOM')
    s = ok(s, 'MOVE_NPC_HOME', { npcId: id, homeTileId: 'estate-1', roomId: 'room-3' }).next;
  const fields = type === 'MOVE_NPC_HOME' ? { npcId: id, homeTileId: 'estate-1', roomId: 'room-3' } : type === 'MOVE_TO_ROOM' ? { npcId: id, roomId: 'room-3' } : { npcId: id };
  const next = ok(s, type, fields).next;
  expect(Reflect.get(next.npcs.find(n => n.character.id === s.npcs[1].character.id)!, 'postLead')).toBe(true);
  const saved = serializeCharacterLifeSave(next);
  expect(saved.success).toBe(true);
  if (!saved.success)
    throw Error(saved.error.message);
  expect(deserializeCharacterLifeSave(saved.text)).toEqual({ success: true, state: next });
  expect(recordsToSession(sessionToRecords('team', next))).toEqual(next);
});
it('uses own skill then lower id for promotion, ignoring equipment and exhaustion', () => {
  const settle = Reflect.get(core, 'settlePostLeads');
  expect(settle).toBeTypeOf('function');
  const s = start();
  s.npcs.reverse();
  for (const n of s.npcs) {
    n.postTileId = 'plain-1';
    Reflect.set(n, 'postLead', false);
    n.character.skills.management = 60;
    n.life.working = false;
  }
  s.npcs[0].character.skills.management = 55;
  const ids = settle(s.npcs, s.city);
  expect(ids).toEqual(['npc_w1_guild_0']);
  expect(s.npcs.filter(n => Reflect.get(n, 'postLead')).map(n => n.character.id)).toEqual(ids);
});
it('announces only End Week promotions after automatic contract departure', () => {
  const s = posted();
  s.npcs[0].household.notice = 'renewal';
  const r = ok(s, 'END_WEEK', { expectedWeek: 1 });
  expect(r.report?.newLeads).toEqual([{ tileId: 'field-1', npcId: s.npcs[1].character.id }]);
  const planning = ok(posted(), 'UNASSIGN_NPC', { npcId: s.npcs[0].character.id });
  expect(planning.report?.newLeads).toBeUndefined();
});
it('loads stored helpers before their lead without weakening malformed row checks', () => {
  const s = posted();
  s.npcs.reverse();
  s.profiles.reverse();
  expect(recordsToSession(sessionToRecords('team', s))).toEqual(s);
  const rows = sessionToRecords('team', s);
  const row = rows.find(r => r.table === 'characters' && r.id === s.npcs[0].character.id)!;
  Reflect.set(Reflect.get(row.value as object, 'npc').character, 'age', -1);
  expect(() => recordsToSession(rows)).toThrow();
});
it('preserves imported garrison labels through worker, close, replace, upgrade, release and raid', () => {
  const s = start();
  s.city.society!.wallRing = 2;
  s.city.society!.classes.free = 200;
  s.city.world.settlements[s.city.world.activeSettlementId!].cohorts[0].count = core.societyPopulation(s.city.society!);
  s.city.tiles.find(t => t.id === 'service-1')!.building = { typeId: 'military-barracks', level: 2, workers: 8, enabled: true };
  Reflect.set(s.city.society!, 'garrison', { 'service-1': { soldiers: 3, recruits: [1, 1, 1, 0] } });
  const lowered = ok(s, 'SET_WORKERS', { tileId: 'service-1', workers: 3 }).next;
  expect(Reflect.get(lowered.city.society!, 'garrison')['service-1']).toEqual({ soldiers: 3, recruits: [0, 0, 0, 0] });
  for (const [type, fields] of [['SET_ENABLED', { tileId: 'service-1', enabled: false }], ['REPLACE', { tileId: 'service-1', typeId: 'military-barracks' }]] as const)
    expect(Reflect.get(ok(s, type, fields).next.city.society!, 'garrison')).toEqual({});
  const growing = structuredClone(s);
  growing.city.tiles.find(t => t.id === 'service-1')!.building!.level = 1;
  growing.city.tiles.find(t => t.id === 'service-1')!.building!.workers = 4;
  Reflect.set(growing.city.society!, 'garrison', { 'service-1': { soldiers: 3, recruits: [1, 0, 0, 0] } });
  Object.assign(growing.city.world.settlements[growing.city.world.activeSettlementId!].inventory, { gold: 1000000, wood: 1000000, iron: 1000000 });
  expect(Reflect.get(ok(growing, 'UPGRADE', { tileId: 'service-1' }).next.city.society!, 'garrison')).toEqual(Reflect.get(growing.city.society!, 'garrison'));
  const raid = structuredClone(s.city);
  raid.society!.order.crime = 100;
  const draws = [0, 0.85];
  resolveCrimeWeek(raid, new Set(), () => draws.shift()!);
  expect(core.isTileTrialState(raid)).toBe(true);
  const reduced = structuredClone(s.city);
  reduced.society!.classes.free = 30;
  reduced.world.settlements[reduced.world.activeSettlementId!].cohorts[0].count = core.societyPopulation(reduced.society!);
  releaseSocietyWorkers(reduced);
  expect(core.isTileTrialState(reduced)).toBe(true);
});

it('the guard bot accepts assignment into a free place and a new lead from a prepared team', () => {
  const s = posted(), random = core.createSeededRandom(42), accepted = new Set<string>();
  for (let i = 0; i < 1000; i++) {
    const raw = drawCommand(s, random) as Record<string, unknown>;
    if (raw?.type !== 'ASSIGN_NPC' && raw?.type !== 'SET_POST_LEAD') continue;
    const result = executeCharacterLifeCommand(s, raw);
    if (result.success) {
      accepted.add(raw.type);
      expect(checkPostTeams(result.next)).toBeNull();
    }
  }
  expect([...accepted].sort()).toEqual(['ASSIGN_NPC', 'SET_POST_LEAD']);
  const bad = structuredClone(s);
  bad.npcs[1].postLead = true;
  expect(checkPostTeams(bad)?.property).toBe('P1');
});

it.each(['target', 'other'] as const)('a lead change checks only the %s pending-refusal NPC', pending => {
  const s = posted();
  const target = s.npcs[1].character.id;
  const npcId = pending === 'target' ? target : s.npcs[0].character.id;
  s.player.actions = {
    ...core.createPlayerActionLog(s.city.world.week, false),
    entries: [{ seq: 0, action: 'date', npcId, outcome: 'refused' }],
    pending: { seq: 0, npcId, action: 'date', part: null },
  };
  expect(core.isLiveCharacterLifeSessionState(s)).toBe(true);
  if (pending === 'target') denied(s, 'SET_POST_LEAD', { npcId: target }, 'REFUSAL_OPEN');
  else expect(flags(ok(s, 'SET_POST_LEAD', { npcId: target }).next)).toEqual([false, true, false]);
});
