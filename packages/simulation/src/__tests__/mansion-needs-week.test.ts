import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { buildItemWeekContext, stressPenalty, type CharacterLifeSessionState } from '@haven/core';
import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '@haven/persistence';
import { resolveOrderWeek } from '../order-week.js';
import { executeWorldNpcCityCommand } from '../world-npc.js';
import { populate, stock, succeeded, town } from './acquisition-fixture.js';

const end = (s: CharacterLifeSessionState) => succeeded(s, 'END_WEEK', { expectedWeek: s.city.world.week });

it('closes the last grace week with relief and the first unprotected week with pressure', () => {
  const s = town();
  s.player.needs.graceEndsWeek = 2;
  const early = end(s);
  expect(early.report!.mansion).toStrictEqual({
    comfortSupply: 0, comfortNeed: 0, upkeepMilli: 2000, upkeepPaid: true, authority: 0,
    stress: { before: 20, after: 19 }, arousal: { before: 0, after: 0 },
    lust: 0, lustRequirement: 1, lustPoints: 0, graceActive: true, training: [],
  });
  const later = end(succeeded(early.next, 'NEXT_WEEK').next);
  expect(later.report!.mansion).toStrictEqual({
    comfortSupply: 0, comfortNeed: 0, upkeepMilli: 2000, upkeepPaid: true, authority: 0,
    stress: { before: 19, after: 23 }, arousal: { before: 0, after: 35 },
    lust: 0, lustRequirement: 1, lustPoints: 0, graceActive: false, training: [],
  });
  expect(later.next.player.character.emotions.stress).toBe(23);
  expect(later.next.player.needs).toStrictEqual({ lust: 0, arousal: 35, graceEndsWeek: 2, trainingSkill: null });
});

it('retains the grace boundary from the real v14 upgrade on a v15 round trip', () => {
  const v14 = readFileSync(new URL('../../../persistence/src/__tests__/fixtures/society-v14/life-5-weeks.json', import.meta.url), 'utf8');
  const upgraded = deserializeCharacterLifeSave(v14);
  if (!upgraded.success) throw Error(upgraded.error.message);
  expect(upgraded.state.player.needs).toStrictEqual({ lust: 0, arousal: 0, graceEndsWeek: 14, trainingSkill: null });
  const v15 = serializeCharacterLifeSave(upgraded.state);
  if (!v15.success) throw Error(v15.error.message);
  const reloaded = deserializeCharacterLifeSave(v15.text);
  if (!reloaded.success) throw Error(reloaded.error.message);
  expect(end(reloaded.state)).toStrictEqual(end(upgraded.state));
  expect(end(reloaded.state).report!.mansion?.graceActive).toBe(true);
});

it('preserves Order, crime draws and Gold bytes at zero penalty and threads opening stress into the targets', () => {
  const s = town();
  s.player.needs.graceEndsWeek = 1;
  const cityOnly = executeWorldNpcCityCommand({ city: s.city, npcs: s.npcs, outside: s.outside, bonds: Reflect.get(s, 'bonds') },
    { type: 'END_WEEK', expectedWeek: 1, expectedRevision: s.city.revision }, buildItemWeekContext(s));
  if (!cityOnly.success) throw Error(cityOnly.error.message);
  for (const stress of [39, 40]) {
    s.player.character.emotions.stress = stress;
    const safe = end(s);
    expect(JSON.stringify(safe.report!.order)).toBe(JSON.stringify(cityOnly.report!.order));
    expect(JSON.stringify(safe.report!.crimeEvent)).toBe(JSON.stringify(cityOnly.report!.crimeEvent));
    expect(JSON.stringify(safe.report!.after)).toBe(JSON.stringify(cityOnly.report!.after));
  }
  expect(cityOnly.report!.mansion).toBeUndefined();
  s.player.character.emotions.stress = 100;
  const pressure = end(s);
  expect(pressure.report!.order!.targets.security).toBe(0);
  expect(pressure.report!.order!.targets.authority).toBe(cityOnly.report!.order!.targets.authority - 10);
  expect(pressure.next.city.society!.order).toStrictEqual({ security: 25, crime: 5, authority: 47 });
  expect(pressure.report!.order!.after).toStrictEqual({ security: 25, crime: 5, authority: 47 });
});

