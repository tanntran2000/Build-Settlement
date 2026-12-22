import { expect, it } from 'vitest';
import * as core from '@haven/core';
import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '@haven/persistence';
import { executeCharacterLifeCommand } from '../character-life-command.js';
import { populate, stock, town } from './acquisition-fixture.js';

type S = core.CharacterLifeSessionState;
const pieces = ['rags', 'bra', 'panties'] as const;
function fixture(status: core.NpcStatus = 'servant'): S {
  const s = town(42); populate(s, ['estate-2']);
  if (status === 'slave') { const made = core.generateNpc(42, 1, 'slave-market', 0); s.npcs[0] = made.npc; s.profiles[0] = made.profile; made.npc.household.home = 'estate-2'; }
  if (status === 'lifelong') Object.assign(s.npcs[0].household, { status, contract: null });
  Object.assign(stock(s), { gold: 1_000_000, food: 1_000_000, wheat: 1_000_000 });
  s.player.actions = core.createPlayerActionLog(s.city.world.week, false);
  s.npcs[0].condition = core.freshCondition(); s.npcs[0].household.notice = null;
  return reload(s);
}
function reload(s: S): S {
  const text = serializeCharacterLifeSave(s); if (!text.success) throw Error(text.error.message);
  const loaded = deserializeCharacterLifeSave(text.text); expect(loaded).toStrictEqual({ success: true, state: s });
  if (!loaded.success) throw Error(); return loaded.state;
}
const send = (s: S, fields: Record<string, unknown> = {}) => executeCharacterLifeCommand(s, { type: 'SET_BASIC', expectedRevision: s.city.revision,
  npcId: s.npcs[0].character.id, piece: 'bra', on: false, ...fields });
function set(s: S, piece: string, on: boolean): S {
  const before = JSON.stringify(s), r = send(s, { piece, on }); expect(JSON.stringify(s)).toBe(before);
  if (!r.success) throw Error(r.error.code); return reload(r.next);
}
function refused(s: S, fields: Record<string, unknown>, code: string) {
  const before = JSON.stringify(s), r = send(s, fields);
  expect(r.success ? 'success' : r.error.code).toBe(code); expect(JSON.stringify(s)).toBe(before);
}

it.each(['slave', 'servant', 'lifelong'] as const)('D3_C01 a %s takes each basic piece off and on for free, and only its flag changes', status => {
  for (const piece of pieces) {
    const s = fixture(status); expect(s.npcs[0].household.status).toBe(status);
    const off = set(s, piece, false), want = structuredClone(s); want.npcs[0].condition.basics[piece] = false; want.city.revision++;
    expect(off).toStrictEqual(want);
    const on = set(off, piece, true); on.city.revision -= 2; expect(on).toStrictEqual(s);
  }
});
it('D3_C02 every refusal leaves the session byte-identical', () => {
  const s = fixture();
  for (const fields of [{ piece: 'hat' }, { piece: 1 }, { on: 1 }, { npcId: 7 }, { extra: true }, { on: undefined }]) refused(s, fields, 'INVALID_COMMAND');
  refused(s, { expectedRevision: s.city.revision + 1 }, 'STALE_COMMAND');
  refused(s, { npcId: 'nobody' }, 'UNKNOWN_NPC'); refused(s, { npcId: 'player' }, 'UNKNOWN_NPC');
  for (const piece of pieces) { refused(s, { piece, on: true }, 'NO_CHANGE'); refused(set(s, piece, false), { piece, on: false }, 'NO_CHANGE'); }
  const ended = executeCharacterLifeCommand(s, { type: 'END_WEEK', expectedRevision: s.city.revision, expectedWeek: s.city.world.week });
  if (!ended.success) throw Error(ended.error.code); refused(ended.next, {}, 'FORBIDDEN');
  const open = fixture(), npcId = open.npcs[0].character.id;
  open.player.actions.entries = [{ seq: 0, action: 'date', npcId, outcome: 'refused' }]; open.player.actions.pending = { seq: 0, action: 'date', npcId, part: null };
  refused(reload(open), {}, 'REFUSAL_OPEN');
});
it('D3_C03 a full inventory stops an item but not rags, bra or panties (Review Focus 3)', () => {
  let s = fixture(); const { items } = s.city.society!, characterId = s.npcs[0].character.id;
  items.equipped[characterId] = { top: { id: items.nextItemId++, defId: 'common-top-npc' } };
  while (items.inventory.length < core.ITEM_TRIAL.inventoryCap) items.inventory.push({ id: items.nextItemId++, defId: 'common-top' });
  s = reload(s);
  const r = executeCharacterLifeCommand(s, { type: 'UNEQUIP_ITEM', expectedRevision: s.city.revision, characterId, slot: 'top' });
  expect(r.success ? 'success' : r.error.code).toBe('INVENTORY_FULL');
  for (const piece of pieces) s = set(s, piece, false);
  expect(s.npcs[0].condition.basics).toStrictEqual({ rags: false, bra: false, panties: false });
  expect(s.city.society!.items.inventory).toHaveLength(core.ITEM_TRIAL.inventoryCap);
});
it('D3_C04 a save with old worn and stored outfits loads and stays valid', () => {
  const s = fixture(), { items } = s.city.society!, next = (defId: string) => ({ id: items.nextItemId++, defId });
  items.equipped[s.npcs[0].character.id] = { top: next('rare-top'), bottom: next('common-bottom-npc'), shoes: next('epic-shoes-npc') };
  items.inventory = ['rare-set', 'common-set-npc', 'epic-set-npc', 'epic-top-npc', 'rare-bottom'].map(next);
  items.storage = [{ item: next('rare-shoes'), expiresWeek: s.city.world.week + 2 }];
  const loaded = reload(s), r = executeCharacterLifeCommand(loaded, { type: 'END_WEEK', expectedRevision: loaded.city.revision, expectedWeek: loaded.city.world.week });
  expect(r.success).toBe(true); if (r.success) expect(core.isLiveCharacterLifeSessionState(r.next)).toBe(true);
});
