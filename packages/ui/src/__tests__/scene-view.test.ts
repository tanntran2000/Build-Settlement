import { expect, it } from 'vitest';
import * as core from '@haven/core';
import { answerSceneAvailability } from '../../../simulation/src/npc-lipstick-command.js';
import { interactionReportGroups } from '../report-letters.js';
import { call, fixture, npc, ok, reload } from '../../../simulation/src/__tests__/lipstick-fixture.js';
const modules = import.meta.glob<Record<string, unknown>>('../scene-view.ts', { eager: true });
const api = Object.values(modules)[0] ?? {};
function view(s: core.CharacterLifeSessionState): any {
  expect(typeof api.sceneView, 'scene view API').toBe('function');
  return (api.sceneView as (s: core.CharacterLifeSessionState) => unknown)(s);
}
function open(mood: core.ClueScene['mood'] = 'middle', lips: core.ClueScene['lips'] = 'smeared') {
  const s = fixture(); npc(s).ntr.lanes[0].live = 30; npc(s).ntr.lastSceneWeek = s.city.world.week;
  s.player.scene = { npcId: npc(s).character.id, kind: 'away', laneId: 'strangers', week: s.city.world.week, mood, colour: lips ? 'cherry' : null, lips, act: 'kissing', answer: null, view: null };
  return s;
}
it('L3_06 scenes are enabled only with the answering UI released', () => { expect(core.NPC_LIPSTICK.scene.enabled).toBe(true); });
it.each(['light', 'middle', 'dark'] as const)('L3_07 %s opening has the exact scene and clue and does not name a man', mood => {
  const s = open(mood), result = view(s);
  const opening = { light: 'You come back with two warm pies. She stands too straight, and a man by the wall studies his boots.', middle: 'You come back with two warm pies. A man by the wall wipes his mouth, and she laughs before you speak.', dark: 'You come back with two warm pies. A man steps back from her, slowly. She takes her pie and holds your eyes.' };
  const clue = { light: 'Her cherry lipstick runs past her lips. She has wiped it in haste.', middle: 'Her cherry lipstick is smudged at one corner.', dark: 'Her cherry lipstick is smeared, and she does not seem to mind.' };
  expect(result.opening).toBe(opening[mood]); expect(result.clue).toBe(clue[mood]); expect(result.result).toEqual([]);
  expect(result.buttons[0].label).toBe('Ask her: ' + core.truthPercent(npc(s), s.player.scene!) + ' % that she tells the truth');
});
it('L3_08 every answer repeats the command availability, including refusal and exhausted points', () => {
  const s = open();
  for (const blocked of ['none', 'points', 'refusal']) {
    s.player.actions.entries = blocked === 'none' ? [] : Array.from({ length: 5 }, (_, seq) => ({ seq, action: 'talk' as const, npcId: npc(s).character.id, outcome: 'done' as const }));
    s.player.actions.pending = blocked === 'refusal' ? { npcId: npc(s).character.id, seq: 4 } as never : null;
    for (const button of view(s).buttons) expect(button.reason).toBe(answerSceneAvailability(s, { type: 'ANSWER_SCENE', expectedRevision: s.city.revision, answer: button.answer })?.message ?? null);
  }
});
it('L3_09 an answer and reload preserve exact text without mutating or rolling', () => {
  const s = open('dark', 'untouched'), next = ok(s, 'ANSWER_SCENE', { answer: 'ask' }).next, before = JSON.stringify(next);
  expect(view(next).result).toEqual(['"A stranger," she says, as if you had asked about the weather.']);
  expect(view(reload(next))).toStrictEqual(view(next)); expect(JSON.stringify(next)).toBe(before);
});
it('L3_10 follow uses the stored Peek view, and a noticed answer adds its exact line', () => {
  const s = open(); s.player.scene!.answer = 'noticed'; s.player.scene!.view = 'both';
  expect(view(s).result).toEqual(['You follow him in secret. It was a stranger.', core.NPC_NTR.text.view.both.replaceAll('{name}', npc(s).character.name).replaceAll('{man}', 'a stranger'), 'She saw you follow him.']);
});
it('L3_11 Letters keep Tsundere and unanswered-scene lines under her name', () => {
  const s = open(), rows = [{ npcId: npc(s).character.id, line: 'tsundere' as const, text: core.LIPSTICK_TEXT.scolded.replaceAll('{name}', npc(s).character.name) }, { npcId: npc(s).character.id, line: 'scene' as const, text: core.LIPSTICK_TEXT.unanswered.replaceAll('{name}', npc(s).character.name) }];
  expect(interactionReportGroups({ week: s.city.world.week, interactions: { body: rows } } as never, s.npcs)[0].lines).toEqual(rows.map(r => r.text));
});

