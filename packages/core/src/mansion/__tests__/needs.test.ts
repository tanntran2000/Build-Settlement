import { expect, it } from 'vitest';
import { needsWeek, lustRequirement } from '../needs.js';

const inputs = { week: 9, lustPoints: 0, stressRelief: 0, arousalRelief: 0, comfortShort: false, lightRoles: 0, tavernOperated: false };
const needs = { lust: 0, arousal: 0, graceEndsWeek: 9, trainingSkill: null };

it.each([[0, 1], [9, 1], [30, 4], [39, 4], [90, 10], [100, 10]])('requires %i Lust to yield %i points', (lust, points) => {
  expect(lustRequirement(lust)).toBe(points);
});

it.each([[39, 0], [40, 0], [45, 0], [46, -1], [100, -10]])('uses opening stress %i for penalty %i', (stress, penalty) => {
  expect(needsWeek(needs, stress, inputs).penalty).toStrictEqual({ authority: penalty, security: penalty });
});

it('applies relief but no pressure or penalty on the final grace week', () => {
  const opening = { ...needs, lust: 39, arousal: 1, trainingSkill: 'medical' } as const;
  const openingBytes = JSON.stringify(opening);
  expect(needsWeek(opening, 100, { ...inputs, week: 8, lustPoints: 2, stressRelief: 1, arousalRelief: 2, comfortShort: true })).toStrictEqual({
    needs: { ...opening, arousal: 0 },
    stress: 97,
    penalty: { authority: 0, security: 0 },
    report: { stress: { before: 100, after: 97 }, arousal: { before: 1, after: 0 }, lust: 39, lustRequirement: 4, lustPoints: 2, graceActive: true },
  });
  expect(JSON.stringify(opening)).toBe(openingBytes);
});

it('adds Arousal gain and Lust pressure from the first unprotected week', () => {
  const opening = { ...needs, lust: 39 };
  expect(needsWeek(opening, 20, inputs)).toStrictEqual({
    needs: { ...opening, arousal: 38 },
    stress: 31,
    penalty: { authority: 0, security: 0 },
    report: { stress: { before: 20, after: 31 }, arousal: { before: 0, after: 38 }, lust: 39, lustRequirement: 4, lustPoints: 0, graceActive: false },
  });
});

it('adds 10 stress at capped Arousal and uses capped output once', () => {
  expect(needsWeek({ ...needs, arousal: 80 }, 20, { ...inputs, comfortShort: true }).report).toStrictEqual({
    stress: { before: 20, after: 33 }, arousal: { before: 80, after: 100 },
    lust: 0, lustRequirement: 1, lustPoints: 0, graceActive: false,
  });
  expect(needsWeek({ ...needs, arousal: 80 }, 99, inputs).stress).toBe(100);
});

it('combines independent Light, points and direct relief, flooring stress at zero', () => {
  const relief = { ...inputs, lustPoints: 3, stressRelief: 1, arousalRelief: 35, lightRoles: 2, tavernOperated: true };
  expect(needsWeek(needs, 20, relief).stress).toBe(13);
  expect(needsWeek(needs, 3, relief).stress).toBe(0);
});
