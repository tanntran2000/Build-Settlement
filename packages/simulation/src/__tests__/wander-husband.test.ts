import { expect, it } from 'vitest';
import * as core from '@haven/core';
import * as persistence from '@haven/persistence';
const weekRules: { runWanderWeek: (state: core.CharacterLifeSessionState, input: { week: number }) => NonNullable<core.InteractionReport['wander']> } =
  await import('../' + 'npc-wander-week.js').catch(() => ({runWanderWeek() { throw Error('runWanderWeek is absent on main'); }}));
import { command, succeeded, town } from './acquisition-fixture.js';
import { wandering, woman } from './wander-fixture.js';

it('opens two per-woman cards after one Talk each at 98 and answers each independently', () => {
  let s = wandering(); s.city.world.week = 2; s.player.actions = core.createPlayerActionLog(2);
  const first = s.player.wander.known[0], second = structuredClone(first);
  first.suspicion = second.suspicion = 98; second.id = 'npc_w1_city_1'; second.husband.name = 'Bram';
  s.player.wander.known.push(second); s.player.purse.moneyMilli = 0;
  for (const id of [first.id, second.id]) s = succeeded(s, 'VISIT', { id, action: 'talk' }).next;
  const ended = succeeded(s, 'END_WEEK', { expectedWeek: 2 });
  expect(ended.report?.interactions?.wander?.filter(row => row.line === 'husband')).toHaveLength(2);
  expect(ended.next.player.wander.known.map(row => row.card)).toStrictEqual([true, true]);
  s = succeeded(ended.next, 'NEXT_WEEK').next;
  expect(s.player.purse.robbery).toBeNull();
  s.player.purse.moneyMilli = 30000;
  s = succeeded(s, 'ANSWER_HUSBAND', { id: first.id, choice: 'pay' }).next;
  expect(s.player.wander.known.map(row => row.card)).toStrictEqual([false, true]);
  s = succeeded(s, 'ANSWER_HUSBAND', { id: second.id, choice: 'pay' }).next;
  expect(s.player.wander.known.map(row => row.card)).toStrictEqual([false, false]);
  expect(s.player.purse.moneyMilli).toBe(0);
});

it('uses the closed log week after the city has advanced, with one print charge per woman', () => {
  const s = wandering(), row = s.player.wander.known[0];
  row.suspicion = 50; s.city.world.week = 2;
  s.player.actions.entries = [{ seq: 0, action: 'visit' as core.LogAction, npcId: row.id, outcome: 'refused' }];
  s.player.prints = [0, 1].map(() => ({ from: row.id, name: 'City woman', colour: 'peach', region: 'cheek', untilWeek: 1 }));
  expect(weekRules.runWanderWeek(s, {week: 2})).toMatchObject([{line: 'warned'}]);
  expect(row.suspicion).toBe(60); expect(row.lastMetWeek).toBe(1);
});
it('closes an ignored husband card once and covers the next four weeks without reopening', () => {
  const s = wandering(), row = s.player.wander.known[0]; row.card = true; row.suspicion = 100;
  s.city.world.week = 2;
  const lines = weekRules.runWanderWeek(s, {week: 2});
  expect(lines.filter(line => line.line === 'backedOff')).toHaveLength(1);
  expect(lines.some(line => line.line === 'husband')).toBe(false);
  expect(row).toMatchObject({card: false, suspicion: 85, awayUntil: 5, affection: 45, lastMetWeek: 2});
  s.player.actions = core.createPlayerActionLog(2);
  expect(command(s, 'VISIT', {id: row.id, action: 'talk'})).toMatchObject({success: false, error: {code: 'STAY_AWAY'}});
});
it('warns again only after falling below 60 and removes her after six closed quiet weeks', () => {
  const s = wandering(), row = s.player.wander.known[0]; row.suspicion = 70;
  for (let closed = 1; closed <= 6; closed++) {
    s.city.world.week = closed + 1; s.player.actions = core.createPlayerActionLog(closed);
    const lines = weekRules.runWanderWeek(s, {week: closed + 1});
    if (closed < 6) expect(lines?.some(r => r.line === 'left')).toBe(false);
  }
  expect(s.player.wander.known).toHaveLength(1);
  s.city.world.week = 8; s.player.actions = core.createPlayerActionLog(7);
  expect(weekRules.runWanderWeek(s, {week: 8})).toMatchObject([{line: 'left'}]);
  expect(s.player.wander.known).toHaveLength(0);
});
it.each([['free', 15000, 23000], ['makers', 20000, 30000], ['merchants', 40000, 60000]] as const)('charges the Purse for %s with whole-Money ceiling', (socialClass, first, second) => {
  let s = wandering(); const row = s.player.wander.known[0]; row.card = true; row.suspicion = 100; s.city.world.week = 3; s.player.actions = core.createPlayerActionLog(3); row.husband.socialClass = socialClass;
  s.player.purse.moneyMilli = first - 1;
  expect(command(s, 'ANSWER_HUSBAND', {id: row.id, choice: 'pay'})).toMatchObject({success: false, error: {code: 'NOT_ENOUGH_MONEY'}});
  s.player.purse.moneyMilli = first + second;
  s = succeeded(s, 'ANSWER_HUSBAND', {id: row.id, choice: 'pay'}).next;
  expect(s.player.purse.moneyMilli).toBe(second); expect(s.player.wander.known[0].suspicion).toBe(50);
  s.player.wander.known[0].card = true; s.player.wander.known[0].suspicion = 100;
  s = succeeded(s, 'ANSWER_HUSBAND', {id: row.id, choice: 'pay'}).next;
  expect(s.player.purse.moneyMilli).toBe(0);
});
it('Threaten clamps meters; clicked Back off covers the current week and three more', () => {
  let s = wandering(); const row = s.player.wander.known[0]; row.card = true; row.suspicion = 100;
  s.city.world.week = 2; s.player.actions = core.createPlayerActionLog(2);
  const standing = s.city.society!.standing;
  s = succeeded(s, 'ANSWER_HUSBAND', {id: row.id, choice: 'threaten'}).next;
  expect(s.city.society!.standing).toBe(Math.max(0, standing - 3));
  expect(s.player.wander.known[0]).toMatchObject({affection: 50, trust: 0, suspicion: 20, card: false});
  s.player.wander.known[0].card = true; s.player.wander.known[0].suspicion = 100;
  s = succeeded(s, 'ANSWER_HUSBAND', {id: row.id, choice: 'backOff'}).next;
  expect(s.player.wander.known[0]).toMatchObject({affection: 40, awayUntil: 5});
});
it('refuses an escalated price beyond the largest possible Purse without discounting it', () => {
  const s = wandering(), row = s.player.wander.known[0]; row.card = true; row.suspicion = 100; row.payments = 80; row.lastMetWeek = 82; s.city.world.week = 82; s.player.actions = core.createPlayerActionLog(82);
  s.player.purse.moneyMilli = Number.MAX_SAFE_INTEGER;
  expect(core.husbandPriceMilli(row)).toBeGreaterThan(Number.MAX_SAFE_INTEGER);
  const before = JSON.stringify(s);
  expect(command(s, 'ANSWER_HUSBAND', {id: row.id, choice: 'pay'})).toMatchObject({success: false, error: {code: 'NOT_ENOUGH_MONEY'}});
  expect(JSON.stringify(s)).toBe(before);
});
it('does not count four off-limit weeks toward the six quiet weeks', () => {
  const s = wandering(), row = s.player.wander.known[0];
  Object.assign(row, { card: true, suspicion: 100 });
  s.city.world.week = 2; s.player.actions = core.createPlayerActionLog(2);
  let current = succeeded(s, 'ANSWER_HUSBAND', { id: row.id, choice: 'backOff' }).next;
  for (let closed = 2; closed <= 11; closed++) {
    current.city.world.week = closed + 1; current.player.actions = core.createPlayerActionLog(closed);
    weekRules.runWanderWeek(current, { week: closed + 1 });
    expect(current.player.wander.known).toHaveLength(closed < 11 ? 1 : 0);
  }
});

