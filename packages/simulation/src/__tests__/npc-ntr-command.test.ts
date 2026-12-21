import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import * as core from '@haven/core';
import { deserializeCharacterLifeSave, serializeCharacterLifeSave, recordsToSession, sessionToRecords } from '@haven/persistence';
import { executeCharacterLifeCommand } from '../character-life-command.js';
import { runNtrStep } from '../npc-ntr-week.js';
import { checkNtrInvariants } from './guard-bot/properties.js';
import { mainFixture } from './fixtures/p7e-e2-path-diff.js';

const original = vi.hoisted(() => ({ random: undefined as undefined | typeof core.npcLifeRandom }));
vi.mock('../../../core/src/world/npc-life.js', async load => {
  const real = await load<typeof import('@haven/core')>(); original.random = real.npcLifeRandom;
  return { ...real, npcLifeRandom: vi.fn(real.npcLifeRandom) };
});
type S = core.CharacterLifeSessionState;
type N = core.WorldNpc;
const npc = (s: S, index = 0) => s.npcs[index];
const MESSAGE: Record<string, string> = {
  UNKNOWN_NPC: 'Select a known NPC.', NO_EVENT: 'There is no warned event.',
  ALREADY_CHOSEN: 'This event already has a choice.', NO_ACTION_POINTS: 'No action points remain this week.',
  LET_GO: 'She is no longer your partner.', NO_CONFRONTATION: 'Select an unanswered confrontation.',
  UNKNOWN_LANE: 'Select a known lane.', PENDING: 'Answer the pending refusal or notice first.',
  NOT_CORRUPTED: 'Let her go is available only at Corrupted.', ALREADY_LET_GO: 'She has already been let go.',
  REFUSAL_OPEN: 'Answer the pending refusal first.', STALE_COMMAND: 'The plan changed. Refresh the action before retrying.',
  FORBIDDEN: 'Read the report, then choose Plan next week.', INVALID_COMMAND: 'Choose a supported NTR command and its fields.',
  EXECUTION_ERROR: 'The action failed validation; the original session was preserved.',
};
function fixture(count = 1, slave = false): S {
  const s = mainFixture('hall-39', count);
  if (slave) { const g = core.generateNpc(s.outside.seed, 1, 'slave-market', 0); s.npcs[0] = g.npc; s.profiles[0] = g.profile; }
  s.player.needs.arousal = 0;
  for (const n of s.npcs) {
    Object.assign(n.character.relationshipToPlayer, { affection: 80, attraction: 80, trust: 0, respect: 60 });
    Object.assign(n.character.emotions, { shame: 0, jealousy: 0 });
    Object.assign(n.life, { mind: 0, stress: 20, arousal: 0, lust: 0, working: true, hobbies: ['reading', 'cooking'] });
    n.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
    n.household.notice = null; n.interaction = core.createNpcInteraction(); n.secret = null;
    n.arc = { stage: 0, stageWeek: s.city.world.week, road: null }; n.ntr = core.emptyNtr();
  }
  return s;
}
function lane(n: N, live = 10, floor = 0) { n.ntr.lanes[0] = { id: 'strangers', live, core: floor }; }
function due(s: S) {
  npc(s).ntr.planned = { week: s.city.world.week, kind: 'harassment', laneId: 'strangers', venue: 'post', part: 'mouth', absent: false };
  return s;
}
function card(s: S, id = 'old-card') {
  return { id, laneId: 'strangers' as const, kind: 'harassment' as const, week: s.city.world.week };
}
function ready(s = fixture()): S { due(s); lane(npc(s)); npc(s).ntr.confrontations = [card(s)]; return s; }
function bytes(s: S): string {
  const out = serializeCharacterLifeSave(s); expect(out.success, 'E3A valid Planning fixture').toBe(true);
  if (!out.success) throw Error(out.error.message); return out.text;
}
function reload(s: S): S {
  const loaded = deserializeCharacterLifeSave(bytes(s)); expect(loaded).toStrictEqual({ success: true, state: s });
  if (!loaded.success) throw Error(loaded.error.message); return loaded.state;
}
function fields(s: S, type: string): Record<string, unknown> {
  const n = npc(s);
  if (type === 'NTR_CHOOSE') return { npcId: n.character.id, choice: 'peek' };
  if (type === 'NTR_CONFRONT') return { npcId: n.character.id, confrontationId: 'old-card', answer: 'plead' };
  if (type === 'NTR_BOUNDARY') return { npcId: n.character.id, laneId: 'strangers', kind: 'harassment', allowed: true };
  return { npcId: n.character.id };
}
function raw(s: S, type: string, extra: Record<string, unknown> = {}) { return { type, expectedRevision: s.city.revision, ...fields(s, type), ...extra }; }
function ok(s: S, type: string, extra: Record<string, unknown> = {}) {
  const before = JSON.stringify(s), saved = bytes(s), command = raw(s, type, extra), commandBefore = JSON.stringify(command);
  const out = executeCharacterLifeCommand(s, command);
  expect(out.success, 'E3A target: ' + type + ' succeeds').toBe(true);
  if (!out.success) throw Error(out.error.message);
  expect(JSON.stringify(s)).toBe(before); expect(bytes(s)).toBe(saved); expect(JSON.stringify(command)).toBe(commandBefore);
  expect(core.isLiveCharacterLifeSessionState(out.next)).toBe(true); expect(checkNtrInvariants(out.next)).toBe(null);
  return out.next;
}
function deny(s: S, type: string, extra: Record<string, unknown>, code: string) {
  const before = JSON.stringify(s), saved = s.city.phase === 'planning' ? bytes(s) : null;
  const command = raw(s, type, extra), commandBefore = JSON.stringify(command);
  expect(executeCharacterLifeCommand(s, command), 'E3A target: ' + code).toStrictEqual({ success: false, error: { code, message: MESSAGE[code] } });
  expect(JSON.stringify(s)).toBe(before); expect(JSON.stringify(command)).toBe(commandBefore);
  if (saved !== null) expect(bytes(s)).toBe(saved);
}
function roll(intervene = 0.999999) {
  vi.mocked(core.npcLifeRandom).mockImplementation((seed, salt) => {
    const values = salt.startsWith('ntr-intervene:') ? [intervene] : salt.startsWith('ntr-view:') ? [0, 0]
      : salt.startsWith('ntr-') ? [0.999999, 0.999999, 0.999999, 0.999999, 0.999999] : undefined;
    if (!values) return original.random!(seed, salt);
    let index = 0; return () => values[index++] ?? 0.999999;
  });
}
function resolve(s: S) {
  const before = bytes(s), next = structuredClone(s); next.npcs = next.npcs.map(n => structuredClone(n));
  next.city.world.week++; next.city.phase = 'report';
  const lines = runNtrStep(next, { week: next.city.world.week, seed: next.city.world.worldMetadata.worldSeed }) ?? [];
  expect(bytes(s)).toBe(before); expect(checkNtrInvariants(next)).toBe(null); return { next, lines };
}
const TYPES = ['NTR_CHOOSE', 'NTR_CONFRONT', 'NTR_BOUNDARY', 'NTR_LET_GO'] as const;
beforeEach(() => { vi.mocked(core.npcLifeRandom).mockReset(); vi.mocked(core.npcLifeRandom).mockImplementation(original.random!); });
afterEach(() => { vi.mocked(core.npcLifeRandom).mockImplementation(original.random!); });

