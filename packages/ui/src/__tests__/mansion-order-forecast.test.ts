import { expect, it } from 'vitest';
import { createCharacterLifeSession, DEFAULT_PLAYER_DRAFT, mansionPlanningEffects } from '@haven/core';
import { executeCharacterLifeCommand } from '@haven/simulation';
import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '@haven/persistence';
import { stock, succeeded, town } from '../../../simulation/src/__tests__/acquisition-fixture.js';
import { orderRows, planningOrderCity } from '../society-view.js';

const cityRows = [
  { label: 'Security', value: 30, target: 10, band: 'Low' },
  { label: 'Crime', value: 10, target: 0, band: 'Low' },
  { label: 'Authority', value: 50, target: 40, band: 'Fair' },
];

it.each([
  [40, 1, { security: 10, crime: 0, authority: 40 }],
  [100, 2, { security: 10, crime: 0, authority: 40 }],
  [100, 1, { security: 0, crime: 0, authority: 30 }],
] as const)('F3 matches End Week at Stress %i with grace ending W%i and preserves city-only rows', (stress, graceEndsWeek, targets) => {
  const made = createCharacterLifeSession(42, { ...structuredClone(DEFAULT_PLAYER_DRAFT), currentName: 'Ana' });
  if (!made.success) throw Error(made.error.message);
  const s = made.value;
  s.player.character.emotions.stress = stress;
  s.player.needs.graceEndsWeek = graceEndsWeek;
  const before = JSON.stringify(s);
  const forecast = planningOrderCity(s);
  const closed = executeCharacterLifeCommand(s, { type: 'END_WEEK', expectedWeek: 1, expectedRevision: s.city.revision });
  if (!closed.success) throw Error(closed.error.message);
  expect(closed.report!.order!.targets).toStrictEqual(targets);
  expect(orderRows(forecast)).toStrictEqual([
    { ...cityRows[0], target: targets.security },
    { ...cityRows[1], target: targets.crime },
    { ...cityRows[2], target: targets.authority },
  ]);
  expect(orderRows(s.city)).toStrictEqual(cityRows);
  expect(JSON.stringify(s)).toBe(before);
});

it.each([
  [40, { security: 20, crime: 0, authority: 50 }],
  [45, { security: 20, crime: 0, authority: 50 }],
  [46, { security: 19, crime: 0, authority: 49 }],
  [100, { security: 10, crime: 0, authority: 40 }],
] as const)('F3 forecasts enacted Curfew at Stress %i on the same imported state as End Week', (stress, targets) => {
  const created = town(42);
  Object.assign(stock(created), { wood: 100_000, iron: 100_000 });
  const built = succeeded(created, 'BUILD', { tileId: 'service-1', typeId: 'town-hall' }).next;
  const staffed = succeeded(built, 'SET_WORKERS', { tileId: 'service-1', workers: 1 }).next;
  const enacted = succeeded(staffed, 'ENACT_LAW', { lawId: 'curfew', lobby: { free: 'pay' } }).next;
  enacted.player.needs.graceEndsWeek = 1;
  enacted.player.character.emotions.stress = stress;

  const saved = serializeCharacterLifeSave(enacted);
  if (!saved.success) throw Error(saved.error.message);
  const imported = deserializeCharacterLifeSave(saved.text);
  if (!imported.success) throw Error(imported.error.message);
  const session = imported.state;
  expect(session.city.society!.laws.active).toStrictEqual(['curfew']);

  const planning = orderRows(planningOrderCity(session), mansionPlanningEffects(session)?.authority);
  const closed = succeeded(session, 'END_WEEK', { expectedWeek: 1 });
  expect(serializeCharacterLifeSave(session)).toStrictEqual(saved);
  expect(closed.report!.laws!.inForce).toStrictEqual(['curfew']);
  expect(closed.report!.order!.targets).toStrictEqual(targets);
  expect(planning).toStrictEqual([
    { ...cityRows[0], target: targets.security },
    { ...cityRows[1], target: targets.crime },
    { ...cityRows[2], target: targets.authority },
  ]);
});
