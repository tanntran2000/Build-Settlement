import { expect, it } from 'vitest';
import * as core from '@haven/core';
import { runBondStep } from '../npc-bonds-week.js';
import { runBodyStep } from '../npc-body-week.js';
import { runNtrStep, runStray } from '../npc-ntr-week.js';
import { completeConsentAction } from '../npc-interaction-command.js';
import { denied, fixture, gag, item, npc, ok, reload, tavern, wear, type S } from './lipstick-fixture.js';

const tally = () => ({ cityGain: 0, harassed: new Map<string, core.SexPart>(), encounters: new Set<string>() });
function closed(s: S) { s.city.world.week++; s.city.phase = 'report'; return { week: s.city.world.week, seed: s.city.world.worldMetadata.worldSeed }; }
it.each(core.LIPSTICK_COLOURS)('L2.1 applies and consumes %s with its own duration, without an action point', colour => {
  const s = fixture(), id = item(s, colour + '-lipstick'), before = JSON.stringify(s);
  const next = ok(s, 'APPLY_LIPSTICK', { npcId: npc(s).character.id, itemId: id }).next;
  expect(npc(next).condition.lipstick).toStrictEqual({ colour, untilWeek: s.city.world.week + (colour === 'strawberry' ? 1 : 3) });
  expect(next.city.society!.items.consumables).toStrictEqual([]); expect(core.actionPointsLeft(next)).toBe(5); expect(JSON.stringify(s)).toBe(before);
});
it('L2.1 replacing a colour restarts its duration', () => {
  const s = wear(fixture(), 'strawberry'), id = item(s, 'cherry-lipstick'); npc(s).condition.lipstick!.untilWeek = s.city.world.week;
  expect(npc(ok(s, 'APPLY_LIPSTICK', { npcId: npc(s).character.id, itemId: id }).next).condition.lipstick).toStrictEqual({ colour: 'cherry', untilWeek: s.city.world.week + 3 });
});
it.each(core.LIPSTICK_COLOURS)('L2.1 Drug Store sells %s independently of its shelf', colour => {
  const s = fixture(), tileId = 'slum-1'; s.city.tiles.find(t => t.id === tileId)!.building = { typeId: 'drug-store', level: 1, workers: core.buildingWorkerCap('drug-store', 1), enabled: true };
  const next = ok(s, 'BUY_DRUG', { tileId, defId: colour + '-lipstick' }).next;
  expect(next.player.purse.moneyMilli).toBe(100_000 - (['grape', 'blackberry'].includes(colour) ? 15_000 : 5_000));
  expect(next.city.society!.items.drugShelf).toStrictEqual(s.city.society!.items.drugShelf);
  expect(next.city.society!.items.consumables.at(-1)?.defId).toBe(colour + '-lipstick');
});
it('L2.1 gag, missing item, unknown NPC, pending refusal and stale revision are atomic', () => {
  const s = fixture(), id = item(s, 'cherry-lipstick'), fields = { npcId: npc(s).character.id, itemId: id };
  denied(gag(s), 'APPLY_LIPSTICK', fields, 'GAGGED'); delete s.city.society!.items.equipped[npc(s).character.id];
  denied(s, 'APPLY_LIPSTICK', { ...fields, itemId: -1 }, 'ITEM_UNKNOWN');
  denied(s, 'APPLY_LIPSTICK', { ...fields, npcId: 'missing' }, 'UNKNOWN_NPC');
  denied(s, 'APPLY_LIPSTICK', { ...fields, expectedRevision: -1 }, 'STALE_COMMAND');
  s.player.actions.entries = [{ seq: 0, action: 'date', npcId: fields.npcId, outcome: 'refused' }];
  s.player.actions.pending = { seq: 0, npcId: fields.npcId, action: 'date', part: null };
  denied(s, 'APPLY_LIPSTICK', fields, 'REFUSAL_OPEN');
});
it('L2.1 Cherry adds 5 Date points, no Intimacy points, and 5 harassment points under the 60 cap', () => {
  const s = fixture(), n = npc(s); n.character.relationshipToPlayer.affection = 20;
  const date = core.consentChance(s, n, 'date').percent, intimacy = core.consentChance(s, n, 'intimacy').percent, harass = core.harassmentPercent(s, n);
  wear(s, 'cherry'); expect(core.consentChance(s, n, 'date').percent).toBe(date + 5); expect(core.consentChance(s, n, 'intimacy').percent).toBe(intimacy);
  expect(core.harassmentPercent(s, n)).toBe(harass + 5); gag(s); expect(core.consentChance(s, n, 'date').percent).toBe(date);
  delete s.city.society!.items.equipped[n.character.id]; s.city.society!.corruption = 100; n.life.mind = 80; n.condition.basics = { rags: false, bra: false, panties: false };
  expect(core.harassmentPercent(s, n)).toBe(55);
  // The shipped maximum is 55; exercise the pure helper's 60 cap with an over-range input.
  s.city.society!.corruption = 200;
  expect(core.harassmentPercent(s, n)).toBe(60);
});
it.each(['talk', 'gift'] as const)('L2.1 Strawberry adds exactly 1 affection to %s', action => {
  const gain = (colour: boolean) => { const s = fixture(); if (colour) wear(s, 'strawberry'); const id = item(s, 'common-ring');
    const n = npc(ok(s, 'NPC_ACTION', { npcId: npc(s).character.id, action, ...(action === 'gift' ? { itemId: id } : {}) }).next); return n.character.relationshipToPlayer.affection - 50; };
  expect(gain(true) - gain(false)).toBe(1);
});
it('L2.1 Blackberry reduces Date affection by 1 with a zero floor and leaves Talk at zero', () => {
  const gain = (colour: boolean) => { const s = tavern(); if (colour) wear(s, 'blackberry'); const before = npc(s).character.relationshipToPlayer.affection;
    completeConsentAction(s, npc(s), 'date', null, 0); return npc(s).character.relationshipToPlayer.affection - before; };
  expect(gain(true)).toBe(gain(false) - 1);
  const s = wear(fixture(), 'blackberry'); expect(npc(ok(s, 'NPC_ACTION', { npcId: npc(s).character.id, action: 'talk' }).next).character.relationshipToPlayer.affection).toBe(50);
});
it.each([['peach', 50, -2, 0, 0], ['grape', 39, 2, 1, 0], ['grape', 40, 0, 1, 0], ['blackberry', 50, 0, 0, 1]] as const)(
  'L2.1 %s at Mind %i has exact weekly deltas, also in its last week', (colour, mind, stress, lust, obedience) => {
    const run = (worn: boolean, gagged = false) => { const s = fixture(); npc(s).life.mind = mind; npc(s).life.lust = 60; if (worn) { wear(s, colour); npc(s).condition.lipstick!.untilWeek = s.city.world.week; } if (gagged) gag(s);
      const input = closed(s); runBodyStep(s, input, tally()); return npc(s); };
    const base = run(false), withColour = run(true);
    expect(withColour.life.stress - base.life.stress).toBe(stress); expect(withColour.life.lust - base.life.lust).toBe(colour === 'grape' ? 2 : lust);
    expect(withColour.household.obedience - base.household.obedience).toBe(obedience); expect(withColour.condition.lipstick).toBeNull();
    const stopped = run(true, true), gagBase = run(false, true); expect([stopped.life.stress, stopped.life.lust, stopped.household.obedience]).toStrictEqual([gagBase.life.stress, gagBase.life.lust, gagBase.household.obedience]);
  });
