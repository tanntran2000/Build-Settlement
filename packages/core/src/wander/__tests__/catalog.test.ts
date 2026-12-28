import { expect, it } from 'vitest';
import * as core from '../../index.js';
import json from '../../data/npc-wander.json' with { type: 'json' };
import generator from '../../data/npc-generator.json' with { type: 'json' };
import acquisition from '../../data/npc-acquisition.json' with { type: 'json' };
import ntr from '../../data/npc-ntr.json' with { type: 'json' };

it('validates every wander numeric leaf and reports its data path', () => {
  const validate = Reflect.get(core, 'validateNpcWander');
  expect(validate).toBeTypeOf('function');
  expect(validate(structuredClone(json))).toStrictEqual(json);
  function numbers(value: unknown, path: string[] = []): string[][] {
    if (typeof value === 'number') return [path];
    if (value === null || typeof value !== 'object') return [];
    return Object.entries(value).flatMap(([key, child]) => numbers(child, [...path, key]));
  }
  for (const path of numbers(json)) {
    const broken = structuredClone(json);
    let parent: Record<string, unknown> = broken;
    for (const key of path.slice(0, -1)) parent = parent[key] as Record<string, unknown>;
    parent[path.at(-1)!] = NaN;
    expect(() => validate(broken), path.join('.')).toThrow('npc-wander.json#' + path.join('.'));
  }
});
it('keeps 40 unique family words out of every other name catalog', () => {
  expect(json.families).toHaveLength(40);
  expect(new Set(json.families).size).toBe(40);
  const words = [...Object.values(generator.cultures).flatMap(c => [...c.given, ...c.epithets]),
    ...acquisition.rivalNames.flatMap(name => name.split(' ')), ...ntr.regulars.names];
  expect(json.families.filter(name => words.includes(name))).toStrictEqual([]);
});

const approved = {
  places: {
    market: { percent: 50, giftsPercent: 80, classWeights: { merchants: 3, makers: 3, free: 1, luminaries: 0, bound: 0 } },
    tavern: { percent: 45, giftsPercent: 20, classWeights: { merchants: 1, makers: 3, free: 3, luminaries: 0, bound: 0 } },
    streets: { percent: 30, giftsPercent: 50, classWeights: { merchants: 1, makers: 1, free: 1, luminaries: 1, bound: 1 } },
  },
  emptyBonus: 15, bonusCap: 60, meetCap: 90, emptyStress: -5, knownMax: 3, actionsPerWeek: 2,
  start: { affection: [10, 25], trust: 10 }, consentBase: 10, likeBonus: 2, talk: { affection: 3, trust: 2 }, intimacyAbove: 50,
  suspicion: { talk: 2, gift: 5, date: 8, intimacy: 10, print: 10, quietWeek: -15, warnAt: 60, cardAt: 100 }, leaveAfterWeeks: 6,
  husband: {
    pay: { goldByClass: { free: 15, bound: 15, makers: 20, merchants: 40, luminaries: 40 }, stepPercent: 50, suspicion: 50 },
    threaten: { standing: -3, trust: -10, affection: -5, suspicion: 20 }, backOff: { affection: -10, weeks: 4 },
  },
  persuade: { above: 80, percent: 30, affection: -10, suspicion: 20, waitWeeks: 2 }, rival: { live: 20, core: 15 },
};
function numericLeaves(raw: unknown, path = ''): [string, number][] {
  if (typeof raw === 'number') return [[path, raw]];
  if (!raw || typeof raw !== 'object') return [];
  return Object.entries(raw).flatMap(([key, value]) => numericLeaves(value, path ? path + '.' + key : key));
}
it.each(numericLeaves(approved))('pins approved npc-wander.json number %s = %s', (path, value) => {
  expect(Object.fromEntries(numericLeaves(json))[path]).toBe(value);
});
it('pins every numeric leaf without omissions', () => {
  expect(numericLeaves(json).map(([path]) => path).sort()).toStrictEqual(numericLeaves(approved).map(([path]) => path).sort());
});
