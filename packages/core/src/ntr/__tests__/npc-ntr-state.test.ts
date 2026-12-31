import { withoutV23 } from '@haven/core/testing/npcs';
import { withoutV21 } from '@haven/core/testing/npcs';
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import * as core from '../../index.js';
import { NPC_TEST_KEYS, seedFixtureMansionBeds, withNpcs } from '../../__tests__/helpers/npcs.js';

// These tests catch lost counters, shared defaults, invalid lane graphs, and changed generator draws.
type Data = Record<string, unknown>;
type Body = Record<string, {
  acts: Record<string, Record<string, number>>;
  how: { together: number; cheating: number; shared: number };
}>;
type How = 'together' | 'cheating' | 'shared';
interface Ntr {
  lanes: { id: string; live: number; core: number }[];
  regulars: { id: string; name: string; socialClass: string }[];
  sharing: { live: number; core: number };
  pleas: number; caught: number; lastView: string | null;
  planned: { week: number; kind: string; laneId: string; venue: string; part: string; absent: boolean } | null;
  choice: string | null; discovered: string[];
  confrontations: { id: string; laneId: string; kind: string; week: number }[];
  letGo: boolean; boundaries: Record<string, { harassment: boolean; encounter: boolean }>; lastTier: string; strayed: boolean; lastSceneWeek: number | null; doorstep: core.NpcNtr['doorstep'];
}
const ZERO: Ntr = {
  lanes: [{ id: 'strangers', live: 0, core: 0 }], regulars: [], sharing: { live: 0, core: 0 },
  pleas: 0, caught: 0, lastView: null, planned: null, choice: null, discovered: [],
  confrontations: [], letGo: false, boundaries: {}, lastTier: 'pure', strayed: false,
 lastSceneWeek: null, doorstep: null };
