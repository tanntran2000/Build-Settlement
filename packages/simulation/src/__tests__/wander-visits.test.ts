import { withoutV23 } from '@haven/core/testing/npcs';
import { describe, expect, it } from 'vitest';
import * as core from '@haven/core';
import { command, succeeded, town } from './acquisition-fixture.js';
import { wandering, woman } from './wander-fixture.js';
import { withNpcs, NPC_TEST_KEYS } from '@haven/core/testing/npcs';
import * as persistence from '@haven/persistence';
import { executeWanderCommand, husbandAvailability, persuadeAvailability, visitAvailability } from '../npc-wander-command.js';
import { ACQUISITION_MESSAGES } from '../npc-acquisition.js';

describe('wandering visits', () => {
  it('shows the meeting chance and blocks staffed places that are closed', () => {
    const s = town(), chance = Reflect.get(core, 'meetPercent');
    expect(chance).toBeTypeOf('function');
    expect((['market', 'tavern', 'streets'] as const).map(p => chance(s, p))).toStrictEqual([50, 45, 30]);
    s.city.tiles.filter(t => t.building?.typeId === 'town-market').forEach(t => { t.building!.enabled = false; });
    expect(command(s, 'GO_OUT', { place: 'market' })).toMatchObject({ success: false, error: { code: 'NO_PLACE' } });
  });
  it('spends one point, introduces a meeting or rests without going below zero Stress', () => {
    let s = town(); s.player.character.emotions.stress = 2;
    s = succeeded(s, 'GO_OUT', { place: 'streets' }).next;
    expect(s.player.actions.entries).toStrictEqual([{ seq: 0, action: 'goOut', npcId: null, outcome: 'done' }]);
    if (s.player.wander.meeting) {
      s = succeeded(s, 'ANSWER_MEETING', { choice: 'introduce' }).next;
      expect(s.player.wander.known).toHaveLength(1); expect(s.player.wander.meeting).toBeNull();
    } else { expect(s.player.character.emotions.stress).toBe(0); expect(s.player.wander.bonus).toBe(15); }
  });
  it('Talk adds 3 Affection, 2 Trust, 2 Suspicion and spends exactly one point', () => {
    const s = wandering(), row = s.player.wander.known[0], bytes = JSON.stringify(s);
    const next = succeeded(s, 'VISIT', { id: row.id, action: 'talk' }).next;
    expect(next.player.wander.known[0]).toMatchObject({ affection: 58, trust: 12, suspicion: 2 });
    expect(next.player.actions.entries).toStrictEqual([...s.player.actions.entries, { seq: 1, action: 'visit', npcId: row.id, outcome: 'done' }]);
    expect(JSON.stringify(s)).toBe(bytes);
  });
  it('blocks her third visit without blocking a different woman', () => {
    let s = wandering(); const id = s.player.wander.known[0].id;
    s = succeeded(s, 'VISIT', { id, action: 'talk' }).next;
    s = succeeded(s, 'VISIT', { id, action: 'talk' }).next;
    const bytes = JSON.stringify(s);
    expect(command(s, 'VISIT', { id, action: 'talk' })).toMatchObject({ success: false, error: { code: 'VISITS_USED' } });
    expect(JSON.stringify(s)).toBe(bytes);
  });
  it.each(['GO_OUT', 'VISIT', 'PERSUADE'])('blocks %s while a household refusal must stay the last log entry', type => {
    const s = wandering(), id = s.player.wander.known[0].id;
    s.player.actions.entries.push({ seq: 1, action: 'date', npcId: 'departed', outcome: 'refused' });
    s.player.actions.pending = { seq: 1, action: 'date', npcId: 'departed', part: null };
    const bytes = JSON.stringify(s), fields = type === 'GO_OUT' ? { place: 'streets' } : type === 'VISIT' ? { id, action: 'talk' } : { id, homeTileId: 'estate-1' };
    expect(command(s, type, fields)).toMatchObject({ success: false, error: { code: 'REFUSAL_OPEN' } });
    expect(JSON.stringify(s)).toBe(bytes); expect(core.isPlayerActionLog(s.player.actions)).toBe(true);
  });
  it('refuses Intimacy at 50 and accepts the availability boundary at 51', () => {
    const s = wandering(), row = s.player.wander.known[0]; row.affection = 50;
    expect(command(s, 'VISIT', { id: row.id, action: 'intimacy', part: 'hand' })).toMatchObject({ success: false, error: { code: 'TOO_EARLY' } });
    row.affection = 51;
    expect(command(s, 'VISIT', { id: row.id, action: 'intimacy', part: 'hand' }).success).toBe(true);
  });
});
it.each(['introduce', 'walk'])('answers a real meeting with %s and resets the outing bonus', choice => {
  let s = town(0);
  while (core.npcLifeRandom(s.outside.seed, 'outing:1:0')() >= 0.9) s = town(s.outside.seed + 1);
  s.player.wander.bonus = 60;
  const met = succeeded(s, 'GO_OUT', { place: 'streets' }).next;
  expect(met.player.wander.bonus).toBe(0); expect(met.player.wander.meeting).not.toBeNull();
  const next = succeeded(met, 'ANSWER_MEETING', { choice }).next;
  expect(next.player.wander.meeting).toBeNull();
  expect(next.player.actions).toStrictEqual(met.player.actions);
  expect(next.player.wander.known).toStrictEqual(choice === 'introduce' ? [met.player.wander.meeting] : []);
});
it('keeps an empty outing at the approved bonus cap of 60', () => {
  let s = town();
  while (core.npcLifeRandom(s.outside.seed, 'outing:1:0')() < 0.9) s = town(s.outside.seed + 1);
  s.player.wander.bonus = 60; s.player.character.emotions.stress = 10;
  const next = succeeded(s, 'GO_OUT', { place: 'streets' }).next;
  expect(next.player.wander.meeting).toBeNull();
  expect(next.player.wander.bonus).toBe(60);
  expect(next.player.character.emotions.stress).toBe(5);
});
it('shows zero meeting chance with three acquaintances', () => {
  const s = town();
  s.player.wander.known = [0, 1, 2].map(slot => ({ ...woman(), id: `npc_w1_city_${slot}`,
    husband: { name: ['Aldric', 'Bram', 'Caldor'][slot], socialClass: 'free' } }));
  for (const place of ['market', 'tavern', 'streets'] as const) expect(core.meetPercent(s, place)).toBe(0);
});
it.each([false, true])('Date applies the shared music hobby multiplier: %s', music => {
  let s = wandering();
  while (true) {
    const row = s.player.wander.known[0]; row.likes = 'gifts';
    const npc = core.wanderNpc(s.outside.seed, row).npc;
    if (npc.life.hobbies.includes('music') === music &&
        core.npcLifeRandom(s.outside.seed, 'visit:1:1')() * 100 < core.visitChance(s, row, 'date').percent) break;
    s = wandering(s.outside.seed + 1);
  }
  s.city.tiles.find(t => t.id === 'service-1')!.building = { typeId: 'tavern', level: 1, enabled: true, workers: core.buildingWorkerCap('tavern', 1) };
  const next = succeeded(s, 'VISIT', { id: s.player.wander.known[0].id, action: 'date' }).next;
  expect(next.player.wander.known[0]).toMatchObject({ affection: music ? 65 : 60, suspicion: 8 });
});
it('outings leave household attention, jealousy and neglect equal to the same closed week', () => {
  const base = withNpcs(wandering(), NPC_TEST_KEYS.slice(0, 2));
  const visited = succeeded(base, 'VISIT', { id: base.player.wander.known[0].id, action: 'talk' }).next;
  const a = succeeded(base, 'END_WEEK', { expectedWeek: 1 });
  const b = succeeded(visited, 'END_WEEK', { expectedWeek: 1 });
  expect(b.next.npcs.map(n => ({ relationship: n.character.relationshipToPlayer, interaction: n.interaction })))
    .toStrictEqual(a.next.npcs.map(n => ({ relationship: n.character.relationshipToPlayer, interaction: n.interaction })));
  expect(b.report?.interactions?.actions).toStrictEqual(a.report?.interactions?.actions);
});

