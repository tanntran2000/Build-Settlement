import { expect, it } from 'vitest';
import * as core from '../../index.js';
function barracks() {
  const city = core.createSocietyState();
  city.society!.wallRing = 2;
  city.society!.classes.free = 200;
  city.world.settlements[city.world.activeSettlementId!].cohorts[0].count = core.societyPopulation(city.society!);
  city.tiles.find(t => t.id === 'service-1')!.building = { typeId: 'military-barracks', level: 2, workers: 8, enabled: true };
  return city;
}
const feature = (name: string) => {
  const fn = Reflect.get(core, name);
  expect(fn, name).toBeTypeOf('function');
  return fn;
};
it('preserves labels while guards leave, then removes newest recruits before soldiers', () => {
  const trim = feature('trimGarrison'), city = barracks(), society = city.society!;
  Reflect.set(society, 'garrison', { 'service-1': { soldiers: 3, recruits: [1, 1, 1, 0] } });
  trim(society, 'service-1', 7);
  expect(Reflect.get(society, 'garrison')['service-1']).toEqual({ soldiers: 3, recruits: [1, 1, 1, 0] });
  trim(society, 'service-1', 5);
  expect(Reflect.get(society, 'garrison')['service-1']).toEqual({ soldiers: 3, recruits: [0, 1, 1, 0] });
  trim(society, 'service-1', 3);
  expect(Reflect.get(society, 'garrison')['service-1']).toEqual({ soldiers: 3, recruits: [0, 0, 0, 0] });
  trim(society, 'service-1', 0);
  expect(Reflect.get(society, 'garrison')).toEqual({});
});
it.each([
  ['another building', { 'field-1': { soldiers: 1, recruits: [0, 0, 0, 0] } }],
  ['empty entry', { 'service-1': { soldiers: 0, recruits: [0, 0, 0, 0] } }],
  ['short buckets', { 'service-1': { soldiers: 1, recruits: [0, 0, 0] } }],
  ['long buckets', { 'service-1': { soldiers: 1, recruits: [0, 0, 0, 0, 0] } }],
  ['negative', { 'service-1': { soldiers: -1, recruits: [0, 0, 0, 0] } }],
  ['fractional', { 'service-1': { soldiers: 1.5, recruits: [0, 0, 0, 0] } }],
  ['over workers', { 'service-1': { soldiers: 8, recruits: [1, 0, 0, 0] } }],
])('rejects %s without repairing it', (_name, raw) => {
  const valid = feature('isGarrison'), city = barracks(), before = JSON.stringify(raw);
  expect(valid(raw, city)).toBe(false);
  expect(JSON.stringify(raw)).toBe(before);
});
it('checks garrison against enabled Barracks and the city validator', () => {
  const valid = feature('isGarrison'), city = barracks(), raw = { 'service-1': { soldiers: 3, recruits: [1, 1, 1, 0] } };
  expect(valid(raw, city)).toBe(true);
  Reflect.set(city.society!, 'garrison', raw);
  expect(core.isTileTrialState(city)).toBe(true);
  city.tiles.find(t => t.id === 'service-1')!.building!.enabled = false;
  expect(valid(raw, city)).toBe(false);
});
