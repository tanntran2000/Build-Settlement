import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import * as core from '../../index.js';

// Missing data, a wrong tuning value, or an accepted malformed catalog breaks these tests.
const EXPECTED = {
  "marker": "TRIAL",
  "gate": {
    "bondMin": 40
  },
  "tiers": {
    "curious": 25,
    "willing": 50,
    "corrupted": 75
  },
  "coreSharePercent": 25,
  "settlePerWeek": 2,
  "neglectThresholds": {
    "veryClose": [
      80,
      4
    ],
    "close": [
      60,
      6
    ],
    "warm": [
      40,
      10
    ]
  },
  "plan": {
    "tierPercent": {
      "pure": 10,
      "curious": 20,
      "willing": 30,
      "corrupted": 45
    },
    "perNeglectWeekPercent": 3,
    "corruptionDivisor": 10,
    "arousalDivisor": 20,
    "capPercent": 70,
    "encounterPercent": {
      "pure": 0,
      "curious": 50,
      "willing": 70,
      "corrupted": 85
    },
    "laneWeightBonus": 10
  },
  "regulars": {
    "max": 3,
    "familiarFace": {
      "basePercent": 10,
      "liveDivisor": 4,
      "postBonusPercent": 15,
      "capPercent": 60
    },
    "classWeights": {
      "tavern": {
        "merchants": 3,
        "luminaries": 3,
        "free": 1,
        "makers": 1,
        "bound": 1
      },
      "brothel": {
        "makers": 3,
        "bound": 3,
        "free": 1,
        "merchants": 1,
        "luminaries": 1
      },
      "slum": {
        "makers": 3,
        "bound": 3,
        "free": 1,
        "merchants": 1,
        "luminaries": 1
      }
    },
    "postClassWeights": {
      "farm": {
        "merchants": 0,
        "luminaries": 0,
        "free": 1,
        "makers": 0,
        "bound": 1
      },
      "processor": {
        "merchants": 0,
        "luminaries": 0,
        "free": 0,
        "makers": 1,
        "bound": 0
      },
      "logging": {
        "merchants": 0,
        "luminaries": 0,
        "free": 1,
        "makers": 0,
        "bound": 1
      },
      "mine": {
        "merchants": 0,
        "luminaries": 0,
        "free": 1,
        "makers": 0,
        "bound": 1
      },
      "workshop": {
        "merchants": 0,
        "luminaries": 0,
        "free": 0,
        "makers": 1,
        "bound": 0
      },
      "town-hall": {
        "merchants": 1,
        "luminaries": 0,
        "free": 0,
        "makers": 0,
        "bound": 0
      },
      "town-market": {
        "merchants": 1,
        "luminaries": 0,
        "free": 0,
        "makers": 0,
        "bound": 0
      },
      "quarry": {
        "merchants": 0,
        "luminaries": 0,
        "free": 1,
        "makers": 0,
        "bound": 1
      },
      "sheep-pasture": {
        "merchants": 0,
        "luminaries": 0,
        "free": 1,
        "makers": 0,
        "bound": 1
      },
      "herb-garden": {
        "merchants": 0,
        "luminaries": 0,
        "free": 1,
        "makers": 0,
        "bound": 1
      },
      "weaver": {
        "merchants": 0,
        "luminaries": 0,
        "free": 0,
        "makers": 1,
        "bound": 0
      },
      "watch-house": {
        "merchants": 0,
        "luminaries": 0,
        "free": 1,
        "makers": 0,
        "bound": 1
      },
      "military-barracks": {
        "merchants": 0,
        "luminaries": 0,
        "free": 1,
        "makers": 0,
        "bound": 1
      },
      "smithy": {
        "merchants": 0,
        "luminaries": 0,
        "free": 0,
        "makers": 1,
        "bound": 0
      },
      "hospital": {
        "merchants": 0,
        "luminaries": 1,
        "free": 0,
        "makers": 0,
        "bound": 0
      },
      "drug-store": {
        "merchants": 1,
        "luminaries": 1,
        "free": 1,
        "makers": 3,
        "bound": 3
      }
    },
    "names": [
      "Aldric",
      "Bram",
      "Corwin",
      "Dagny",
      "Edric",
      "Fenn",
      "Garrett",
      "Halvard",
      "Ivo",
      "Jory",
      "Kester",
      "Lorne",
      "Merrick",
      "Niall",
      "Osric",
      "Pell",
      "Quill",
      "Roald",
      "Sten",
      "Tobin"
    ]
  },
  "intervene": {
    "basePercent": 70,
    "perTierPercent": 15,
    "trustDivisor": 5,
    "clamp": [
      10,
      90
    ],
    "successLive": -5
  },
  "outcomes": {
    "harassment": {
      "live": 4,
      "neglectLive": 2,
      "pureStress": 3,
      "arousal": 10
    },
    "encounter": {
      "live": 6,
      "sexExp": [
        5,
        10
      ],
      "lightShame": 5,
      "darkCorruption": 1,
      "cityCorruptionCapPerWeek": 3
    }
  },
  "tierBehaviour": {
    "curious": {
      "consent": -5,
      "affectionPerWeek": -1,
      "respectPerWeek": 0
    },
    "willing": {
      "consent": -10,
      "affectionPerWeek": -1,
      "respectPerWeek": 0,
      "jealousyPercent": 50
    },
    "corrupted": {
      "consent": -20,
      "refusePercent": 25,
      "affectionPerWeek": -2,
      "respectPerWeek": -1,
      "skipPercent": 25
    }
  },
  "letGo": {
    "skipPercent": 35,
    "distractedBonusPercent": 70
  },
  "style": {
    "publicMin": 50,
    "preference": {
      "novelty": 15,
      "roleplay": 10,
      "privacy": -20,
      "tenderness": -10
    },
    "flaw": {
      "proud": -10,
      "impatient": 5,
      "greedy": 5,
      "jealous": 0,
      "lazy": 0
    },
    "coverPercent": 20,
    "showOff": {
      "joy": 10,
      "stress": -10
    }
  },
  "gossip": {
    "closenessMin": 60,
    "percent": 25
  },
  "pleas": [
    10,
    7,
    5,
    3
  ],
  "confrontationsMax": 5,
  "venues": [
    "tavern",
    "brothel",
    "slum"
  ],
  "body": {
    "parts": {
      "hand": [
        "handjob"
      ],
      "mouth": [
        "kissing",
        "oral",
        "swallow"
      ],
      "breast": [
        "groped",
        "breastPlay"
      ],
      "vagina": [
        "groped",
        "fingering",
        "sex",
        "creampie"
      ],
      "ass": [
        "groped",
        "anal"
      ]
    },
    "intimacyAct": {
      "hand": "handjob",
      "mouth": "oral",
      "breast": "breastPlay",
      "vagina": "sex",
      "ass": "anal"
    },
    "harassmentParts": {
      "mouth": "kissing",
      "breast": "groped",
      "vagina": "groped",
      "ass": "groped"
    },
    "extras": {
      "mouth": [
        "swallow",
        30
      ],
      "vagina": [
        "creampie",
        30
      ]
    },
    "labels": {
      "handjob": "Handjob",
      "kissing": "Kissing",
      "oral": "Oral",
      "swallow": "Swallow",
      "groped": "Groped",
      "breastPlay": "Breast play",
      "fingering": "Fingering",
      "sex": "Sex",
      "creampie": "Creampie",
      "anal": "Anal",
      "earlier": "Earlier"
    }
  },
  "text": {
    "warning": {
      "harassment": "Someone keeps lingering near {name} at the {venue}.",
      "encounter": "{name} seems restless about the {venue}."
    },
    "excuse": [
      "{name} said she was helping at the {venue} late.",
      "{name} said she lost track of time.",
      "{name} said a friend needed her."
    ],
    "event": {
      "harassment": "A man bothered {name} at the {venue}.",
      "encounter": "{name} spent the night with {man} at the {venue}."
    },
    "tierUp": {
      "curious": "{name}: \"Some of the men here look at me differently now.\"",
      "willing": "{name}: \"I don't need you to wait up for me.\"",
      "corrupted": "{name}: \"You were never there. They were.\""
    },
    "stranger": "a stranger",
    "unidentifiedMan": "a man",
    "confrontation": "{name} has an unanswered confrontation.",
    "letGo": "{name} is no longer yours to keep. She goes where she likes.",
    "peeked": "You watched through {spot}.",
    "caught": "{name} saw you watching.",
    "view": {
      "shadow": "Only shadows moved behind {spot}.",
      "blur": "Two shapes, blurred through {spot}.",
      "both": "You saw {name} and {man} clearly.",
      "him": "You saw {man} clearly, and part of {name}.",
      "her": "You saw {name} clearly; the man stayed half hidden."
    }
  },
  "peek": {
    "caughtPercent": 15,
    "caughtMax": 3,
    "coverPerCatchPercent": 10,
    "stylePerCatch": 10,
    "spots": {
      "post": "a gap in the storeroom door",
      "tavern": "the back room",
      "brothel": "the wagon behind the Brothel",
      "slum": "a boarded window in the alley"
    },
    "clearPercent": 50,
    "views": {
      "shadow": {
        "clear": false,
        "identifies": false,
        "playerArousal": 5
      },
      "blur": {
        "clear": false,
        "identifies": false,
        "playerArousal": 10
      },
      "both": {
        "clear": true,
        "identifies": true,
        "playerArousal": 15
      },
      "him": {
        "clear": true,
        "identifies": true,
        "playerArousal": 10
      },
      "her": {
        "clear": true,
        "identifies": false,
        "playerArousal": 15
      }
    },
    "spotCover": {
      "post": "shadow",
      "tavern": "blur",
      "brothel": "blur",
      "slum": "shadow"
    }
  }
};

