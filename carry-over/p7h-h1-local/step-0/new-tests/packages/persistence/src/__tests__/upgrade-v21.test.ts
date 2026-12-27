import { readFileSync, readdirSync } from 'node:fs';
import { expect, it } from 'vitest';
import * as persistence from '../index.js';
import * as core from '@haven/core';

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
    const copy = structuredClone(next);
    if (file === 'new-game.json') Reflect.set(copy.society, 'rulesetId', 'tile-society-21');
    else {
      expect(copy.player.wander).toStrictEqual({ bonus: 0, meeting: null, known: [] });
      delete copy.player.wander;
      copy.city.society.rulesetId = 'tile-society-21';
      expect(core.isCharacterLifeSessionState(next)).toBe(true);
      expect(persistence.deserializeCharacterLifeSave(text)).toStrictEqual({ success: true, state: next });
      expect(persistence.recordsToSession(persistence.sessionToRecords('wander', old.state))).toStrictEqual(next);
    }
    expect(copy, file).toStrictEqual(old.state);
    expect(readFileSync(new URL(file, fixtures), 'utf8')).toBe(text);
  }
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