it.each(['intervene', 'peek'] as const)('E3A_CHOICE charges exactly one ntrChoose entry and only stores %s', choice => {
  const s = ready(), expected = structuredClone(s), id = npc(s).character.id;
  expected.city.revision++; npc(expected).ntr.choice = choice;
  Reflect.set(expected.player.actions, 'entries', [{ seq: 0, action: 'ntrChoose', npcId: id, outcome: 'done' }]);
  vi.mocked(core.npcLifeRandom).mockClear();
  const next = ok(core.deepFreeze(s), 'NTR_CHOOSE', { choice });
  expect(next).toStrictEqual(expected); expect(core.actionPointsLeft(next)).toBe(4);
  expect(vi.mocked(core.npcLifeRandom).mock.calls).toStrictEqual([]);
});
it.each(TYPES)('E3A_STALE %s preserves all input bytes', type => deny(ready(), type, { expectedRevision: -1 }, 'STALE_COMMAND'));
it.each(TYPES)('E3A_UNKNOWN %s rejects a missing NPC atomically', type => deny(ready(), type, { npcId: 'missing' }, 'UNKNOWN_NPC'));
it.each(TYPES)('E3A_PHASE %s rejects Report without mutation', type => {
  const s = ready(); s.city.phase = 'report'; deny(s, type, {}, 'FORBIDDEN');
});
it.each(TYPES)('E3A_SHAPE %s rejects extra own fields', type => deny(ready(), type, { extra: true }, 'INVALID_COMMAND'));
it.each(['watch', 'leave', '', null])('E3A_CHOICE_KIND rejects unapproved choice %s', choice => deny(ready(), 'NTR_CHOOSE', { choice }, 'INVALID_COMMAND'));
it('E3A_NO_EVENT refuses a choice with no plan', () => deny(fixture(), 'NTR_CHOOSE', {}, 'NO_EVENT'));
it('E3A_ALREADY_CHOSEN never charges a second point', () => {
  const s = ready(); npc(s).ntr.choice = 'intervene'; deny(s, 'NTR_CHOOSE', {}, 'ALREADY_CHOSEN');
});
it('E3A_NO_POINTS refuses the sixth paid entry', () => {
  const s = ready(); s.player.actions.entries = Array.from({ length: 5 }, (_, seq) => ({ seq, action: 'talk' as const, npcId: npc(s).character.id, outcome: 'done' as const }));
  deny(s, 'NTR_CHOOSE', {}, 'NO_ACTION_POINTS');
});
it.each(['NTR_CHOOSE', 'NTR_BOUNDARY'])('E3A_LET_GO blocks %s after letting go', type => {
  const s = ready(); lane(npc(s), 75, 75); npc(s).ntr.letGo = true; npc(s).ntr.confrontations = [];
  deny(s, type, {}, 'LET_GO');
});
it('E3A_R01 a global pending refusal blocks choice before appending an entry', () => {
  const s = ready(fixture(2)), id = npc(s, 1).character.id;
  s.player.actions.entries = [{ seq: 0, action: 'date', npcId: id, outcome: 'refused' }];
  s.player.actions.pending = { seq: 0, action: 'date', npcId: id, part: null };
  deny(s, 'NTR_CHOOSE', {}, 'REFUSAL_OPEN');
});
it.each([
  [0, 0.699999, 5, 0], [0, 0.7, 14, 1], [5, 0.709999, 5, 0], [5, 0.71, 14, 1],
  [100, 0.899999, 5, 0], [100, 0.9, 14, 1],
] as const)('E3A_INTERVENE trust%s draw%s reuses E2 resolution', (trust, draw, live, floor) => {
  const s = ready(); npc(s).character.relationshipToPlayer.trust = trust; npc(s).ntr.confrontations = [];
  const chosen = ok(s, 'NTR_CHOOSE', { choice: 'intervene' }); roll(draw);
  const { next } = resolve(chosen);
  expect(npc(next).ntr.lanes).toStrictEqual([{ id: 'strangers', live, core: floor }]);
  expect(npc(next).ntr.choice).toBe(null); expect(npc(next).ntr.planned).toBe(null);
  expect(vi.mocked(core.npcLifeRandom).mock.calls.filter(([, salt]) => salt.startsWith('ntr-intervene:')))
    .toStrictEqual([[s.city.world.worldMetadata.worldSeed, `ntr-intervene:${s.city.world.week}:${npc(s).character.id}`]]);
});
it('E3A_INTERVENE_FLOOR successful stop never crosses Core', () => {
  const s = ready(); lane(npc(s), 10, 8); roll(0); const chosen = ok(s, 'NTR_CHOOSE', { choice: 'intervene' });
  expect(npc(resolve(chosen).next).ntr.lanes).toStrictEqual([{ id: 'strangers', live: 8, core: 8 }]);
});
it('E3A_PEEK paid choice uses existing identifying view and confrontation', () => {
  const s = ready(); npc(s).ntr.confrontations = []; roll(); const chosen = ok(s, 'NTR_CHOOSE');
  const { next, lines } = resolve(chosen), n = npc(next);
  expect([n.ntr.lastView, n.ntr.discovered, next.player.needs.arousal]).toStrictEqual(['both', ['strangers'], 15]);
  expect(n.ntr.confrontations).toStrictEqual([{ id: 'ntr-' + s.city.world.week, laneId: 'strangers', kind: 'harassment', week: s.city.world.week }]);
  expect(lines.map(row => row.line)).toStrictEqual(['peeked', 'event', 'confrontation']);
});
it('E3A_PLEAS subtracts 10,7,5,3,3 with no point and removes only the answered card', () => {
  let s = ready(); lane(npc(s), 60, 0); npc(s).ntr.confrontations = ['a', 'b', 'c', 'd', 'e'].map(id => card(s, id));
  const beforeEntries = structuredClone(s.player.actions.entries), values: number[] = [];
  for (const id of ['a', 'b', 'c', 'd', 'e']) { s = ok(s, 'NTR_CONFRONT', { confrontationId: id }); values.push(npc(s).ntr.lanes[0].live); }
  expect(values).toStrictEqual([50, 43, 38, 35, 32]); expect(npc(s).ntr.pleas).toBe(5);
  expect(npc(s).ntr.confrontations).toStrictEqual([]); expect(s.player.actions.entries).toStrictEqual(beforeEntries);
});
it('E3A_PLEAD_FLOOR preserves Core, other lanes and cards exactly', () => {
  const s = ready(); lane(npc(s), 42, 40); npc(s).ntr.confrontations.push(card(s, 'keep'));
  const expected = structuredClone(s); expected.city.revision++; npc(expected).ntr.lanes[0].live = 40;
  npc(expected).ntr.pleas = 1; npc(expected).ntr.confrontations = [card(s, 'keep')];
  expect(ok(s, 'NTR_CONFRONT')).toStrictEqual(expected);
});
it('E3A_NO_CARD rejects an unknown confrontation id', () => deny(ready(), 'NTR_CONFRONT', { confrontationId: 'missing' }, 'NO_CONFRONTATION'));
it.each(['approve', '', null])('E3A_ANSWER rejects invalid confrontation answer %s', answer => deny(ready(), 'NTR_CONFRONT', { answer }, 'INVALID_COMMAND'));
it('E3A_ALLOW consumes its card and changes only that lane-kind cell', () => {
  const s = ready(); npc(s).ntr.boundaries.strangers = { harassment: false, encounter: true };
  const expected = structuredClone(s); expected.city.revision++; npc(expected).ntr.boundaries.strangers!.harassment = true;
  npc(expected).ntr.confrontations = [];
  expect(ok(s, 'NTR_CONFRONT', { answer: 'allow' })).toStrictEqual(expected);
});
it.each(['strangers', 'r1', 'r2', 'r3'] as const)('E3A_BOUNDARY toggles both kinds for %s without a point', laneId => {
  let s = ready(); npc(s).ntr.regulars = ['r1', 'r2', 'r3'].map((id, index) => ({ id: id as 'r1' | 'r2' | 'r3', name: ['Aldric', 'Bram', 'Corwin'][index], socialClass: 'free' as const }));
  npc(s).ntr.lanes.push(...(['r1', 'r2', 'r3'] as const).map(id => ({ id, live: 0, core: 0 })));
  for (const kind of ['harassment', 'encounter'] as const) for (const allowed of [true, false]) {
    const expected = structuredClone(s); expected.city.revision++;
    npc(expected).ntr.boundaries[laneId] = { ...(npc(expected).ntr.boundaries[laneId] ?? { harassment: false, encounter: false }), [kind]: allowed };
    s = ok(s, 'NTR_BOUNDARY', { laneId, kind, allowed }); expect(s).toStrictEqual(expected);
  }
  expect(s.player.actions.entries).toStrictEqual([]);
});
it('E3A_UNKNOWN_LANE rejects a valid lane id without a regular', () => deny(ready(), 'NTR_BOUNDARY', { laneId: 'r1' }, 'UNKNOWN_LANE'));
it.each([{ allowed: 'true' }, { allowed: 1 }, { kind: 'unknown' }])('E3A_BOUNDARY_SHAPE rejects %j', extra => deny(ready(), 'NTR_BOUNDARY', extra, 'INVALID_COMMAND'));
it.each(['NTR_BOUNDARY', 'NTR_CONFRONT'])('E3A_R03 target notice blocks boundary permission via %s', type => {
  const s = ready(); npc(s).household.notice = 'request'; deny(s, type, type === 'NTR_CONFRONT' ? { answer: 'allow' } : {}, 'PENDING');
});
it.each(['NTR_BOUNDARY', 'NTR_CONFRONT'])('E3A_R03 global refusal blocks boundary permission via %s', type => {
  const s = ready(fixture(2)), id = npc(s, 1).character.id;
  s.player.actions.entries = [{ seq: 0, npcId: id, action: 'date', outcome: 'refused' }];
  s.player.actions.pending = { seq: 0, npcId: id, action: 'date', part: null };
  deny(s, type, type === 'NTR_CONFRONT' ? { answer: 'allow' } : {}, 'PENDING');
});
it.each(['leave', 'peek', 'intervene'] as const)('E3A_RF5 approved %s routes gains only to Sharing unless stopped', choice => {
  const s = ready(); lane(npc(s), 10, 10); npc(s).ntr.confrontations = [];
  let next = ok(s, 'NTR_BOUNDARY'); if (choice !== 'leave') next = ok(next, 'NTR_CHOOSE', { choice }); roll(0);
  const resolved = resolve(next), n = npc(resolved.next);
  expect(n.ntr.lanes).toStrictEqual([{ id: 'strangers', live: 10, core: 10 }]);
  expect(n.ntr.sharing).toStrictEqual(choice === 'intervene' ? { live: 0, core: 0 } : { live: 4, core: 1 });
  expect(n.ntr.confrontations).toStrictEqual([]); expect(n.ntr.caught).toBe(0);
});
it.each([0, 74])('E3A_NOT_CORRUPTED rejects Live%s even with high Sharing', live => {
  const s = ready(); lane(npc(s), live, live); npc(s).ntr.sharing = { live: 100, core: 100 };
  deny(s, 'NTR_LET_GO', {}, 'NOT_CORRUPTED');
});
it.each([75, 100])('E3A_RF4 highest regular Live%s lets go and closes Date atomically', live => {
  const s = ready(); lane(npc(s), 0, 0); npc(s).ntr.regulars = [{ id: 'r1', name: 'Aldric', socialClass: 'free' }];
  npc(s).ntr.lanes.push({ id: 'r1', live, core: 0 }); npc(s).ntr.choice = 'peek';
  const expected = structuredClone(s); expected.city.revision++; npc(expected).ntr.letGo = true;
  npc(expected).ntr.choice = null; npc(expected).ntr.confrontations = [];
  const next = ok(s, 'NTR_LET_GO'); expect(next).toStrictEqual(expected); expect(core.actionPointsLeft(next)).toBe(5);
  const before = bytes(next);
  expect(executeCharacterLifeCommand(next, { type: 'NPC_ACTION', expectedRevision: next.city.revision, npcId: npc(next).character.id, action: 'date' }))
    .toStrictEqual({ success: false, error: { code: 'LET_GO', message: MESSAGE.LET_GO } });
  expect(bytes(next)).toBe(before);
});
it('E3A_ALREADY_LET_GO refuses the lasting transition twice', () => {
  const s = ready(); lane(npc(s), 75, 75); npc(s).ntr.letGo = true; npc(s).ntr.confrontations = [];
  deny(s, 'NTR_LET_GO', {}, 'ALREADY_LET_GO');
});
it('E3A_R02 cannot let go while that NPC has a paid pending refusal', () => {
  const s = ready(); lane(npc(s), 75, 75); const id = npc(s).character.id;
  s.player.actions.entries = [{ seq: 0, action: 'intimacy', npcId: id, outcome: 'refused' }];
  s.player.actions.pending = { seq: 0, action: 'intimacy', npcId: id, part: 'hand' };
  deny(s, 'NTR_LET_GO', {}, 'PENDING');
});
it('E3A_R04 letting go clears only a request without a refusal or expiry penalty', () => {
  const s = ready(); lane(npc(s), 75, 75); npc(s).household.notice = 'request';
  const expected = structuredClone(s); expected.city.revision++; npc(expected).ntr.letGo = true;
  npc(expected).ntr.choice = null; npc(expected).ntr.confrontations = []; npc(expected).household.notice = null;
  expect(ok(s, 'NTR_LET_GO')).toStrictEqual(expected);
});
it('E3A_OVERFLOW all-or-nothing preserves Live, card, pleas and AP', () => {
  const s = ready(); npc(s).ntr.pleas = Number.MAX_SAFE_INTEGER; deny(s, 'NTR_CONFRONT', {}, 'EXECUTION_ERROR');
});
it('E3A_R038 choosing an NPC detaches aliased NTR/body from every other NPC', () => {
  const s = ready(fixture(2)); npc(s, 1).ntr = npc(s).ntr; npc(s, 1).body = npc(s).body;
  const next = ok(core.deepFreeze(s), 'NTR_CHOOSE');
  expect(next.npcs.map(n => n.ntr.choice)).toStrictEqual(['peek', null]);
  expect(next.npcs[0].ntr === next.npcs[1].ntr).toBe(false); expect(next.npcs[0].body === next.npcs[1].body).toBe(false);
});
it('E3A_RELOAD JSON and stored records retain paid choice, pleas, boundaries and next resolution', () => {
  let s = ready(); s = ok(s, 'NTR_CONFRONT', { answer: 'allow' });
  s = ok(s, 'NTR_CHOOSE'); const stored = sessionToRecords('e3a', s), beforeRecords = JSON.stringify(stored);
  const restored = recordsToSession(stored); expect(restored).toStrictEqual(s); expect(JSON.stringify(stored)).toBe(beforeRecords);
  roll(); expect(resolve(reload(s))).toStrictEqual(resolve(restored)); expect(resolve(s)).toStrictEqual(resolve(restored));
});
it.each(['SELL_NPC', 'RELEASE_NPC'] as const)('E3A_RF2_R08 %s retains the spent AP and never resolves departed NTR', type => {
  let s = ready(fixture(1, true)); lane(npc(s), 75, 75);
  if (type === 'SELL_NPC') { // input fix: selling needs an enabled Slave Market (NO_BUILDING otherwise)
    const built = executeCharacterLifeCommand(s, { type: 'BUILD', expectedRevision: s.city.revision, tileId: 'slum-1', typeId: 'slave-market' });
    if (!built.success) throw Error(built.error.message); s = built.next;
  }
  const chosen = ok(s, 'NTR_CHOOSE', { choice: 'intervene' }), id = npc(chosen).character.id;
  const out = executeCharacterLifeCommand(chosen, { type, expectedRevision: chosen.city.revision, npcId: id });
  expect(out.success, 'E3A target: departure succeeds after paid NTR choice').toBe(true); if (!out.success) throw Error(out.error.message);
  expect(out.next.npcs).toStrictEqual([]); expect(out.next.profiles).toStrictEqual([]); expect(out.next.bonds).toStrictEqual([]);
  expect(out.next.player.actions.entries).toStrictEqual([{ seq: 0, action: 'ntrChoose', npcId: id, outcome: 'done' }]);
  expect(core.actionPointsLeft(out.next)).toBe(4); const loaded = reload(out.next);
  const closed = executeCharacterLifeCommand(loaded, { type: 'END_WEEK', expectedRevision: loaded.city.revision, expectedWeek: loaded.city.world.week });
  expect(closed.success).toBe(true); if (!closed.success) throw Error(closed.error.message);
  expect(closed.report?.interactions?.actions ?? []).toStrictEqual([]); expect(closed.report?.interactions?.ntr ?? []).toStrictEqual([]);
  expect(closed.next.npcs).toStrictEqual([]); expect(closed.next.player.actions.entries).toStrictEqual([]);
});

it('E3B_RELOAD_PLEAS preserves a nonzero plea across JSON/store and next resolution', () => {
  let s = ready(); lane(npc(s), 60, 0); npc(s).ntr.confrontations = [card(s, 'plead-card'), card(s, 'allow-card')];
  s = ok(s, 'NTR_CONFRONT', { confrontationId: 'plead-card', answer: 'plead' });
  expect(npc(s).ntr.pleas).toBe(1); expect(npc(s).ntr.lanes[0].live).toBe(50);
  s = ok(s, 'NTR_CONFRONT', { confrontationId: 'allow-card', answer: 'allow' });
  s = ok(s, 'NTR_CHOOSE');
  const portable = reload(s), records = sessionToRecords('e3b-pleas', s), before = JSON.stringify(records), stored = recordsToSession(records);
  expect(npc(portable).ntr.pleas).toBe(1); expect(npc(stored).ntr.pleas).toBe(1);
  expect(portable).toStrictEqual(s); expect(stored).toStrictEqual(s); expect(JSON.stringify(records)).toBe(before);
  roll(); expect(resolve(portable)).toStrictEqual(resolve(s)); expect(resolve(stored)).toStrictEqual(resolve(s));
});
