import { expect, it, vi } from 'vitest';
import * as core from '@haven/core';
import { runBodyStep } from '../npc-body-week.js';
import { runNpcLifeWeek } from '../npc-life-week.js';
import { populate, town } from './acquisition-fixture.js';

const trial = vi.hoisted(() => ({ boredom: false }));
vi.mock('../../../core/src/condition/catalog.js', async load => {
  const real = await load<Pick<typeof import('@haven/core'), 'NPC_CONDITION'>>();
  return { ...real, NPC_CONDITION: { ...real.NPC_CONDITION, boredom: { ...real.NPC_CONDITION.boredom, get enabled() { return trial.boredom; } } } };
});
const outfits = [['common-set-npc'], ['common-top-npc', 'common-bottom-npc', 'common-shoes-npc'], []] as const;
// Twenty separate workers at one post for 60 weeks: the share of NPC-weeks without work.
function share(seed: number, boredom: boolean, mind?: number): number {
  trial.boredom = boredom; const s = town(seed); populate(s, Array<string>(20).fill('estate-2')); const first = s.city.world.week, items = s.city.society!.items; let off = 0;
  for (const [index, n] of s.npcs.entries()) {
    n.condition = core.freshCondition(n.life.lust); n.ntr = core.emptyNtr(); (n.postTileId = 'field-1', Reflect.set(n, 'postLead', n.postTileId !== null), n.postTileId); if (mind !== undefined) n.life.mind = mind;
    const ids = outfits[index % outfits.length]; if (ids.length) items.equipped[n.character.id] = Object.fromEntries(ids.map(defId => [core.ITEM_CATALOG[defId].slot!, { id: items.nextItemId++, defId }]));
  }
  for (let week = first; week < first + 60; week++) {
    s.city.world.week = week; const worked = new Set(s.npcs.filter(n => n.life.working).map(n => n.character.id));
    s.npcs = runNpcLifeWeek(s.npcs, { week: week + 1, authority: 50 }).npcs;
    runBodyStep(s, { week: week + 1, seed, worked }, { cityGain: 0, harassed: new Map(), encounters: new Set() });
    off += s.npcs.filter(n => !n.life.working).length;
  }
  return off / (20 * 60);
}
const mean = (boredom: boolean, mind?: number) => { let sum = 0; for (let seed = 0; seed < 10; seed++) sum += share(seed, boredom, mind); return sum / 10; };
it('C2_B01 without any new item 20 posted NPCs work as before, and boredom costs at most 5 points', () => {
  const without = mean(false), bored = mean(true), dark = mean(true, 80), darkWithout = mean(false, 80), points = (bored - without) * 100;
  console.log('C2_BALANCE ' + JSON.stringify({ npcs: 20, seeds: [0, 9], weeks: 60, without, bored, points, allDark: { without: darkWithout, bored: dark, points: (dark - darkWithout) * 100 } }));
  expect(Math.abs(points)).toBeLessThanOrEqual(5);
}, 30_000);