it('gifts use rarity and preference, consume the item, and wear lipstick without its colour bonus', () => {
  const s = wandering(), row = s.player.wander.known[0]; row.likes = 'gifts';
  s.city.society!.items.consumables = [{id: 1, defId: 'strawberry-lipstick'}]; s.city.society!.items.nextItemId = 2;
  const rarity = core.ITEM_CATALOG['strawberry-lipstick'].rarity;
  const next = succeeded(s, 'VISIT', {id: row.id, action: 'gift', itemId: 1}).next;
  expect(next.player.wander.known[0]).toMatchObject({affection: 55 + {common: 2, rare: 4, epic: 6, legendary: 8}[rarity] + 2,
    suspicion: 5, lipstick: {colour: 'strawberry', untilWeek: 2}});
  expect(next.city.society!.items.consumables).toHaveLength(0);
});
it('a refused date costs the point and Suspicion but opens no household refusal', () => {
  let s = wandering();
  while (true) {
    const row = s.player.wander.known[0]; row.affection = 1; row.lipstick = {colour: 'peach', untilWeek: 2};
    if (core.npcLifeRandom(s.outside.seed, 'visit:1:1')() * 100 >= core.visitChance(s, row, 'date').percent) break;
    s = wandering(s.outside.seed + 1);
  }
  const row = s.player.wander.known[0];
  s.city.tiles.find(t => t.id === 'service-1')!.building = {typeId: 'tavern', level: 1, enabled: true, workers: core.buildingWorkerCap('tavern', 1)};
  const actual = succeeded(s, 'VISIT', {id: row.id, action: 'date'}).next;
  expect(actual.player.actions.entries.at(-1)?.outcome).toBe('refused');
  expect(actual.player.wander.known[0].suspicion).toBe(8); expect(actual.player.actions.pending).toBeNull(); expect(actual.player.prints).toHaveLength(0);
  expect(command(actual, 'ANSWER_REFUSAL', {choice: 'force'})).toMatchObject({success: false, error: {code: 'NO_REFUSAL'}});
});
it('agreed Intimacy leaves a Peach print and the household Tsundere reacts to it', () => {
  let s = withNpcs(wandering(), [NPC_TEST_KEYS[0]]); const row = s.player.wander.known[0]; row.affection = 100;
  row.lipstick = {colour: 'peach', untilWeek: 4}; s.player.needs.arousal = 100;
  while (core.npcLifeRandom(s.outside.seed, `visit:1:${s.player.actions.entries.length}`)() >= 0.95)
    s.player.actions.entries.push({seq: s.player.actions.entries.length, action: 'goOut', npcId: null, outcome: 'done'});
  s = succeeded(s, 'VISIT', {id: row.id, action: 'intimacy', part: 'hand'}).next;
  expect(s.player.wander.known[0].intimacy.hand).toBe(1); expect(s.player.needs.arousal).toBe(75);
  expect(s.player.prints[0]).toMatchObject({from: row.id, colour: 'peach', untilWeek: 2});
  s.npcs[0].interaction.tsundere = true;
  s = succeeded(s, 'NPC_ACTION', {npcId: s.npcs[0].character.id, action: 'talk'}).next;
  expect(s.npcs[0].interaction.noticed).toBe('scolded');
});