function currentData(): typeof EXPECTED {
  return JSON.parse(readFileSync(new URL('../../data/npc-ntr.json', import.meta.url), 'utf8')) as typeof EXPECTED;
}
type Data = Record<string, unknown>;
type Validator = (raw: unknown) => unknown;
function validator(): Validator {
  const value: unknown = Reflect.get(core, 'validateNpcNtr');
  expect(typeof value, 'Missing core export validateNpcNtr').toBe('function');
  return value as Validator;
}
function put(raw: unknown, path: string, value: unknown, remove = false): void {
  const keys = path.split('.'); let parent = raw as Data;
  for (const key of keys.slice(0, -1)) parent = parent[key] as Data;
  if (remove) delete parent[keys.at(-1)!]; else parent[keys.at(-1)!] = value;
}
function exactError(run: () => unknown, message: string): void {
  let error: unknown;
  try { run(); } catch (caught) { error = caught; }
  expect(error).toBeInstanceOf(core.CatalogError);
  expect((error as Error).message).toBe(message);
}
it('D001 exports the complete approved catalog including all five Peek views', () => {
  expect(Reflect.get(core, 'NPC_NTR')).toStrictEqual(EXPECTED);
  const value: unknown = Reflect.get(core, 'NPC_NTR');
  const catalog = value as typeof EXPECTED;
  for (const weights of Object.values(catalog.regulars.postClassWeights))
    expect(Object.keys(weights)).toStrictEqual(['merchants', 'luminaries', 'free', 'makers', 'bound']);
});
it('D002 validates the real JSON data to the complete approved value', () => {
  const validate = validator();
  const raw: unknown = JSON.parse(readFileSync(new URL('../../data/npc-ntr.json', import.meta.url), 'utf8'));
  expect(validate(raw)).toStrictEqual(EXPECTED);
});
it('D003 freezes the exported catalog and nested Peek data', () => {
  const value: unknown = Reflect.get(core, 'NPC_NTR');
  expect(value).toStrictEqual(EXPECTED);
  const catalog = value as typeof EXPECTED;
  expect([Object.isFrozen(catalog), Object.isFrozen(catalog.peek), Object.isFrozen(catalog.peek.views),
    Object.isFrozen(catalog.peek.views.both), Object.isFrozen(catalog.body.parts)]).toStrictEqual([true, true, true, true, true]);
});

