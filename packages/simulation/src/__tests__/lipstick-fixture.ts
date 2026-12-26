import { expect } from 'vitest';
import * as core from '@haven/core';
import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '@haven/persistence';
import { populate, stock, town } from './acquisition-fixture.js';
import { executeCharacterLifeCommand } from '../character-life-command.js';

export type S = core.CharacterLifeSessionState;
export function fixture(count = 1): S {
  const s = town(42); populate(s, Array<string>(count).fill('estate-2'));
  Object.assign(stock(s), { gold: 1_000_000, food: 1_000_000, wheat: 1_000_000, wood: 1_000_000, iron: 1_000_000 });
  s.city.society!.stocksMilli = { stone: 1_000_000, wool: 1_000_000, cloth: 1_000_000, herbs: 1_000_000 };
  s.player.actions = core.createPlayerActionLog(s.city.world.week); s.player.purse.moneyMilli = 100_000;
  for (const n of s.npcs) {
    n.household.contract = { weeksLeft: 1000, wageMilli: 1000, unpaidWeeks: 0, stressHits: 0 };
    n.household.obedience = 50; n.household.notice = null;
    n.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
    for (const key of core.REQUIRED_RELATIONSHIP) n.character.relationshipToPlayer[key] = 50;
    Object.assign(n.character.relationshipToPlayer, { resentment: 0 });
    Object.assign(n.character.emotions, { shame: 0, jealousy: 0 });
    Object.assign(n.life, { stress: 40, lust: 40, lustBase: 40, mind: 50, arousal: 0, working: true, hobbies: ['reading', 'cooking'] });
    n.interaction = core.createNpcInteraction(); n.condition = core.freshCondition(40); n.ntr = core.emptyNtr(); n.body = {};
    n.life.history = { counters: {}, recent: [] };
  }
  expect(core.isLiveCharacterLifeSessionState(s), 'valid L2 fixture').toBe(true);
  return s;
}
export const npc = (s: S, i = 0) => s.npcs[i];
export function call(s: S, type: string, fields: Record<string, unknown> = {}) {
  return executeCharacterLifeCommand(s, { type, expectedRevision: s.city.revision, ...fields });
}
export function ok(s: S, type: string, fields: Record<string, unknown> = {}) {
  const result = call(s, type, fields);
  expect(result.success, type + (result.success ? '' : ': ' + result.error.code)).toBe(true);
  if (!result.success) throw Error(result.error.message);
  return result;
}
export function denied(s: S, type: string, fields: Record<string, unknown>, code: string) {
  const before = JSON.stringify(s), saved = serializeCharacterLifeSave(s), result = call(s, type, fields);
  expect(result).toMatchObject({ success: false, error: { code } });
  expect(JSON.stringify(s)).toBe(before); expect(serializeCharacterLifeSave(s)).toStrictEqual(saved);
}
export function item(s: S, defId: string): number {
  const items = s.city.society!.items, id = items.nextItemId++;
  (core.ITEM_CATALOG[defId].category === 'consumable' ? items.consumables : items.inventory).push({ id, defId }); return id;
}
export function wear(s: S, colour: core.LipstickColour, i = 0) {
  npc(s, i).condition.lipstick = { colour, untilWeek: s.city.world.week + (colour === 'strawberry' ? 1 : 3) }; return s;
}
export function gag(s: S, i = 0) {
  const items = s.city.society!.items;
  items.equipped[npc(s, i).character.id] = { mouth: { id: items.nextItemId++, defId: 'mouth-gag' } }; return s;
}
export function tavern(s = fixture()) {
  s.city.tiles.find(t => t.id === 'service-1')!.building = { typeId: 'tavern', level: 1, workers: core.buildingWorkerCap('tavern', 1), enabled: true }; return s;
}
export function reload(s: S): S {
  const text = serializeCharacterLifeSave(s); expect(text.success).toBe(true); if (!text.success) throw Error(text.error.message);
  const read = deserializeCharacterLifeSave(text.text); expect(read.success).toBe(true); if (!read.success) throw Error(read.error.message);
  expect(read.state).toStrictEqual(s); return read.state;
}
export function seedFor(s: S, predicate: (seed: number) => boolean) {
  for (let seed = 0; seed < 100000; seed++) if (predicate(seed)) { s.city.world.worldMetadata.worldSeed = seed; return; }
  throw Error('No seed for test boundary');
}
