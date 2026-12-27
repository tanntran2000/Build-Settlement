import { expect, it } from 'vitest';
import * as core from '../../index.js';

it('accepts empty wandering state and rejects extra fields', () => {
  const empty = Reflect.get(core, 'emptyWander');
  const valid = Reflect.get(core, 'isWanderState');
  expect(empty).toBeTypeOf('function');
  expect(valid).toBeTypeOf('function');
  const city = core.createSocietyState();
  expect(valid(empty(), { city, npcs: [] })).toBe(true);
  expect(valid({ ...empty(), extra: true }, { city, npcs: [] })).toBe(false);
});