const malformed: [string, string, unknown, string, boolean?][] = [
  ['tiers not ascending', 'tiers.willing', 25, 'npc-ntr.json#tiers: expected ascending thresholds'],
  ['reversed clamp', 'intervene.clamp', [90, 10], 'npc-ntr.json#intervene.clamp: expected ascending bounds'],
  ['unknown venue', 'venues.0', 'unknown', 'npc-ntr.json#venues.0: expected tavern | brothel | slum'],
  ['unknown class', 'regulars.classWeights.tavern.unknown', 1, 'npc-ntr.json#regulars.classWeights.tavern.unknown: unexpected field'],
  ['too few names', 'regulars.names', ['Aldric', 'Bram'], 'npc-ntr.json#regulars.names: expected at least 3 names'],
  ['duplicate name', 'regulars.names', ['Aldric', 'Bram', 'Aldric'], 'npc-ntr.json#regulars.names: expected unique names'],
  ['unknown body part', 'body.parts.foot', ['step'], 'npc-ntr.json#body.parts.foot: unknown part'],
  ['missing act label', 'body.labels.handjob', null, 'npc-ntr.json#body.labels.handjob: expected nonempty string', true],
  ['wrong intimacy act', 'body.intimacyAct.hand', 'oral', 'npc-ntr.json#body.intimacyAct.hand: expected an act of hand'],
  ['empty pleas', 'pleas', [], 'npc-ntr.json#pleas: expected nonempty array'],
  ['pleas not descending', 'pleas', [10, 7, 7, 3], 'npc-ntr.json#pleas: expected descending positive integers'],
  ['warning without name', 'text.warning.harassment', 'Someone waits.', 'npc-ntr.json#text.warning.harassment: expected {name}'],
  ['peeked without spot', 'text.peeked', 'You watched.', 'npc-ntr.json#text.peeked: expected {spot}'],
  ['caught without name', 'text.caught', 'She saw you.', 'npc-ntr.json#text.caught: expected {name}'],
  ['legacy root arousal', 'peek.playerArousal', 15, 'npc-ntr.json#peek.playerArousal: unexpected field'],
  ['unknown spot cover', 'peek.spotCover.post', 'missing', 'npc-ntr.json#peek.spotCover.post: expected an obscured view'],
  ['view label missing', 'text.view.shadow', null, 'npc-ntr.json#text.view.shadow: expected nonempty string', true],
  ['view shadow without spot', 'text.view.shadow', 'Only shadows.', 'npc-ntr.json#text.view.shadow: expected {spot}'],
  ['view both without name', 'text.view.both', 'You saw {man}.', 'npc-ntr.json#text.view.both: expected {name}'],
  ['view both without man', 'text.view.both', 'You saw {name}.', 'npc-ntr.json#text.view.both: expected {man}'],
];
it.each(malformed)('D004 rejects %s with the exact CatalogError', (_name, path, value, message, remove) => {
  const validate = validator(), raw = structuredClone(currentData()), before = JSON.stringify(EXPECTED);
  put(raw, path, value, remove);
  exactError(() => validate(raw), message);
  expect(JSON.stringify(EXPECTED)).toBe(before);
});
const percentages = ['coreSharePercent', 'plan.tierPercent.pure', 'plan.capPercent', 'plan.encounterPercent.corrupted',
  'intervene.basePercent', 'tierBehaviour.corrupted.refusePercent',
  'tierBehaviour.corrupted.skipPercent', 'letGo.skipPercent', 'letGo.distractedBonusPercent',
  'style.coverPercent', 'gossip.percent', 'peek.caughtPercent', 'peek.clearPercent', 'peek.coverPerCatchPercent'];
