import { withoutV23 } from '@haven/core/testing/npcs';
import { readFileSync, readdirSync } from 'node:fs';
import { expect, it } from 'vitest';
import * as persistence from '../index.js';
import * as core from '@haven/core';
import { limitCases, limitSession } from '@haven/core/testing/npcs';

const fixtures = new URL('./fixtures/society-v21/', import.meta.url);
it('upgrades ten v21 saves without changing anything but ruleset and empty wander', () => {
  const files = readdirSync(fixtures);
  expect(files).toHaveLength(10);
  const upgrade = Reflect.get(persistence, 'upgradeV21Session'), upgradeCity = Reflect.get(persistence, 'upgradeV21City');
  expect(upgrade).toBeTypeOf('function'); expect(upgradeCity).toBeTypeOf('function');
  for (const file of files) {
    const text = readFileSync(new URL(file, fixtures), 'utf8'), old = JSON.parse(text);
    const next = file === 'new-game.json' ? upgradeCity(old.state) : upgrade(old.state, old.state.city.world.week);
    expect(next, file).not.toBeNull();
    if (next === null) throw Error('Upgrade failed: ' + file);
    const copy = withoutV23(structuredClone(next));
    if (!('player' in copy)) Reflect.set(copy.society!, 'rulesetId', 'tile-society-21');
    else {
      expect(copy.player.wander).toStrictEqual({ bonus: 0, meeting: null, known: [] });
      Reflect.deleteProperty(copy.player, 'wander');
      Reflect.set(copy.city.society!, 'rulesetId', 'tile-society-21');
      expect(core.isCharacterLifeSessionState(next)).toBe(true);
      expect(persistence.deserializeCharacterLifeSave(text)).toStrictEqual({ success: true, state: next });
      expect(persistence.recordsToSession(persistence.sessionToRecords('wander', old.state))).toStrictEqual(next);
    }
    expect(copy, file).toStrictEqual(old.state);
    expect(readFileSync(new URL(file, fixtures), 'utf8')).toBe(text);
  }
});
it.each(limitCases)('checks %s in the core guard, Import and detached rows without changing input', (_name, valid, invalid) => {
  const state = limitSession(); valid(state);
  expect(core.isCharacterLifeSessionState(state)).toBe(true);
  expect(persistence.recordsToSession(persistence.sessionToRecords('limit', state))).toStrictEqual(state);
  invalid(state); const before = JSON.stringify(state);
  expect(core.isCharacterLifeSessionState(state)).toBe(false);
  const text = JSON.stringify({ format: persistence.CHARACTER_LIFE_SAVE_FORMAT, schemaVersion: 1, cityRulesetId: 'tile-society-24', state });
  expect(persistence.deserializeCharacterLifeSave(text).success).toBe(false);
  expect(() => persistence.recordsToSession(persistence.sessionToRecords('limit', state))).toThrow();
  expect(JSON.stringify(state)).toBe(before);
});
it('refuses a v21 city departure without rewriting the old save', () => {
  const old = JSON.parse(readFileSync(new URL('life-new-game.json', fixtures), 'utf8'));
  old.state.city.society.acquisition = { ...core.emptyAcquisition(), week: 1,
    departures: [{ kind: 'released', id: 'npc_w1_city_0', name: core.cityNpcName(old.state.outside.seed, 1, 0, 0) }] };
  const before = JSON.stringify(old);
  expect(Reflect.get(persistence, 'upgradeV21Session')(old.state, 1)).toBeNull();
  expect(persistence.deserializeCharacterLifeSave(before).success).toBe(false);
  expect(JSON.stringify(old)).toBe(before);
});
it('refuses an old recoverable wrong part together with a second damaged plan field', () => {
  const old = JSON.parse(readFileSync(new URL('../../../core/src/lipstick/__tests__/fixtures/occupied-v20.json', import.meta.url), 'utf8'));
  const npc = old.npcs[0];
  npc.ntr.planned = { week: 7, kind: 'harassment', laneId: 'strangers', venue: 'hall', part: 'vagina', absent: 'wrong' };
  const before = JSON.stringify(old);
  expect(persistence.upgradeV20Session(old, 7)).toBeNull();
  expect(JSON.stringify(old)).toBe(before);
});
it.each(['wander', 'goOut', 'city'])('refuses v21 carrying %s and preserves its source', kind => {
  const old = JSON.parse(readFileSync(new URL('life-new-game.json', fixtures), 'utf8')).state;
  if (kind === 'wander') old.player.wander = { bonus: 0, meeting: null, known: [] };
  if (kind === 'goOut') old.player.actions.entries = [{ seq: 0, action: 'goOut', npcId: null, outcome: 'done' }];
  if (kind === 'city') {
    const { npc, profile } = Reflect.apply(core.generateNpc, null, [old.outside.seed, 1, 'city', 0]);
    old.npcs.push(npc); old.profiles.push(profile);
  }
  const before = JSON.stringify(old);
  expect(Reflect.get(persistence, 'upgradeV21Session')(old, old.city.world.week)).toBeNull();
  expect(JSON.stringify(old)).toBe(before);
});
it.each(['npcId', 'from', 'id'])('refuses a v21 city key in %s without changing the source', field => {
  const old = JSON.parse(readFileSync(new URL('life-new-game.json', fixtures), 'utf8'));
  const state = old.state, id = 'npc_w1_city_0';
  if (field === 'npcId') state.player.actions.entries = [{ seq: 0, action: 'talk', npcId: id, outcome: 'done' }];
  if (field === 'from') state.player.prints = [{ from: id, name: 'Alice', colour: 'peach', region: 'cheek', untilWeek: 1 }];
  if (field === 'id') {
    const settlement = state.city.world.settlements[state.city.world.activeSettlementId];
    settlement.cohorts[0].id = id;
  }
  const before = JSON.stringify(old);
  expect(persistence.upgradeV21Session(state, 1)).toBeNull();
  expect(persistence.deserializeCharacterLifeSave(before).success).toBe(false);
  expect(() => persistence.recordsToSession(persistence.sessionToRecords('old', state))).toThrow();
  expect(JSON.stringify(old)).toBe(before);
});
it('keeps an opaque old departed reference in a v21 log and print', () => {
  const old = JSON.parse(readFileSync(new URL('life-new-game.json', fixtures), 'utf8'));
  old.state.player.actions.entries = [{ seq: 0, action: 'talk', npcId: 'departed-person', outcome: 'done' }];
  old.state.player.prints = [{ from: 'departed-person', name: 'Alice', colour: 'peach', region: 'cheek', untilWeek: 1 }];
  const before = JSON.stringify(old), next = persistence.upgradeV21Session(old.state, 1);
  expect(next).not.toBeNull();
  expect(persistence.deserializeCharacterLifeSave(before)).toStrictEqual({ success: true, state: next });
  expect(persistence.recordsToSession(persistence.sessionToRecords('old', old.state))).toStrictEqual(next);
  expect(JSON.stringify(old)).toBe(before);
});