const staleWander = { success: false, error: { code: 'STALE_COMMAND', message: ACQUISITION_MESSAGES.STALE_COMMAND } };
function legacyClock(seed: number, offset: number, talk = false, v21 = false) {
  const s = town(seed); s.city.world.week = 3; s.player.actions = core.createPlayerActionLog(3 + offset);
  if (talk) s.player.actions.entries.push({ seq: 0, action: 'talk', npcId: 'departed-person', outcome: 'done' });
  if (v21) { withoutV23(s); Reflect.deleteProperty(s.player, 'wander'); Reflect.set(s.city.society!, 'rulesetId', 'tile-society-21'); }
  const text = JSON.stringify({ format: persistence.CHARACTER_LIFE_SAVE_FORMAT, schemaVersion: 1,
    cityRulesetId: v21 ? 'tile-society-21' : 'tile-society-23', state: s });
  const loaded = persistence.deserializeCharacterLifeSave(text); expect(loaded.success).toBe(true);
  if (!loaded.success) throw Error(loaded.error.message);
  return loaded.state;
}
it.each([-1, 1].flatMap(offset => [false, true].flatMap(talk => [false, true].map(v21 => [offset, talk, v21] as const))))(
  'refuses all five commands unchanged from a loaded legacy log offset %s, talk=%s, v21=%s', (offset, talk, v21) => {
    const s = legacyClock(9, offset, talk, v21), before = JSON.stringify(s);
    for (const [type, fields] of [
      ['GO_OUT', { place: 'streets' }], ['ANSWER_MEETING', { choice: 'introduce' }],
      ['VISIT', { id: 'npc_w1_city_0', action: 'talk' }], ['ANSWER_HUSBAND', { id: 'npc_w1_city_0', choice: 'pay' }],
      ['PERSUADE', { id: 'npc_w1_city_0', homeTileId: 'estate-2' }],
    ] as const) {
      expect(command(s, type, fields), type).toStrictEqual(staleWander);
      expect(JSON.stringify(s), type).toBe(before);
    }
  });
