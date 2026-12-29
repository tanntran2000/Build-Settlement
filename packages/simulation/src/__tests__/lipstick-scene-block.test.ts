import { expect, it, vi } from 'vitest';
import * as core from '@haven/core';
import { call, denied, fixture, item, npc, ok, type S } from './lipstick-fixture.js';

function open() { const s = fixture(2); npc(s).ntr.lanes[0].live = 30;
  s.player.scene = { npcId: npc(s).character.id, kind: 'away', laneId: 'strangers', week: s.city.world.week, mood: 'middle', colour: null, lips: null, act: 'kissing', answer: null, view: null }; return s; }
const cases: [string, (s: S) => Record<string, unknown>][] = [
  ['NPC_ACTION', () => ({ action: 'talk' })], ['APPLY_LIPSTICK', s => ({ itemId: item(s, 'cherry-lipstick') })],
  ['SET_BASIC', () => ({ piece: 'rags', on: false })], ['ANSWER_SECRET', () => ({ answer: 'accept' })],
  ['APPLY_CARE', () => ({ itemId: 1, part: 'hand' })], ['SURGERY', () => ({ tileId: 'service-1', part: 'hand' })], ['GIVE_ITEM', () => ({ itemId: 1 })],
  ['NTR_CHOOSE', () => ({ choice: 'peek' })], ['NTR_CONFRONT', () => ({ confrontationId: 'old', answer: 'plead' })], ['NTR_BOUNDARY', () => ({ laneId: 'strangers', kind: 'encounter', allowed: true })], ['NTR_LET_GO', () => ({})],
  ['SET_TRAINING', () => ({ skill: null })], ['SET_ROLE', () => ({ role: null })], ['MOVE_TO_ROOM', () => ({ roomId: 'room-3' })],
  ['SELL_NPC', () => ({})], ['RELEASE_NPC', () => ({})], ['ASSIGN_NPC', () => ({ tileId: 'field-1' })], ['UNASSIGN_NPC', () => ({})], ['SET_POST_LEAD', () => ({})], ['MOVE_NPC_HOME', () => ({ homeTileId: 'house-5' })],
];
it.each(cases)('L2.3 %s blocks only the scene NPC with the fixed sentence', (type, fields) => {
  const s = open(), values = fields(s); denied(s, type, { npcId: npc(s).character.id, ...values }, 'SCENE_OPEN');
  expect(call(s, type, { npcId: npc(s).character.id, ...values })).toMatchObject({ error: { message: 'Answer the scene with her first.' } });
  const other = call(s, type, { npcId: npc(s, 1).character.id, ...values }); if (!other.success) expect(other.error.code).not.toBe('SCENE_OPEN');
});
it.each(['EQUIP_ITEM', 'UNEQUIP_ITEM'])('L2.3 %s checks the NPC characterId, not the Lord or another NPC', type => {
  const s = open(), id = item(s, 'common-ring'), fields = type === 'EQUIP_ITEM' ? { itemId: id } : { slot: 'ring' };
  denied(s, type, { characterId: npc(s).character.id, ...fields }, 'SCENE_OPEN');
  const other = call(s, type, { characterId: npc(s, 1).character.id, ...fields }); if (!other.success) expect(other.error.code).not.toBe('SCENE_OPEN');
});
it('L2.3 ANSWER_NOTICE and REPLACE cannot remove or alter her while the scene is open', () => {
  const s = open(); npc(s).household.notice = 'renewal'; denied(s, 'ANSWER_NOTICE', { npcId: npc(s).character.id, choice: 'release' }, 'SCENE_OPEN');
  (npc(s).postTileId = 'field-1', Reflect.set(npc(s), 'postLead', npc(s).postTileId !== null), npc(s).postTileId); denied(s, 'REPLACE', { tileId: 'field-1', typeId: 'ranch' }, 'SCENE_OPEN');
  expect(ok(s, 'NPC_ACTION', { npcId: npc(s, 1).character.id, action: 'talk' }).next.player.scene).toStrictEqual(s.player.scene);
});
it('L2.3 shipped switch is on and explicitly switching it off prevents new scenes', async () => {
  expect(core.NPC_LIPSTICK.scene.enabled).toBe(true);
  vi.resetModules();
  vi.doMock('../../../core/src/data/npc-lipstick.json', async importOriginal => {
    const actual = await importOriginal<{ default: typeof core.NPC_LIPSTICK }>();
    return { default: { ...actual.default, scene: { ...actual.default.scene, enabled: false } } };
  });
  try {
    const off = await import('@haven/core'), { executeCharacterLifeCommand } = await import('../character-life-command.js');
    expect(off.NPC_LIPSTICK.scene.enabled).toBe(false);
    const s = fixture(); npc(s).ntr.lanes[0].live = 100; npc(s).ntr.doorstep = { week: s.city.world.week - 1, laneId: 'strangers', colour: 'cherry' };
    const result = executeCharacterLifeCommand(s, { type: 'NPC_ACTION', expectedRevision: s.city.revision, npcId: npc(s).character.id, action: 'talk' });
    expect(result.success).toBe(true); if (!result.success) throw Error(result.error.message);
    expect(result.next.player.scene).toBeNull();
  } finally { vi.doUnmock('../../../core/src/data/npc-lipstick.json'); vi.resetModules(); }
});