function clockState(kind: 'known' | 'meeting' | 'goOut' | 'visit' | 'persuade' | 'empty') {
  const s = limitSession(), row = s.player.wander.known[0];
  s.city.world.week = 3; s.player.actions = core.createPlayerActionLog(3); row.lastMetWeek = 1;
  s.player.wander = core.emptyWander();
  if (kind === 'known') s.player.wander.known.push(row);
  if (kind === 'meeting') {
    Object.assign(row, { id: 'npc_w3_city_0', lastMetWeek: 3, affection: 20 });
    s.player.wander.meeting = row;
    s.player.actions.entries.push({ seq: 0, action: 'goOut', npcId: null, outcome: 'done' });
  }
  if (kind === 'goOut' || kind === 'visit' || kind === 'persuade')
    s.player.actions.entries.push({ seq: 0, action: kind, npcId: kind === 'goOut' ? null : row.id, outcome: 'done' });
  return s;
}
function clockText(s: core.CharacterLifeSessionState, v21 = false) {
  return JSON.stringify({ format: persistence.CHARACTER_LIFE_SAVE_FORMAT, schemaVersion: 1,
    cityRulesetId: v21 ? 'tile-society-21' : 'tile-society-24', state: v21 ? withoutV23(structuredClone(s)) : s });
}
function expectClockRefused(s: core.CharacterLifeSessionState) {
  const before = JSON.stringify(s);
  expect(core.isCharacterLifeSessionState(s)).toBe(false);
  expect(core.isLiveCharacterLifeSessionState(s)).toBe(false);
  expect(persistence.deserializeCharacterLifeSave(clockText(s)).success).toBe(false);
  expect(() => persistence.recordsToSession(persistence.sessionToRecords('clock', s))).toThrow();
  expect(JSON.stringify(s)).toBe(before);
}
it.each((['known', 'meeting', 'goOut', 'visit', 'persuade'] as const).flatMap(kind =>
  [-1, 1].map(offset => [kind, offset] as const)))('refuses %s with log week offset %s in every reader', (kind, offset) => {
  const s = clockState(kind);
  expect(core.isCharacterLifeSessionState(s)).toBe(true);
  expect(core.isLiveCharacterLifeSessionState(s)).toBe(true);
  expect(persistence.deserializeCharacterLifeSave(clockText(s))).toStrictEqual({ success: true, state: s });
  expect(persistence.recordsToSession(persistence.sessionToRecords('clock', s))).toStrictEqual(s);
  s.player.actions.week += offset;
  expectClockRefused(s);
});
it.each([-1, 1].flatMap(offset => [false, true].flatMap(talk => [false, true].map(v21 => [offset, talk, v21] as const))))(
  'loads legacy log offset %s, talk=%s, v21=%s without rewriting its source', (offset, talk, v21) => {
    const expected = clockState('empty'); expected.player.actions.week += offset;
    if (talk) expected.player.actions.entries.push({ seq: 0, action: 'talk', npcId: 'departed-person', outcome: 'done' });
    expect(core.isCharacterLifeSessionState(expected)).toBe(true);
    expect(core.isLiveCharacterLifeSessionState(expected)).toBe(true);
    const source = structuredClone(expected);
    if (v21) { withoutV23(source); Reflect.deleteProperty(source.player, 'wander'); Reflect.set(source.city.society!, 'rulesetId', 'tile-society-21'); }
    const before = JSON.stringify(source);
    expect(persistence.deserializeCharacterLifeSave(clockText(source, v21))).toStrictEqual({ success: true, state: expected });
    expect(persistence.recordsToSession(persistence.sessionToRecords('clock', source))).toStrictEqual(expected);
    expect(JSON.stringify(source)).toBe(before);
  });
it.each(['future card', 'stale visit', 'stale visit with outing'])('refuses TASK-61 finding 2: %s at load', kind => {
  const s = clockState('known'), row = s.player.wander.known[0]; s.city.world.week = 2; row.suspicion = 100;
  s.player.actions = core.createPlayerActionLog(kind === 'future card' ? 3 : 1);
  if (kind === 'future card') row.card = true;
  else {
    row.awayUntil = 4;
    if (kind === 'stale visit with outing') s.player.actions.entries.push({ seq: 0, action: 'goOut', npcId: null, outcome: 'done' });
    s.player.actions.entries.push({ seq: s.player.actions.entries.length, action: 'visit', npcId: row.id, outcome: 'done' });
  }
  expectClockRefused(s);
});
