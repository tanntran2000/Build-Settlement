import { expect, it, vi } from 'vitest';
import * as core from '@haven/core';
import { runBodyStep } from '../npc-body-week.js';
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
    n.condition = core.freshCondition(); n.ntr = core.emptyNtr(); n.life.arousal = 0; n.life.stress = 0; n.postTileId = 'field-1';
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
