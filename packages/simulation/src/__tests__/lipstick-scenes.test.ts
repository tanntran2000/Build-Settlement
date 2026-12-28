import { expect, it, vi } from 'vitest';
import * as core from '@haven/core';
const modules = import.meta.glob<Record<string, unknown>>('../npc-lipstick-command.ts', { eager: true });
const scenes = Object.values(modules)[0] ?? {};
import { runNtrStep } from '../npc-ntr-week.js';
import { call, denied, fixture, gag, item, npc, ok, reload, seedFor, tavern, wear, type S } from './lipstick-fixture.js';

vi.mock('../../../core/src/data/npc-lipstick.json', async load => {
  const module = await load<{ default: core.NpcLipstickCatalog }>();
  return { default: { ...module.default, scene: { ...module.default.scene, enabled: true } } };
});
type Before = { tier: core.NtrTier; affection: number };
const before = (s: S): Before => ({ tier: core.npcLevel(npc(s).ntr).tier, affection: npc(s).character.relationshipToPlayer.affection });
function api(name: string, ...args: unknown[]) {
  const fn = Reflect.get(scenes, name) as ((...v: unknown[]) => unknown) | undefined;
  expect(typeof fn, 'scene API ' + name).toBe('function'); return fn!(...args);
}
function route(count = 1) { const s = tavern(fixture(count)); for (const n of s.npcs) { n.ntr.lanes[0].live = 30; n.ntr.lastTier = 'curious'; } return s; }
function away(s = route()) {
  seedFor(s, seed => core.npcLifeRandom(seed, `scene-away:${s.city.world.week}:0`)() < 0.1);
  api('maybeAwayScene', s, npc(s), 0, before(s)); expect(s.player.scene).not.toBeNull(); return s;
}
function open(s = route(), lips: core.ClueScene['lips'] = null): S {
  s.player.scene = { npcId: npc(s).character.id, kind: 'away', laneId: 'strangers', week: s.city.world.week, mood: 'middle', colour: lips === null ? null : 'cherry', lips, act: 'kissing', answer: null, view: null };
  npc(s).ntr.lastSceneWeek = s.city.world.week; return s;
}
it.each([[0, [7500, 2500, 0]], [100, [1500, 2500, 6000]]] as const)('L2.3 lipsState at Mind %i has the exact distribution', (mind, want) => {
  const fn = Reflect.get(core, 'lipsState') as ((mind: number, draw: number) => string) | undefined; expect(typeof fn).toBe('function');
  const counts = { smeared: 0, forgotten: 0, untouched: 0 };
  for (let i = 0; i < 10000; i++) counts[fn!(mind, (i + 0.5) / 10000) as keyof typeof counts]++;
  expect(Object.values(counts)).toStrictEqual(want);
});
it.each(['pure', 'mansion', 'off-route', 'let-go', 'same-week', 'cooldown', 'loyal', 'gag'] as const)('L2.3 no away scene for %s', kind => {
  const s = route();
  if (kind === 'pure') npc(s).ntr.lanes[0].live = 24;
  if (kind === 'mansion') { npc(s).household.home = 'estate-1'; npc(s).household.room = 'room-3'; }
  if (kind === 'off-route') Object.assign(npc(s).character.relationshipToPlayer, { affection: 0, attraction: 0 });
  if (kind === 'let-go') npc(s).ntr.letGo = true;
  if (kind === 'same-week') open(s);
  if (kind === 'cooldown') npc(s).ntr.lastSceneWeek = s.city.world.week - 1;
  if (kind === 'loyal') npc(s).character.relationshipToPlayer.affection = 81;
  if (kind === 'gag') gag(s);
  seedFor(s, seed => core.npcLifeRandom(seed, `scene-away:${s.city.world.week}:0`)() < 0.1);
  const bytes = JSON.stringify(s); api('maybeAwayScene', s, npc(s), 0, before(s)); expect(JSON.stringify(s)).toBe(bytes);
});
it('L2.3 away records one act as cheating, gives only that lane 3 Live and keeps the Date result', () => {
  const s = route(); const affection = npc(s).character.relationshipToPlayer.affection; away(s);
  const scene = s.player.scene!; expect(scene).toMatchObject({ kind: 'away', week: s.city.world.week, npcId: npc(s).character.id, answer: null, view: null });
  expect(['kissing', 'oral']).toContain(scene.act); expect(npc(s).body.mouth?.acts[scene.act!]?.strangers).toBe(1); expect(npc(s).body.mouth?.how.cheating).toBe(1);
  expect(npc(s).ntr.lanes[0].live).toBe(33); expect(npc(s).character.relationshipToPlayer.affection).toBe(affection);
  expect(reload(s).player.scene).toStrictEqual(scene);
});
it('L2.3 allowed man has shared history, sharing 3 Live and exactly the approved History line', () => {
  const s = route(); npc(s).ntr.boundaries.strangers = { harassment: false, encounter: true };
  seedFor(s, seed => core.npcLifeRandom(seed, `scene-away:${s.city.world.week}:0`)() < 0.1); api('maybeAwayScene', s, npc(s), 0, before(s));
  expect(s.player.scene).toBeNull(); expect(npc(s).ntr.sharing.live).toBe(3); expect(npc(s).ntr.lanes[0].live).toBe(30);
  expect(npc(s).body.mouth?.how.shared).toBe(1); expect(npc(s).body.mouth?.how.cheating).toBe(0);
  expect(npc(s).life.history.recent).toStrictEqual([{ week: s.city.world.week, kind: 'With a stranger while you were away, as you allowed.' }]);
});
it('L2.3 Review Focus 1: a fresh colour after Encounter cannot invent a smear', () => {
  const s = route(); npc(s).ntr.doorstep = { week: s.city.world.week - 1, laneId: 'strangers', colour: null }; wear(s, 'cherry');
  seedFor(s, seed => core.npcLifeRandom(seed, `scene-door:${s.city.world.week}:${npc(s).character.id}`)() < 0.5);
  const next = ok(s, 'NPC_ACTION', { npcId: npc(s).character.id, action: 'talk' }).next;
  expect(next.player.scene).toMatchObject({ kind: 'door', colour: null, lips: null, act: null, week: s.city.world.week - 1 }); expect(npc(next).condition.smearWeek).toBeNull();
});
it('L2.3 door consumes only the first Talk/Gift/Order rest opportunity', () => {
  const s = route(); (npc(s).postTileId = 'field-1', Reflect.set(npc(s), 'postLead', npc(s).postTileId !== null), npc(s).postTileId); npc(s).ntr.doorstep = { week: s.city.world.week - 1, laneId: 'strangers', colour: 'peach' };
  seedFor(s, seed => core.npcLifeRandom(seed, `scene-door:${s.city.world.week}:${npc(s).character.id}`)() >= 0.5);
  const first = ok(s, 'NPC_ACTION', { npcId: npc(s).character.id, action: 'orderRest' }).next; expect(first.player.scene).toBeNull(); expect(npc(first).ntr.doorstep).toBeNull();
  const id = item(first, 'common-ring'); expect(ok(first, 'NPC_ACTION', { npcId: npc(s).character.id, action: 'gift', itemId: id }).next.player.scene).toBeNull();
});
it.each(['harassment', 'encounter'] as const)('L2.3 only an undiscovered %s can leave a doorstep memory', kind => {
  const s = route(); npc(s).ntr.planned = { week: s.city.world.week, kind, laneId: 'strangers', venue: 'slum', part: 'mouth', absent: kind === 'encounter' };
  wear(s, 'peach'); s.city.world.week++; s.city.phase = 'report'; runNtrStep(s, { week: s.city.world.week, seed: 42 });
  expect(npc(s).ntr.doorstep).toStrictEqual(kind === 'encounter' ? { week: s.city.world.week - 1, laneId: 'strangers', colour: 'peach' } : null);
});
it.each([[null, 55], ['smeared', 65], ['forgotten', 75], ['untouched', 100]] as const)('L2.3 Ask truth percent for %s is %i at Trust 50', (lips, percent) => {
  const s = open(route(), lips), fn = Reflect.get(core, 'truthPercent') as ((n: core.WorldNpc, scene: core.ClueScene) => number) | undefined; expect(typeof fn).toBe('function');
  expect(fn!(npc(s), s.player.scene!)).toBe(percent); npc(s).character.relationshipToPlayer.trust = 100; if (lips === 'forgotten') expect(fn!(npc(s), s.player.scene!)).toBe(90);
});
it.each([true, false])('L2.3 Ask truth %s opens the card or costs exactly 3 Trust without an action point', truth => {
  const s = open(); seedFor(s, seed => (core.npcLifeRandom(seed, `scene-answer:${s.city.world.week}:${npc(s).character.id}`)() < 0.55) === truth);
  const next = ok(s, 'ANSWER_SCENE', { answer: 'ask' }).next;
  expect(next.player.scene?.answer).toBe(truth ? 'truth' : 'excuse'); expect(core.actionPointsLeft(next)).toBe(5); expect(npc(next).character.relationshipToPlayer.trust).toBe(truth ? 50 : 47);
  expect(npc(next).ntr.confrontations).toStrictEqual(truth ? [{ id: 'scene-' + s.city.world.week, laneId: 'strangers', kind: 'encounter', week: s.city.world.week }] : []);
  expect(npc(next).ntr.discovered).toStrictEqual(truth ? ['strangers'] : []);
});
it('L2.3 silent affects one lane only; a forgotten regular becomes known even after an excuse', () => {
  const s = open(); npc(s).ntr.regulars.push({ id: 'r1', name: 'Aldric', socialClass: 'makers' }); npc(s).ntr.lanes.push({ id: 'r1', live: 30, core: 0 }); s.player.scene!.laneId = 'r1'; s.player.scene!.colour = 'cherry'; s.player.scene!.lips = 'forgotten';
  const next = ok(s, 'ANSWER_SCENE', { answer: 'silent' }).next; expect(npc(next).ntr.lanes.map(l => l.live)).toStrictEqual([30, 32]); expect(npc(next).ntr.discovered).toStrictEqual(['r1']);
  seedFor(s, seed => core.npcLifeRandom(seed, `scene-answer:${s.city.world.week}:${npc(s).character.id}`)() >= 0.75);
  const excuse = ok(s, 'ANSWER_SCENE', { answer: 'ask' }).next; expect(excuse.player.scene?.answer).toBe('excuse'); expect(npc(excuse).ntr.discovered).toStrictEqual(['r1']);
});
it('L2.3 Follow costs 1, preserves one view and its Arousal through reload, and caps caught at 3', () => {
  const s = open(); npc(s).ntr.caught = 3;
  const next = ok(s, 'ANSWER_SCENE', { answer: 'follow' }).next, scene = next.player.scene!;
  expect(['followed', 'noticed']).toContain(scene.answer); expect(core.actionPointsLeft(next)).toBe(4); expect(npc(next).ntr.discovered).toStrictEqual(['strangers']); expect(npc(next).ntr.confrontations).toHaveLength(1);
  expect(next.player.needs.arousal).toBe(Math.min(100, s.player.needs.arousal + core.NPC_NTR.peek.views[scene.view!].playerArousal)); expect(npc(next).ntr.caught).toBe(3);
  const loaded = reload(next); expect(loaded.player.scene).toStrictEqual(scene); denied(loaded, 'ANSWER_SCENE', { answer: 'ask' }, 'NO_SCENE');
});
it('L2.3 smear lasts for the open week; End Week closes scene first, emits one Letters line and clears it', () => {
  const s = route(); wear(s, 'cherry'); seedFor(s, seed => { const r = core.npcLifeRandom(seed, `scene-away:${s.city.world.week}:0`); return r() < 0.1 && (r(), r(), r()) < 0.45; });
  api('maybeAwayScene', s, npc(s), 0, before(s)); expect(npc(s).condition.smearWeek).toBe(s.city.world.week);
  const bytes = JSON.stringify(s), result = ok(s, 'END_WEEK', { expectedWeek: s.city.world.week });
  expect(result.next.player.scene).toBeNull(); expect(npc(result.next).condition.smearWeek).toBeNull(); expect(JSON.stringify(s)).toBe(bytes);
  expect(result.report?.interactions?.body?.filter(r => r.line === 'scene')).toStrictEqual([{ npcId: npc(s).character.id, line: 'scene', text: `You never asked ${npc(s).character.name} about the man. She noticed.` }]);
});
it('L2.3 Review Focus 2: answered Date card does not suppress the next End Week event card', () => {
  const s = open(route(), 'untouched'); npc(s).ntr.planned = { week: s.city.world.week, kind: 'encounter', laneId: 'strangers', venue: 'slum', part: 'mouth', absent: true };
  const answered = ok(s, 'ANSWER_SCENE', { answer: 'ask' }).next; npc(answered).ntr.boundaries.strangers = { harassment: false, encounter: false }; npc(answered).life.mind = 100;
  const next = ok(answered, 'END_WEEK', { expectedWeek: s.city.world.week }).next;
  expect(npc(next).ntr.confrontations.map(c => c.id)).toStrictEqual(['scene-' + s.city.world.week, 'ntr-' + s.city.world.week]); expect(next.player.scene).toBeNull();
});
it('L2.3 Review Focus 3: open and answered saves retain the exact scene without another roll', () => {
  const s = away(), loaded = reload(s); expect(call(loaded, 'ANSWER_SCENE', { answer: 'ask' })).toStrictEqual(call(s, 'ANSWER_SCENE', { answer: 'ask' }));
  const answered = ok(loaded, 'ANSWER_SCENE', { answer: 'silent' }).next; expect(reload(answered)).toStrictEqual(answered); denied(answered, 'ANSWER_SCENE', { answer: 'silent' }, 'NO_SCENE');
});
it('L2.3 Review Focus 4: automatic departure happens after close, and answered departed scenes clear', () => {
  for (const answer of [null, 'silent'] as const) {
    const s = open(); npc(s).household.notice = 'renewal'; s.player.scene!.answer = answer;
    const result = ok(s, 'END_WEEK', { expectedWeek: s.city.world.week }); expect(result.next.npcs).toStrictEqual([]); expect(result.next.player.scene).toBeNull();
    expect(result.report?.interactions?.body?.filter(r => r.line === 'scene').length ?? 0).toBe(answer === null ? 1 : 0);
  }
});
it('L2.3 scene answers refuse atomically without a scene, with extra keys, stale revision or no points', () => {
  denied(route(), 'ANSWER_SCENE', { answer: 'ask' }, 'NO_SCENE'); const s = open();
  denied(s, 'ANSWER_SCENE', { answer: 'ask', extra: true }, 'INVALID_COMMAND'); denied(s, 'ANSWER_SCENE', { answer: 'ask', expectedRevision: -1 }, 'STALE_COMMAND');
  s.player.actions.entries = Array.from({ length: 5 }, (_, seq) => ({ seq, action: 'talk', npcId: npc(s).character.id, outcome: 'done' })); denied(s, 'ANSWER_SCENE', { answer: 'follow' }, 'NO_ACTION_POINTS'); expect(ok(s, 'ANSWER_SCENE', { answer: 'silent' }).next.player.scene?.answer).toBe('silent');
});
it('L2.3 four-week cooldown boundary and another NPC in an answered week', () => {
  const s = route(2), n = npc(s); s.city.world.week = 8; s.player.actions = core.createPlayerActionLog(8); n.ntr.lastSceneWeek = 5;
  const eligible = Reflect.get(core, 'sceneEligible') as (s: S, n: core.WorldNpc) => boolean;
  expect(eligible(s, n)).toBe(false); n.ntr.lastSceneWeek = 4; expect(eligible(s, n)).toBe(true);
  open(s); s.player.scene!.answer = 'silent'; expect(eligible(s, npc(s, 1))).toBe(false);
});
it('L2.3 real successful Date opens Away using tier and affection before the Date', () => {
  const s = route(); npc(s).character.relationshipToPlayer.affection = 78;
  seedFor(s, seed => core.actionRoll(seed, s.city.world.week, 0, 'consent') < 95 && core.npcLifeRandom(seed, `scene-away:${s.city.world.week}:0`)() < 0.1);
  const result = ok(s, 'NPC_ACTION', { npcId: npc(s).character.id, action: 'date' }).next;
  expect(result.player.actions.entries).toStrictEqual([{ seq: 0, npcId: npc(s).character.id, action: 'date', outcome: 'done' }]);
  expect(npc(result).character.relationshipToPlayer.affection).toBe(83); expect(result.player.scene?.kind).toBe('away');
});
it.each([true, false])('L2.3 Follow notices at the 15 percent draw rule (%s)', noticed => {
  const s = open(); seedFor(s, seed => { const draw = core.npcLifeRandom(seed, `scene-answer:${s.city.world.week}:${npc(s).character.id}`); draw(); draw(); draw(); return (draw() < 0.15) === noticed; });
  const next = ok(s, 'ANSWER_SCENE', { answer: 'follow' }).next;
  expect(next.player.scene?.answer).toBe(noticed ? 'noticed' : 'followed'); expect(npc(next).ntr.caught).toBe(noticed ? 1 : 0);
});
it('L2.3 discovered or allowed Encounter never leaves a doorstep clue', () => {
  for (const allowed of [false, true]) {
    const s = route(); npc(s).life.mind = 100; if (allowed) npc(s).ntr.boundaries.strangers = { harassment: false, encounter: true };
    npc(s).ntr.planned = { week: s.city.world.week, kind: 'encounter', laneId: 'strangers', venue: 'slum', part: 'mouth', absent: true };
    s.city.world.week++; s.city.phase = 'report'; runNtrStep(s, { week: s.city.world.week, seed: 42 }); expect(npc(s).ntr.doorstep).toBeNull();
  }
});
it.each(['ask', 'silent', 'follow'] as const)('L2 decision 3c: %s while another NPC has a pending refusal', answer => {
  const s = open(route(2)), other = npc(s, 1).character.id;
  s.player.actions.entries = [{ seq: 0, action: 'date', npcId: other, outcome: 'refused' }];
  s.player.actions.pending = { seq: 0, action: 'date', npcId: other, part: null };
  expect(core.isLiveCharacterLifeSessionState(s)).toBe(true);
  if (answer === 'follow') denied(s, 'ANSWER_SCENE', { answer }, 'REFUSAL_OPEN');
  else {
    const bytes = JSON.stringify(s), next = ok(s, 'ANSWER_SCENE', { answer }).next;
    expect(next.player.scene?.answer).not.toBeNull(); expect(next.player.actions).toStrictEqual(s.player.actions);
    expect(JSON.stringify(s)).toBe(bytes);
  }
});