function steadyOrder() {
  const s = town();
  const society = s.city.society!;
  Object.assign(society, {
    wallRing: 2, corruption: 50, desperation: 0, standing: 50, tension: 0,
    order: { security: 15, crime: 3, authority: 39 },
  });
  for (const group of ['free', 'makers', 'luminaries', 'merchants'] as const) society.satisfaction[group] = 80;
  s.player.needs.graceEndsWeek = 1;
  return s;
}

function closeOrder(s: CharacterLifeSessionState, penalty: number) {
  return resolveOrderWeek(s.city, new Set(), {
    before: { ...s.city.society!.order }, taxModifierBps: 0, taxDeltaMilli: 0,
    arrivalsBudgetBefore: 0, arrivalsBudgetAfter: 0,
  }, undefined, undefined, undefined, penalty);
}

it.each([
  [39, 0, { security: 15, crime: 3, authority: 39 }, { security: 15, crime: 3, authority: 39 }],
  [40, 0, { security: 15, crime: 3, authority: 39 }, { security: 15, crime: 3, authority: 39 }],
  [46, 1, { security: 14, crime: 3, authority: 38 }, { security: 14, crime: 3, authority: 38 }],
  [100, 10, { security: 5, crime: 5, authority: 27 }, { security: 10, crime: 5, authority: 36 }],
] as const)('moves toward targets offset by %i stress and keeps the normal drift steps', (stress, penalty, targets, after) => {
  const s = steadyOrder();
  const actualPenalty = stressPenalty(s.player.needs, stress, 1);
  expect(actualPenalty).toBe(penalty);
  const closed = closeOrder(s, actualPenalty);
  expect(closed.targets).toStrictEqual(targets);
  expect(closed.after).toStrictEqual(after);
});

it('settles at the offset targets under sustained stress and recovers by ordinary drift', () => {
  const s = steadyOrder();
  const high = stressPenalty(s.player.needs, 100, 1);
  for (let week = 1; week <= 60; week++) closeOrder(s, high);
  // Authority's unadjusted target is 35 when drifted Security is 5 and Crime is 8.
  expect(s.city.society!.order).toStrictEqual({ security: 5, crime: 8, authority: 25 });

  const recovered = stressPenalty(s.player.needs, 39, 61);
  const firstRecovery = closeOrder(s, recovered);
  expect(firstRecovery.targets).toStrictEqual({ security: 15, crime: 5, authority: 37 });
  expect(firstRecovery.after).toStrictEqual({ security: 10, crime: 5, authority: 28 });
  for (let week = 62; week <= 70; week++) closeOrder(s, recovered);
  expect(s.city.society!.order).toStrictEqual({ security: 15, crime: 3, authority: 39 });
});

it.each([[true, 2, 18], [true, 1, 19], [false, 2, 19]])('counts Tavern relief only when enabled %s and fully staffed (%i)', (enabled, workers, after) => {
  const s = town();
  const planned = succeeded(s, 'BUILD', { tileId: 'service-1', typeId: 'tavern' }).next;
  const staffed = succeeded(planned, 'SET_WORKERS', { tileId: 'service-1', workers }).next;
  const ready = enabled ? staffed : succeeded(staffed, 'SET_ENABLED', { tileId: 'service-1', enabled }).next;
  expect(end(ready).report!.mansion?.stress).toStrictEqual({ before: 20, after });
});

function staffedTavern(s: CharacterLifeSessionState, tileId = 'service-1') {
  const built = succeeded(s, 'BUILD', { tileId, typeId: 'tavern' }).next;
  return succeeded(built, 'SET_WORKERS', { tileId, workers: 2 }).next;
}

it('F4 denies Tavern relief when full staffing has no funded upkeep', () => {
  const s = town();
  Object.assign(stock(s), { wood: 100_000, iron: 10_000 });
  const hospital = succeeded(s, 'BUILD', { tileId: 'service-1', typeId: 'hospital' }).next;
  const upgraded = succeeded(hospital, 'UPGRADE', { tileId: 'service-1' }).next;
  const ready = staffedTavern(upgraded, 'service-2');
  stock(ready).gold = 0;
  const { society, world } = ready.city;
  const { cohorts } = world.settlements[world.activeSettlementId!];
  const graduates = { common: 0, elite: 0 };
  Object.assign(society!.classes, { free: 20, makers: { ...graduates }, luminaries: { ...graduates }, merchants: { ...graduates } });
  cohorts.find(cohort => cohort.id === 'weekly_middle')!.count = 20;
  society!.order.authority = 0;
  for (const id of ['field-1', 'plain-1']) ready.city.tiles.find(tile => tile.id === id)!.building!.workers = 0;
  expect(ready.city.tiles.find(tile => tile.id === 'service-2')!.building)
    .toStrictEqual({ typeId: 'tavern', enabled: true, level: 1, workers: 2 });

  const result = end(ready);
  expect(result.report!.activities.filter(activity => activity.startsWith('service-2:')))
    .toStrictEqual(['service-2: Tavern idle; upkeep unfunded.']);
  expect(result.report!.mansion).toStrictEqual({
    comfortSupply: 0, comfortNeed: 0, upkeepMilli: 2000, upkeepPaid: false, authority: 0,
    stress: { before: 20, after: 20 }, arousal: { before: 0, after: 0 },
    lust: 0, lustRequirement: 1, lustPoints: 0, graceActive: true, training: [],
  });
});

