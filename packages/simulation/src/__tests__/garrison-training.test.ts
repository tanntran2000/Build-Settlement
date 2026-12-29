import { expect, it } from 'vitest';
import * as core from '@haven/core';
import { NPC_TEST_KEYS, withNpcs } from '@haven/core/testing/npcs';
import * as weekly from '../garrison-week.js';
import { resolveCrimeWeek } from '../crime-week.js';
import { orderFacts } from '../order-week.js';
import { runTileTrialWeek } from '../tile-trial-week.js';

function town(level = 1, workers = 0, combat = 50) {
  const city = core.createSocietyState();
  for (const tile of city.tiles) if (tile.building) tile.building.workers = 0;
  city.society!.classes.free = 200;
  city.world.settlements[city.world.activeSettlementId!].cohorts[0].count = core.societyPopulation(city.society!);
  const tile = city.tiles.find(t => t.id === 'service-1')!;
  tile.building = { typeId: 'military-barracks', level, workers, enabled: true };
  const skills = { management: 50, technical: 50, negotiation: 50, medical: 50, combat };
  const posts: Record<string, core.PostTeam> = { [tile.id]: { members: [{ id: 'lead', lead: true, skills }], rivals: [], leadTraits: [] } };
  return { city, tile, posts, operating: new Set([tile.id]) };
}
const train = (s: ReturnType<typeof town>) => weekly.runGarrisonWeek(s.city, s.posts, s.operating);
it.each([[1, 50, 8], [1, 70, 5], [2, 50, 12], [2, 70, 7]])('trains level %i at combat %i in %i weeks from empty and full', (level, combat, weeks) => {
  for (const full of [false, true]) {
    const cap = level === 1 ? 4 : 8, s = town(level, full ? cap : 0, combat);
    const people = core.societyPopulation(s.city.society!);
    for (let week = 1; week <= weeks; week++) {
      train(s);
      expect(core.societyPopulation(s.city.society!)).toBe(people);
      if (full) expect(s.tile.building!.workers).toBe(cap);
      if (week < weeks) expect(s.city.society!.garrison[s.tile.id]?.soldiers ?? 0).toBeLessThan(cap);
    }
    expect(s.city.society!.garrison[s.tile.id]).toEqual({ soldiers: cap, recruits: [0, 0, 0, 0] });
    expect(s.tile.building!.workers).toBe(cap);
  }
});
it('has no volunteer without an idle Free resident or a guard', () => {
  const s = town(); s.city.society!.classes.free = 0;
  expect(train(s)).toEqual([]);
  expect(s.tile.building!.workers).toBe(0);
  expect(s.city.society!.garrison).toEqual({});
});
it.each(['no lead', 'helper only', 'unpaid', 'closed'])('pauses without losing progress: %s', why => {
  const s = town(1, 2, 70);
  s.city.society!.garrison[s.tile.id] = { soldiers: 1, recruits: [0, 0, 1, 0] };
  if (why === 'no lead') s.posts = {};
  if (why === 'helper only') s.posts[s.tile.id].members[0].lead = false;
  if (why === 'unpaid') s.operating.clear();
  // Closing is handled by SET_ENABLED; a disabled preview must still never train.
  if (why === 'closed') s.tile.building!.enabled = false;
  expect(train(s)).toEqual([{ tileId: s.tile.id, volunteers: 0, guardsSigned: 0, soldiers: 0, paused: true }]);
  expect(s.city.society!.garrison[s.tile.id]).toEqual({ soldiers: 1, recruits: [0, 0, 1, 0] });
});
it('uses this week combat after a rise or fall, with graduation before volunteers', () => {
  const s = town(1, 4, 69);
  s.city.society!.garrison[s.tile.id] = { soldiers: 3, recruits: [0, 0, 1, 0] };
  train(s); expect(s.city.society!.garrison[s.tile.id]).toEqual({ soldiers: 3, recruits: [0, 0, 0, 1] });
  train(s); expect(s.city.society!.garrison[s.tile.id].soldiers).toBe(4);
  s.city.society!.garrison[s.tile.id] = { soldiers: 3, recruits: [0, 0, 0, 1] };
  s.posts[s.tile.id].members[0].skills.combat = 70;
  expect(train(s)[0].soldiers).toBe(1);
});
it('takes idle Free workers before guards, then signs existing guards without population changes', () => {
  const s = town(1, 2, 70), people = core.societyPopulation(s.city.society!);
  expect(train(s)).toEqual([{ tileId: s.tile.id, volunteers: 2, guardsSigned: 0, soldiers: 0, paused: false }]);
  expect(s.tile.building!.workers).toBe(4);
  expect(train(s)[0]).toMatchObject({ volunteers: 2, guardsSigned: 2 });
  expect(core.societyPopulation(s.city.society!)).toBe(people);
});
it('adds four trained soldiers to the 11 / 15 worker contribution, before the clamp', () => {
  const s = town(1, 4); s.city.society!.garrison[s.tile.id] = { soldiers: 4, recruits: [0, 0, 0, 0] };
  const facts = orderFacts(s.city, s.operating); facts.population = 0;
  expect(core.securityTarget(facts)).toBe(30);
  expect(core.securityTarget({ ...facts, drill: true })).toBe(34);
  expect(core.securityTarget(orderFacts(s.city, new Set()))).toBe(core.securityTarget({ ...orderFacts(s.city, new Set()), trainedSoldiers: 0 }));
});
it.each([[3, 3, 0], [4, 2, 1], [12, 0, 3]])('%i soldiers reduce severe raid deaths to %i with %i saved even unpaid', (soldiers, dead, saved) => {
  const s = town(2, Math.min(8, soldiers));
  s.city.society!.garrison[s.tile.id] = { soldiers: Math.min(8, soldiers), recruits: [0, 0, 0, 0] };
  if (soldiers > 8) {
    s.city.tiles.find(t => t.id === 'service-2')!.building = { typeId: 'military-barracks', level: 1, workers: 4, enabled: true };
    s.city.society!.garrison['service-2'] = { soldiers: 4, recruits: [0, 0, 0, 0] };
  }
  s.city.society!.order.crime = 100;
  const before = core.societyPopulation(s.city.society!), draws = [0, 0.85];
  const event = resolveCrimeWeek(s.city, new Set(), () => draws.shift()!).event!;
  expect(event.soldiersKilled).toBe(dead);
  expect(event.soldiersSaved ?? 0).toBe(saved);
  expect(core.societyPopulation(s.city.society!)).toBe(before - dead);
  expect(draws).toEqual([]);
});
it('loses guards across the whole city before its youngest recruits and soldiers', () => {
  const s = town(2, 4);
  s.city.society!.garrison[s.tile.id] = { soldiers: 3, recruits: [0, 1, 0, 0] };
  s.city.tiles.find(t => t.id === 'service-2')!.building = { typeId: 'military-barracks', level: 1, workers: 2, enabled: true };
  s.city.society!.garrison['service-2'] = { soldiers: 0, recruits: [1, 0, 0, 0] };
  s.city.society!.order.crime = 50;
  const draws = [0, 0.85]; resolveCrimeWeek(s.city, new Set(), () => draws.shift()!);
  expect(s.city.society!.garrison[s.tile.id]).toEqual({ soldiers: 3, recruits: [0, 1, 0, 0] });
  expect(s.city.tiles.find(t => t.id === 'service-2')!.building!.workers).toBe(0);
  expect(s.city.society!.garrison['service-2']).toBeUndefined();
});
it('keeps a paid working NPC Watch House staffed with no workers; pauses exhausted, unpaid and closed', () => {
  const s = town(); s.tile.building!.typeId = 'watch-house';
  expect(core.idleWatchHouse(s.city, s.operating, s.posts)).toBe(false);
  expect(core.idleWatchHouse(s.city, new Set(), s.posts)).toBe(true);
  expect(core.idleWatchHouse(s.city, s.operating, {})).toBe(true);
  s.tile.building!.enabled = false;
  expect(core.idleWatchHouse(s.city, s.operating, s.posts)).toBe(true);
});
it('starts an F1 guard-filled Barracks at End Week and reports the two guards signing up', () => {
  const r = core.createCharacterLifeSession(42, { ...core.DEFAULT_PLAYER_DRAFT, currentName: 'Keeper' });
  if (!r.success) throw Error(r.error.message);
  const s = withNpcs(r.value, NPC_TEST_KEYS.slice(0, 1));
  s.city.tiles.find(t => t.id === 'service-1')!.building = { typeId: 'military-barracks', level: 1, workers: 4, enabled: true };
  s.npcs[0].postTileId = 'service-1'; s.npcs[0].postLead = true; s.npcs[0].character.skills.combat = 70;
  s.city.world.settlements[s.city.world.activeSettlementId!].inventory.gold = 10000000;
  const ctx = core.buildItemWeekContext(s), report = runTileTrialWeek(s.city, ctx);
  expect(report.garrison).toEqual([{ tileId: 'service-1', volunteers: 2, guardsSigned: 2, soldiers: 0, paused: false }]);
  expect(s.city.society!.garrison['service-1']).toEqual({ soldiers: 0, recruits: [2, 0, 0, 0] });
});
