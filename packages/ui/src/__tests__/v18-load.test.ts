import { withoutV23 } from '@haven/core/testing/npcs';
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import * as core from '@haven/core';
import { withoutV20, withoutV21 } from '@haven/core/testing/npcs';
import * as persistence from '@haven/persistence';
import { prepareCharacterLifeLoad, readLocalCharacterLife, upgradeNotice } from '../character-life-session.js';
import { prepareNpcWorldSessionLoad } from '../world-npc-session.js';
import { prepareWorldSessionLoad } from '../world-session.js';

type OldNpc = Omit<core.WorldNpc, 'condition' | 'ntr'> & { ntr: Omit<core.NpcNtr, 'strayed' | 'lastSceneWeek' | 'doorstep'> };
type OldCity = Omit<core.TileTrialState, 'society'> & { society: Omit<core.SocietyState, 'rulesetId'> & { rulesetId: string } };
type Old = Omit<core.CharacterLifeSessionState, 'city' | 'npcs'> & { city: OldCity; npcs: OldNpc[] };
const data = JSON.parse(readFileSync(new URL('../../../core/src/condition/__tests__/fixtures/generator-v18.json', import.meta.url), 'utf8')) as { occupiedV18: { owned: Old } };
const source = () => structuredClone(data.occupiedV18.owned);
const text = (state: unknown, version: number | null = 18) => JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, ...(version === null ? {} : { cityRulesetId: 'tile-society-' + version }), state });
const rows = (old: Old) => persistence.sessionToRecords('main', old as unknown as core.CharacterLifeSessionState);
const marker = 'migration:legacy-local-checkpoint';
const oldMessage = 'Local checkpoint not loaded; it was left unchanged. This checkpoint is from an older version of Haven and can no longer be played. Start a New Game.';
function feature() { expect(Reflect.get(persistence, 'V18_RULESET')).toBe('tile-society-18'); expect(core.SOCIETY_RULESET).toBe('tile-society-24'); }
function live() {
  const made = core.createCharacterLifeSession(3, { ...core.DEFAULT_PLAYER_DRAFT, currentName: 'Live Keeper' });
  if (!made.success) throw Error(made.error.message); return made.value;
}
it.each(['life', 'world', 'npc-world'])('D307 direct %s loader accepts v18 and preserves ordered source', kind => {
  feature(); const current = live(), old = source(), input = kind === 'life' ? old : kind === 'world'
    ? { city: old.city, outside: old.outside } : { city: old.city, outside: old.outside, npcs: old.npcs, bonds: old.bonds };
  const before = JSON.stringify([current, input]);
  const result = kind === 'life' ? prepareCharacterLifeLoad(current, input, 0) : kind === 'world'
    ? prepareWorldSessionLoad(current, input, 0) : prepareNpcWorldSessionLoad(current, input, 0);
  expect(result.success).toBe(true); if (!result.success) throw Error(result.message);
  expect(result.next.city.society!.rulesetId).toBe('tile-society-24'); expect(result.next.city.revision).toBe(1);
  if ('npcs' in result.next) for (const npc of result.next.npcs as core.WorldNpc[]) { expect(npc.condition.parts.hand.wear).toBe(0); expect(npc.ntr.strayed).toBe(false); }
  if ('profiles' in result.next) expect(result.next.profiles).toStrictEqual(old.profiles);
  expect(Object.keys(result.next)).toStrictEqual([...Object.keys(input), ...(kind === 'life' ? ['camp'] : [])]); expect(JSON.stringify([current, input])).toBe(before);
});
it('D308 reads detached v18 item and bonds rows without writing a slot or marker', async () => {
  feature(); const old = source(), store = persistence.createMemoryGameStore(); old.city.society.items.nextItemId = 2;
  old.city.society.items.inventory = [{ id: 1, defId: 'common-top' }];
  const storedRows = rows(old); expect(storedRows.filter(r => r.table === 'items')).toHaveLength(1);
  expect(storedRows.find(r => r.table === 'world' && r.id === 'bonds')?.value).toStrictEqual(old.bonds);
  await store.replaceSlot('main', storedRows); const before = JSON.stringify(await store.read('main')); let removals = 0;
  const result = await readLocalCharacterLife({ store, legacy: { getItem: () => null, removeItem: () => { removals++; } } });
  expect(result.success).toBe(true); if (!result.success) throw Error(result.message);
  expect(result.state.city.society!.rulesetId).toBe('tile-society-24'); expect(result.state.bonds).toStrictEqual(old.bonds);
  expect(result.state.city.society!.items.inventory).toStrictEqual([{ id: 1, defId: 'common-top' }]);
  expect(JSON.stringify(await store.read('main'))).toBe(before); expect(await store.getSystem(marker)).toBeNull(); expect(removals).toBe(0);
  const missingBonds = storedRows.filter(r => !(r.table === 'world' && r.id === 'bonds'));
  await store.replaceSlot('main', missingBonds); const badBefore = JSON.stringify(await store.read('main'));
  expect(await readLocalCharacterLife({ store, legacy: null })).toStrictEqual({ success: false, message: 'This checkpoint file is damaged or was changed and cannot be loaded. Your game was preserved.' });
  expect(JSON.stringify(await store.read('main'))).toBe(badBefore); expect(await store.getSystem(marker)).toBeNull();
});
it.each(['valid', 'invalid', 'current outer', 'missing outer'])('D309 preserves %s legacy v18 text and both version-list branches', async kind => {
  feature(); const old = source(); if (kind === 'invalid') Reflect.set(old, 'npcs', null);
  const original = text(old, kind === 'current outer' ? 22 : kind === 'missing outer' ? null : 18), store = persistence.createMemoryGameStore(); let removals = 0;
  const result = await readLocalCharacterLife({ store, legacy: { getItem: () => original, removeItem: () => { removals++; } } });
  if (kind === 'valid') { expect(result.success).toBe(true); if (!result.success) throw Error(result.message); expect(result.state.city.society!.rulesetId).toBe('tile-society-24'); expect(result.state.profiles).toStrictEqual(old.profiles); }
  else expect(result).toStrictEqual({ success: false, message: oldMessage });
  expect(text(old, kind === 'current outer' ? 22 : kind === 'missing outer' ? null : 18)).toBe(original);
  expect(await store.read('main')).toBeNull(); expect(await store.getSystem(marker)).toBeNull(); expect(removals).toBe(0);
});
it('D310 revision conflict and corrupt current condition preserve live state and stored bytes', async () => {
  feature(); const current = live(), old = source(), before = JSON.stringify(current), store = persistence.createMemoryGameStore();
  await store.replaceSlot('main', rows(old)); const stored = JSON.stringify(await store.read('main'));
  const fail = { success: false, message: 'The plan changed. Refresh the action before retrying.' };
  expect(prepareCharacterLifeLoad(current, old, 1)).toStrictEqual(fail);
  expect(prepareNpcWorldSessionLoad(current, { city: old.city, outside: old.outside, npcs: old.npcs, bonds: old.bonds }, 1)).toStrictEqual(fail);
  expect(prepareWorldSessionLoad(current, { city: old.city, outside: old.outside }, 1)).toStrictEqual(fail);
  const upgrade = Reflect.get(persistence, 'upgradeV18Session') as (raw: unknown, week: number) => core.CharacterLifeSessionState;
  const bad = upgrade(old, 7); bad.npcs[0].condition.parts.hand.wear = 101;
  expect(prepareCharacterLifeLoad(current, bad, 0)).toStrictEqual({ success: false, message: 'Checkpoint must contain a valid complete Character Life session in Planning.' });
  expect(persistence.deserializeCharacterLifeSave(text(bad, 24))).toStrictEqual({ success: false, error: { code: 'INVALID_SAVE_STATE', message: 'Checkpoint must contain a valid complete Character Life session in Planning.' } });
  expect(JSON.stringify(current)).toBe(before); expect(JSON.stringify(await store.read('main'))).toBe(stored);
  await store.replaceSlot('main', persistence.sessionToRecords('main', bad)); const badStored = JSON.stringify(await store.read('main'));
  expect(await readLocalCharacterLife({ store, legacy: null })).toStrictEqual({ success: false, message: 'This checkpoint file is damaged or was changed and cannot be loaded. Your game was preserved.' });
  expect(JSON.stringify(await store.read('main'))).toBe(badStored); expect(await store.getSystem(marker)).toBeNull();
});
it('D5_L01 reports the Casual clothes for an older save once, and not after it is saved again', async () => {
  const notice = 'Loose clothes are now Casual and no longer raise skills.', store = persistence.createMemoryGameStore(), read = async (legacy: string | null = null) => {
    const result = await readLocalCharacterLife({ store, legacy: { getItem: () => legacy, removeItem: () => {} } }); if (!result.success) throw Error(result.message); return result.state; };
  expect(upgradeNotice(await read(text(source())))).toBe(notice);
  await store.replaceSlot('main', rows(source())); const opened = await read(); expect(upgradeNotice(opened)).toBe(notice);
  await store.replaceSlot('main', persistence.sessionToRecords('main', opened)); expect(upgradeNotice(await read())).toBe('');
  for (const version of [14, 15, 16, 17, 18]) expect(upgradeNotice(opened, text({}, version))).toBe(notice);
  for (const version of [19, 20]) expect(upgradeNotice(opened, text({}, version))).toBe('');
});
it('C1_U01 every loader and the local slot accept v19, keep its bytes and show no Casual notice', async () => {
  const current = live(), upgrade = Reflect.get(persistence, 'upgradeV18Session') as (raw: unknown, week: number) => core.CharacterLifeSessionState, wanted = upgrade(source(), 7);
  const old = withoutV20(withoutV23(withoutV21(structuredClone(wanted)))); Reflect.set(old.city.society!, 'rulesetId', 'tile-society-19'); const before = JSON.stringify(old);
  const { city, outside, npcs, bonds } = old, next = structuredClone(wanted); next.city.revision = Math.max(current.city.revision, old.city.revision) + 1;
  const life = prepareCharacterLifeLoad(current, old, 0); expect(life).toEqual({ success: true, next }); expect(JSON.stringify(life)).toBe(JSON.stringify({ success: true, next }));
  expect(prepareWorldSessionLoad(current, { city, outside }, 0)).toEqual({ success: true, next: { city: next.city, outside } });
  expect(prepareNpcWorldSessionLoad(current, { city, outside, npcs, bonds }, 0)).toEqual({ success: true, next: { city: next.city, outside, npcs: next.npcs, bonds } });
  const store = persistence.createMemoryGameStore(); await store.replaceSlot('main', persistence.sessionToRecords('main', old)); const stored = JSON.stringify(await store.read('main'));
  for (const legacy of [null, text(old, 19)]) {
    const result = await readLocalCharacterLife({ store: legacy ? persistence.createMemoryGameStore() : store, legacy: { getItem: () => legacy, removeItem: () => {} } });
    expect(result).toStrictEqual({ success: true, state: wanted }); if (result.success) expect(upgradeNotice(result.state)).toBe('');
  }
  expect(JSON.stringify(await store.read('main'))).toBe(stored); expect(JSON.stringify(old)).toBe(before);
});
