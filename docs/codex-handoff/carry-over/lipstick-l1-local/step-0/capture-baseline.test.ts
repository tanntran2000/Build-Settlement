import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { expect, it } from 'vitest';
import { createSocietyState, createItemsState, drawDrugShelf, drawItemMarket, generateNpc } from '../../index.js';
import { runTileTrialWeek } from '../../../../simulation/src/tile-trial-week.js';
import { upgradeV18Session } from '../../../../persistence/src/index.js';

// Captured before any product change. A shifted draw or changed old NPC field changes its digest.
const file = new URL('./fixtures/base-v20.json', import.meta.url);
const hash = (value: unknown) => createHash('sha256').update(JSON.stringify(value)).digest('hex');
function oldNpc(value: ReturnType<typeof generateNpc>): unknown {
  const copy = structuredClone(value);
  for (const key of ['lipstick', 'prints', 'smearWeek']) Reflect.deleteProperty(copy.npc.condition, key);
  for (const key of ['tsundere', 'noticed']) Reflect.deleteProperty(copy.npc.interaction, key);
  for (const key of ['lastSceneWeek', 'doorstep']) Reflect.deleteProperty(copy.npc.ntr, key);
  return copy;
}
it('L1 keeps shelf, market and actual weekly finds for 200 seeds x 10 weeks, and 500 generated NPC keys', () => {
  const draws: string[] = [], npcs: string[] = [];
  for (let seed = 0; seed < 200; seed++) {
    const state = createSocietyState();
    state.world.worldMetadata.worldSeed = seed;
    state.society!.items = createItemsState(seed);
    for (let week = 1; week <= 10; week++) {
      state.world.week = week;
      const report = runTileTrialWeek(state);
      draws.push(hash([drawDrugShelf(seed, week), drawItemMarket(seed, week), report.items?.found]));
    }
  }
  for (let i = 0; i < 500; i++) npcs.push(hash(oldNpc(generateNpc(i, 1 + i % 10, ['guild', 'auction-house', 'slave-market'][i % 3] as 'guild', i % 3))));
  const actual = { base: '5d60c358b847333ffe2fbc00851ba5b1e6974f41', draws, npcs };
  if (process.env.LIPSTICK_CAPTURE_BASE === '1') {
    mkdirSync(new URL('./fixtures/', import.meta.url), { recursive: true });
    writeFileSync(file, JSON.stringify(actual, null, 2) + '\n');
    const old = JSON.parse(readFileSync(new URL('../../condition/__tests__/fixtures/generator-v18.json', import.meta.url), 'utf8')).occupiedV18.midweek;
    const occupied = upgradeV18Session(old, old.city.world.week);
    expect(occupied).not.toBeNull();
    writeFileSync(new URL('./fixtures/occupied-v20.json', import.meta.url), JSON.stringify(occupied, null, 2) + '\n');
  }
  expect(actual).toStrictEqual(JSON.parse(readFileSync(file, 'utf8')));
});
