import { expect, it } from 'vitest';
import * as core from '@haven/core';
import { deserializeCharacterLifeSave, serializeCharacterLifeSave, recordsToSession, sessionToRecords } from '@haven/persistence';
import { executeCharacterLifeCommand } from '../character-life-command.js';
import { runInteractionWeek } from '../npc-interaction-week.js';
import { runArcStep } from '../npc-arcs-week.js';
import { runBondStep, runIntentStep } from '../npc-bonds-week.js';
import { checkNtrInvariants } from './guard-bot/properties.js';
import { mainFixture } from './fixtures/p7e-e2-path-diff.js';

type S = core.CharacterLifeSessionState;
const npc = (s: S, index = 0) => s.npcs[index];
function fixture(count = 1): S {
  const s = mainFixture('hall-39', count);
  s.city.world.week = 30; s.player.actions = core.createPlayerActionLog(30); s.player.road = { light: 0, dark: 0, trait: null };
  for (const n of s.npcs) {
    Object.assign(n.character.relationshipToPlayer, { affection: 80, attraction: 80, familiarity: 100, trust: 100, fear: 0, resentment: 0 });
    Object.assign(n.character.needs, { intimacy: 100, recognition: 100 });
    Object.assign(n.character.emotions, { jealousy: 20, sadness: 0, joy: 0, shame: 0 });
    Object.assign(n.life, { mind: 0, stress: 0, arousal: 0, lust: 0, working: true, hobbies: ['reading', 'cooking'] });
    n.household.notice = null; n.household.obedience = 100;
    n.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
    n.interaction = core.createNpcInteraction(); n.arc = { stage: 0, stageWeek: 1, road: null }; n.secret = null;
    n.ntr = core.emptyNtr();
  }
  npc(s).ntr.lanes = [{ id: 'strangers', live: 75, core: 75 }];
  npc(s).ntr.lastTier = 'corrupted'; npc(s).ntr.letGo = true; return s;
}
function bytes(s: S): string {
  const r = serializeCharacterLifeSave(s); expect(r.success, 'E3A hooks valid Planning setup').toBe(true);
  if (!r.success) throw Error(r.error.message); return r.text;
}
function reload(s: S): S {
  const r = deserializeCharacterLifeSave(bytes(s)); expect(r).toStrictEqual({ success: true, state: s });
  if (!r.success) throw Error(r.error.message); return r.state;
}
function closing(s: S): S {
  const n = structuredClone(reload(s)); n.npcs = n.npcs.map(row => structuredClone(row)); n.city.world.week++; n.city.phase = 'report'; return n;
}
function week(s: S) {
  const before = bytes(s), n = closing(s), out = runInteractionWeek(n, { week: n.city.world.week, seed: n.city.world.worldMetadata.worldSeed });
  expect(bytes(s)).toBe(before); expect(checkNtrInvariants(n)).toBe(null); return out;
}
function entry(s: S, index: number) { s.player.actions.entries.push({ seq: s.player.actions.entries.length, action: 'talk', npcId: npc(s, index).character.id, outcome: 'done' }); }
const input = (s: S) => ({ week: s.city.world.week, seed: s.city.world.worldMetadata.worldSeed });
const LET_GO = { success: false, error: { code: 'LET_GO', message: 'She is no longer your partner.' } };

