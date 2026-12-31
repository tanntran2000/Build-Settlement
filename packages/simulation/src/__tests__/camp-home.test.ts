import { beforeEach, expect, it, vi } from 'vitest';
import * as core from '@haven/core';
import { NPC_TEST_KEYS, withNpcs } from '@haven/core/testing/npcs';
import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '@haven/persistence';
import { executeCharacterLifeCommand } from '../character-life-command.js';
import { takeNpc, returnNpc } from '../camp-move.js';
import { runCampWeek } from '../camp-week.js';
import { runNtrStep } from '../npc-ntr-week.js';

const rolls = vi.hoisted(() => ({ consent: 0 }));
vi.mock('../../../core/src/world/npc-life.js', async load => {
  const real = await load<typeof import('@haven/core')>();
  return { ...real, npcLifeRandom: (seed: number, salt: string) => salt.startsWith('act:') && salt.endsWith(':consent') ? () => rolls.consent : real.npcLifeRandom(seed, salt) };
});
beforeEach(() => { rolls.consent = 0; });

function home(hold = 80) {
  const made = core.createCharacterLifeSession(42, { ...core.DEFAULT_PLAYER_DRAFT, currentName: 'Home Keeper' });
  if (!made.success) throw Error(made.error.message);
  const s = withNpcs(made.value, NPC_TEST_KEYS);
  s.city.society!.classes.free = 100;
  s.city.society!.classes.luminaries.common = 40;
  s.city.world.settlements[s.city.world.activeSettlementId!].cohorts[0].count = core.societyPopulation(s.city.society!);
  const stock = s.city.world.settlements[s.city.world.activeSettlementId!].inventory;
  Object.assign(stock, { gold: 10000000, food: 10000000, wheat: 10000000, wood: 10000000, iron: 10000000 });
  s.city.society!.stocksMilli.herbs = 100000;
  s.city.tiles.find(t => t.id === 'service-1')!.building = { typeId: 'hospital', level: 2, workers: core.buildingWorkerCap('hospital', 2), enabled: true };
  s.player.purse.moneyMilli = 100000;
  const id = s.npcs[0].character.id;
  takeNpc(s, id); s.camp.held[0].npc.raiders!.hold = hold;
  returnNpc(s, id, null);
  const n = s.npcs.find(n => n.character.id === id)!;
  n.character.relationshipToPlayer.affection = 100; n.character.relationshipToPlayer.attraction = 100;
  n.character.relationshipToPlayer.resentment = 0; n.character.emotions.shame = 0; n.character.emotions.jealousy = 0;
  n.life.lust = 80; n.life.stress = 0; n.household.obedience = 100;
  expect(core.isCharacterLifeSessionState(s), 'valid returned NPC fixture').toBe(true);
  return { s, id };
}
function act(s: core.CharacterLifeSessionState, type: string, fields: Record<string, unknown> = {}) {
  return executeCharacterLifeCommand(s, { type, expectedRevision: s.city.revision, ...fields });
}
function done(s: core.CharacterLifeSessionState, type: string, fields: Record<string, unknown> = {}) {
  const r = act(s, type, fields); expect(r.success, r.success ? type : `${type}: ${r.error.code}`).toBe(true);
  if (!r.success) throw Error(r.error.code); return r.next;
}
const target = (s: core.CharacterLifeSessionState, id: string) => s.npcs.find(n => n.character.id === id)!;
function closing(s: core.CharacterLifeSessionState) {
  s.city.world.week++; s.player.actions = core.createPlayerActionLog(s.city.world.week);
  return runCampWeek(s, { week: s.city.world.week, seed: 42, away: [] });
}
it.each([['talk', 79], ['gift', 79], ['date', 77], ['intimacy', 76]] as const)('agreed %s treats the hold at once to %i', (action, hold) => {
  const { s, id } = home();
  s.city.tiles.find(t => t.id === 'service-2')!.building = { typeId: 'tavern', level: 1, workers: core.buildingWorkerCap('tavern', 1), enabled: true };
  const item = { id: s.city.society!.items.nextItemId++, defId: 'common-ring' }; s.city.society!.items.inventory.push(item);
  const next = done(s, 'NPC_ACTION', { npcId: id, action, ...(action === 'gift' ? { itemId: item.id } : {}), ...(action === 'intimacy' ? { part: 'hand' } : {}) });
  expect(target(next, id).raiders).toMatchObject({ hold, healed: 80 - hold });
});
it('own time is capped at five and Haunted ends immediately below twenty', () => {
  let { s, id } = home(23);
  target(s, id).raiders!.haunted = true;
  for (let i = 0; i < 5; i++) s = done(s, 'NPC_ACTION', { npcId: id, action: 'talk' });
  expect(target(s, id).raiders).toMatchObject({ hold: 18, healed: 5, haunted: false });
  closing(s); expect(target(s, id).raiders!.healed).toBe(0);
});
it('a refusal treats nothing and Force is not offered during recovery', () => {
  const { s, id } = home(); rolls.consent = 0.999;
  const next = done(s, 'NPC_ACTION', { npcId: id, action: 'intimacy', part: 'hand' });
  expect(target(next, id).raiders).toMatchObject({ hold: 80, healed: 0 });
  expect(next.player.actions.pending).not.toBeNull();
  const before = JSON.stringify(next);
  expect(act(next, 'ANSWER_REFUSAL', { choice: 'force' })).toMatchObject({ success: false, error: { code: 'NOT_OFFERED' } });
  expect(JSON.stringify(next)).toBe(before);
});
it('Discipline adds three without using the treatment cap', () => {
  const { s, id } = home(); const next = done(s, 'NPC_ACTION', { npcId: id, action: 'discipline' });
  expect(target(next, id).raiders).toMatchObject({ hold: 83, healed: 0 });
});
it.each([[50, 72], [80, 69]])('Hospital with a medical %i lead leaves hold %i', (medical, hold) => {
  let { s, id } = home(); const doctor = s.npcs[0]; doctor.character.skills.medical = medical;
  doctor.postTileId = 'service-1'; doctor.postLead = true;
  s = done(s, 'ADMIT_NPC', { npcId: id, tileId: 'service-1' });
  closing(s); expect(target(s, id).raiders!.hold).toBe(hold); expect(s.player.purse.moneyMilli).toBe(88000);
});
it('an operating Hospital requires no NPC lead and a patient keeps her bed and reserved post without its bonus', () => {
  let { s, id } = home(); target(s, id).postTileId = 'field-1'; target(s, id).postLead = true;
  s = done(s, 'ADMIT_NPC', { npcId: id, tileId: 'service-1' });
  expect(target(s, id).postTileId).toBe('field-1'); expect(target(s, id).household.home).toBe('estate-2');
  expect(core.buildItemWeekContext(s).posts['field-1']).toBeUndefined();
  closing(s); expect(target(s, id).raiders!.hold).toBe(72);
});
it('level two has two places, the third admission refuses atomically', () => {
  let { s, id } = home();
  for (const n of [...s.npcs].filter(n => n.character.id !== id)) { takeNpc(s, n.character.id); returnNpc(s, n.character.id, null); }
  const ids = s.npcs.map(n => n.character.id);
  for (const npcId of ids.slice(0, 2)) s = done(s, 'ADMIT_NPC', { npcId, tileId: 'service-1' });
  const before = JSON.stringify(s);
  expect(act(s, 'ADMIT_NPC', { npcId: ids[2], tileId: 'service-1' })).toMatchObject({ success: false, error: { code: 'HOSPITAL_FULL' } });
  expect(JSON.stringify(s)).toBe(before);
});
it('unaffordable weekly care treats nobody and takes no partial payment', () => {
  let { s, id } = home(); s = done(s, 'ADMIT_NPC', { npcId: id, tileId: 'service-1' });
  s.player.purse.moneyMilli = 11999; const report = closing(s);
  expect(target(s, id).raiders!.hold).toBe(80); expect(s.player.purse.moneyMilli).toBe(11999);
  expect(report?.lines.join(' ')).toContain('Money');
});
it.each(['date', 'intimacy'])('a patient refuses %s and can still receive Talk and Gift', action => {
  let { s, id } = home(); s = done(s, 'ADMIT_NPC', { npcId: id, tileId: 'service-1' });
  const before = JSON.stringify(s);
  expect(act(s, 'NPC_ACTION', { npcId: id, action, ...(action === 'intimacy' ? { part: 'hand' } : {}) })).toMatchObject({ success: false, error: { code: 'NPC_BUSY' } });
  expect(JSON.stringify(s)).toBe(before);
  s = done(s, 'NPC_ACTION', { npcId: id, action: 'talk' }); expect(target(s, id).raiders!.hold).toBe(79);
});
it('a patient cannot be assigned or promoted and a Hospital closure keeps her until End Week', () => {
  let { s, id } = home(); s = done(s, 'ADMIT_NPC', { npcId: id, tileId: 'service-1' });
  for (const type of ['ASSIGN_NPC', 'SET_POST_LEAD']) expect(act(s, type, { npcId: id, ...(type === 'ASSIGN_NPC' ? { tileId: 'field-1' } : {}) })).toMatchObject({ success: false, error: { code: 'NPC_BUSY' } });
  s = done(s, 'SET_ENABLED', { tileId: 'service-1', enabled: false });
  expect(target(s, id).raiders!.patient).toBe('service-1'); expect(core.isCharacterLifeSessionState(s)).toBe(true);
});
it('scar surgery uses today price, removes one scar and restores five calculated Beauty', () => {
  const { s, id } = home(); const n = target(s, id); n.raiders!.scars = 2;
  const beauty = core.npcBeauty(n), base = n.life.beauty, price = core.NPC_CONDITION.care.surgery.priceMilli;
  const next = done(s, 'SURGERY', { npcId: id, tileId: 'service-1', part: null });
  expect(target(next, id).raiders!.scars).toBe(1); expect(core.npcBeauty(target(next, id))).toBe(beauty + 5);
  expect(target(next, id).life.beauty).toBe(base); expect(next.player.purse.moneyMilli).toBe(100000 - price);
});
it('a command-produced admission round trips and inconsistent Hospital saves are rejected', () => {
  let { s, id } = home(); s = done(s, 'ADMIT_NPC', { npcId: id, tileId: 'service-1' });
  const save = serializeCharacterLifeSave(s); expect(save.success).toBe(true);
  if (save.success) expect(deserializeCharacterLifeSave(save.text)).toMatchObject({ success: true });
  for (const corrupt of [(a: core.CharacterLifeSessionState) => { a.city.tiles.find(t => t.id === 'service-1')!.building = null; },
    (a: core.CharacterLifeSessionState) => { target(a, id).raiders!.hold = 0; },
    (a: core.CharacterLifeSessionState) => { target(a, id).household.training = 'medical'; }]) {
    const bad = structuredClone(s); corrupt(bad); expect(core.isCharacterLifeSessionState(bad)).toBe(false);
  }
});
it('two agreed Intimacy actions cannot treat more than five in one week', () => {
  let { s, id } = home();
  for (let i = 0; i < 2; i++) s = done(s, 'NPC_ACTION', { npcId: id, action: 'intimacy', part: 'hand' });
  expect(target(s, id).raiders).toMatchObject({ hold: 75, healed: 5 });
});
it('a patient receives no existing NTR event across seeds', () => {
  let { s, id } = home(); s = done(s, 'ADMIT_NPC', { npcId: id, tileId: 'service-1' });
  for (let seed = 1; seed <= 40; seed++) {
    const next = structuredClone(s); runNtrStep(next, { week: 2, seed });
    expect(target(next, id).ntr.planned, `seed ${seed}`).toBeNull();
  }
});
it('accepting her agreed request treats the hold, but a patient cannot accept it', () => {
  const { s, id } = home(); target(s, id).household.notice = 'request';
  const accepted = done(s, 'ANSWER_NOTICE', { npcId: id, choice: 'accept', part: 'hand' });
  expect(target(accepted, id).raiders).toMatchObject({ hold: 76, healed: 4 });
  const admitted = done(s, 'ADMIT_NPC', { npcId: id, tileId: 'service-1' });
  expect(act(admitted, 'ANSWER_NOTICE', { npcId: id, choice: 'accept', part: 'hand' })).toMatchObject({ success: false, error: { code: 'NPC_BUSY' } });
});
it('a mistreated captive returned below twenty is no longer Haunted', () => {
  const { s, id } = home(10); takeNpc(s, id); s.camp.held[0].mistreated = 1;
  returnNpc(s, id, null);
  expect(target(s, id).raiders!.haunted).toBe(false);
  expect(core.isCharacterLifeSessionState(s)).toBe(true);
});
it('a patient End Week succeeds and its result remains loadable', () => {
  let { s, id } = home(); s = done(s, 'ADMIT_NPC', { npcId: id, tileId: 'service-1' });
  const next = done(s, 'END_WEEK', { expectedWeek: s.city.world.week });
  expect(core.isLiveCharacterLifeSessionState(next)).toBe(true);
  const save = serializeCharacterLifeSave(done(next, 'NEXT_WEEK')); expect(save.success).toBe(true);
});
it('a patient cannot start training through the Mansion dispatcher', () => {
  let { s, id } = home(); s = done(s, 'ADMIT_NPC', { npcId: id, tileId: 'service-1' });
  const before = JSON.stringify(s);
  expect(act(s, 'SET_TRAINING', { npcId: id, skill: 'medical' })).toMatchObject({ success: false, error: { code: 'NPC_BUSY' } });
  expect(JSON.stringify(s)).toBe(before);
});
it('the weekly purse report includes the Hospital payment', () => {
  let { s, id } = home(); s.player.purse.moneyMilli = 12000; s.player.purse.levyPercent = 0;
  s = done(s, 'ADMIT_NPC', { npcId: id, tileId: 'service-1' });
  const r = act(s, 'END_WEEK', { expectedWeek: 1 }); expect(r.success).toBe(true);
  if (!r.success) throw Error(r.error.code);
  expect(target(r.next, id).raiders!.hold).toBe(72); expect(r.next.player.purse.moneyMilli).toBe(0);
  expect(r.report!.purse!.moneyAfterMilli).toBe(0);
});
