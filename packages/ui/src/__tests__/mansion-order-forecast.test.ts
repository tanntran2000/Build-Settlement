import { expect, it } from 'vitest';
import { createCharacterLifeSession, DEFAULT_PLAYER_DRAFT } from '@haven/core';
import { executeCharacterLifeCommand } from '@haven/simulation';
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
