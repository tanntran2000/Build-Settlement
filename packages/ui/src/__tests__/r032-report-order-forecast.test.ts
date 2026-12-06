import { expect, it } from 'vitest';
import { createCharacterLifeSession, DEFAULT_PLAYER_DRAFT, type CharacterLifeSessionState } from '@haven/core';
import { stock, succeeded } from '../../../simulation/src/__tests__/acquisition-fixture.js';
import { orderRows, planningOrderCity } from '../society-view.js';

function reportWithCurfew(): CharacterLifeSessionState {
  const made = createCharacterLifeSession(42, { ...structuredClone(DEFAULT_PLAYER_DRAFT), currentName: 'Ana' });
  if (!made.success) throw Error(made.error.message);
  Object.assign(stock(made.value), { gold: 1_000_000, wood: 100_000, iron: 100_000 });
  const built = succeeded(made.value, 'BUILD', { tileId: 'service-1', typeId: 'town-hall' }).next;
  const staffed = succeeded(built, 'SET_WORKERS', { tileId: 'service-1', workers: 1 }).next;
  const enacted = succeeded(staffed, 'ENACT_LAW', { lawId: 'curfew', lobby: { free: 'pay' } }).next;
  enacted.player.needs.graceEndsWeek = 1;
  return succeeded(enacted, 'END_WEEK', { expectedWeek: 1 }).next;
}

it('R-032 report-phase Order targets equal the next Planning forecast and End Week with Curfew', () => {
  const reported = reportWithCurfew();
  expect(reported.city.phase).toBe('report');
  expect(reported.city.society!.laws.active).toStrictEqual(['curfew']);
  const before = JSON.stringify(reported);

  const rows = orderRows(planningOrderCity(reported));
  expect(JSON.stringify(reported)).toBe(before);

  const planned = succeeded(reported, 'NEXT_WEEK').next;
  const plannedRows = orderRows(planningOrderCity(planned));
  const closed = succeeded(planned, 'END_WEEK', { expectedWeek: 2 });
  const targets = closed.report!.order!.targets;

  expect(rows.map(r => r.target)).toStrictEqual([targets.security, targets.crime, targets.authority]);
  expect(rows).toStrictEqual(plannedRows);
  expect(targets.security).toBe(20);
  expect(rows.map(r => r.value)).toStrictEqual([reported.city.society!.order.security, reported.city.society!.order.crime, reported.city.society!.order.authority]);
});
