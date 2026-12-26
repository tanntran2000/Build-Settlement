import { expect, it } from 'vitest';
import * as core from '@haven/core';
import { applyLipstickAvailability } from '../../../simulation/src/npc-lipstick-command.js';
import { call, fixture, item, npc, ok } from '../../../simulation/src/__tests__/lipstick-fixture.js';
import { populate, town } from '../../../simulation/src/__tests__/acquisition-fixture.js';
import { itemError, npcItemLine } from '../items-view.js';
import { giveChoices, drugGoods } from '../npc-gift-view.js';
import { npcBodyMapView } from '../npc-body-map-view.js';
import { buildNpcSheetView } from '../npc-sheet-view.js';
function game() {
  const s = town(42); populate(s, ['estate-2']); s.player.purse.moneyMilli = 100_000;
  s.city.tiles.find(t => t.id === 'slum-1')!.building = { typeId: 'drug-store', level: 1, workers: 0, enabled: true };
  const items = s.city.society!.items; items.consumables = core.LIPSTICK_COLOURS.map(colour => ({ id: items.nextItemId++, defId: colour + '-lipstick' }));
  return s;
}
it('L3_01 the six colours show their exact bonus, cost and duration', () => {
  expect(core.LIPSTICK_COLOURS.map(c => npcItemLine(c + '-lipstick'))).toEqual([
    'Closeness +1 a week · Planned event Live +1, at most once a week · 4 weeks',
    'Date consent +5 · Harassment chance +5 points · 4 weeks',
    'Talk and Gift affection +1 · 2 weeks', 'Stress −2 a week · Prints last 2 weeks · 4 weeks',
    'Lust +1 a week · Stress +2 a week while her Mind is below 40 · 4 weeks',
    'Obedience +1 a week · Talk and Date affection −1, never below 0 · 4 weeks',
  ]);
});
it('L3_02 the Drug Store has a separate six-colour list at the catalog prices', () => {
  const s = game(), rows = (drugGoods(s, 'slum-1') as unknown as { lipsticks: { defId: string; priceMilli: number }[] }).lipsticks;
  expect(rows).toEqual(core.NPC_CONDITION.drugStore.lipsticks.map(defId => expect.objectContaining({ defId, priceMilli: core.ITEM_CATALOG[defId].basePriceMilli })));
  s.city.tiles.find(t => t.id === 'slum-1')!.building!.typeId = 'hospital';
  expect((drugGoods(s, 'slum-1') as unknown as { lipsticks: unknown[] }).lipsticks).toEqual([]);
});
it('L3_03 applying a colour uses exactly the L2 availability and command', () => {
  const s = game(), npc = s.npcs[0];
  const choices = () => giveChoices(s, npc.character.id);
  expect(choices()).toHaveLength(6);
  for (const row of choices()) {
    expect(row).toMatchObject({ type: 'APPLY_LIPSTICK', reason: null, line: npcItemLine(row.defId) + ' · ' + core.ITEM_CATALOG[row.defId].basePriceMilli / 1000 + ' Money' });
    s.player.actions.pending = { npcId: npc.character.id, seq: 0 } as never;
    expect(choices().find(c => c.defId === row.defId)!.reason).toBe(applyLipstickAvailability(s, { type: 'APPLY_LIPSTICK', expectedRevision: s.city.revision, npcId: npc.character.id, itemId: row.itemId })!.message);
    s.player.actions.pending = null;
  }
});
it('L3_04 the sheet names the colour, inclusive weeks left and Tsundere trait', () => {
  const s = game(), npc = s.npcs[0]; npc.condition.lipstick = { colour: 'cherry', untilWeek: s.city.world.week + 3 }; npc.interaction.tsundere = true;
  expect(buildNpcSheetView(npc, s.city.world.week)).toMatchObject({ lipstick: 'Cherry lipstick · 4 weeks left', tsundere: expect.stringContaining('Tsundere') });
  npc.condition.lipstick.untilWeek = s.city.world.week;
  expect(buildNpcSheetView(npc, s.city.world.week)).toMatchObject({ lipstick: 'Cherry lipstick · 1 week left' });
});
it('L3_05 the body map gives every print its stored name and colour and names the smear', () => {
  const s = game(), npc = s.npcs[0]; npc.condition.prints = [{ from: 'departed', name: 'Mira', colour: 'cherry', region: 'hand', untilWeek: s.city.world.week }];
  npc.condition.lipstick = { colour: 'peach', untilWeek: s.city.world.week }; npc.condition.smearWeek = s.city.world.week;
  const view = npcBodyMapView(s, npc.character.id)!;
  expect(view.regions.find(r => r.id === 'hand')).toMatchObject({ prints: ["Mira's cherry print, through week " + s.city.world.week] });
  expect(view.regions.find(r => r.id === 'mouth')).toMatchObject({ smear: 'Smeared peach lipstick' });
});

it('L3_12 item controls preserve the exact shared scene refusal text', () => { expect(itemError(core.SCENE_OPEN.code)).toBe(core.SCENE_OPEN.message); });

