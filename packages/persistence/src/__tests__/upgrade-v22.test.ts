import { expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import * as core from '@haven/core';
import * as saves from '../index.js';
import { NPC_TEST_KEYS, withNpcs, withoutV23 } from '@haven/core/testing/npcs';
const root = new URL('./fixtures/society-v22/', import.meta.url);
const upgrade = () => {
  const fn = Reflect.get(saves, 'upgradeV22Session');
  expect(fn, 'F1 v22 upgrader').toBeTypeOf('function');
  return fn;
};
it('upgrades every frozen v22 life checkpoint, preserving every old field and source byte', () => {
  const fn = upgrade();
  for (const file of readdirSync(root).filter(f => f.startsWith('life-'))) {
    const text = readFileSync(new URL(file, root), 'utf8'), old = JSON.parse(text), next = fn(old.state, old.state.city.world.week);
    expect(next, file).not.toBeNull();
    if (!next)
      throw Error(file);
    expect(next.city.society!.rulesetId).toBe('tile-society-23');
    expect(next.city.society!.garrison).toEqual({});
    const projected = withoutV23(structuredClone(next));
    Reflect.set(projected.city.society!, 'rulesetId', 'tile-society-22');
    expect(projected).toEqual(old.state);
    expect(readFileSync(new URL(file, root), 'utf8')).toBe(text);
    expect(saves.deserializeCharacterLifeSave(text)).toEqual({ success: true, state: next });
  }
});
function oldPosted() {
  const made = core.createCharacterLifeSession(42, { ...core.DEFAULT_PLAYER_DRAFT, currentName: 'Old Keeper' });
  if (!made.success)
    throw Error(made.error.message);
  const s = withNpcs(made.value, NPC_TEST_KEYS);
  s.npcs.forEach((n, i) => {
    n.postTileId = ['field-1', 'plain-1', 'spec-1'][i];
    Reflect.deleteProperty(n, 'postLead');
  });
  Reflect.deleteProperty(s.city.society!, 'garrison');
  Reflect.set(s.city.society!, 'rulesetId', 'tile-society-22');
  return s;
}
it('promotes each old posted NPC, adds no trained people, and appends keys', () => {
  const s = oldPosted(), before = JSON.stringify(s), next = upgrade()(s, 1);
  expect(next).not.toBeNull();
  if (!next)
    throw Error('Upgrade failed');
  expect(next.npcs.map((n: object) => Reflect.get(n, 'postLead'))).toEqual([true, true, true]);
  expect(Object.keys(next.npcs[0]).at(-1)).toBe('postLead');
  expect(Object.keys(next.city.society!).at(-1)).toBe('garrison');
  expect(JSON.stringify(s)).toBe(before);
  expect(saves.recordsToSession(saves.sessionToRecords('old', s))).toEqual(next);
});
it.each(['garrison', 'postLead'])('refuses an existing own %s without overwriting source', key => {
  const s = oldPosted();
  if (key === 'garrison')
    Reflect.set(s.city.society!, 'garrison', {});
  else
    Reflect.set(s.npcs[0], 'postLead', false);
  const before = JSON.stringify(s);
  expect(upgrade()(s, 1)).toBeNull();
  expect(JSON.stringify(s)).toBe(before);
});
it('refuses duplicate old posts rather than repairing them into a team', () => {
  const s = oldPosted();
  s.npcs[1].postTileId = 'field-1';
  const before = JSON.stringify(s);
  expect(upgrade()(s, 1)).toBeNull();
  expect(JSON.stringify(s)).toBe(before);
});
