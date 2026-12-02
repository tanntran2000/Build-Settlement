import { expect, it } from 'vitest';
import { MANSION_ROOM_TYPES } from '@haven/core';
// Load the repository's CLI at runtime without pulling it into the simulation build root.
const calibrationScript = '../../../../scripts/mansion-calibration.ts';
const { scoreMansionCalibration } = await import(calibrationScript) as {
  scoreMansionCalibration: (rows: ReturnType<typeof routedRows>) => {
    misses: string[];
    summary: { seed: number; difficulty: string; style: string; firstUnpaid: number | null; firstZero: number | null }[];
  };
};

function routedRows() {
  return [2026, 2027, 2028].flatMap(seed => (['normal', 'easy'] as const).flatMap(difficulty =>
    (['good', 'average', 'bad'] as const).flatMap(style => Array.from({ length: 40 }, (_, index) => {
      const week = index + 1;
      const good = style === 'good', bad = style === 'bad';
      return {
        seed, difficulty, style, week, end: 5_000, failure: null, fallen: false,
        netPer100: good ? (difficulty === 'normal' ? 5_000 : 10_000) : (difficulty === 'normal' ? 0 : 3_000),
        grossPer100: 25_000, scheduledUpkeepUnfunded: bad && week === (difficulty === 'normal' ? 9 : 19) ? 10 : 0,
        homeUpkeepUnfunded: 0,
        mansion: {
          roomTypes: bad ? ['master-suite', 'throne-room'] : [...MANSION_ROOM_TYPES],
          residents: bad ? 0 : 1,
          report: { comfortSupply: 1, comfortNeed: 1, stress: { before: 20, after: bad && week >= 14 ? 40 : 20 } },
          roles: { fucktoy: good && week >= 8 && week < 20 ? 1 : 0, concubine: good && week >= 20 ? 1 : 0, wife: 0 },
        },
      };
    }))));
}

it('requires the Good role deadlines and each weekly stress close', () => {
  const rows = routedRows();
  expect(scoreMansionCalibration(rows).misses).toStrictEqual([]);
  const good = rows.filter(row => row.seed === 2026 && row.difficulty === 'normal' && row.style === 'good');
  good[7].mansion.roles.fucktoy = 0;
  good[19].mansion.roles.concubine = 0;
  good[39].mansion.report.stress.after = 40;
  expect(scoreMansionCalibration(rows).misses).toStrictEqual([
    '2026/normal/good: fucktoy-deadline', '2026/normal/good: concubine-deadline', '2026/normal/good: good-stress',
  ]);
});

it('reports exact Bad failure diagnostics while preserving first-unpaid and literal zero separately', () => {
  const rows = routedRows();
  const bad = rows.filter(row => row.seed === 2028 && row.difficulty === 'easy' && row.style === 'bad');
  bad[6].mansion.roles.wife = 1;
  bad[10].mansion.report.stress.after = 40;
  expect(scoreMansionCalibration(rows).misses).toStrictEqual([
    '2028/easy/bad: bad-intimate-roles', '2028/easy/bad: bad-stress',
  ]);
  const cell = scoreMansionCalibration(rows).summary.find(row => row.seed === 2028 && row.difficulty === 'easy' && row.style === 'bad')!;
  expect([cell.firstUnpaid, cell.firstZero]).toStrictEqual([19, null]);
});

it.each([
  { difficulty: 'normal', milli: 1999, misses: ['2026/normal/good: net-gold'], kind: 'refusal control' },
  { difficulty: 'normal', milli: 2000, misses: [], kind: 'new lower boundary' },
  { difficulty: 'normal', milli: 20000, misses: [], kind: 'no upper ceiling' },
  { difficulty: 'easy', milli: 5999, misses: ['2026/easy/good: net-gold'], kind: 'refusal control' },
  { difficulty: 'easy', milli: 6000, misses: [], kind: 'new lower boundary' },
  { difficulty: 'easy', milli: 20000, misses: [], kind: 'no upper ceiling' },
])('scores correction19 boundaries: $difficulty $milli ($kind)', ({ difficulty, milli, misses }) => {
  const rows = routedRows();
  for (const row of rows) if (row.seed === 2026 && row.difficulty === difficulty && row.style === 'good') row.netPer100 = milli;
  expect(scoreMansionCalibration(rows).misses).toStrictEqual(misses);
});
