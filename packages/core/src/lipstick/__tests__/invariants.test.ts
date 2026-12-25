import { expect, it } from 'vitest';
import { writeFileSync } from 'node:fs';
import * as core from '../../index.js';
import { withNpcs, NPC_TEST_KEYS } from '../../__tests__/helpers/npcs.js';

// Catches malformed/expired fields and cross-record scene claims, including a departed print author.
function feature<T>(name: string): T { const fn = Reflect.get(core, name); expect(fn, name).toBeTypeOf('function'); return fn as T; }
function session() {
  const created = core.createCharacterLifeSession(2026, { ...structuredClone(core.DEFAULT_PLAYER_DRAFT), currentName: 'Trial Lord' });
  if (!created.success) throw Error(created.error.message);
  return withNpcs(created.value, NPC_TEST_KEYS.slice(0, 1));
}
const print = () => ({ from: 'departed-npc', name: 'Mira', colour: 'cherry', region: 'hand', untilWeek: 1 });
it('L1.2 accepts a fresh print whose author has departed, and no more than six prints', () => {
  const valid = feature<(raw: unknown, week: number, regions: readonly string[]) => boolean>('isLipPrints');
  expect(valid([print()], 1, ['hand'])).toBe(true); expect(valid([], 1, ['hand'])).toBe(true);
  expect(valid(Array.from({ length: 6 }, print), 1, ['hand'])).toBe(true);
  expect(valid(Array.from({ length: 7 }, print), 1, ['hand'])).toBe(false);
  for (const patch of [{ from: '' }, { name: ' Mira' }, { colour: 'red' }, { region: 'leg' }, { untilWeek: 0 }, { untilWeek: 1.5 }, { extra: true }])
    expect(valid([{ ...print(), ...patch }], 1, ['hand']), JSON.stringify(patch)).toBe(false);
  expect(valid(new Array(1), 1, ['hand'])).toBe(false);
  let reads = 0; const hostile = print(); Object.defineProperty(hostile, 'name', { enumerable: true, get() { reads++; return 'Mira'; } });
  expect(valid([hostile], 1, ['hand'])).toBe(false); expect(reads).toBe(0);
});
it('L1.2 validates exact condition, interaction and route fields and their week boundaries', () => {
  const s = session(), npc = s.npcs[0];
  expect(npc.condition).toMatchObject({ lipstick: null, prints: [], smearWeek: null });
  expect(npc.interaction).toMatchObject({ tsundere: expect.any(Boolean), noticed: null });
  expect(npc.ntr).toMatchObject({ lastSceneWeek: null, doorstep: null });
  const condition = { ...npc.condition, lipstick: { colour: 'peach', untilWeek: 2 }, prints: [print()], smearWeek: 1 };
  expect(core.isNpcCondition(condition, 1)).toBe(true);
  for (const patch of [{ lipstick: { colour: 'red', untilWeek: 2 } }, { lipstick: { colour: 'cherry', untilWeek: 0 } },
    { lipstick: { colour: 'cherry', untilWeek: 2, extra: 1 } }, { prints: [{ ...print(), region: 'cheek' }] }, { smearWeek: 0 }, { smearWeek: 2 }, { extra: true }])
    expect(core.isNpcCondition({ ...condition, ...patch }, 1), JSON.stringify(patch)).toBe(false);
  for (const noticed of ['scolded', 'pleased', null]) expect(core.isNpcInteraction({ ...npc.interaction, tsundere: true, noticed })).toBe(true);
  expect(core.isNpcInteraction({ ...npc.interaction, tsundere: 1 })).toBe(false);
  expect(core.isNpcInteraction({ ...npc.interaction, noticed: 'yes' })).toBe(false);
  const ntr = { ...npc.ntr, lastSceneWeek: 1, doorstep: { week: 1, laneId: 'strangers', colour: null } };
  expect(core.isNpcNtr(ntr, 2)).toBe(true);
  for (const patch of [{ lastSceneWeek: 3 }, { lastSceneWeek: 0 }, { doorstep: { week: 2, laneId: 'strangers', colour: null } },
    { doorstep: { week: 1, laneId: 'r1', colour: null } }, { doorstep: { week: 1, laneId: 'strangers', colour: 'red' } }])
    expect(core.isNpcNtr({ ...ntr, ...patch }, 2), JSON.stringify(patch)).toBe(false);
});
it('L1.2 accepts every scene discriminant and rejects contradictory clues, weeks, views and lanes', () => {
  const valid = feature<(raw: unknown, state: core.CharacterLifeSessionState) => boolean>('isClueScene');
  const s = session(); s.city.world.week = 2;
  const scene = { npcId: s.npcs[0].character.id, kind: 'door', laneId: 'strangers', week: 1, mood: 'light',
    colour: null, lips: null, act: null, answer: null, view: null };
  expect(valid(null, s)).toBe(true); expect(valid(scene, s)).toBe(true);
  for (const mood of ['light', 'middle', 'dark']) expect(valid({ ...scene, mood }, s)).toBe(true);
  for (const lips of ['smeared', 'forgotten', 'untouched']) expect(valid({ ...scene, colour: 'cherry', lips }, s)).toBe(true);
  for (const act of ['kissing', 'oral']) expect(valid({ ...scene, kind: 'away', week: 2, act }, s)).toBe(true);
  for (const answer of ['truth', 'excuse', 'silent']) expect(valid({ ...scene, answer }, s)).toBe(true);
  const view = Object.keys(core.NPC_NTR.peek.views)[0];
  for (const answer of ['followed', 'noticed']) expect(valid({ ...scene, answer, view }, s)).toBe(true);
  for (const patch of [{ npcId: 'missing' }, { laneId: 'r1' }, { kind: 'other' }, { week: 2 }, { mood: 'bright' },
    { colour: 'cherry' }, { colour: 'red', lips: 'smeared' }, { lips: 'smeared' }, { act: 'kissing' },
    { kind: 'away', week: 2 }, { kind: 'away', week: 1, act: 'kissing' }, { answer: 'ask' }, { answer: 'followed' },
    { answer: 'noticed', view: 'unknown' }, { view }, { extra: true }]) expect(valid({ ...scene, ...patch }, s), JSON.stringify(patch)).toBe(false);
});
it('L1.2 validates player prints and bathe/sceneFollow action records through the whole session', () => {
  const s = session(); Object.assign(s.player, { prints: [print()], scene: null });
  expect(core.isCharacterLifeSessionState(s)).toBe(true);
  s.player.actions.entries = [{ seq: 0, action: 'bathe' as core.LogAction, npcId: null, outcome: 'done' }];
  expect(core.isCharacterLifeSessionState(s)).toBe(true);
  s.player.actions.entries[0].npcId = s.npcs[0].character.id; expect(core.isCharacterLifeSessionState(s)).toBe(false);
  s.player.actions.entries[0].action = 'sceneFollow' as core.LogAction; expect(core.isCharacterLifeSessionState(s)).toBe(true);
  s.player.actions.entries[0].npcId = null; expect(core.isCharacterLifeSessionState(s)).toBe(false);
  s.player.actions.entries = []; s.player.prints[0].untilWeek = 0; expect(core.isCharacterLifeSessionState(s)).toBe(false);
});
it('L1.2 draws the independent Tsundere stream for 14-16 percent of 10000 IDs', () => {
  const draw = feature<(seed: number, id: string) => boolean>('drawTsundere');
  let total = 0;
  for (let i = 0; i < 10000; i++) { const id = 'trial-' + i, value = draw(2026, id); expect(draw(2026, id)).toBe(value); total += Number(value); }
  expect(total).toBeGreaterThanOrEqual(1400); expect(total).toBeLessThanOrEqual(1600);
  if (process.env.LIPSTICK_MEASURE_DIR) writeFileSync(process.env.LIPSTICK_MEASURE_DIR + '/tsundere-frequency.json', JSON.stringify({ seed: 2026, ids: 10000, tsundere: total, percent: total / 100 }, null, 2) + '\n');
  expect(core.createNpcInteraction()).toMatchObject({ tsundere: false, noticed: null });
  expect(Reflect.apply(core.createNpcInteraction, null, [true])).toMatchObject({ tsundere: true, noticed: null });
  for (let i = 0; i < 500; i++) { const npc = core.generateNpc(i, 1, 'guild', 0).npc; expect(npc.interaction.tsundere).toBe(draw(i, npc.character.id)); }
});

