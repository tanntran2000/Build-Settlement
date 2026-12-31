import { existsSync, readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import * as core from '../../index.js';
import { CatalogError } from '../../data/validate.js';

type Data = Record<string, unknown>;
type Check = (raw: unknown) => boolean;
type Validate = (raw: unknown) => unknown;
const HISTORY = {
  talk: 'You talked with her.', gift: 'You gave her a gift.', date: 'You spent time together at the {venue}.',
  intimacy: 'You shared a private moment.', praise: 'You praised her.', discipline: 'You disciplined her.', orderRest: 'You ordered her to rest.',
};
const EXPECTED = {
  marker: 'TRIAL', actionPointsPerWeek: 5, actionPointsMax: 12,
  actions: {
    talk: { familiarity: 3, trust: 2 },
    gift: { affectionByRarity: { common: 2, rare: 4, epic: 6, legendary: 8 } },
    date: { affection: 5, stress: -10, mind: -1, hobbyMatch: { tavern: 'music' }, hobbyMultiplier: 2 },
    intimacy: { lust: 2, sexExp: [5, 10], playerArousal: -25, mindByPart: { hand: 0, mouth: 0, breast: 0, vagina: 1, ass: 2 } },
    praise: { respect: 3, mind: -2 }, discipline: { fear: 5, resentment: 4, obedience: 3, mind: 2 }, orderRest: { stress: -15 },
  },
  consent: { base: 0, clamp: [5, 95], status: { slave: 0, servant: 5, lifelong: 10 }, action: { date: 0, intimacy: -15 }, bands: { likely: 70, uncertain: 40 }, acceptRefusalTrust: 2 },
  force: { base: 10, clamp: [5, 90], success: { fear: 5, resentment: 8, trust: -5, mind: 5, servantAffection: -5 }, failure: { resentment: 12, trust: -8, obedience: -5 }, renewalRefusedAt: 2 },
  requests: { perWeek: 3, refuseAffection: -3, expireAffection: -3 },
  jealousy: { affectionMin: 60, perAction: 2, weeklyCap: 10, decay: 5 },
  traits: {
    privacy: { mansionIntimacy: 10, hallIntimacy: -10, tavernDate: -10 }, tenderness: { kindMultiplier: 1.5, resentmentMultiplier: 2 },
    novelty: { repeatPenalty: -10 }, roleplay: { dateMultiplier: 1.5 }, jealous: { gainMultiplier: 2 },
    lazy: { restMultiplier: 1.5, workStressMultiplier: 1.5 }, greedy: { giftMultiplier: 2, talkMultiplier: 0.5 },
    impatient: { requestMultiplier: 2 }, proud: { praiseMultiplier: 1.5, disciplineResentmentMultiplier: 2 },
  },
  history: HISTORY,
};
const EMPTY_INTERACTION = { weeksNeglected: 0, consentLocked: false, forcedThisTerm: 0, orderedRest: false, lastActionWeek: {}, lastRefusedWeek: null , tsundere: false, noticed: null };

function required<T>(name: string): T {
  const value: unknown = Reflect.get(core, name);
  expect(typeof value, `Missing core export ${name}`).toBe('function');
  return value as T;
}
function shipped() {
  const value: unknown = Reflect.get(core, 'NPC_INTERACTION');
  expect(value, 'Missing core export NPC_INTERACTION').toBeDefined();
  return value as typeof EXPECTED;
}
function edit(raw: unknown, path: string, value: unknown, remove = false) {
  const keys = path.split('.');
  let node = raw as Data;
  for (const key of keys.slice(0, -1)) node = node[key] as Data;
  if (remove) delete node[keys[keys.length - 1]];
  else node[keys[keys.length - 1]] = value;
}
function exactError(run: () => unknown, message: string) {
  let error: unknown;
  try { run(); } catch (caught) { error = caught; }
  expect(error).toBeInstanceOf(CatalogError);
  expect((error as Error).name).toBe('CatalogError');
  expect((error as Error).message).toBe(message);
}
function plainObjects(raw: unknown, path = ''): [string, Data][] {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return [];
  return [[path, raw as Data], ...Object.entries(raw).flatMap(([key, value]) => plainObjects(value, path ? `${path}.${key}` : key))];
}
function allFrozen(value: unknown): boolean {
  return !value || typeof value !== 'object' || Object.isFrozen(value) && Object.values(value).every(allFrozen);
}
it('pins every shipped NPC_INTERACTION value and freezes nested data', () => {
  const actual = shipped();
  expect(actual).toStrictEqual(EXPECTED);
  const file = new URL('../../data/npc-interaction.json', import.meta.url);
  expect(existsSync(file), 'Shipped npc-interaction.json exists').toBe(true);
  expect(JSON.parse(readFileSync(file, 'utf8'))).toStrictEqual(EXPECTED);
  expect(allFrozen(actual)).toBe(true);
  const clone = structuredClone(actual);
  clone.actions.talk.familiarity = 4;
  expect(actual.actions.talk.familiarity).toBe(3);
  expect(clone).not.toStrictEqual(actual);
});

it('reports exact diagnostics for malformed interaction catalog fields', () => {
  const validate = required<Validate>('validateNpcInteraction'), actual = shipped();
  expect(validate(actual)).toStrictEqual(EXPECTED);
  const rows: [string, unknown, string][] = [
    ['marker', 'LIVE', 'expected TRIAL'], ['actionPointsPerWeek', 0, 'expected integer > 0'],
    ['actionPointsMax', 4, 'expected integer >= actionPointsPerWeek'],
    ['actions.gift.affectionByRarity.common', 2.5, 'expected integer >= 0'],
    ['actions.orderRest.stress', 1, 'expected integer <= 0'],
    ['traits.tenderness.kindMultiplier', NaN, 'expected finite number >= 0'],
    ['actions.date.hobbyMatch.tavern', 'missing', 'expected music'],
    ['consent.bands', { likely: 40, uncertain: 70 }, 'expected uncertain < likely in [0, 100]'],
  ];
  for (const path of ['consent.clamp', 'force.clamp']) {
    for (const value of [[], [5], [5, 95, 100], [-1, 95], [5, 101], [95, 5], [5.5, 95]]) rows.push([path, value, 'expected ascending integer bounds in [0, 100]']);
  }
  for (const value of [[], [5], [5, 10, 15], [-1, 10], [10, 5], [5.5, 10]]) rows.push(['actions.intimacy.sexExp', value, 'expected ascending nonnegative integer bounds']);
  const positive = new Set(['actionPointsPerWeek', 'force.renewalRefusedAt', 'requests.perWeek']);
  const nonpositive = new Set([
    'actions.date.stress', 'actions.date.mind', 'actions.intimacy.playerArousal', 'actions.praise.mind', 'actions.orderRest.stress',
    'consent.action.intimacy', 'force.success.trust', 'force.success.servantAffection', 'force.failure.trust', 'force.failure.obedience',
    'requests.refuseAffection', 'requests.expireAffection', 'traits.privacy.hallIntimacy', 'traits.privacy.tavernDate', 'traits.novelty.repeatPenalty',
  ]);
  for (const [path, object] of plainObjects(actual)) for (const [key, value] of Object.entries(object)) {
    if (typeof value !== 'number') continue;
    const leaf = path ? `${path}.${key}` : key;
    if (leaf === 'actionPointsMax') continue;
    const multiplier = key.endsWith('Multiplier');
    const rule = multiplier ? 'expected finite number >= 0' : positive.has(leaf) ? 'expected integer > 0' : nonpositive.has(leaf) ? 'expected integer <= 0' : 'expected integer >= 0';
    const bad: unknown[] = multiplier ? [-1, NaN, Infinity, '1'] : positive.has(leaf) ? [0, -1, 0.5, NaN, Infinity, '1'] : nonpositive.has(leaf) ? [1, -0.5, NaN, Infinity, '-1'] : [-1, 0.5, NaN, Infinity, '1'];
    for (const wrong of bad) rows.push([leaf, wrong, rule]);
  }
  for (const [path, value, rule] of rows) {
    const clone = structuredClone(actual); edit(clone, path, value);
    exactError(() => validate(clone), `npc-interaction.json#${path}: ${rule}`);
  }
  for (const [path, object] of plainObjects(actual)) {
    for (const key of Object.keys(object)) {
      const clone = structuredClone(actual); edit(clone, path ? `${path}.${key}` : key, undefined, true);
      exactError(() => validate(clone), `npc-interaction.json#${path}: missing key ${key}`);
    }
    const extra = structuredClone(actual); edit(extra, path ? `${path}.extra` : 'extra', 1);
    exactError(() => validate(extra), `npc-interaction.json#${path}: unexpected key extra`);
    for (const wrong of [null, []]) {
      const clone = structuredClone(actual);
      if (path) edit(clone, path, wrong);
      exactError(() => validate(path ? clone : wrong), `npc-interaction.json#${path}: expected data object`);
    }
  }
  const accessor = structuredClone(actual);
  Object.defineProperty(accessor, 'marker', { enumerable: true, get() { throw Error('must not invoke catalog getter'); } });
  exactError(() => validate(accessor), 'npc-interaction.json#: expected plain data fields');
});

it('mutation probe catches a wrong diagnostic path and a changed shipped numeric value', () => {
  const validate = required<Validate>('validateNpcInteraction'), actual = shipped();
  const invalid = structuredClone(actual); invalid.actions.gift.affectionByRarity.common = 2.5;
  const message = 'npc-interaction.json#actions.gift.affectionByRarity.common: expected integer >= 0';
  exactError(() => validate(invalid), message);
  let realError: unknown;
  try { validate(invalid); } catch (caught) { realError = caught; }
  expect(realError).toBeInstanceOf(CatalogError);
  const mutatedDiagnostic = { name: (realError as Error).name, message: 'npc-interaction.json#actions.talk.trust: expected integer >= 0' };
  const want = { name: 'CatalogError', message };
  expect(() => expect(mutatedDiagnostic).toStrictEqual(want)).toThrowError();
  const numericMutation = structuredClone(actual); numericMutation.actions.talk.familiarity = 4;
  expect(() => expect(numericMutation).toStrictEqual(EXPECTED)).toThrowError();
  expect(actual).toStrictEqual(EXPECTED);
});

it('new game appends the Player road and generated NPC intent arc and secret', () => {
  const made = core.createCharacterLifeSession(42, { ...core.DEFAULT_PLAYER_DRAFT, currentName: 'Synthetic Keeper' });
  expect(made.success).toBe(true); if (!made.success) throw Error(made.error.message);
  expect(Object.keys(made.value.player)).toStrictEqual(['character', 'profile', 'purse', 'needs', 'actions', 'road', 'prints', 'scene', 'wander']);
  expect(Reflect.get(made.value.player, 'actions')).toStrictEqual({ week: 1, entries: [], pending: null });
  for (const source of ['guild', 'auction-house', 'slave-market'] as const) {
    const first = core.generateNpc(42, 1, source, 0).npc, second = core.generateNpc(42, 1, source, 0).npc;
    expect(Object.keys(first)).toStrictEqual(['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead', 'raiders']);
    expect(Reflect.get(first, 'interaction')).toStrictEqual({ ...EMPTY_INTERACTION, tsundere: core.drawTsundere(42, first.character.id) });
    const interaction = Reflect.get(first, 'interaction') as { weeksNeglected: number; lastActionWeek: Data };
    interaction.weeksNeglected = 1; interaction.lastActionWeek.talk = 1;
    expect(Reflect.get(second, 'interaction')).toStrictEqual({ ...EMPTY_INTERACTION, tsundere: core.drawTsundere(42, second.character.id) });
  }
});

it('validates contiguous five-entry logs and matching pending refusal', () => {
  const log = required<Check>('isPlayerActionLog'), interaction = required<Check>('isNpcInteraction');
  const entry = { seq: 0, action: 'talk', npcId: 'npc_w1_guild_0', outcome: 'done' };
  const five = { week: 1, entries: Array.from({ length: 5 }, (_, seq) => ({ ...entry, seq })), pending: null };
  const refused = { week: 1, entries: [{ ...entry, action: 'date', outcome: 'refused' }], pending: { seq: 0, npcId: entry.npcId, action: 'date', part: null } };
  for (const valid of [{ week: 1, entries: [], pending: null }, five, refused, { week: 1, entries: [{ seq: 0, action: 'training', npcId: null, outcome: 'done' }], pending: null }]) expect(log(valid)).toBe(true);
  const invalid: unknown[] = [
    { ...five, entries: [...five.entries, { ...entry, seq: 5 }] },
    { ...five, entries: [{ ...entry, seq: 0 }, { ...entry, seq: 2 }] },
    { ...five, entries: [{ ...entry, seq: 1 }] }, { ...five, entries: [entry, entry] },
    { ...refused, entries: [] }, { ...refused, pending: { ...refused.pending, seq: 1 } },
    { ...refused, entries: [entry] }, { ...five, entries: [{ ...entry, action: 'missing' }] },
    { ...five, entries: [{ ...entry, outcome: 'missing' }] }, { ...five, extra: 1 },
    { ...five, entries: new Array(2) }, Object.assign([], five), null,
  ];
  for (const week of [-1, 0.5, NaN, Infinity]) invalid.push({ ...five, week });
  const accessor = { ...five }; Object.defineProperty(accessor, 'week', { enumerable: true, get() { throw Error('log getter invoked'); } }); invalid.push(accessor);
  invalid.push({ ...five, [Symbol('extra')]: 1 });
  for (const bad of invalid) expect(log(bad)).toBe(false);
  expect(interaction(EMPTY_INTERACTION)).toBe(true);
  for (const field of ['weeksNeglected', 'forcedThisTerm']) for (const value of [-1, 0.5, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1]) expect(interaction({ ...EMPTY_INTERACTION, [field]: value })).toBe(false);
  expect(interaction({ ...EMPTY_INTERACTION, consentLocked: 1 })).toBe(false);
  expect(interaction({ ...EMPTY_INTERACTION, orderedRest: 1 })).toBe(false);
  expect(interaction({ ...EMPTY_INTERACTION, extra: 1 })).toBe(false);
  expect(interaction({ ...EMPTY_INTERACTION, lastActionWeek: { unknown: 1 } })).toBe(false);
  for (const action of ['talk', 'gift', 'date', 'intimacy', 'praise', 'discipline', 'orderRest']) {
    expect(interaction({ ...EMPTY_INTERACTION, lastActionWeek: { [action]: 0 } })).toBe(true);
    for (const value of [-1, 0.5, NaN]) expect(interaction({ ...EMPTY_INTERACTION, lastActionWeek: { [action]: value } })).toBe(false);
  }
});

it('rejects removed request thresholds with exact diagnostic paths', () => { // D001
  const validate = required<Validate>('validateNpcInteraction');
  for (const [key, value] of [['arousalMin', 80], ['affectionMin', 40]] as const) {
    const input = structuredClone(shipped());
    Reflect.set(input.requests, key, value);
    const message = `npc-interaction.json#requests: unexpected key ${key}`;
    exactError(() => validate(input), message);
    let caught: unknown;
    try { validate(input); } catch (error) { caught = error; }
    expect(caught).toBeInstanceOf(CatalogError);
    const diagnostic = { name: (caught as Error).name, message: (caught as Error).message };
    expect(diagnostic).toStrictEqual({ name: 'CatalogError', message });
    expect(() => expect({ ...diagnostic, message: 'npc-interaction.json#actions: unexpected key ' + key })
      .toStrictEqual({ name: 'CatalogError', message })).toThrowError();
    const removedAccepted = { ...EXPECTED.requests, [key]: value };
    expect(() => expect(removedAccepted).toStrictEqual(EXPECTED.requests)).toThrowError();
  }
});

it.each([false, true])('E3A_LOG accepts a paid ntrChoose and preserves a later pending refusal %s', pendingDate => {
  const check = required<Check>('isPlayerActionLog');
  const entry = { seq: 0, action: 'ntrChoose', npcId: 'npc_w1_guild_0', outcome: 'done' };
  const entries = pendingDate ? [entry, { seq: 1, action: 'date', npcId: entry.npcId, outcome: 'refused' }] : [entry];
  const pending = pendingDate ? { seq: 1, action: 'date', npcId: entry.npcId, part: null } : null;
  const log = { week: 2, entries, pending };
  expect(check(log), 'E3A target: paid choice is a genuine saved action').toBe(true);
  for (const outcome of ['refused', 'forced', 'forceFailed', 'refusalAccepted'])
    expect(check({ week: 2, entries: [{ ...entry, outcome }], pending: null })).toBe(false);
  expect(check({ week: 2, entries: [{ ...entry, npcId: null }], pending: null })).toBe(false);
  expect(check({ week: 2, entries: [{ ...entry, seq: 1 }], pending: null })).toBe(false);
  expect(check({ week: 2, entries: [{ ...entry, choice: 'peek' }], pending: null })).toBe(false);
  expect(required<Check>('isNpcInteraction')({ ...EMPTY_INTERACTION, lastActionWeek: { ntrChoose: 2 } })).toBe(false);
});

it('E3B_CATALOG date history requires the exact venue token', () => {
  const validate = required<Validate>('validateNpcInteraction');
  const value = structuredClone(shipped()); value.history.date = 'You spent time together at the Tavern.';
  exactError(() => validate(value), 'npc-interaction.json#history.date: expected {venue}');
});
it.each(['tavern', 'brothel'])('E3B_PENDING accepts date-only optional %s without changing its bytes', venue => {
  const check = required<Check>('isPlayerActionLog'), npcId = 'npc_w1_guild_0';
  const value = { week: 2, entries: [{ seq: 0, action: 'date', npcId, outcome: 'refused' }], pending: { seq: 0, npcId, action: 'date', part: null, venue } };
  const before = JSON.stringify(value); expect(check(value), 'E3B target: optional date venue').toBe(true); expect(JSON.stringify(value)).toBe(before);
});
it('E3B_CONTROL pending venue rejects invalid action values and extra fields, keeping old records', () => {
  const check = required<Check>('isPlayerActionLog'), npcId = 'npc_w1_guild_0';
  const old = { week: 2, entries: [{ seq: 0, action: 'date', npcId, outcome: 'refused' }], pending: { seq: 0, npcId, action: 'date', part: null } };
  const before = JSON.stringify(old); expect(check(old)).toBe(true); expect(JSON.stringify(old)).toBe(before);
  for (const venue of ['unknown', null, undefined, 1]) expect(check({ ...old, pending: { ...old.pending, venue } })).toBe(false);
  expect(check({ ...old, pending: { ...old.pending, venue: 'brothel', extra: true } })).toBe(false);
  expect(check({ ...old, entries: [{ ...old.entries[0], action: 'intimacy' }], pending: { ...old.pending, action: 'intimacy', part: 'hand', venue: 'brothel' } })).toBe(false);
});