import { npcNtrView } from '../npc-ntr-view.js';
import { npcBondsView } from '../npc-bonds-view.js';
function guarded(mode: 'open' | 'answered' | 'other') {
  let s = fixture(2);
  for (const n of s.npcs) {
    n.ntr.lanes[0].live = 100; n.secret = { id: 'spy', sinceWeek: s.city.world.week - 1, revealed: true, answer: null };
    n.ntr.planned = { week: s.city.world.week, kind: 'encounter', laneId: 'strangers', venue: 'slum', part: 'mouth', absent: true };
    n.ntr.confrontations = [{ id: 'prior', week: s.city.world.week, laneId: 'strangers', kind: 'encounter' }];
  }
  npc(s).ntr.lastSceneWeek = s.city.world.week;
  s.player.scene = { npcId: npc(s).character.id, kind: 'away', laneId: 'strangers', week: s.city.world.week, mood: 'middle', colour: null, lips: null, act: 'kissing', answer: null, view: null };
  if (mode === 'answered') s = ok(s, 'ANSWER_SCENE', { answer: 'silent' }).next;
  expect(core.isLiveCharacterLifeSessionState(s)).toBe(true);
  return { s, id: npc(s, mode === 'other' ? 1 : 0).character.id };
}
const dispatchReason = (s: core.CharacterLifeSessionState, type: string, fields: Record<string, unknown>) => { const r = call(s, type, fields); return r.success ? null : r.error.message; };
for (const mode of ['open', 'answered', 'other'] as const) {
  it('L3_FIX1 NTR choices match the real command for ' + mode, () => {
    const { s, id } = guarded(mode), v = npcNtrView(s, id)!;
    for (const row of v.choices) expect(row.reason).toBe(dispatchReason(s, 'NTR_CHOOSE', { npcId: id, choice: row.choice }));
  });
  it('L3_FIX1 confrontations match the real command for ' + mode, () => {
    const { s, id } = guarded(mode), v = npcNtrView(s, id)!;
    for (const card of v.confrontations) for (const row of card.choices) expect(row.reason).toBe(dispatchReason(s, 'NTR_CONFRONT', { npcId: id, confrontationId: card.id, answer: row.answer }));
  });
  it('L3_FIX1 boundaries and let go match the real command for ' + mode, () => {
    const { s, id } = guarded(mode), v = npcNtrView(s, id)!;
    for (const row of v.boundaries) for (const kind of ['harassment', 'encounter'] as const) expect(row[kind].reason).toBe(dispatchReason(s, 'NTR_BOUNDARY', { npcId: id, laneId: row.laneId, kind, allowed: true }));
    expect(v.controls.letGo.reason).toBe(dispatchReason(s, 'NTR_LET_GO', { npcId: id }));
  });
  it('L3_FIX1 secret choices match the real command for ' + mode, () => {
    const { s, id } = guarded(mode);
    for (const row of npcBondsView(s, id)!.secret!.choices) expect(row.reason).toBe(dispatchReason(s, 'ANSWER_SECRET', { npcId: id, answer: row.answer }));
  });
}
it('L3_FIX1 scene precedes NTR pending checks while Secret keeps its earlier refusal', () => {
  const { s, id } = guarded('open'); s.player.actions.entries = [{ seq: 0, action: 'date', npcId: id, outcome: 'refused' }];
  s.player.actions.pending = { seq: 0, action: 'date', npcId: id, part: null };
  expect(npcNtrView(s, id)!.controls.letGo.reason).toBe(dispatchReason(s, 'NTR_LET_GO', { npcId: id }));
  for (const row of npcBondsView(s, id)!.secret!.choices) expect(row.reason).toBe(dispatchReason(s, 'ANSWER_SECRET', { npcId: id, answer: row.answer }));
});
