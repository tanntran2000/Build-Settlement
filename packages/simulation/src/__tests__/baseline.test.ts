import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { createSocietyState, createItemsState, drawDrugShelf, drawItemMarket, generateNpc } from '@haven/core';
import { runTileTrialWeek } from '../tile-trial-week.js';

// Captured before any product change. A shifted draw or changed old NPC field changes its digest.
const file = new URL('./fixtures/base-v20.json', import.meta.url);
const hash = (value: unknown) => createHash('sha256').update(JSON.stringify(value)).digest('hex');
function oldNpc(value: ReturnType<typeof generateNpc>): unknown {
  const copy = structuredClone(value); expect(Reflect.get(copy.npc, 'postLead')).toBe(false); Reflect.deleteProperty(copy.npc, 'postLead'); Reflect.deleteProperty(copy.npc, 'raiders');
  for (const key of ['lipstick', 'prints', 'smearWeek']) Reflect.deleteProperty(copy.npc.condition, key);
  for (const key of ['tsundere', 'noticed']) Reflect.deleteProperty(copy.npc.interaction, key);
  for (const key of ['lastSceneWeek', 'doorstep']) Reflect.deleteProperty(copy.npc.ntr, key);
  return copy;
}
const expected = JSON.parse(readFileSync(file, 'utf8')) as { draws: string[]; npcs: string[] };
it.each(Array.from({ length: 200 }, (_, seed) => seed))('L1 keeps shelf, market and actual weekly finds for seed %i across 10 weeks', seed => {
  const draws: string[] = [], state = createSocietyState();
  state.world.worldMetadata.worldSeed = seed; state.society!.items = createItemsState(seed);
  for (let week = 1; week <= 10; week++) {
    state.world.week = week;
    const report = runTileTrialWeek(state);
    draws.push(hash([drawDrugShelf(seed, week), drawItemMarket(seed, week), report.items?.found]));
  }
  expect(draws).toStrictEqual(expected.draws.slice(seed * 10, seed * 10 + 10));
});
it('L1 preserves all old fields of 500 generated NPC keys', () => {
  const npcs: string[] = [];
  for (let i = 0; i < 500; i++) npcs.push(hash(oldNpc(generateNpc(i, 1 + i % 10, ['guild', 'auction-house', 'slave-market'][i % 3] as 'guild', i % 3))));
  expect(npcs).toStrictEqual(expected.npcs);
});
