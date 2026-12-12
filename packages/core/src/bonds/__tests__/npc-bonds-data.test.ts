import { existsSync, readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import * as core from '../../index.js';
import { CatalogError } from '../../data/validate.js';

type Data = Record<string, unknown>;
type Validate = (raw: unknown) => unknown;
const EXPECTED = {
  "marker": "TRIAL",
  "drives": { "needDecay": 10, "emotionEase": 5, "sadnessOnRefusal": 10 },
  "intents": {
    "rest": { "enabled": true, "base": 0, "weights": { "stress": 100, "sadness": 60, "arousal": -40 } },
    "hobby": { "enabled": true, "base": 30, "weights": { "lowStress": 40, "venueOpen": 20, "arousal": -30 } },
    "seekPlayer": { "enabled": true, "base": -20, "weights": { "arousal": 60, "affection": 40, "attraction": 30, "intimacyUnmet": 40, "resentment": -60, "fear": -40, "refusedRecently": -50 } },
    "socialise": { "enabled": true, "base": 10, "weights": { "recognitionUnmet": 50, "friends": 30, "stress": -40 } },
    "seekNpcPartner": { "enabled": true, "base": -40, "weights": { "loverLonely": 100, "loverCloseness": 30, "loverRivalry": -50 } },
    "seekMan": { "enabled": false, "base": 0, "weights": { "arousal": 0, "lust": 0, "mind": 0 } }
  },
  "outcomes": { "restStress": -8, "hobbyStress": -4, "hobbyJoy": 5, "socialiseRecognition": 10, "partnerArousalDivisor": 2, "partnerIntimacy": 50 },
  "factorLabels": {
    "stress": "high Stress", "sadness": "sad", "arousal": "high Arousal", "lowStress": "low Stress", "venueOpen": "a venue is open",
    "affection": "fond of you", "attraction": "drawn to you", "intimacyUnmet": "longs for closeness", "resentment": "resents you",
    "fear": "afraid of you", "refusedRecently": "you refused her", "recognitionUnmet": "wants to be noticed", "friends": "has friends here",
    "loverLonely": "her lover is lonely too", "loverCloseness": "close to her lover", "loverRivalry": "quarrels with her lover", "lust": "high Lust", "mind": "Dark Mind"
  },
  "venues": { "tavern": "music" },
  "bonds": {
    "maxPerNpc": 5, "newPerWeek": 1, "startCloseness": 10, "met": 2, "sharedHobby": 1, "notMet": -1,
    "rivalJealousy": { "jealousyMin": 50, "affectionMin": 60, "add": 2 }, "rivalMind": { "gap": 40, "add": 1 }, "rivalDecay": -1,
    "lovers": { "closenessMin": 80, "neglectMin": 3, "chancePercent": 10, "endBelow": 60 },
    "mindPull": { "closenessMin": 60, "step": 1 }, "home": { "friendMin": 60, "friendDivisor": 2, "rivalMin": 60, "rivalAdd": 1 },
    "jealousyRival": { "rivalryMin": 60, "add": 2 }, "bands": { "friend": 40, "closeFriend": 60, "rival": 60 }, "friendsFactorPerFriend": 25
  },
  "arcs": {
    "templates": {
      "slave": { "name": "Bound", "stages": ["Wary", "Compliant", "Attached", "Devoted|Broken", "Yours"] },
      "servant": { "name": "Retainer", "stages": ["Stranger", "Trusted", "Confidant", "Loyal", "Sworn"] },
      "lifelong": { "name": "Beloved", "stages": ["Fond", "Close", "Intimate", "Beloved", "Bound for life"] }
    },
    "gates": [
      { "any": [["familiarity", 20]], "weeks": 2, "road": false },
      { "any": [["trust", 30], ["obedience", 40]], "weeks": 3, "road": false },
      { "any": [["affection", 50], ["obedience", 60]], "weeks": 4, "road": false },
      { "any": [["affection", 65], ["fear", 60]], "weeks": 4, "road": true },
      { "any": [["affection", 75], ["obedience", 80]], "weeks": 5, "road": true }
    ],
    "road": { "lightMax": 40, "darkMin": 60 }
  },
  "lordTraits": {
    "tierMax": 3,
    "light": { "name": "Beloved Lord", "newNpcTrust": 5, "newNpcAffection": 5, "slowNeglectAtTier": 3, "harshResentment": 2, "harshAffectionMin": 60 },
    "dark": { "name": "Feared Master", "slaveConsent": 5, "slaveObedience": 1, "jealousyPerTierPercent": 50, "kindPerTierPercent": -10 }
  },
  "secrets": {
    "sharePercent": 15, "types": ["spy", "debtor", "noble", "thief"], "revealWeeks": 8,
    "skill": { "fromWeek": 3, "trustMin": 40, "divisor": 4 },
    "reveal": { "spy": "was a spy for a rival house.", "debtor": "fled a debt she cannot pay.", "noble": "is a noble in hiding.", "thief": "has been stealing." },
    "answers": {
      "spy": { "accept": { "trust": 10 }, "punish": { "fear": 10, "resentment": 10 }, "use": { "wages": 4, "resentment": 5, "mind": 3 } },
      "debtor": { "accept": { "wages": -6, "trust": 15, "affection": 5 }, "punish": { "fear": 8, "resentment": 8 }, "use": { "obedience": 15, "resentment": 5 } },
      "noble": { "accept": { "trust": 10, "respect": 5 }, "punish": { "fear": 10, "resentment": 12 }, "use": { "wages": 8, "resentment": 10, "mind": 3 } },
      "thief": { "accept": { "trust": 8 }, "punish": { "fear": 8, "resentment": 8, "obedience": 5 }, "use": { "wages": 3, "mind": 5 } }
    }
  }
};

function required(): Validate {
  const value: unknown = Reflect.get(core, 'validateNpcBonds');
  expect(typeof value, 'Missing core export validateNpcBonds').toBe('function');
  return value as Validate;
}
function changed(path: string, value: unknown, remove = false): unknown {
  const clone = structuredClone(EXPECTED);
  const keys = path.split('.');
  let parent = clone as unknown as Data;
  for (const key of keys.slice(0, -1)) parent = parent[key] as Data;
  if (remove) delete parent[keys.at(-1)!];
  else parent[keys.at(-1)!] = value;
  return clone;
}
function exactError(validate: Validate, raw: unknown, message: string): void {
  let caught: unknown;
  try { validate(raw); } catch (error) { caught = error; }
  expect(caught).toBeInstanceOf(CatalogError);
  expect((caught as Error).name).toBe('CatalogError');
  expect((caught as Error).message).toBe(message);
}
function validator(): Validate {
  const validate = required();
  expect(validate(structuredClone(EXPECTED))).toStrictEqual(EXPECTED);
  return validate;
}
function allFrozen(value: unknown): boolean {
  return value === null || typeof value !== 'object' ||
    Object.isFrozen(value) && Object.values(value).every(allFrozen);
}

it('ships the complete npc-bonds trial data', () => { // D001
  const file = new URL('../../data/npc-bonds.json', import.meta.url);
  expect(existsSync(file), 'Shipped npc-bonds.json exists').toBe(true);
  expect(JSON.parse(readFileSync(file, 'utf8'))).toStrictEqual(EXPECTED);
});

it('exports every pinned NPC_BONDS value as frozen detached data', () => { // D002
  const actual: unknown = Reflect.get(core, 'NPC_BONDS');
  expect(actual, 'Missing core export NPC_BONDS').toBeDefined();
  expect(actual).toStrictEqual(EXPECTED);
  expect(allFrozen(actual)).toBe(true);
  const clone = structuredClone(actual) as typeof EXPECTED;
  clone.drives.needDecay = 11;
  expect((actual as typeof EXPECTED).drives.needDecay).toBe(10);
  expect(clone).not.toStrictEqual(actual);
});

it('validates the complete shipped bonds catalog', () => { // D003
  const validate = required(), input = structuredClone(EXPECTED);
  const before = JSON.stringify(input);
  expect(validate(input)).toStrictEqual(EXPECTED);
  expect(JSON.stringify(input)).toBe(before);
});

it('rejects an unknown intent factor with its exact path', () => { // D004
  exactError(validator(), changed('intents.rest.weights.unknown', 1),
    'npc-bonds.json#intents.rest.weights.unknown: unknown factor');
});
it('requires at least three weights for every intent', () => { // D005
  exactError(validator(), changed('intents.rest.weights.arousal', undefined, true),
    'npc-bonds.json#intents.rest.weights: expected at least 3 weights');
});
it('requires a plain label for every known factor', () => { // D006
  exactError(validator(), changed('factorLabels.stress', undefined, true),
    'npc-bonds.json#factorLabels: missing key stress');
});
it('requires exactly five arc gates', () => { // D007
  exactError(validator(), changed('arcs.gates', EXPECTED.arcs.gates.slice(0, -1)),
    'npc-bonds.json#arcs.gates: expected array of length 5');
});
it('keeps the light and dark road thresholds apart', () => { // D008
  const validate = validator();
  for (const lightMax of [60, 61]) exactError(validate,
    changed('arcs.road', { lightMax, darkMin: 60 }),
    'npc-bonds.json#arcs.road: expected lightMax < darkMin');
});
it('bounds the secret share to an integer percent', () => { // D009
  const validate = validator();
  for (const value of [-1, 101, 0.5, NaN, Infinity, '15']) exactError(validate,
    changed('secrets.sharePercent', value), 'npc-bonds.json#secrets.sharePercent: expected integer in [0, 100]');
  for (const value of [0, 100]) {
    const input = changed('secrets.sharePercent', value);
    expect(validate(input)).toStrictEqual(input);
  }
});
it('requires the four secret types in their seeded order', () => { // D010
  const validate = validator();
  for (const types of [[], ['spy', 'debtor', 'noble'], ['spy', 'spy', 'noble', 'thief'],
    ['debtor', 'spy', 'noble', 'thief'], ['spy', 'debtor', 'noble', 'unknown']]) exactError(validate,
    changed('secrets.types', types), 'npc-bonds.json#secrets.types: expected spy, debtor, noble, thief in order');
});
it('rejects an unknown secret answer key', () => { // D011
  exactError(validator(), changed('secrets.answers.spy.extra', { trust: 1 }),
    'npc-bonds.json#secrets.answers.spy: unexpected key extra');
});
it('checks venue building and hobby ids against shipped catalogs', () => { // D012
  const validate = validator();
  exactError(validate, changed('venues.unknown', 'music'), 'npc-bonds.json#venues.unknown: unknown building');
  exactError(validate, changed('venues.tavern', 'unknown'), 'npc-bonds.json#venues.tavern: unknown hobby');
});
it('keeps seekMan disabled', () => { // D013
  exactError(validator(), changed('intents.seekMan.enabled', true), 'npc-bonds.json#intents.seekMan.enabled: expected false');
});
it('rejects malformed catalog data without invoking getters', () => { // D014
  const validate = validator();
  for (const raw of [null, []]) exactError(validate, raw, 'npc-bonds.json#: expected data object');
  const raw = structuredClone(EXPECTED);
  let calls = 0;
  const get = () => { calls += 1; return 'TRIAL'; };
  Object.defineProperty(raw, 'marker', { enumerable: true, get });
  const descriptor = Object.getOwnPropertyDescriptor(raw, 'marker');
  exactError(validate, raw, 'npc-bonds.json#: expected plain data fields');
  expect(calls).toBe(0);
  expect(Object.getOwnPropertyDescriptor(raw, 'marker')).toStrictEqual(descriptor);
});
it('detects a changed bonds value and a wrong diagnostic path', () => { // D015
  const validate = validator(), raw = changed('secrets.sharePercent', -1);
  const message = 'npc-bonds.json#secrets.sharePercent: expected integer in [0, 100]';
  exactError(validate, raw, message);
  const wrong = { name: 'CatalogError', message: 'npc-bonds.json#drives.needDecay: expected integer in [0, 100]' };
  expect(() => expect(wrong).toStrictEqual({ name: 'CatalogError', message })).toThrowError();
  const numeric = structuredClone(EXPECTED); numeric.drives.needDecay = 11;
  expect(() => expect(numeric).toStrictEqual(EXPECTED)).toThrowError();
  expect(validate(EXPECTED)).toStrictEqual(EXPECTED);
});