const expiryCases: { owner: 'lord-print' | 'npc-print' | 'lipstick'; colour: core.LipstickColour; weeks: number }[] = [
  { owner: 'lord-print', colour: 'cherry', weeks: 1 }, { owner: 'lord-print', colour: 'peach', weeks: 2 },
  { owner: 'npc-print', colour: 'cherry', weeks: 1 }, { owner: 'npc-print', colour: 'peach', weeks: 2 },
  { owner: 'lipstick', colour: 'cherry', weeks: 4 }, { owner: 'lipstick', colour: 'strawberry', weeks: 2 },
];
const expiryEdges = expiryCases.flatMap(row => [
  { ...row, edge: 'last valid', offset: row.weeks - 1, accepted: true },
  { ...row, edge: 'first invalid', offset: row.weeks, accepted: false },
]);

it.each(expiryEdges)('TASK-54 $owner $colour $edge week through core guards', ({ owner, colour, offset, accepted }) => {
  const s = session(), week = s.city.world.week, untilWeek = week + offset;
  if (owner === 'lipstick') s.npcs[0].condition.lipstick = { colour, untilWeek };
  else {
    const prints: core.LipPrint<'hand'>[] = [{ ...print(), colour, region: 'hand', untilWeek }];
    if (owner === 'lord-print') s.player.prints = prints;
    else s.npcs[0].condition.prints = prints;
    expect(core.isLipPrints(prints, week, ['hand'])).toBe(accepted);
  }
  if (owner !== 'lord-print') expect(core.isNpcCondition(s.npcs[0].condition, week)).toBe(accepted);
  expect(core.isCharacterLifeSessionState(s)).toBe(accepted);
});