it.each([0, 9])('refuses GO_OUT before the empty/meeting roll on seed %s', seed => {
  const s = town(seed); s.player.actions.week = 2;
  expect(core.npcLifeRandom(seed, 'outing:1:0')() < 0.3).toBe(seed === 9);
  const before = JSON.stringify(s);
  expect(command(s, 'GO_OUT', { place: 'streets' })).toStrictEqual(staleWander);
  expect(JSON.stringify(s)).toBe(before);
});
it.each(['points', 'refusal'])('prioritizes the stale log over %s in all five availability paths', obstacle => {
  const s = legacyClock(9, -1), id = 'npc_w1_city_0';
  if (obstacle === 'points') s.player.actions.entries = Array.from({ length: core.NPC_INTERACTION.actionPointsPerWeek },
    (_, seq) => ({ seq, action: 'talk', npcId: 'departed-person', outcome: 'done' }));
  else {
    s.player.actions.entries = [{ seq: 0, action: 'date', npcId: 'departed-person', outcome: 'refused' }];
    s.player.actions.pending = { seq: 0, action: 'date', npcId: 'departed-person', part: null };
  }
  const before = JSON.stringify(s);
  for (const check of [() => command(s, 'GO_OUT', { place: 'streets' }),
    () => executeWanderCommand(s, { type: 'ANSWER_MEETING', expectedRevision: s.city.revision, choice: 'introduce' }),
    () => ({ success: false, error: visitAvailability(s, id, 'talk') }),
    () => ({ success: false, error: husbandAvailability(s, id, 'pay') }),
    () => ({ success: false, error: persuadeAvailability(s, id, 'estate-2') })]) {
    expect(check()).toStrictEqual(staleWander); expect(JSON.stringify(s)).toBe(before);
  }
});
it.each(['GO_OUT', 'ANSWER_MEETING'])('preserves the wrong-revision answer for %s', type => {
  const s = legacyClock(9, -1), fields = type === 'GO_OUT' ? { place: 'streets' } : { choice: 'introduce' };
  const before = JSON.stringify(s);
  expect(command(s, type, { ...fields, expectedRevision: s.city.revision + 1 })).toStrictEqual(staleWander);
  expect(JSON.stringify(s)).toBe(before);
});
it.each([-1, 1].flatMap(offset => [false, true].flatMap(talk => [false, true].map(v21 => [offset, talk, v21] as const))))(
  'repairs log offset %s via End Week/Next Week, talk=%s, v21=%s, then allows GO_OUT', (offset, talk, v21) => {
    const s = legacyClock(9, offset, talk, v21), before = JSON.stringify(s);
    const ended = succeeded(s, 'END_WEEK', { expectedWeek: 3 });
    expect(ended.next.player.actions.week).toBe(ended.next.city.world.week);
    const next = succeeded(ended.next, 'NEXT_WEEK').next;
    expect(next.player.actions.week).toBe(next.city.world.week);
    expect(command(next, 'GO_OUT', { place: 'streets' }).success).toBe(true);
    expect(JSON.stringify(s)).toBe(before);
  });