const NPC_KEYS = ['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead', 'raiders'];
function required<T>(name: string): T {
  const value: unknown = Reflect.get(core, name);
  expect(typeof value, 'Missing core export ' + name).toBe('function');
  return value as T;
}
function put(raw: unknown, path: string, value: unknown, remove = false): void {
  const keys = path.split('.'); let parent = raw as Data;
  for (const key of keys.slice(0, -1)) parent = parent[key] as Data;
  if (remove) delete parent[keys.at(-1)!]; else parent[keys.at(-1)!] = value;
}
function twoLanes(): Ntr {
  const state = structuredClone(ZERO);
  state.lanes.push({ id: 'r1', live: 75, core: 25 });
  state.regulars.push({ id: 'r1', name: 'Aldric', socialClass: 'merchants' });
  return state;
}
it('S001 allocates the exact v18 default with caught then lastView', () => {
  const empty = required<() => Ntr>('emptyNtr'), first = empty(), second = empty();
  expect(first).toStrictEqual(ZERO);
  expect(Object.keys(first)).toStrictEqual(Object.keys(ZERO));
  first.lanes[0].live = 7; first.sharing.live = 8; first.boundaries.strangers = { harassment: true, encounter: false };
  first.discovered.push('strangers'); first.confrontations.push({ id: 'c1', laneId: 'strangers', kind: 'harassment', week: 1 });
  expect(second).toStrictEqual(ZERO);
});
it('S002 preserves all main generator fields for fifty seeds and three sources', () => {
  type Row = { seed: number; week: number; source: core.AcquisitionSource; slot: number; nameSalt: number; result: ReturnType<typeof core.generateNpc> };
  const rows = JSON.parse(readFileSync(new URL('./fixtures/generator-v17.json', import.meta.url), 'utf8')) as Row[];
  expect(rows.length).toBe(150);
  for (const row of rows) {
    const made = core.generateNpc(row.seed, row.week, row.source, row.slot, row.nameSalt);
    expect(Object.keys(made.npc)).toStrictEqual(NPC_KEYS);
    const augmented = made.npc as core.WorldNpc & { ntr: Ntr; body: Body };
    expect(augmented.ntr).toStrictEqual(ZERO);
    const expectedBody: Body = {};
    for (const part of ['hand', 'mouth', 'breast', 'vagina', 'ass']) {
      const count = row.result.npc.life.history.counters['sex.' + part + '.outsider'];
      if (count > 0) expectedBody[part] = { acts: { earlier: { strangers: count } }, how: { together: 0, cheating: count, shared: 0 } };
    }
    expect(augmented.body).toStrictEqual(expectedBody);
    const { ntr, body, condition, ...oldNpc } = augmented;
    expect([ntr, body]).toStrictEqual([ZERO, expectedBody]);
    expect(condition).toBeDefined(); withoutV23(withoutV21({ npcs: [oldNpc] }));
    expect(JSON.stringify({ npc: oldNpc, profile: { ...made.profile, appearance: row.result.profile.appearance } })).toBe(JSON.stringify(row.result));
    const again = core.generateNpc(row.seed, row.week, row.source, row.slot, row.nameSalt).npc as typeof augmented;
    augmented.ntr.lanes[0].live = 1;
    expect(again.ntr).toStrictEqual(ZERO);
    expect(JSON.stringify(again.body)).toBe(JSON.stringify(expectedBody));
  }
});
const badNtr: [string, string, unknown, boolean?][] = [
  ['missing strangers', 'lanes', []],
  ['lane order', 'lanes', [{ id: 'r1', live: 75, core: 25 }, { id: 'strangers', live: 0, core: 0 }]],
  ['lane without regular', 'regulars', []],
  ['live below core', 'lanes.1.live', 24], ['live 101', 'lanes.1.live', 101],
  ['fractional live', 'lanes.1.live', 25.5], ['nonfinite live', 'lanes.1.live', Infinity],
  ['negative core', 'lanes.0.core', -1], ['sharing below core', 'sharing', { live: 0, core: 1 }],
  ['sharing 101', 'sharing.live', 101], ['duplicate lane', 'lanes.1.id', 'strangers'],
  ['unknown regular class', 'regulars.0.socialClass', 'elite'],
  ['choice without planned', 'choice', 'peek'], ['legacy watch', 'choice', 'watch'],
  ['caught 4', 'caught', 4], ['caught negative', 'caught', -1], ['caught fractional', 'caught', 0.5],
  ['missing caught', 'caught', undefined, true], ['missing lastView', 'lastView', undefined, true],
  ['unknown lastView', 'lastView', 'unknown'],
  ['unknown boundary lane', 'boundaries.r3', { harassment: true, encounter: false }],
  ['unknown discovered lane', 'discovered', ['r3']], ['duplicate discovered lane', 'discovered', ['r1', 'r1']],
  ['confrontation unknown lane', 'confrontations', [{ id: 'c1', laneId: 'r3', kind: 'encounter', week: 7 }]],
  ['unknown tier', 'lastTier', 'other'], ['extra state key', 'extra', 0],
  ['negative pleas', 'pleas', -1], ['fractional pleas', 'pleas', 0.5],
];
it.each(badNtr)('S003 rejects %s', (_name, path, value, remove) => {
  const valid = required<(raw: unknown, week: number) => boolean>('isNpcNtr'), good = twoLanes();
  expect(valid(good, 7)).toBe(true);
  const bad = structuredClone(good); put(bad, path, value, remove);
  expect(valid(bad, 7)).toBe(false); expect(good).toStrictEqual(twoLanes());
});
it('S004 refuses a fourth regular and a sixth confrontation', () => {
  const valid = required<(raw: unknown, week: number) => boolean>('isNpcNtr');
  const good = twoLanes(); expect(valid(good, 7)).toBe(true);
  const many = structuredClone(good);
  for (const id of ['r2', 'r3', 'r4']) {
    many.lanes.push({ id, live: 0, core: 0 }); many.regulars.push({ id, name: id, socialClass: 'free' });
  }
  expect(valid(many, 7)).toBe(false);
  const cards = twoLanes();
  cards.confrontations = Array.from({ length: 6 }, (_, i) => ({ id: 'c' + i, laneId: 'r1', kind: 'encounter', week: 7 }));
  expect(valid(cards, 7)).toBe(false);
});
it.each([null, 'shadow', 'blur', 'both', 'him', 'her'])('S005 accepts lastView %s and caught endpoints', lastView => {
  const valid = required<(raw: unknown, week: number) => boolean>('isNpcNtr');
  for (const caught of [0, 3]) expect(valid({ ...structuredClone(ZERO), lastView, caught }, 7)).toBe(true);
});
it.each([6, 7, 8, 9])('S006 bounds planned week %s to current or next', week => {
  const valid = required<(raw: unknown, week: number) => boolean>('isNpcNtr'), state = twoLanes();
  state.planned = { week, kind: 'encounter', laneId: 'r1', venue: 'brothel', part: 'hand', absent: true }; state.choice = 'peek';
  expect(valid(state, 7)).toBe(week === 7 || week === 8);
});
const counterCases: [string, Record<string, number>, Body][] = [
  ['empty counters', {}, {}],
  ['positive outsider counts', { 'sex.hand.outsider': 3, 'sex.ass.outsider': 0 },
    { hand: { acts: { earlier: { strangers: 3 } }, how: { together: 0, cheating: 3, shared: 0 } } }],
  ['existing withPlayer', { 'withPlayer.mouth': 5 },
    { mouth: { acts: { earlier: { player: 5 } }, how: { together: 5, cheating: 0, shared: 0 } } }],
  ['alias only when absent', { 'sex.vagina.player': 7 },
    { vagina: { acts: { earlier: { player: 7 } }, how: { together: 7, cheating: 0, shared: 0 } } }],
  ['withPlayer wins and never sums', { 'withPlayer.ass': 4, 'sex.ass.player': 9 },
    { ass: { acts: { earlier: { player: 4 } }, how: { together: 4, cheating: 0, shared: 0 } } }],
  ['present zero wins', { 'withPlayer.hand': 0, 'sex.hand.player': 9 }, {}],
  ['present zero keeps outsider history', { 'withPlayer.hand': 0, 'sex.hand.player': 9, 'sex.hand.outsider': 5 },
    { hand: { acts: { earlier: { strangers: 5 } }, how: { together: 0, cheating: 5, shared: 0 } } }],
  ['part keeps both partner histories', { 'withPlayer.breast': 2, 'sex.breast.player': 9, 'sex.breast.outsider': 8 },
    { breast: { acts: { earlier: { strangers: 8, player: 2 } }, how: { together: 2, cheating: 8, shared: 0 } } }],
  ['alias splits from outsider history', { 'sex.mouth.player': 6, 'sex.mouth.outsider': 5 },
    { mouth: { acts: { earlier: { strangers: 5, player: 6 } }, how: { together: 6, cheating: 5, shared: 0 } } }],
  ['zero-only per-part counters', { 'withPlayer.hand': 0, 'sex.hand.outsider': 0 }, {}],
  ['ignores aggregates and act guesses', { 'partners.outsider': 12, 'player.intimacy': 4, 'brothel.customers': 6, 'act.threesome': 2, 'act.withNpc': 1 }, {}],
  ['large exact count', { 'withPlayer.ass': 1000001, 'sex.ass.outsider': 3 },
    { ass: { acts: { earlier: { strangers: 3, player: 1000001 } }, how: { together: 1000001, cheating: 3, shared: 0 } } }],
  ['maximum outsider count', { 'sex.ass.outsider': 9007199254740991 },
    { ass: { acts: { earlier: { strangers: 9007199254740991 } }, how: { together: 0, cheating: 9007199254740991, shared: 0 } } }],
  ['maximum Player count', { 'withPlayer.ass': 9007199254740991 },
    { ass: { acts: { earlier: { player: 9007199254740991 } }, how: { together: 9007199254740991, cheating: 0, shared: 0 } } }],
];
it.each(counterCases)('S007 maps %s without changing counters', (_name, counters, expected) => {
  const map = required<(counters: Record<string, number>) => Body>('bodyFromCounters'), before = JSON.stringify(counters);
  expect(map(counters)).toStrictEqual(expected); expect(JSON.stringify(counters)).toBe(before);
});
it('S008 never shares body records between calls or with the counters', () => {
  const map = required<(counters: Record<string, number>) => Body>('bodyFromCounters');
  const counters = { 'withPlayer.hand': 3, 'sex.mouth.outsider': 4 }, first = map(counters), second = map(counters);
  first.hand.acts.earlier.player = 99; first.hand.how.together = 99;
  expect(second).toStrictEqual({
    hand: { acts: { earlier: { player: 3 } }, how: { together: 3, cheating: 0, shared: 0 } },
    mouth: { acts: { earlier: { strangers: 4 } }, how: { together: 0, cheating: 4, shared: 0 } },
  });
  expect(counters).toStrictEqual({ 'withPlayer.hand': 3, 'sex.mouth.outsider': 4 });
});
const bodyWrites: [core.SexPart, string, string, How, Body[string]['how']][] = [
  ['hand', 'handjob', 'player', 'together', { together: 2, cheating: 0, shared: 0 }],
  ['mouth', 'kissing', 'strangers', 'cheating', { together: 0, cheating: 2, shared: 0 }],
  ['mouth', 'oral', 'r1', 'shared', { together: 0, cheating: 0, shared: 2 }],
  ['mouth', 'swallow', 'r2', 'cheating', { together: 0, cheating: 2, shared: 0 }],
  ['breast', 'groped', 'r3', 'shared', { together: 0, cheating: 0, shared: 2 }],
  ['breast', 'breastPlay', 'player', 'together', { together: 2, cheating: 0, shared: 0 }],
  ['vagina', 'groped', 'strangers', 'cheating', { together: 0, cheating: 2, shared: 0 }],
  ['vagina', 'fingering', 'player', 'together', { together: 2, cheating: 0, shared: 0 }],
  ['vagina', 'sex', 'r1', 'shared', { together: 0, cheating: 0, shared: 2 }],
  ['vagina', 'creampie', 'r2', 'cheating', { together: 0, cheating: 2, shared: 0 }],
  ['ass', 'groped', 'strangers', 'cheating', { together: 0, cheating: 2, shared: 0 }],
  ['ass', 'anal', 'r3', 'shared', { together: 0, cheating: 0, shared: 2 }],
];
it.each(bodyWrites)('S009 records %s/%s/%s as %s and increments only that cell and bucket', (part, act, partner, how, expectedHow) => {
  const add = required<(body: Body, part: core.SexPart, act: string, partner: string, how: How) => void>('addBody'), body: Body = {};
  add(body, part, act, partner, how); add(body, part, act, partner, how);
  expect(body).toStrictEqual({ [part]: { acts: { [act]: { [partner]: 2 } }, how: expectedHow } });
});
const badBodies: [string, unknown][] = [
  ['unknown part', { foot: { acts: { earlier: { player: 1 } }, how: { together: 1, cheating: 0, shared: 0 } } }],
  ['unknown act', { hand: { acts: { oral: { player: 1 } }, how: { together: 1, cheating: 0, shared: 0 } } }],
  ['unknown partner', { hand: { acts: { handjob: { r4: 1 } }, how: { together: 0, cheating: 1, shared: 0 } } }],
  ['zero count', { hand: { acts: { handjob: { player: 0 } }, how: { together: 0, cheating: 0, shared: 0 } } }],
  ['negative count', { hand: { acts: { handjob: { player: -1 } }, how: { together: 1, cheating: 0, shared: 0 } } }],
  ['fractional count', { hand: { acts: { handjob: { player: 1.5 } }, how: { together: 1, cheating: 0, shared: 0 } } }],
  ['unsafe count', { hand: { acts: { handjob: { player: 9007199254740992 } }, how: { together: 1, cheating: 0, shared: 0 } } }],
  ['nonfinite count', { hand: { acts: { handjob: { player: Infinity } }, how: { together: 1, cheating: 0, shared: 0 } } }],
  ['broken sum', { hand: { acts: { handjob: { player: 1 } }, how: { together: 0, cheating: 0, shared: 0 } } }],
  ['missing how', { hand: { acts: { handjob: { player: 1 } } } }],
  ['missing how bucket', { hand: { acts: { handjob: { player: 1 } }, how: { together: 1, cheating: 0 } } }],
  ['empty present part', { hand: { acts: {}, how: { together: 0, cheating: 0, shared: 0 } } }],
  ['negative how with matching sum', { hand: { acts: { handjob: { player: 1 } }, how: { together: 2, cheating: -1, shared: 0 } } }],
  ['fractional how with matching sum', { hand: { acts: { handjob: { player: 1 } }, how: { together: 0.5, cheating: 0.5, shared: 0 } } }],
  ['unsafe how', { hand: { acts: { handjob: { player: 1 } }, how: { together: 9007199254740992, cheating: 0, shared: 0 } } }],
  ['nonfinite how', { hand: { acts: { handjob: { player: 1 } }, how: { together: Infinity, cheating: 0, shared: 0 } } }],
];
it.each(badBodies)('S010 rejects body %s', (_name, raw) => {
  const valid = required<(raw: unknown) => boolean>('isNpcBody');
  expect(valid({ hand: { acts: { handjob: { player: 1 } }, how: { together: 1, cheating: 0, shared: 0 } } })).toBe(true);
  expect(valid(raw)).toBe(false);
});
it('S011 accepts sparse Earlier counts and positive safe-integer endpoints', () => {
  const valid = required<(raw: unknown) => boolean>('isNpcBody');
  expect(valid({})).toBe(true);
  expect(valid({ ass: { acts: { earlier: { player: 1000001, strangers: 3 }, anal: { r3: 1 } },
    how: { together: 1000001, cheating: 3, shared: 1 } } })).toBe(true);
  expect(valid({ ass: { acts: { earlier: { strangers: 9007199254740991 } },
    how: { together: 0, cheating: 9007199254740991, shared: 0 } } })).toBe(true);
  expect(valid({ hand: { acts: { earlier: { player: 9007199254740991 } },
    how: { together: 9007199254740991, cheating: 0, shared: 0 } } })).toBe(true);
});
it('S012 requires both fields on every NPC and rejects Mansion planned state', () => {
  const made = core.createCharacterLifeSession(42, { ...core.DEFAULT_PLAYER_DRAFT, currentName: 'Synthetic Keeper' });
  if (!made.success) throw Error(made.error.message);
  const state = withNpcs(made.value, NPC_TEST_KEYS.slice(0, 1));
  Object.assign(state.npcs[0], { ntr: structuredClone(ZERO), body: {} });
  expect(core.isCharacterLifeSessionState(state)).toBe(true);
  for (const key of ['ntr', 'body']) {
    const bad = structuredClone(state); Reflect.deleteProperty(bad.npcs[0], key);
    expect(core.isCharacterLifeSessionState(bad)).toBe(false);
  }
  const ntr = Reflect.get(state.npcs[0], 'ntr') as Ntr;
  Object.assign(state.npcs[0].character.relationshipToPlayer, { affection: 100, attraction: 100 });
  ntr.planned = { week: 2, kind: 'harassment', laneId: 'strangers', venue: 'slum', part: 'mouth', absent: false };
  expect(core.isCharacterLifeSessionState(state)).toBe(true);
  const room = seedFixtureMansionBeds(state.city, 1)[0];
  state.npcs[0].household.home = 'estate-1'; state.npcs[0].household.room = room;
  expect(core.isCharacterLifeSessionState(state)).toBe(false);
});
it('S013 records all three how buckets with exact partner counts', () => {
  const add = required<(body: Body, part: core.SexPart, act: string, partner: string, how: How) => void>('addBody'), body: Body = {};
  add(body, 'mouth', 'oral', 'player', 'together');
  add(body, 'mouth', 'oral', 'strangers', 'cheating');
  add(body, 'mouth', 'oral', 'r1', 'shared');
  expect(body).toStrictEqual({ mouth: {
    acts: { oral: { player: 1, strangers: 1, r1: 1 } }, how: { together: 1, cheating: 1, shared: 1 },
  } });
});
it('S014 preserves the other part and existing cells when adding to a populated record', () => {
  const add = required<(body: Body, part: core.SexPart, act: string, partner: string, how: How) => void>('addBody');
  const body: Body = {
    hand: { acts: { earlier: { player: 3 } }, how: { together: 3, cheating: 0, shared: 0 } },
    mouth: { acts: { oral: { strangers: 2 } }, how: { together: 0, cheating: 2, shared: 0 } },
  };
  add(body, 'mouth', 'oral', 'r1', 'shared');
  expect(body).toStrictEqual({
    hand: { acts: { earlier: { player: 3 } }, how: { together: 3, cheating: 0, shared: 0 } },
    mouth: { acts: { oral: { strangers: 2, r1: 1 } }, how: { together: 0, cheating: 2, shared: 1 } },
  });
});
it.each([
  ['broken sum', { hand: { acts: { handjob: { player: 1 } }, how: { together: 0, cheating: 0, shared: 0 } } }],
  ['missing how', { hand: { acts: { handjob: { player: 1 } } } }],
])('S015 rejects a whole NPC session with body %s', (_name, body) => {
  const made = core.createCharacterLifeSession(42, { ...core.DEFAULT_PLAYER_DRAFT, currentName: 'Synthetic Keeper' });
  if (!made.success) throw Error(made.error.message);
  const state = withNpcs(made.value, NPC_TEST_KEYS.slice(0, 1));
  Object.assign(state.npcs[0], { ntr: structuredClone(ZERO), body: {
    hand: { acts: { handjob: { player: 1 } }, how: { together: 1, cheating: 0, shared: 0 } },
  } });
  expect(core.isCharacterLifeSessionState(state)).toBe(true);
  Reflect.set(state.npcs[0], 'body', body);
  expect(core.isCharacterLifeSessionState(state)).toBe(false);
});