it.each([false, true])('E3A_R07 freezes neglect whether attention=%s', attended => {
  const s = fixture(); npc(s).interaction.weeksNeglected = 7; if (attended) entry(s, 0);
  expect(npc(week(s).session).interaction.weeksNeglected).toBe(7);
});
it('E3A_R07 let-go attention does not make another NPC jealous', () => {
  const s = fixture(2); entry(s, 0);
  expect(week(s).session.npcs.map(n => n.character.emotions.jealousy)).toStrictEqual([20, 15]);
});
it('E3A_R07 let-go NPC neither receives jealousy nor its ordinary Player decay', () => {
  const s = fixture(2); entry(s, 1);
  expect(week(s).session.npcs.map(n => n.character.emotions.jealousy)).toStrictEqual([20, 15]);
});
it('E3A_R07 empty attention leaves let-go jealousy unchanged', () => {
  const s = fixture(); expect(npc(week(s).session).character.emotions.jealousy).toBe(20);
});
it('E3A_R07 Player jealousy cannot raise rivalry involving let-go', () => {
  const s = fixture(2); s.npcs.forEach(n => { n.character.emotions.jealousy = 100; });
  s.bonds = [{ a: npc(s).character.id, b: npc(s, 1).character.id, closeness: 20, rivalry: 10, lovers: false, since: 1 }];
  const before = bytes(s), n = structuredClone(s); runBondStep(n, input(n));
  expect(n.bonds[0].rivalry).toBe(9); expect(bytes(s)).toBe(before);
});
it('E3A_R07 public intent scores omit Seek Player for let-go', () => {
  const s = fixture(), n = npc(s); n.life.arousal = 100; n.character.needs.intimacy = 0;
  const before = bytes(s);
  expect(core.intentScores(s, n).filter(row => row.id === 'seekPlayer')).toStrictEqual([]); expect(bytes(s)).toBe(before);
});
it('E3A_R07 let-go cannot consume either request or unasked capacity', () => {
  const s = fixture(), n = npc(s); n.life.arousal = 100; n.character.needs.intimacy = 0;
  const before = bytes(s), next = structuredClone(s);
  expect(runIntentStep(next, input(next))).toStrictEqual({ requests: [], unasked: [] });
  expect(npc(next).household.notice).toBe(null); expect(bytes(s)).toBe(before);
});
it('E3A_R04 imported residual request clears with no expiry loss or report', () => {
  const s = fixture(); npc(s).household.notice = 'request'; npc(s).character.emotions.sadness = 50;
  const out = week(s), n = npc(out.session);
  expect([n.character.relationshipToPlayer.affection, n.character.emotions.sadness, n.household.notice, out.report?.expired ?? []])
    .toStrictEqual([80, 45, null, []]);
});
it.each([0, 4] as const)('E3A_ARC let-go stage%s and Player road reward remain frozen', stage => {
  const s = fixture(); npc(s).arc = { stage, stageWeek: 1, road: stage === 4 ? 'light' : null };
  const before = bytes(s), next = structuredClone(s), expectedArc = structuredClone(npc(s).arc);
  expect(runArcStep(next, input(next))).toStrictEqual({ arcs: [], trait: undefined });
  expect(npc(next).arc).toStrictEqual(expectedArc); expect(next.player.road).toStrictEqual({ light: 0, dark: 0, trait: null });
  expect(bytes(s)).toBe(before);
});
it('E3A_R02 imported paid refusal cannot Force a let-go NPC', () => {
  const s = fixture(), id = npc(s).character.id;
  s.player.actions.entries = [{ seq: 0, npcId: id, action: 'intimacy', outcome: 'refused' }];
  s.player.actions.pending = { seq: 0, npcId: id, action: 'intimacy', part: 'hand' };
  const loaded = reload(s), stored = sessionToRecords('letgo-refusal', loaded), storedBefore = JSON.stringify(stored);
  const next = recordsToSession(stored); expect(next).toStrictEqual(loaded); expect(JSON.stringify(stored)).toBe(storedBefore);
  const before = bytes(next);
  expect(executeCharacterLifeCommand(next, { type: 'ANSWER_REFUSAL', expectedRevision: next.city.revision, choice: 'force' })).toStrictEqual(LET_GO);
  expect(bytes(next)).toBe(before); expect(core.actionPointsLeft(next)).toBe(4);
});
it('E3A_R04 imported let-go request cannot accept intimacy', () => {
  const s = fixture(); npc(s).household.notice = 'request'; const loaded = reload(s), before = bytes(loaded);
  expect(executeCharacterLifeCommand(loaded, { type: 'ANSWER_NOTICE', expectedRevision: loaded.city.revision, npcId: npc(loaded).character.id, choice: 'accept', part: 'hand' }))
    .toStrictEqual(LET_GO); expect(bytes(loaded)).toBe(before);
});
it('E3A_R04 declining an imported residual let-go request only clears it', () => {
  const s = fixture(); npc(s).household.notice = 'request'; const expected = structuredClone(s);
  expected.city.revision++; npc(expected).household.notice = null;
  const out = executeCharacterLifeCommand(s, { type: 'ANSWER_NOTICE', expectedRevision: s.city.revision, npcId: npc(s).character.id, choice: 'decline' });
  expect(out).toStrictEqual({ success: true, next: expected }); expect(npc(s).household.notice).toBe('request');
});
it('E3A_ACTIONS LetGo closes romance while Talk Praise Discipline and Order rest still work', () => {
  let s = fixture(); npc(s).postTileId = 'field-1'; const before = bytes(s), id = npc(s).character.id;
  for (const action of ['date', 'intimacy'] as const) {
    expect(executeCharacterLifeCommand(s, { type: 'NPC_ACTION', expectedRevision: s.city.revision, npcId: id, action, ...(action === 'intimacy' ? { part: 'hand' } : {}) }))
      .toStrictEqual(LET_GO); expect(bytes(s)).toBe(before);
  }
  for (const action of ['talk', 'praise', 'discipline', 'orderRest']) {
    const out = executeCharacterLifeCommand(s, { type: 'NPC_ACTION', expectedRevision: s.city.revision, npcId: id, action });
    expect(out.success).toBe(true); if (!out.success) throw Error(out.error.message); s = out.next; expect(checkNtrInvariants(s)).toBe(null);
  }
  expect(s.player.actions.entries.map(row => row.action)).toStrictEqual(['talk', 'praise', 'discipline', 'orderRest']);
  expect(core.actionPointsLeft(s)).toBe(1); expect(npc(s).ntr.letGo).toBe(true);
});
it('E3A_INTEGRATED LetGo state survives real END_WEEK without neglect or arc advancement', () => {
  const s = fixture(); npc(s).interaction.weeksNeglected = 9; const before = bytes(s);
  const out = executeCharacterLifeCommand(reload(s), { type: 'END_WEEK', expectedRevision: s.city.revision, expectedWeek: s.city.world.week });
  expect(out.success).toBe(true); if (!out.success) throw Error(out.error.message);
  expect([npc(out.next).interaction.weeksNeglected, npc(out.next).arc, npc(out.next).ntr.letGo])
    .toStrictEqual([9, { stage: 0, stageWeek: 1, road: null }, true]);
  expect(out.report?.interactions?.requests ?? []).toStrictEqual([]); expect(out.report?.interactions?.arcs ?? []).toStrictEqual([]);
  expect(checkNtrInvariants(out.next)).toBe(null); expect(bytes(s)).toBe(before);
});
