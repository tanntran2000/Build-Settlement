import { expect, it } from 'vitest';
import * as core from '@haven/core';
import { startSession, runGuard } from './guard-bot/run.js';
import { drawCampCommand } from './guard-bot/commands.js';

it('the prepared start has two home recoveries, a full Hospital and mixed guards and soldiers', () => {
  const s = startSession({ seed: 42, difficulty: 'normal', weeks: 20, preparedCamp: true });
  expect(s.camp.held).toHaveLength(1);
  expect(s.npcs.filter(n => n.raiders && n.raiders.homeWeek === s.city.world.week && n.raiders.hold >= 20)).toHaveLength(2);
  const hospital = s.city.tiles.find(t => t.building?.typeId === 'hospital')!;
  expect(hospital).toBeDefined(); expect(hospital.building!.workers).toBe(core.buildingWorkerCap('hospital', hospital.building!.level));
  const g = core.barracksCounts(s.city, 'service-1'); expect(g.guards).toBeGreaterThan(0); expect(g.soldiers).toBeGreaterThan(0);
  expect(core.isCharacterLifeSessionState(s)).toBe(true);
});
it.each([false, true])('EXECUTION_ERROR ends preparedCamp=%s immediately as a violation', preparedCamp => {
  const out = runGuard({ seed: 1, difficulty: 'normal', weeks: 2, preparedCamp }, {
    commands: [{ type: 'SET_LEVY', expectedRevision: 0, percent: 0 }, { type: 'SET_LEVY', expectedRevision: 0, percent: 0 }],
    execute: () => ({ success: false, error: { code: 'EXECUTION_ERROR', message: 'x' } }),
  });
  expect(out.failure).toEqual({ property: 'P6', step: 1, message: 'Command returned EXECUTION_ERROR.' });
  expect(out.commands).toHaveLength(1);
});
it('the camp pool can lead, mix the force, sell joined returns and use admission', () => {
  const s = startSession({ seed: 42, difficulty: 'normal', weeks: 20, preparedCamp: true }), rng = core.createSeededRandom(42);
  s.camp.held[0].joined = true; s.camp.held[0].npc.raiders!.hold = 100;
  const rows = Array.from({ length: 1000 }, () => drawCampCommand(s, rng));
  const attacks = rows.filter(r => r.type === 'CAMP_ANSWER' && (r.answer as core.CampAnswer).kind === 'attack').map(r => r.answer as Extract<core.CampAnswer, { kind: 'attack' }>);
  expect(attacks.some(a => a.npcId !== null)).toBe(true);
  expect(attacks.some(a => a.guards > 0 && a.soldiers > 0)).toBe(true);
  expect(attacks.some(a => a.sell.length > 0)).toBe(true);
  expect(rows.some(r => r.type === 'ADMIT_NPC')).toBe(true);
});