it('C9F2 detaches an updated act from a shared partner map and keeps the exact sum', () => {
  const add = required<(body: Body, part: core.SexPart, act: string, partner: string, how: How) => void>('addBody');
  const valid = required<(raw: unknown) => boolean>('isNpcBody');
  const partners = { player: 1 }, acts = { kissing: partners, oral: partners };
  const how = { together: 2, cheating: 0, shared: 0 }, previous = { acts, how };
  const body: Body = { mouth: previous };
  expect(valid(body)).toBe(true);
  add(body, 'mouth', 'oral', 'player', 'together');
  expect(body).toStrictEqual({ mouth: {
    acts: { kissing: { player: 1 }, oral: { player: 2 } }, how: { together: 3, cheating: 0, shared: 0 },
  } });
  expect(valid(body)).toBe(true);
  expect(partners).toStrictEqual({ player: 1 });
  expect(previous).toStrictEqual({ acts: { kissing: { player: 1 }, oral: { player: 1 } }, how: { together: 2, cheating: 0, shared: 0 } });
  expect(body.mouth).not.toBe(previous);
  expect(body.mouth.acts).not.toBe(acts);
  expect(body.mouth.acts.oral).not.toBe(partners);
  expect(body.mouth.how).not.toBe(how);
});
it('C9F2 leaves the complete body unchanged when the final part assignment fails', () => {
  const add = required<(body: Body, part: core.SexPart, act: string, partner: string, how: How) => void>('addBody');
  const valid = required<(raw: unknown) => boolean>('isNpcBody');
  const target: Body = { mouth: { acts: { oral: { player: 1 } }, how: { together: 1, cheating: 0, shared: 0 } } };
  const before = structuredClone(target), failure = new Error('Final body part write refused.');
  let writes = 0;
  const body = new Proxy(target, { set() { writes++; throw failure; } });
  expect(valid(body)).toBe(true);
  let error: unknown;
  try { add(body, 'mouth', 'oral', 'player', 'together'); } catch (caught) { error = caught; }
  expect(error).toBe(failure);
  expect(writes).toBe(1);
  expect(target).toStrictEqual(before);
  expect(valid(target)).toBe(true);
});
