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