it('L2.1 Strawberry expires after exactly two closed weeks through real End Week', () => {
  let s = wear(fixture(), 'strawberry'); s = ok(s, 'END_WEEK', { expectedWeek: s.city.world.week }).next;
  expect(npc(s).condition.lipstick?.untilWeek).toBe(3); s = ok(s, 'NEXT_WEEK').next;
  if (s.player.purse.robbery) s = ok(s, 'ANSWER_ROBBERY', { option: 'let-go' }).next;
  s = ok(s, 'END_WEEK', { expectedWeek: s.city.world.week }).next; expect(npc(s).condition.lipstick).toBeNull();
});
it.each([1, 2])('L2.1 Lychee on %i partner(s) adds 1 to every bond without doubling', count => {
  const run = (colours: boolean) => { const s = fixture(3); s.bonds = [{ a: npc(s).character.id, b: npc(s, 1).character.id, closeness: 30, rivalry: 0, lovers: false, since: 1 }, { a: npc(s).character.id, b: npc(s, 2).character.id, closeness: 30, rivalry: 0, lovers: false, since: 1 }];
    if (colours) { wear(s, 'lychee'); if (count === 2) wear(s, 'lychee', 1); } runBondStep(s, { week: s.city.world.week + 1, seed: 42 }); return s.bonds.map(b => b.closeness); };
  const base = run(false); expect(run(true)).toStrictEqual(base.map((x, i) => x + (i < 2 || count === 2 ? 1 : 0)));
});
it.each([
  [98, 0, 97], [98, 1, 98], [98, 2, 98],
  [99, 0, 98], [99, 1, 99], [99, 2, 99],
  [100, 0, 99], [100, 1, 100], [100, 2, 100],
] as const)('fix-1 separated bond at %i with %i Lychee wearer(s) ends at %i', (closeness, count, expected) => {
  let s = fixture(2); npc(s, 1).household.home = 'house-5'; npc(s, 1).life.hobbies = ['cooking', 'reading'];
  s.bonds = [{ a: npc(s).character.id, b: npc(s, 1).character.id, closeness, rivalry: 0, lovers: false, since: 1 }];
  for (let i = 0; i < count; i++) s = ok(s, 'APPLY_LIPSTICK', { npcId: npc(s, i).character.id, itemId: item(s, 'lychee-lipstick') }).next;
  reload(s); s = ok(s, 'END_WEEK', { expectedWeek: s.city.world.week }).next; s = ok(s, 'NEXT_WEEK').next; reload(s);
  expect(npc(s).household.home).not.toBe(npc(s, 1).household.home);
  expect(npc(s).intent).toMatchObject({ id: 'hobby', hobby: 'reading' });
  expect(npc(s, 1).intent).toMatchObject({ id: 'hobby', hobby: 'cooking' });
  expect(s.bonds).toStrictEqual([{ a: npc(s).character.id, b: npc(s, 1).character.id, closeness: expected, rivalry: 0, lovers: false, since: 1 }]);
});
it.each([
  ['empty row', 'ordinary', 'empty', false], ['gag', 'ordinary', 'gag', true],
  ['another toy', 'ordinary', 'toy', false], ['missing row', 'ordinary', 'missing', false],
  ['constructor missing row', 'constructor', 'missing', false], ['constructor gag', 'constructor', 'gag', true],
  ['constructor toy', 'constructor', 'toy', false], ['constructor inherited gag', 'constructor', 'inherited', false],
] as const)('fix-1 worn lipstick matches gag semantics with %s', (_label, id, gear, gagged) => {
  const s = fixture(), n = npc(s), equipped = s.city.society!.items.equipped;
  if (id === 'constructor') n.character.id = id;
  if (gear === 'gag') equipped[n.character.id] = { mouth: { id: 1, defId: 'mouth-gag' } };
  else if (gear === 'toy') equipped[n.character.id] = { anus: { id: 1, defId: 'buttplug' } };
  else if (gear === 'empty') equipped[n.character.id] = {};
  else if (gear === 'inherited') Object.setPrototypeOf(equipped, { constructor: { mouth: { id: 1, defId: 'mouth-gag' } } });
  expect(core.isGagged(s, n)).toBe(gagged);
  n.condition.lipstick = { colour: 'lychee', untilWeek: s.city.world.week };
  expect(core.wornLipstick(s, n)).toBe(gagged ? null : 'lychee');
  n.condition.lipstick.untilWeek--;
  expect(core.wornLipstick(s, n)).toBeNull();
  n.condition.lipstick = null;
  expect(core.wornLipstick(s, n)).toBeNull();
});
it.each([['harassment', 0, 4, 5], ['harassment', 20, 6, 7], ['encounter', 0, 6, 7]] as const)(
  'L2.1 planned %s neglect %i has only the one Lychee Live', (kind, neglect, base, coloured) => {
    const run = (lipstick: boolean) => { const s = fixture(); if (lipstick) wear(s, 'lychee'); const n = npc(s); n.interaction.weeksNeglected = neglect;
      n.ntr.planned = { week: s.city.world.week, kind, laneId: 'strangers', venue: 'slum', part: 'mouth', absent: kind === 'encounter' };
      const input = closed(s); runNtrStep(s, input); return n.ntr.lanes.reduce((sum, lane) => sum + lane.live, 0); };
    expect(run(false)).toBe(base); expect(run(true)).toBe(coloured);
  });
it('L2.1 Lychee never increases a stray', () => {
  const s = wear(fixture(), 'lychee'); runStray(s, npc(s), s.city.world.week, 100, 42, tally()); expect(npc(s).ntr.lanes[0].live).toBe(6);
});
it('L2.1 Cherry harassment counts in its last closed week before expiry', () => {
  const run = (colour: boolean) => { const s = fixture(), n = npc(s), week = s.city.world.week;
    if (colour) { wear(s, 'cherry'); n.condition.lipstick!.untilWeek = week; }
    const base = core.harassmentPercent(fixture(), npc(fixture()));
    for (let seed = 0; seed < 100000; seed++) { const draw = core.npcLifeRandom(seed, `harass:${week}:${n.character.id}`)();
      if (draw >= base / 100 && draw < (base + 5) / 100) { s.city.world.worldMetadata.worldSeed = seed; break; } }
    const input = closed(s); runBodyStep(s, { ...input, worked: new Set([n.character.id]) }, tally());
    return Object.keys(n.life.history.counters).filter(key => key.startsWith('harassed-')).length;
  };
  expect(run(false)).toBe(0); expect(run(true)).toBe(1);
});