it.each([[79,11], [80,10]] as const)('F4 combines funded Tavern relief with the active Concubine affection boundary %i', (affection, stressAfter) => {
  const s = staffedTavern(town());
  populate(s, ['estate-1']);
  s.npcs[0].household.role = 'concubine';
  s.npcs[0].character.relationshipToPlayer.affection = affection;
  const result = end(s);
  expect(result.next.npcs[0].character.relationshipToPlayer.affection).toBe(affection);
  expect(result.report!.mansion).toStrictEqual({
    comfortSupply: 0, comfortNeed: 1, upkeepMilli: 9000, upkeepPaid: true, authority: 1,
    stress: { before: 20, after: stressAfter }, arousal: { before: 0, after: 0 },
    lust: 0, lustRequirement: 1, lustPoints: 2, graceActive: true, training: [],
  });
});

it('F4 derives all qualifying intimate roles from the closing roster after a pending departure', () => {
  const s = staffedTavern(town());
  const roles = ['concubine', 'concubine', 'wife', 'concubine'] as const;
  populate(s, roles.map(() => 'estate-1'));
  s.player.character.emotions.stress = 60;
  for (const [i, role] of roles.entries()) {
    s.npcs[i].household.role = role;
    s.npcs[i].character.relationshipToPlayer.affection = 80;
  }
  const pending = s.npcs[3];
  pending.household.notice = 'renewal';
  const encoded = serializeCharacterLifeSave(s);
  if (!encoded.success) throw Error(encoded.error.message);
  const loaded = deserializeCharacterLifeSave(encoded.text);
  if (!loaded.success) throw Error(loaded.error.message);
  expect(loaded.state.npcs[3].household.contract!.weeksLeft).toBe(20);
  const result = end(loaded.state);
  expect(result.next.npcs.map(npc => ({ id: npc.character.id, role: npc.household.role }))).toStrictEqual(
    s.npcs.slice(0, 3).map(npc => ({ id: npc.character.id, role: npc.household.role })),
  );
  expect(result.report!.household!.left).toStrictEqual([pending.character.name]);
  expect(result.report!.mansion).toStrictEqual({
    comfortSupply: 0, comfortNeed: 4, upkeepMilli: 9000, upkeepPaid: true, authority: 2,
    stress: { before: 60, after: 37 }, arousal: { before: 0, after: 0 },
    lust: 0, lustRequirement: 1, lustPoints: 7, graceActive: true, training: [],
  });
});

it('F4 uses stressed closing Security when crossing the safe Money threshold', () => {
  const s = town(40);
  s.city.society!.order.security = 10;
  s.player.needs.graceEndsWeek = 1;
  s.player.purse.moneyMilli = 17_500;
  s.player.character.emotions.stress = 40;
  const safe = end(s);
  s.player.character.emotions.stress = 100;
  const unsafe = end(s);
  expect(safe.report!.order!.targets).toStrictEqual({ security: 10, crime: 5, authority: 37 });
  expect(unsafe.report!.order!.targets).toStrictEqual({ security: 0, crime: 8, authority: 25 });
  const purse = { levyPercent: 0, levyDueMilli: 0, levyPaidMilli: 0, donationsMilli: 0, donationGoldMilli: 0, moneyAfterMilli: 17_500 };
  expect(safe.report!.purse).toStrictEqual(purse);
  expect(unsafe.report!.purse).toStrictEqual({ ...purse, robbery: { outcome: 'pending', excessMilli: 1250 } });
  expect(unsafe.next.player.purse.robbery).toStrictEqual({ id: 'home-robbery-w1', week: 1, excessMilli: 1250 });
});