it.each([false, true])('L3_FIX1 History names an allowed regular only after discovery (%s), including reload', known => {
  let s = route(); const n = npc(s);
  n.ntr.regulars.push({ id: 'r1', name: 'Aldric', socialClass: 'makers' }); n.ntr.lanes.push({ id: 'r1', live: 100, core: 0 });
  if (known) n.ntr.discovered.push('r1');
  s = ok(s, 'NTR_BOUNDARY', { npcId: n.character.id, laneId: 'r1', kind: 'encounter', allowed: true }).next;
  s.city.world.worldMetadata.worldSeed = 9;
  const next = ok(s, 'NPC_ACTION', { npcId: n.character.id, action: 'date', venue: 'tavern' }).next;
  const text = known ? 'With Aldric while you were away, as you allowed.' : 'With a stranger while you were away, as you allowed.';
  expect(next.player.actions.entries.at(-1)?.outcome).toBe('done');
  expect(npc(next).life.history.recent).toContainEqual({ week: s.city.world.week, kind: text });
  expect(npc(reload(next)).life.history.recent).toStrictEqual(npc(next).life.history.recent);
  expect(npc(next).ntr.discovered.includes('r1')).toBe(known);
});
it('L3_FIX1 a saved History line is preserved without rewriting', () => {
  const s = route(); npc(s).life.history.recent.push({ week: s.city.world.week, kind: 'With Aldric while you were away, as you allowed.' });
  expect(npc(reload(s)).life.history.recent).toStrictEqual(npc(s).life.history.recent);
});
