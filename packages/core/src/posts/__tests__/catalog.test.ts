import { expect, it } from 'vitest';
import * as core from '../../index.js';
import { NPC_MANAGER_BUILDING_TYPES } from '../../world/npc-content.js';
const catalog = () => {
  const data = Reflect.get(core, 'NPC_POSTS');
  expect(data, 'F1 catalog is shipped').toBeDefined();
  return structuredClone(data);
};
it('pins all sixteen work skills and the supported place counts', () => {
  const data = catalog(), places = Reflect.get(core, 'postPlaces');
  expect(Object.keys(data.skills).sort()).toEqual([...NPC_MANAGER_BUILDING_TYPES].sort());
  expect(data.skills.processor).toBe('management');
  expect(data.skills.smithy).toBe('technical');
  expect(data).toMatchObject({ marker: 'TRIAL', places: { byLevel: [2, 3, 3], 'watch-house': 1 }, helperDivisor: 2, friendMin: 60, rivalMin: 60 });
  expect(places).toBeTypeOf('function');
  expect([1, 2, 3].map(level => places('mine', level))).toEqual([2, 3, 3]);
  expect([1, 2].map(level => places('watch-house', level))).toEqual([1, 1]);
  expect(places('mansion', 1)).toBe(0);
});
it.each([
  'helperDivisor',
  'friendMin',
  'rivalMin',
  'training.weeks',
  'training.volunteers',
  'training.goodCombat',
  'training.goodWeeks',
  'training.goodVolunteers',
  'training.soldierSecurity',
  'training.soldiersPerLifeSaved'
])('rejects malformed %s with its data path', key => {
  const data = catalog(), validate = Reflect.get(core, 'validateNpcPosts');
  expect(validate).toBeTypeOf('function');
  const [parent, field] = key.split('.');
  if (field)
    Reflect.set(Reflect.get(data, parent), field, -1);
  else
    Reflect.set(data, parent, -1);
  expect(() => validate(data)).toThrow(new RegExp('npc-posts.json#' + key.replace('.', '\\.')));
});
it('rejects a missing skill, mismatched bond threshold and impossible training threshold', () => {
  const data = catalog(), validate = Reflect.get(core, 'validateNpcPosts');
  delete data.skills.processor;
  expect(() => validate(data)).toThrow(/npc-posts.json#skills/);
  const threshold = catalog();
  threshold.friendMin = 59;
  expect(() => validate(threshold)).toThrow(/npc-posts.json#friendMin/);
  const training = catalog();
  training.training.goodWeeks = 5;
  expect(() => validate(training)).toThrow(/npc-posts.json#training.goodWeeks/);
});