it.each(percentages.flatMap(path => [-1, 101, 0.5].map(value => [path, value] as const)))(
  'D005 rejects percent %s = %s', (path, value) => {
    const validate = validator(), raw = structuredClone(currentData());
    put(raw, path, value);
    exactError(() => validate(raw), 'npc-ntr.json#' + path + ': expected integer in [0, 100]');
  },
);
it.each(['post', 'tavern', 'brothel', 'slum'])('D006 requires the %s Peek spot', venue => {
  const validate = validator(), raw = structuredClone(currentData());
  put(raw, 'peek.spots.' + venue, undefined, true);
  exactError(() => validate(raw), 'npc-ntr.json#peek.spots.' + venue + ': expected nonempty string');
});
it.each(['post', 'tavern', 'brothel', 'slum'])('D007 rejects a clear spotCover at %s', venue => {
  const validate = validator(), raw = structuredClone(currentData());
  put(raw, 'peek.spotCover.' + venue, 'both');
  exactError(() => validate(raw), 'npc-ntr.json#peek.spotCover.' + venue + ': expected an obscured view');
});
it('D008 requires at least one clear view', () => {
  const validate = validator(), raw = structuredClone(currentData());
  for (const view of Object.values(raw.peek.views)) view.clear = false;
  exactError(() => validate(raw), 'npc-ntr.json#peek.views: expected at least one clear view');
});
it.each(['shadow', 'blur', 'both', 'him', 'her'])('D009 validates the complete %s view fields', view => {
  const validate = validator(), raw = structuredClone(currentData());
  put(raw, 'peek.views.' + view + '.playerArousal', -1);
  exactError(() => validate(raw), 'npc-ntr.json#peek.views.' + view + '.playerArousal: expected integer in [0, 100]');
});

