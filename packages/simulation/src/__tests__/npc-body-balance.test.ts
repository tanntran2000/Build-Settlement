import { expect, it, vi } from 'vitest';
import * as core from '@haven/core';
import { runBodyStep } from '../npc-body-week.js';
import { runNpcLifeWeek } from '../npc-life-week.js';
import { populate, town } from './acquisition-fixture.js';

const trial = vi.hoisted(() => ({ rate: 10 }));
vi.mock('../../../core/src/condition/catalog.js', async load => {
  const real = await load<Pick<typeof import('@haven/core'), 'NPC_CONDITION'>>();
  return { ...real, NPC_CONDITION: { ...real.NPC_CONDITION, harassment: { ...real.NPC_CONDITION.harassment, get basePercent() { return trial.rate; } } } };
});
it.each([[10, 'D2_B01'], [50, 'D2_B02']] as const)('%s percent harassment wear over 200 seeds and 104 real body steps (%s)', (rate, name) => {
  trial.rate = rate; const finals: number[] = [];
  for (let seed = 0; seed < 200; seed++) {
    const s = town(seed); populate(s, ['estate-2']); const n = s.npcs[0];
    s.player.actions = core.createPlayerActionLog(s.city.world.week, false); s.city.society!.corruption = 0;
    // A work set has exposure 0, so the rate under test is the whole rate.
    s.city.society!.items.equipped[n.character.id] = { set: { id: s.city.society!.items.nextItemId++, defId: 'common-set-npc' } };
    n.condition = core.freshCondition(); n.ntr = core.emptyNtr(); n.life.arousal = 0; n.life.stress = 0; (n.postTileId = 'field-1', Reflect.set(n, 'postLead', n.postTileId !== null), n.postTileId);
    expect(core.isLiveCharacterLifeSessionState(s)).toBe(true); const worked = new Set([n.character.id]);
    for (let week = 1; week <= 104; week++) {
      s.city.world.week = week; s.player.actions.week = week;
      runBodyStep(s, { week: week + 1, seed, worked }, { cityGain: 0, harassed: new Map(), encounters: new Set() });
    }
    for (const part of ['mouth', 'breast', 'vagina', 'ass'] as const) finals.push(n.condition.parts[part].wear);
  }
  const mean = finals.reduce((a, b) => a + b, 0) / finals.length;
  console.log('D2_BALANCE ' + JSON.stringify({ name, rate, seeds: [0, 199], weeks: 104, parts: 800, mean }));
  if (rate === 10) expect(mean).toBeLessThan(10); else { expect(mean).toBeGreaterThanOrEqual(30); expect(mean).toBeLessThanOrEqual(55); }
});
it('20 posted NPCs in rags are at most 5 points more often exhausted than without harassment (D3_B01)', () => {
  trial.rate = 10;
  const share = (seed: number, harassed: boolean): number => {
    // Twenty separate workers, not a live town: they share one post, because this check only asks whether each of them has one.
    const s = town(seed); populate(s, Array<string>(20).fill('estate-2')); let off = 0; const first = s.city.world.week;
    // Default play: the city keeps the Corruption of a new game.
    expect(s.city.society!.corruption).toBe(50);
    for (const n of s.npcs) { n.condition = core.freshCondition(); n.ntr = core.emptyNtr(); (n.postTileId = 'field-1', Reflect.set(n, 'postLead', n.postTileId !== null), n.postTileId); expect(core.npcOutfit(s, n).exposure).toBe(2); }
    for (let week = first; week < first + 60; week++) {
      s.city.world.week = week; const worked = new Set(s.npcs.filter(n => n.life.working).map(n => n.character.id));
      s.npcs = runNpcLifeWeek(s.npcs, { week: week + 1, authority: 50 }).npcs;
      runBodyStep(s, { week: week + 1, seed, ...(harassed ? { worked } : {}) }, { cityGain: 0, harassed: new Map(), encounters: new Set() });
      off += s.npcs.filter(n => !n.life.working).length;
    }
    return off / (20 * 60);
  };
  let on = 0, without = 0; for (let seed = 0; seed < 10; seed++) { on += share(seed, true) / 10; without += share(seed, false) / 10; }
  const points = (on - without) * 100;
  console.log('D3_BALANCE ' + JSON.stringify({ name: 'D3_B01', npcs: 20, seeds: [0, 9], weeks: 60, on, without, points }));
  expect(on).toBeGreaterThan(without); expect(points).toBeLessThanOrEqual(5);
});