const M = Number.MAX_SAFE_INTEGER;
function highVisit(seed = 0) {
  const s = town(seed); s.city.world.week = M - 1; s.player.actions = core.createPlayerActionLog(M - 1);
  s.player.wander.known = [woman(M - 1)];
  expect(core.isCharacterLifeSessionState(s)).toBe(true);
  return s;
}
function highVisitCheckpoint(s: core.CharacterLifeSessionState) {
  expect(core.isCharacterLifeSessionState(s)).toBe(true);
  const saved = persistence.serializeCharacterLifeSave(s); expect(saved.success).toBe(true);
  if (!saved.success) throw Error(saved.error.message);
  expect(persistence.deserializeCharacterLifeSave(saved.text)).toStrictEqual({ success: true, state: s });
}
it('pins catalog durations for the five high-week deadline expressions', () => {
  expect({ backOff: core.NPC_WANDER.husband.backOff.weeks, retry: core.NPC_WANDER.persuade.waitWeeks,
    lipstick: core.NPC_LIPSTICK.weeks, strawberry: core.NPC_LIPSTICK.colours.strawberry.weeks,
    peachPrint: core.NPC_LIPSTICK.colours.peach.printWeeks }).toStrictEqual({ backOff: 4, retry: 2, lipstick: 4, strawberry: 2, peachPrint: 2 });
});
it('caps a refused Persuade retry at M from M minus one', () => {
  const s = highVisit(), row = s.player.wander.known[0]; row.affection = 90;
  expect(core.npcLifeRandom(s.outside.seed, `persuade:${M - 1}:0`)() * 100).toBeGreaterThanOrEqual(core.NPC_WANDER.persuade.percent);
  highVisitCheckpoint(s); const before = JSON.stringify(s);
  const next = succeeded(s, 'PERSUADE', { id: row.id, homeTileId: 'estate-2' }).next;
  expect(next.player.wander.known[0]).toMatchObject({ askFrom: M, affection: 80, suspicion: 20 });
  expect(next.player.actions.entries).toStrictEqual([{ seq: 0, action: 'persuade', npcId: row.id, outcome: 'refused' }]);
  highVisitCheckpoint(next); expect(JSON.stringify(s)).toBe(before);
});
it.each(['peach', 'strawberry'] as const)('caps a gifted %s lipstick at M from M minus one', colour => {
  const s = highVisit(), row = s.player.wander.known[0], items = s.city.society!.items;
  const itemId = items.nextItemId++; items.consumables.push({ id: itemId, defId: `${colour}-lipstick` });
  highVisitCheckpoint(s); const before = JSON.stringify(s);
  const next = succeeded(s, 'VISIT', { id: row.id, action: 'gift', itemId }).next;
  expect(next.player.wander.known[0].lipstick).toStrictEqual({ colour, untilWeek: M });
  expect(next.city.society!.items.consumables.some(item => item.id === itemId)).toBe(false);
  highVisitCheckpoint(next); expect(JSON.stringify(s)).toBe(before);
});
it('caps a Peach print from an agreed visit at M from M minus one', () => {
  let s = highVisit();
  while (true) {
    const row = s.player.wander.known[0]; row.affection = 100; row.lipstick = { colour: 'peach', untilWeek: M };
    if (core.npcLifeRandom(s.outside.seed, `visit:${M - 1}:0`)() * 100 < core.visitChance(s, row, 'intimacy').percent) break;
    s = highVisit(s.outside.seed + 1);
  }
  highVisitCheckpoint(s); const before = JSON.stringify(s), id = s.player.wander.known[0].id;
  const next = succeeded(s, 'VISIT', { id, action: 'intimacy', part: 'hand' }).next;
  expect(next.player.wander.known[0].intimacy.hand).toBe(1);
  expect(next.player.prints).toHaveLength(1);
  expect(next.player.prints[0]).toMatchObject({ from: id, colour: 'peach', untilWeek: M });
  highVisitCheckpoint(next); expect(JSON.stringify(s)).toBe(before);
});
