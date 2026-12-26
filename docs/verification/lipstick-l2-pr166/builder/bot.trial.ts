import { writeFileSync } from 'node:fs';
import { expect, it, vi } from 'vitest';
import type { NpcLipstickCatalog } from '@haven/core';
import { runGuard } from 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1/packages/simulation/src/__tests__/guard-bot/run.ts';

vi.mock('C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1/packages/core/src/data/npc-lipstick.json', async load => {
  const module = await load<{ default: NpcLipstickCatalog }>();
  return { default: { ...module.default, scene: { ...module.default.scene, enabled: true } } };
});
it('local scene-enabled guard bot: 20 seeds x 104 weeks', () => {
  const rows: unknown[] = [];
  for (let seed = 0; seed < 20; seed++) {
    const start = performance.now(), result = runGuard({ seed, weeks: 104, difficulty: 'normal' });
    const row = { seed, requestedWeeks: 104, weeksPlayed: result.weeksPlayed, fallen: result.fallen, steps: result.commands.length, failure: result.failure, coverage: result.coverage, milliseconds: performance.now() - start };
    rows.push(row); writeFileSync('C:/Users/ADMIN/.t3/local-drafts/lipstick-l2/delivery/bot-results.json', JSON.stringify(rows, null, 2));
    console.log('L2_BOT', JSON.stringify(row)); expect(result.failure, JSON.stringify(row)).toBeNull();
  }
});
