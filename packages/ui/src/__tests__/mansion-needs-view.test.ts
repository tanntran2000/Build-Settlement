import { expect, it } from 'vitest';
import { createCharacterLifeSession, DEFAULT_PLAYER_DRAFT } from '@haven/core';
import { executeCharacterLifeCommand } from '@haven/simulation';
import { reportLetters } from '../report-letters.js';

it('reserves Needs and Mansion when four Steward rows are already competing', () => {
  const built = createCharacterLifeSession(42, { ...DEFAULT_PLAYER_DRAFT, currentName: 'Clerk' });
  if (!built.success) throw Error(built.error.message);
  const ended = executeCharacterLifeCommand(built.value, { type: 'END_WEEK', expectedRevision: 0, expectedWeek: 1 });
  if (!ended.success || !ended.report) throw Error('The Steward needs a weekly report.');
  const report = {
    ...ended.report,
    before: { ...ended.report.before, gold: 10_000 },
    after: { ...ended.report.after, gold: 9_000 },
    upkeepPaidMilli: 500,
    unpaidUpkeepMilli: 1000,
  };
  expect(reportLetters(report).find(letter => letter.id === 'steward')!.rows).toStrictEqual([
    { label: 'Gold', value: '10 → 9', tone: 'loss' },
    { label: 'Household upkeep', value: '3 Gold paid', tone: 'loss' },
    { label: 'Mansion', value: 'Comfort 0 / 0 · Upkeep 2 Gold paid · Authority +0', tone: 'muted' },
    { label: 'Needs', value: 'Stress 20 → 19 · Arousal 0 → 0 · Lust 0 · Points 0 / 1 · Grace active', tone: 'gain' },
  ]);
  const { mansion, ...cityOnly } = report;
  expect(mansion?.graceActive).toBe(true);
  expect(reportLetters(cityOnly).find(letter => letter.id === 'steward')!.rows).toStrictEqual([
    { label: 'Gold', value: '10 → 9', tone: 'loss' },
    { label: 'Upkeep paid', value: '−0.5', tone: 'loss' },
    { label: 'Unpaid upkeep', value: '1', tone: 'loss' },
    { label: 'Household upkeep', value: '3 Gold paid', tone: 'loss' },
  ]);
});