const M = Number.MAX_SAFE_INTEGER;
function highHusband(week: number, card: boolean) {
  const s = town(9); s.city.world.week = week; s.player.actions = core.createPlayerActionLog(week);
  const row = woman(week); row.card = card; row.suspicion = card ? 100 : 0;
  s.player.wander.known = [row]; s.player.purse.moneyMilli = 0;
  expect(core.isCharacterLifeSessionState(s)).toBe(true);
  return s;
}
function highHusbandCheckpoint(s: core.CharacterLifeSessionState) {
  expect(core.isCharacterLifeSessionState(s)).toBe(true);
  const saved = persistence.serializeCharacterLifeSave(s); expect(saved.success).toBe(true);
  if (!saved.success) throw Error(saved.error.message);
  expect(persistence.deserializeCharacterLifeSave(saved.text)).toStrictEqual({ success: true, state: s });
}
it.each([4, 3, 2, 1].flatMap(gap => [false, true].map(card => [gap, card] as const)))(
  'caps the ignored card after End Week at M minus %s, card=%s', (gap, card) => {
    expect(core.NPC_WANDER.husband.backOff.weeks).toBe(4);
    const week = M - gap, s = highHusband(week, card), before = JSON.stringify(s);
    highHusbandCheckpoint(s);
    const ended = succeeded(s, 'END_WEEK', { expectedWeek: week });
    expect(ended.next.city.world.week).toBe(week + 1);
    expect(core.isLiveCharacterLifeSessionState(ended.next)).toBe(true);
    expect(ended.next.player.wander.known[0]).toMatchObject({ card: false, awayUntil: card ? M : null });
    expect(ended.report?.interactions?.wander?.filter(row => row.line === 'backedOff').length ?? 0).toBe(card ? 1 : 0);
    const next = succeeded(ended.next, 'NEXT_WEEK').next;
    expect(next.player.wander.known[0].awayUntil).toBe(card ? M : null);
    highHusbandCheckpoint(next);
    expect(JSON.stringify(s)).toBe(before);
  });
it.each([3, 2, 1])('caps clicked Back off at M minus %s', gap => {
  const s = highHusband(M - gap, true), before = JSON.stringify(s);
  highHusbandCheckpoint(s);
  const next = succeeded(s, 'ANSWER_HUSBAND', { id: s.player.wander.known[0].id, choice: 'backOff' }).next;
  expect(next.player.wander.known[0]).toMatchObject({ card: false, awayUntil: M });
  highHusbandCheckpoint(next);
  expect(JSON.stringify(s)).toBe(before);
});
