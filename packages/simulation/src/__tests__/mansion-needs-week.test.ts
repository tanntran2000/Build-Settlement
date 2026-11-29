import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { buildItemWeekContext, type CharacterLifeSessionState } from '@haven/core';
import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '@haven/persistence';
import { executeWorldNpcCityCommand } from '../world-npc.js';
import { succeeded, town } from './acquisition-fixture.js';

const end = (s: CharacterLifeSessionState) => succeeded(s, 'END_WEEK', { expectedWeek: s.city.world.week });

it('closes the last grace week with relief and the first unprotected week with pressure', () => {
  const s = town();
  s.player.needs.graceEndsWeek = 2;
  const early = end(s);
  expect(early.report!.mansion).toStrictEqual({
    comfortSupply: 0, comfortNeed: 0, upkeepMilli: 2000, upkeepPaid: true, authority: 0,
    stress: { before: 20, after: 19 }, arousal: { before: 0, after: 0 },
    lust: 0, lustRequirement: 1, lustPoints: 0, graceActive: true,
  });
  const later = end(succeeded(early.next, 'NEXT_WEEK').next);
  expect(later.report!.mansion).toStrictEqual({
    comfortSupply: 0, comfortNeed: 0, upkeepMilli: 2000, upkeepPaid: true, authority: 0,
    stress: { before: 19, after: 23 }, arousal: { before: 0, after: 35 },
    lust: 0, lustRequirement: 1, lustPoints: 0, graceActive: false,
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

it('threads the opening penalty to Order while the city-only path and zero penalty agree', () => {
  const s = town();
  s.player.needs.graceEndsWeek = 1;
  s.player.character.emotions.stress = 39;
  const safe = end(s);
  const cityOnly = executeWorldNpcCityCommand({ city: s.city, npcs: s.npcs, outside: s.outside },
    { type: 'END_WEEK', expectedWeek: 1, expectedRevision: s.city.revision }, buildItemWeekContext(s));
  if (!cityOnly.success) throw Error(cityOnly.error.message);
  expect(safe.report!.order).toStrictEqual(cityOnly.report!.order);
  expect(safe.report!.crimeEvent).toStrictEqual(cityOnly.report!.crimeEvent);
  expect(safe.report!.after).toStrictEqual(cityOnly.report!.after);
  expect(cityOnly.report!.mansion).toBeUndefined();
  s.player.character.emotions.stress = 100;
  const pressure = end(s);
  expect(pressure.next.city.society!.order).toStrictEqual({ security: 15, crime: 5, authority: 37 });
  expect(pressure.report!.order!.after).toStrictEqual({ security: 15, crime: 5, authority: 37 });
});

it.each([[true, 2, 18], [true, 1, 19], [false, 2, 19]])('counts Tavern relief only when enabled %s and fully staffed (%i)', (enabled, workers, after) => {
  const s = town();
  const planned = succeeded(s, 'BUILD', { tileId: 'service-1', typeId: 'tavern' }).next;
  const staffed = succeeded(planned, 'SET_WORKERS', { tileId: 'service-1', workers }).next;
  const ready = enabled ? staffed : succeeded(staffed, 'SET_ENABLED', { tileId: 'service-1', enabled }).next;
  expect(end(ready).report!.mansion?.stress).toStrictEqual({ before: 20, after });
});