it('L3_13 an answered scene keeps its smear colour after new lipstick, only for her and only this week', () => {
  let s = fixture(2); const id = npc(s).character.id, otherId = npc(s, 1).character.id, week = s.city.world.week;
  npc(s).ntr.lanes[0].live = 30; npc(s).ntr.lastSceneWeek = week;
  npc(s).condition.lipstick = { colour: 'cherry', untilWeek: week + 3 }; npc(s).condition.smearWeek = week;
  npc(s, 1).condition.lipstick = { colour: 'grape', untilWeek: week + 3 }; npc(s, 1).condition.smearWeek = week;
  // Door scenes retain the previous encounter week while the smear belongs to this open week.
  s.player.scene = { npcId: id, kind: 'door', laneId: 'strangers', week: week - 1, mood: 'middle', colour: 'cherry', lips: 'smeared', act: null, answer: null, view: null };
  s = ok(s, 'ANSWER_SCENE', { answer: 'silent' }).next;
  s = ok(s, 'APPLY_LIPSTICK', { npcId: id, itemId: item(s, 'peach-lipstick') }).next;
  expect(buildNpcSheetView(npc(s), week)).toMatchObject({ lipstick: 'Peach lipstick · 4 weeks left' });
  expect(npcBodyMapView(s, id)!.regions.find(r => r.id === 'mouth')).toMatchObject({ smear: 'Smeared cherry lipstick' });
  expect(npcBodyMapView(s, otherId)!.regions.find(r => r.id === 'mouth')).toMatchObject({ smear: 'Smeared grape lipstick' });
  s = ok(s, 'END_WEEK', { expectedWeek: week }).next;
  expect(npcBodyMapView(s, id)!.regions.find(r => r.id === 'mouth')).toMatchObject({ smear: null });
});

import { departureReason } from '../acquisition-view.js';
import { mansionRoleOptions, mansionRoomChoices, mansionTrainingView } from '../mansion-view.js';
function guardedItems(mode: 'open' | 'answered' | 'other', mansion = false) {
  let s = fixture(2);
  if (mansion) {
    for (const n of s.npcs) Object.assign(n.household, { home: 'estate-1', room: 'room-3' });
    s = ok(s, 'BUILD_ROOM', { typeId: 'training-yard' }).next;
  } else {
    s.city.tiles.find(t => t.id === 'slum-1')!.building = { typeId: 'slave-market', level: 1, workers: 0, enabled: true };
  }
  npc(s).ntr.lanes[0].live = 30; npc(s).ntr.lastSceneWeek = s.city.world.week;
  s.player.scene = { npcId: npc(s).character.id, kind: 'away', laneId: 'strangers', week: s.city.world.week, mood: 'middle', colour: null, lips: null, act: 'kissing', answer: null, view: null };
  if (mode === 'answered') s = ok(s, 'ANSWER_SCENE', { answer: 'silent' }).next;
  expect(core.isLiveCharacterLifeSessionState(s)).toBe(true);
  return { s, n: npc(s, mode === 'other' ? 1 : 0) };
}
const commandReason = (s: core.CharacterLifeSessionState, type: string, fields: Record<string, unknown>) => { const r = call(s, type, fields); return r.success ? '' : r.error.message; };
for (const mode of ['open', 'answered', 'other'] as const) {
  it('L3_FIX1 departure reasons match Release and Sell for ' + mode, () => {
    const { s, n } = guardedItems(mode);
    for (const selling of [false, true]) expect(departureReason(s.city, n, false, selling, s)).toBe(commandReason(s, selling ? 'SELL_NPC' : 'RELEASE_NPC', { npcId: n.character.id }));
  });
  it('L3_FIX1 Mansion role reasons match the real command for ' + mode, () => {
    const { s, n } = guardedItems(mode, true), row = mansionRoleOptions(s.city, s.npcs, n, s).find(row => row.role === null)!;
    expect(row.reason).toBe(commandReason(s, 'SET_ROLE', { npcId: n.character.id, role: null }));
  });
  it('L3_FIX1 Mansion room reasons match the real command for ' + mode, () => {
    const { s, n } = guardedItems(mode, true), row = mansionRoomChoices(s.city, s.npcs, n, s).find(row => row.id === 'room-3')!;
    expect(row.reason).toBe(commandReason(s, 'MOVE_TO_ROOM', { npcId: n.character.id, roomId: row.id }));
  });
  it('L3_FIX1 training reasons match the real command for ' + mode, () => {
    const { s, n } = guardedItems(mode, true), row = mansionTrainingView(s.city, s.npcs, s.player, false, s).candidates.find(row => row.id === n.character.id)!.options.find(row => row.skill === 'combat')!;
    expect(row.reason).toBe(commandReason(s, 'SET_TRAINING', { npcId: n.character.id, skill: row.skill }));
  });
}
it('L3_FIX1 departure and Mansion reasons retain refusal precedence with an open scene', () => {
  for (const mansion of [false, true]) {
    const { s, n } = guardedItems('open', mansion), npcId = n.character.id;
    s.player.actions.entries = [{ seq: 0, action: 'date', npcId, outcome: 'refused' }]; s.player.actions.pending = { seq: 0, action: 'date', npcId, part: null };
    if (!mansion) expect(departureReason(s.city, n, false, false, s)).toBe(commandReason(s, 'RELEASE_NPC', { npcId }));
    else {
      expect(mansionRoleOptions(s.city, s.npcs, n, s).find(row => row.role === null)!.reason).toBe(commandReason(s, 'SET_ROLE', { npcId, role: null }));
      expect(mansionRoomChoices(s.city, s.npcs, n, s).find(row => row.id === 'room-3')!.reason).toBe(commandReason(s, 'MOVE_TO_ROOM', { npcId, roomId: 'room-3' }));
      expect(mansionTrainingView(s.city, s.npcs, s.player, false, s).candidates.find(row => row.id === npcId)!.options[0].reason).toBe(commandReason(s, 'SET_TRAINING', { npcId, skill: null }));
    }
  }
});