it.each(['post', 'tavern', 'brothel', 'slum'])('C9F4 rejects inherited toString as the %s Peek cover with the exact error', spot => {
  const validate = validator(), raw = structuredClone(currentData());
  put(raw, 'peek.spotCover.' + spot, 'toString');
  exactError(() => validate(raw), 'npc-ntr.json#peek.spotCover.' + spot + ': expected an obscured view');
});

it.each(['basePercent', 'postBonusPercent', 'capPercent'].flatMap(key => [-1, 101, 0.5].map(value => [key, value] as const)))(
  'C16_DATA_PERCENT rejects familiarFace.%s = %s at its exact path', (key, value) => {
    const raw = structuredClone(EXPECTED), path = 'regulars.familiarFace.' + key;
    put(raw, path, value);
    exactError(() => validator()(raw), 'npc-ntr.json#' + path + ': expected integer in [0, 100]');
  },
);
it.each([0, -1, 101, 0.5])('C16_DATA_DIVISOR rejects %s with the exact 1-100 rule', value => {
  const raw = structuredClone(EXPECTED);
  put(raw, 'regulars.familiarFace.liveDivisor', value);
  exactError(() => validator()(raw), 'npc-ntr.json#regulars.familiarFace.liveDivisor: expected integer in [1, 100]');
});
it.each([1, 100])('C16_DATA_DIVISOR accepts the valid boundary %s', value => {
  const raw = structuredClone(currentData());
  put(raw, 'regulars.familiarFace.liveDivisor', value);
  let actual: unknown, error: unknown;
  try { actual = validator()(raw); } catch (caught) { error = caught; }
  expect({ actual, error }).toStrictEqual({ actual: raw, error: undefined });
});
const contactMalformed: [string, string, unknown, string, boolean?][] = [
  ['missing post', 'regulars.postClassWeights.farm', null, 'npc-ntr.json#regulars.postClassWeights.farm: expected object', true],
  ['extra post', 'regulars.postClassWeights.unknown', { merchants: 0, luminaries: 0, free: 1, makers: 0, bound: 1 }, 'npc-ntr.json#regulars.postClassWeights.unknown: unexpected field'],
  ['unknown class', 'regulars.postClassWeights.farm.unknown', 1, 'npc-ntr.json#regulars.postClassWeights.farm.unknown: unexpected field'],
  ['negative weight', 'regulars.postClassWeights.farm.free', -1, 'npc-ntr.json#regulars.postClassWeights.farm.free: expected integer >= 0'],
  ['fractional weight', 'regulars.postClassWeights.farm.free', 0.5, 'npc-ntr.json#regulars.postClassWeights.farm.free: expected integer >= 0'],
  ['zero-sum row', 'regulars.postClassWeights.farm', { merchants: 0, luminaries: 0, free: 0, makers: 0, bound: 0 }, 'npc-ntr.json#regulars.postClassWeights.farm: expected positive row sum'],
  ['obsolete flat field', 'regulars.familiarFacePercent', 30, 'npc-ntr.json#regulars.familiarFacePercent: unexpected field'],
];
it.each(contactMalformed)('C16_DATA_POST rejects %s with its exact CatalogError', (_name, path, value, message, remove) => {
  const raw = structuredClone(EXPECTED);
  put(raw, path, value, remove);
  exactError(() => validator()(raw), message);
});

it.each([
  ['missing unidentified text', 'text.unidentifiedMan', null, 'npc-ntr.json#text.unidentifiedMan: expected nonempty string', true],
  ['empty unidentified text', 'text.unidentifiedMan', '', 'npc-ntr.json#text.unidentifiedMan: expected nonempty string', false],
  ['missing confrontation text', 'text.confrontation', null, 'npc-ntr.json#text.confrontation: expected nonempty string', true],
  ['empty confrontation text', 'text.confrontation', '', 'npc-ntr.json#text.confrontation: expected nonempty string', false],
  ['confrontation without name', 'text.confrontation', 'An unanswered confrontation.', 'npc-ntr.json#text.confrontation: expected {name}', false],
] as const)('E2B2_DATA_TEXT rejects %s with its exact path and rule', (_name, path, value, message, remove) => {
  const raw = structuredClone(currentData()); put(raw, path, value, remove);
  exactError(() => validator()(raw), message);
});
