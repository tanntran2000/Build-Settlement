// packages/core/src/domain/population.ts
var VALID_SOCIAL_CLASSES = [
  "lower",
  "common",
  "skilled",
  "administrative",
  "elite"
];
function createPopulationCohort(params) {
  if (!params.id || typeof params.id !== "string" || params.id.trim() === "") {
    throw new Error("Cohort ID must be a non-empty string");
  }
  if (!params.socialClass || typeof params.socialClass !== "string" || !VALID_SOCIAL_CLASSES.includes(params.socialClass)) {
    throw new Error("Cohort socialClass is invalid. Must be one of: lower, common, skilled, administrative, elite");
  }
  if (!Number.isInteger(params.count) || params.count < 0) {
    throw new Error(`Invalid cohort count: ${params.count}. Must be non-negative integer.`);
  }
  const checkRange2 = (val, name2) => {
    if (!Number.isFinite(val) || val < 0 || val > 100) {
      throw new Error(`Cohort ${name2} must be finite number in [0, 100], received: ${val}`);
    }
  };
  checkRange2(params.averageHealth, "averageHealth");
  checkRange2(params.morale, "morale");
  checkRange2(params.productivity, "productivity");
  checkRange2(params.resentment, "resentment");
  checkRange2(params.loyalty, "loyalty");
  return { ...params };
}

// packages/core/src/domain/canonical-state.ts
var WEEKLY_RESOURCE_KEYS = ["gold", "wheat", "food", "wood", "iron"];
function isDataRecord(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  const prototype = Object.getPrototypeOf(value);
  return (prototype === Object.prototype || prototype === null) && Reflect.ownKeys(value).every((key) => {
    const descriptor = Object.getOwnPropertyDescriptor(value, key);
    return typeof key === "string" && descriptor.enumerable && "value" in descriptor;
  });
}
function hasWeeklyKeys(value, keys2, ordered = false) {
  try {
    return isDataRecord(value) && Reflect.ownKeys(value).length === keys2.length && keys2.every((key) => Object.hasOwn(value, key)) && (!ordered || Object.keys(value).every((key, index) => key === keys2[index]));
  } catch {
    return false;
  }
}
var nonempty = (value) => typeof value === "string" && value.trim().length > 0;
var oneOf = (value, values) => typeof value === "string" && values.includes(value);
var COHORT_KEYS = ["id", "occupation", "socialClass", "legalStatus", "count", "averageHealth", "morale", "productivity", "resentment", "loyalty", "livingStandard"];
function isCanonicalGameState(value) {
  try {
    if (!hasWeeklyKeys(value, ["week", "worldMetadata", "settlements", "activeSettlementId"]) || !Number.isSafeInteger(value.week) || value.week < 1 || !hasWeeklyKeys(value.worldMetadata, ["worldSeed", "gameVersion"]) || !Number.isSafeInteger(value.worldMetadata.worldSeed) || !nonempty(value.worldMetadata.gameVersion) || !isDataRecord(value.settlements) || !(value.activeSettlementId === null || nonempty(value.activeSettlementId))) return false;
    let activeId = null;
    for (const [key, settlement] of Object.entries(value.settlements)) {
      if (!hasWeeklyKeys(settlement, ["id", "name", "status", "inventory", "cohorts", "foodProcessorOperational"]) || typeof settlement.foodProcessorOperational !== "boolean" || !nonempty(settlement.id) || key !== settlement.id || !nonempty(settlement.name) || !oneOf(settlement.status, ["unexplored", "discovered", "active", "handoff", "legacy"]) || !hasWeeklyKeys(settlement.inventory, WEEKLY_RESOURCE_KEYS) || !Array.isArray(settlement.cohorts)) return false;
      const inventory = settlement.inventory;
      if (!WEEKLY_RESOURCE_KEYS.every((resource) => Number.isSafeInteger(inventory[resource]) && inventory[resource] >= 0)) return false;
      const cohortIds = /* @__PURE__ */ new Set();
      if (Reflect.ownKeys(settlement.cohorts).length !== settlement.cohorts.length + 1) return false;
      for (let index = 0; index < settlement.cohorts.length; index++) {
        const descriptor = Object.getOwnPropertyDescriptor(settlement.cohorts, String(index));
        if (!descriptor || !descriptor.enumerable || !("value" in descriptor)) return false;
        const cohort = descriptor.value;
        if (!hasWeeklyKeys(cohort, COHORT_KEYS) || !nonempty(cohort.id) || cohortIds.has(cohort.id) || !Number.isSafeInteger(cohort.count) || cohort.count < 0 || !oneOf(cohort.occupation, ["unassigned", "worker", "technician", "doctor", "farmer", "security", "manager", "trader", "advisor", "governor"]) || !oneOf(cohort.legalStatus, ["citizen", "free_resident", "contract_bound", "enslaved", "prisoner", "outsider"]) || !oneOf(cohort.livingStandard, ["starvation", "bare_survival", "decent", "comfortable", "luxurious"])) return false;
        createPopulationCohort(cohort);
        cohortIds.add(cohort.id);
      }
      if (settlement.status === "active") {
        if (activeId !== null) return false;
        activeId = settlement.id;
      }
    }
    return value.activeSettlementId === activeId;
  } catch {
    return false;
  }
}

// packages/core/src/data/npc-ntr.json
var npc_ntr_default = {
  marker: "TRIAL",
  gate: {
    bondMin: 40
  },
  tiers: {
    curious: 25,
    willing: 50,
    corrupted: 75
  },
  coreSharePercent: 25,
  settlePerWeek: 2,
  neglectThresholds: {
    veryClose: [
      80,
      4
    ],
    close: [
      60,
      6
    ],
    warm: [
      40,
      10
    ]
  },
  plan: {
    tierPercent: {
      pure: 10,
      curious: 20,
      willing: 30,
      corrupted: 45
    },
    perNeglectWeekPercent: 3,
    corruptionDivisor: 10,
    arousalDivisor: 20,
    capPercent: 70,
    encounterPercent: {
      pure: 0,
      curious: 50,
      willing: 70,
      corrupted: 85
    },
    laneWeightBonus: 10
  },
  regulars: {
    max: 3,
    familiarFace: {
      basePercent: 10,
      liveDivisor: 4,
      postBonusPercent: 15,
      capPercent: 60
    },
    classWeights: {
      tavern: {
        merchants: 3,
        luminaries: 3,
        free: 1,
        makers: 1,
        bound: 1
      },
      brothel: {
        makers: 3,
        bound: 3,
        free: 1,
        merchants: 1,
        luminaries: 1
      },
      slum: {
        makers: 3,
        bound: 3,
        free: 1,
        merchants: 1,
        luminaries: 1
      }
    },
    postClassWeights: {
      farm: {
        merchants: 0,
        luminaries: 0,
        free: 1,
        makers: 0,
        bound: 1
      },
      processor: {
        merchants: 0,
        luminaries: 0,
        free: 0,
        makers: 1,
        bound: 0
      },
      logging: {
        merchants: 0,
        luminaries: 0,
        free: 1,
        makers: 0,
        bound: 1
      },
      mine: {
        merchants: 0,
        luminaries: 0,
        free: 1,
        makers: 0,
        bound: 1
      },
      workshop: {
        merchants: 0,
        luminaries: 0,
        free: 0,
        makers: 1,
        bound: 0
      },
      "town-hall": {
        merchants: 1,
        luminaries: 0,
        free: 0,
        makers: 0,
        bound: 0
      },
      "town-market": {
        merchants: 1,
        luminaries: 0,
        free: 0,
        makers: 0,
        bound: 0
      },
      quarry: {
        merchants: 0,
        luminaries: 0,
        free: 1,
        makers: 0,
        bound: 1
      },
      "sheep-pasture": {
        merchants: 0,
        luminaries: 0,
        free: 1,
        makers: 0,
        bound: 1
      },
      "herb-garden": {
        merchants: 0,
        luminaries: 0,
        free: 1,
        makers: 0,
        bound: 1
      },
      weaver: {
        merchants: 0,
        luminaries: 0,
        free: 0,
        makers: 1,
        bound: 0
      },
      "watch-house": {
        merchants: 0,
        luminaries: 0,
        free: 1,
        makers: 0,
        bound: 1
      },
      "military-barracks": {
        merchants: 0,
        luminaries: 0,
        free: 1,
        makers: 0,
        bound: 1
      },
      smithy: {
        merchants: 0,
        luminaries: 0,
        free: 0,
        makers: 1,
        bound: 0
      },
      hospital: {
        merchants: 0,
        luminaries: 1,
        free: 0,
        makers: 0,
        bound: 0
      },
      "drug-store": {
        merchants: 1,
        luminaries: 1,
        free: 1,
        makers: 3,
        bound: 3
      }
    },
    names: [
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
  intervene: {
    basePercent: 70,
    perTierPercent: 15,
    trustDivisor: 5,
    clamp: [
      10,
      90
    ],
    successLive: -5
  },
  outcomes: {
    harassment: {
      live: 4,
      neglectLive: 2,
      pureStress: 3,
      arousal: 10
    },
    encounter: {
      live: 6,
      sexExp: [
        5,
        10
      ],
      lightShame: 5,
      darkCorruption: 1,
      cityCorruptionCapPerWeek: 3
    }
  },
  tierBehaviour: {
    curious: {
      consent: -5,
      affectionPerWeek: -1,
      respectPerWeek: 0
    },
    willing: {
      consent: -10,
      affectionPerWeek: -1,
      respectPerWeek: 0,
      jealousyPercent: 50
    },
    corrupted: {
      consent: -20,
      refusePercent: 25,
      affectionPerWeek: -2,
      respectPerWeek: -1,
      skipPercent: 25
    }
  },
  letGo: {
    skipPercent: 35,
    distractedBonusPercent: 70
  },
  style: {
    publicMin: 50,
    preference: {
      novelty: 15,
      roleplay: 10,
      privacy: -20,
      tenderness: -10
    },
    flaw: {
      proud: -10,
      impatient: 5,
      greedy: 5,
      jealous: 0,
      lazy: 0
    },
    coverPercent: 20,
    showOff: {
      joy: 10,
      stress: -10
    }
  },
  gossip: {
    closenessMin: 60,
    percent: 25
  },
  pleas: [
    10,
    7,
    5,
    3
  ],
  confrontationsMax: 5,
  venues: [
    "tavern",
    "brothel",
    "slum"
  ],
  body: {
    parts: {
      hand: [
        "handjob"
      ],
      mouth: [
        "kissing",
        "oral",
        "swallow"
      ],
      breast: [
        "groped",
        "breastPlay"
      ],
      vagina: [
        "groped",
        "fingering",
        "sex",
        "creampie"
      ],
      ass: [
        "groped",
        "anal"
      ]
    },
    intimacyAct: {
      hand: "handjob",
      mouth: "oral",
      breast: "breastPlay",
      vagina: "sex",
      ass: "anal"
    },
    harassmentParts: {
      mouth: "kissing",
      breast: "groped",
      vagina: "groped",
      ass: "groped"
    },
    extras: {
      mouth: [
        "swallow",
        30
      ],
      vagina: [
        "creampie",
        30
      ]
    },
    labels: {
      handjob: "Handjob",
      kissing: "Kissing",
      oral: "Oral",
      swallow: "Swallow",
      groped: "Groped",
      breastPlay: "Breast play",
      fingering: "Fingering",
      sex: "Sex",
      creampie: "Creampie",
      anal: "Anal",
      earlier: "Earlier"
    }
  },
  text: {
    warning: {
      harassment: "Someone keeps lingering near {name} at the {venue}.",
      encounter: "{name} seems restless about the {venue}."
    },
    excuse: [
      "{name} said she was helping at the {venue} late.",
      "{name} said she lost track of time.",
      "{name} said a friend needed her."
    ],
    event: {
      harassment: "A man bothered {name} at the {venue}.",
      encounter: "{name} spent the night with {man} at the {venue}."
    },
    tierUp: {
      curious: '{name}: "Some of the men here look at me differently now."',
      willing: `{name}: "I don't need you to wait up for me."`,
      corrupted: '{name}: "You were never there. They were."'
    },
    stranger: "a stranger",
    unidentifiedMan: "a man",
    confrontation: "{name} has an unanswered confrontation.",
    letGo: "{name} is no longer yours to keep. She goes where she likes.",
    peeked: "You watched through {spot}.",
    caught: "{name} saw you watching.",
    view: {
      shadow: "Only shadows moved behind {spot}.",
      blur: "Two shapes, blurred through {spot}.",
      both: "You saw {name} and {man} clearly.",
      him: "You saw {man} clearly, and part of {name}.",
      her: "You saw {name} clearly; the man stayed half hidden."
    }
  },
  peek: {
    caughtPercent: 15,
    caughtMax: 3,
    coverPerCatchPercent: 10,
    stylePerCatch: 10,
    spots: {
      post: "a gap in the storeroom door",
      tavern: "the back room",
      brothel: "the wagon behind the Brothel",
      slum: "a boarded window in the alley"
    },
    clearPercent: 50,
    views: {
      shadow: {
        clear: false,
        identifies: false,
        playerArousal: 5
      },
      blur: {
        clear: false,
        identifies: false,
        playerArousal: 10
      },
      both: {
        clear: true,
        identifies: true,
        playerArousal: 15
      },
      him: {
        clear: true,
        identifies: true,
        playerArousal: 10
      },
      her: {
        clear: true,
        identifies: false,
        playerArousal: 15
      }
    },
    spotCover: {
      post: "shadow",
      tavern: "blur",
      brothel: "blur",
      slum: "shadow"
    }
  }
};

// packages/core/src/data/freeze.ts
function deepFreeze(value) {
  if (value && typeof value === "object") {
    Object.values(value).forEach(deepFreeze);
    Object.freeze(value);
  }
  return value;
}
var CatalogError = class extends Error {
  constructor(ref, field, rule) {
    super(`${ref}.${field}: ${rule}`);
    this.ref = ref;
    this.name = "CatalogError";
  }
};
function shipped(json) {
  return json;
}

// packages/core/src/ntr/catalog.ts
var NPC_NTR = deepFreeze(shipped(npc_ntr_default));

// packages/core/src/world/arrays.ts
function readDenseArray(value) {
  try {
    if (!Array.isArray(value) || Object.getPrototypeOf(value) !== Array.prototype) return null;
    const length = Object.getOwnPropertyDescriptor(value, "length")?.value;
    if (!Number.isSafeInteger(length) || length < 0 || Reflect.ownKeys(value).length !== length + 1) return null;
    const result = [];
    for (let i = 0; i < length; i++) {
      const entry = Object.getOwnPropertyDescriptor(value, String(i));
      if (!entry?.enumerable || !("value" in entry)) return null;
      result.push(entry.value);
    }
    return result;
  } catch {
    return null;
  }
}

// packages/core/src/data/npc-lipstick.json
var npc_lipstick_default = {
  marker: "TRIAL",
  colours: {
    lychee: { closeness: 1, live: 1 },
    cherry: { dateConsent: 5, harassmentPercent: 5 },
    strawberry: { affection: 1, weeks: 2 },
    peach: { stress: -2, printWeeks: 2 },
    grape: { lust: 1, lightStress: 2 },
    blackberry: { obedience: 1, affection: -1 }
  },
  weeks: 4,
  printWeeks: 1,
  printsMax: 6,
  regions: { date: ["cheek", "hand", "neck"], intimacy: ["neck", "chest", "belly"] },
  tsundere: { percent: 15, consent: -5, resentment: 2, attraction: 1, affection: 1 },
  scene: {
    enabled: true,
    cooldownWeeks: 4,
    doorPercent: 50,
    awayPercent: { curious: 10, willing: 20, corrupted: 35 },
    kissingPercent: 70,
    awayLive: 3,
    silentLive: 2,
    excuseTrust: -3,
    truth: { base: 30, trustDivisor: 2, cap: 90, smeared: 10, forgotten: 20 },
    smeared: { atMind0: 75, atMind100: 15 },
    forgottenPercent: 25
  }
};

// packages/core/src/data/npc-life.json
var npc_life_default = {
  origins: {
    frontier: {
      name: "Frontier",
      summary: "Raised in a frontier settlement."
    },
    port_town: {
      name: "Port Town",
      summary: "Raised in a coastal trading town."
    },
    farming_village: {
      name: "Farming Village",
      summary: "Raised in a farming community."
    },
    workshop_district: {
      name: "Workshop District",
      summary: "Raised among craft workshops."
    },
    scholar_district: {
      name: "Scholar District",
      summary: "Raised in a community of scholars."
    },
    caravan: {
      name: "Caravan",
      summary: "Raised along established trade routes."
    }
  },
  hobbies: {
    reading: {
      name: "Reading"
    },
    gardening: {
      name: "Gardening"
    },
    cooking: {
      name: "Cooking"
    },
    music: {
      name: "Music"
    },
    walking: {
      name: "Walking"
    },
    sewing: {
      name: "Sewing"
    },
    board_games: {
      name: "Board Games"
    },
    stargazing: {
      name: "Stargazing"
    }
  },
  P7A_TRIAL: {
    marker: "TRIAL",
    lustBase: [
      20,
      40
    ],
    beauty: [
      40,
      80
    ],
    stressWork: 4,
    stressRest: 5,
    stressHalveAuthority: 70,
    stressHalveAffection: 70,
    stressResume: 80,
    arousalDivisor: 10,
    weeksPerYear: 40,
    recentCap: 20,
    sexExpCaps: {
      novice: 100,
      professional: 200,
      expert: 300
    }
  }
};

// packages/core/src/world/random.ts
function createSeededRandom(seed) {
  let state = seed;
  return () => {
    state = state + 1831565813 | 0;
    let word = Math.imul(state ^ state >>> 15, state | 1);
    word ^= word + Math.imul(word ^ word >>> 7, word | 61);
    return ((word ^ word >>> 14) >>> 0) / 4294967296;
  };
}

// packages/core/src/world/npc-life.ts
var catalog = deepFreeze(shipped(npc_life_default));
var NPC_ORIGINS = catalog.origins;
var NPC_HOBBIES = catalog.hobbies;
var P7A_TRIAL = catalog.P7A_TRIAL;
var PARTS = ["hand", "mouth", "breast", "vagina", "ass"];
var LIFE_KEYS = ["mind", "lust", "lustBase", "arousal", "stress", "beauty", "birthWeek", "origin", "hobbies", "working", "sexExp", "history"];
var count = (v) => Number.isSafeInteger(v) && v >= 0;
var stat = (v) => count(v) && v <= 100;
var text = (v) => typeof v === "string" && v.length > 0 && v.trim() === v;
var known = (catalog4, id4) => typeof id4 === "string" && Object.hasOwn(catalog4, id4);
function npcLifeRandom(seed, salt2) {
  let hash = 2166136261;
  for (let i = 0; i < salt2.length; i++) hash = Math.imul(hash ^ salt2.charCodeAt(i), 16777619) >>> 0;
  return createSeededRandom((seed ^ hash ^ 1313885233) >>> 0);
}
function addSexExp(life, part, gain) {
  const entry = life.sexExp[part], levels = ["novice", "professional", "expert"];
  entry.exp += gain;
  while (entry.level !== "expert" && entry.exp >= P7A_TRIAL.sexExpCaps[entry.level]) {
    entry.exp -= P7A_TRIAL.sexExpCaps[entry.level];
    entry.level = levels[levels.indexOf(entry.level) + 1];
  }
  entry.exp = Math.min(entry.exp, P7A_TRIAL.sexExpCaps[entry.level]);
}
function createNpcLifeFromDraws({ mind, lustBase, beauty, birthWeek, origin, hobbies }) {
  return {
    mind,
    lust: lustBase,
    lustBase,
    arousal: 0,
    stress: 0,
    beauty,
    birthWeek,
    origin,
    hobbies,
    working: true,
    sexExp: { hand: { level: "novice", exp: 0 }, mouth: { level: "novice", exp: 0 }, breast: { level: "novice", exp: 0 }, vagina: { level: "novice", exp: 0 }, ass: { level: "novice", exp: 0 } },
    history: { counters: {}, recent: [] }
  };
}
function isNpcLife(raw) {
  try {
    if (!hasWeeklyKeys(raw, LIFE_KEYS) || !["mind", "lust", "lustBase", "arousal", "stress", "beauty"].every((k) => stat(raw[k])) || !Number.isSafeInteger(raw.birthWeek) || !known(NPC_ORIGINS, raw.origin) || typeof raw.working !== "boolean") return false;
    const hobbies = readDenseArray(raw.hobbies);
    if (!hobbies || hobbies.length !== 2 || !hobbies.every((id4) => known(NPC_HOBBIES, id4)) || hobbies[0] === hobbies[1]) return false;
    const exp = raw.sexExp;
    if (!hasWeeklyKeys(exp, PARTS)) return false;
    for (const part of PARTS) {
      const value = exp[part];
      if (!hasWeeklyKeys(value, ["level", "exp"]) || !known(P7A_TRIAL.sexExpCaps, value.level) || !count(value.exp) || value.exp > P7A_TRIAL.sexExpCaps[value.level]) return false;
    }
    const history = raw.history;
    if (!hasWeeklyKeys(history, ["counters", "recent"]) || !history.counters || typeof history.counters !== "object" || !hasWeeklyKeys(history.counters, Object.keys(history.counters)) || !Object.values(history.counters).every(count)) return false;
    const recent = readDenseArray(history.recent);
    return !!recent && recent.length <= P7A_TRIAL.recentCap && recent.every((event) => hasWeeklyKeys(event, ["week", "kind"]) && count(event.week) && event.week >= 1 && text(event.kind));
  } catch {
    return false;
  }
}
function addRecent(life, week, kind3, openWeek = week) {
  const recent = [...life.history.recent, { week, kind: kind3 }];
  if (recent.length > P7A_TRIAL.recentCap) recent.splice(recent[0].week === openWeek && recent[0].kind.startsWith("Read the ") ? 1 : 0, 1);
  life.history.recent = recent;
}
function npcAge(life, week) {
  return Math.floor((week - life.birthWeek) / P7A_TRIAL.weeksPerYear);
}

// packages/core/src/lipstick/types.ts
var LIPSTICK_COLOURS = ["lychee", "cherry", "strawberry", "peach", "grape", "blackberry"];

// packages/core/src/lipstick/catalog.ts
var NPC_LIPSTICK = deepFreeze(shipped(npc_lipstick_default));
function drawTsundere(seed, npcId) {
  return npcLifeRandom(seed, "tsundere:" + npcId)() * 100 < NPC_LIPSTICK.tsundere.percent;
}

// packages/core/src/lipstick/invariants.ts
var count2 = (value) => Number.isSafeInteger(value) && value >= 0;
var text2 = (value) => typeof value === "string" && value.length > 0 && value.length <= 64 && value.trim() === value;
var known2 = (value, values) => typeof value === "string" && values.includes(value);
var isLipstickColour = (value) => known2(value, LIPSTICK_COLOURS);
function isLipPrints(raw, week, regions) {
  try {
    const prints = readDenseArray(raw);
    return count2(week) && week > 0 && prints !== null && prints.length <= NPC_LIPSTICK.printsMax && prints.every((print) => hasWeeklyKeys(print, ["from", "name", "colour", "region", "untilWeek"]) && text2(print.from) && text2(print.name) && isLipstickColour(print.colour) && known2(print.region, regions) && count2(print.untilWeek) && print.untilWeek >= week && print.untilWeek - week < (print.colour === "peach" ? NPC_LIPSTICK.colours.peach.printWeeks : NPC_LIPSTICK.printWeeks));
  } catch {
    return false;
  }
}
function isClueSceneRecord(raw, week) {
  try {
    if (raw === null) return true;
    if (!count2(week) || week < 1 || !hasWeeklyKeys(raw, ["npcId", "kind", "laneId", "week", "mood", "colour", "lips", "act", "answer", "view"]) || !text2(raw.npcId) || !known2(raw.kind, ["door", "away"]) || !known2(raw.laneId, ["strangers", "r1", "r2", "r3"]) || !count2(raw.week) || raw.week < 1 || raw.week !== (raw.kind === "door" ? week - 1 : week) || !known2(raw.mood, ["light", "middle", "dark"]) || !(raw.colour === null || isLipstickColour(raw.colour)) || !(raw.colour === null ? raw.lips === null : known2(raw.lips, ["smeared", "forgotten", "untouched"])) || !(raw.kind === "door" ? raw.act === null : known2(raw.act, ["kissing", "oral"])) || !(raw.answer === null || known2(raw.answer, ["truth", "excuse", "silent", "followed", "noticed"]))) return false;
    return raw.answer === "followed" || raw.answer === "noticed" ? typeof raw.view === "string" && Object.hasOwn(NPC_NTR.peek.views, raw.view) : raw.view === null;
  } catch {
    return false;
  }
}
function isClueScene(raw, session) {
  try {
    if (!isClueSceneRecord(raw, session.city.world.week)) return false;
    if (raw === null || raw.answer !== null) return true;
    const npc = session.npcs.find((npc2) => npc2.character.id === raw.npcId);
    return !!npc && npc.ntr.lanes.some((lane) => lane.id === raw.laneId);
  } catch {
    return false;
  }
}

// packages/core/src/domain/relationship.ts
function createDefaultRelationship() {
  return {
    trust: 30,
    affection: 20,
    attraction: 10,
    respect: 30,
    fear: 10,
    resentment: 0,
    dependency: 20,
    familiarity: 10
  };
}

// packages/core/src/domain/character.ts
function checkRange(val, name2) {
  if (!Number.isFinite(val) || val < 0 || val > 100) {
    throw new Error(`Character ${name2} must be a finite number in [0, 100], received: ${val}`);
  }
}
function createNamedCharacter(params) {
  if (!params.id || typeof params.id !== "string" || params.id.trim() === "") {
    throw new Error("Character ID must be a non-empty string");
  }
  if (!params.name || typeof params.name !== "string" || params.name.trim() === "") {
    throw new Error("Character name must be a non-empty string");
  }
  const age = params.age ?? 22;
  if (!Number.isInteger(age) || age < 0) {
    throw new Error(`Character age must be a non-negative integer, received: ${age}`);
  }
  const health = params.health ?? 100;
  checkRange(health, "health");
  const defaultNeeds = {
    safety: 70,
    nutrition: 80,
    autonomy: 60,
    recognition: 50,
    intimacy: 40,
    purpose: 50
  };
  const needs = params.needs ? { ...params.needs } : defaultNeeds;
  for (const [k, v] of Object.entries(needs)) {
    checkRange(v, `needs.${k}`);
  }
  const defaultEmotions = {
    joy: 50,
    fear: 10,
    anger: 0,
    sadness: 10,
    shame: 0,
    jealousy: 0,
    hope: 70,
    stress: 20
  };
  const emotions = params.emotions ? { ...params.emotions } : defaultEmotions;
  for (const [k, v] of Object.entries(emotions)) {
    checkRange(v, `emotions.${k}`);
  }
  const defaultSkills = {
    management: 30,
    technical: 30,
    medical: 20,
    combat: 20,
    negotiation: 30
  };
  const skills = params.skills ? { ...params.skills } : defaultSkills;
  for (const [k, v] of Object.entries(skills)) {
    checkRange(v, `skills.${k}`);
  }
  const relInput = params.relationshipToPlayer ?? createDefaultRelationship();
  const relationshipToPlayer = { ...relInput };
  for (const [k, v] of Object.entries(relationshipToPlayer)) {
    checkRange(v, `relationshipToPlayer.${k}`);
  }
  const memories = params.memories ? params.memories.map((m) => ({ ...m, tags: [...m.tags || []] })) : [];
  return {
    id: params.id.trim(),
    name: params.name.trim(),
    gender: params.gender ?? "female",
    age,
    occupation: params.occupation ?? "unassigned",
    socialClass: params.socialClass ?? "common",
    legalStatus: params.legalStatus ?? "citizen",
    needs,
    emotions,
    relationshipToPlayer,
    memories,
    skills,
    health
  };
}

// packages/core/src/domain/gamestate.ts
var REQUIRED_NEEDS = [
  "safety",
  "nutrition",
  "autonomy",
  "recognition",
  "intimacy",
  "purpose"
];
var REQUIRED_EMOTIONS = [
  "joy",
  "fear",
  "anger",
  "sadness",
  "shame",
  "jealousy",
  "hope",
  "stress"
];
var REQUIRED_SKILLS = [
  "management",
  "technical",
  "medical",
  "combat",
  "negotiation"
];
var REQUIRED_RELATIONSHIP = [
  "trust",
  "affection",
  "attraction",
  "respect",
  "fear",
  "resentment",
  "dependency",
  "familiarity"
];

// packages/core/src/social/profile.ts
var SOCIAL_RESOURCE_SCALE = 1e3;

// packages/core/src/data/tuning.json
var tuning_default = {
  ORDER_TRIAL: {
    newGame: {
      security: 30,
      crime: 10,
      authority: 50
    },
    drift: {
      security: 5,
      crime: 5,
      authority: 3
    },
    security: {
      base: 10,
      perWallRing: 5,
      watchHouseByLevel: [
        10,
        15
      ],
      slumWatchHouseBonus: 5,
      patrolsNumerator: 3,
      patrolsDenominator: 2,
      barracksPerWorker: 2,
      drilledPerWorker: 3,
      residentsPerPoint: 20,
      slumPenalty: 3,
      darkPenalty: 5
    },
    crime: {
      base: 10,
      perSlum: 5,
      desperationDivisor: 5,
      dark: 10,
      light: -5,
      securityDivisor: 2
    },
    authority: {
      base: 40,
      securityDivisor: 5,
      crimeDivisor: 4,
      townHall: 10,
      satisfactionDivisor: 5,
      tensionDivisor: 10
    },
    theft: {
      threshold: 20,
      bpsPerPoint: 10
    },
    tensionDivisor: 25,
    satisfactionLoss: [
      {
        crime: 70,
        loss: 2
      },
      {
        crime: 40,
        loss: 1
      }
    ],
    tax: {
      bpsPerPoint: 40
    },
    immigration: {
      halveBelow: 30,
      bonusAtOrAbove: 70
    },
    bands: {
      lowMax: 33,
      fairMax: 66
    }
  },
  GARRISON_TRIAL: {
    securityPerStep: 3,
    soldiersPerStep: 4,
    cap: 12
  },
  CRIME_TRIAL: {
    baseChance: 5,
    idleWatchHouse: 2,
    bands: {
      minorMax: 33,
      seriousMax: 66
    },
    weights: {
      robbery: 4,
      smear: 3,
      raid: 2,
      assassination: 1
    },
    assassinationMinCrime: 70,
    robberyBps: {
      minor: 500,
      serious: 1e3,
      severe: 2e3
    },
    smear: {
      minor: 3,
      serious: 6,
      severe: 10
    },
    raidDeaths: {
      minor: 1,
      serious: 2,
      severe: 3
    },
    fatal: {
      minCrime: 90,
      maxSecurity: 30,
      chance: 0.5
    },
    wound: {
      health: 20,
      standing: 5,
      authority: 5
    },
    standing: {
      newGame: 50,
      drift: 1,
      authorityDivisor: 5
    }
  },
  CRISIS_TRIAL: {
    warningTension: 50,
    demandHungerWeeks: 3,
    happinessBelow: 30,
    protest: {
      minWeeks: 2,
      tension: 75
    },
    rebellion: {
      minWeeks: 2,
      tension: 90
    },
    finalWeeks: 4,
    calmWeeksToStepDown: 2,
    pay: {
      demand: {
        milliPerResident: 20,
        tension: -10
      },
      protest: {
        milliPerResident: 40,
        tension: -15
      },
      rebellion: {
        milliPerResident: 60,
        tension: -20
      }
    },
    promise: {
      weeks: 2,
      kept: {
        demand: -15,
        protest: -20,
        rebellion: -25
      },
      keptAuthority: 5,
      brokenTension: 10,
      brokenAuthority: -10
    },
    force: {
      security: {
        demand: 40,
        protest: 55,
        rebellion: 70
      },
      tension: {
        demand: -10,
        protest: -15,
        rebellion: -20
      },
      authority: 5,
      crime: 5,
      satisfaction: -5
    },
    refuse: {
      tension: 5
    }
  },
  DIFFICULTY_TRIAL: {
    marker: "TRIAL",
    profiles: {
      normal: { taxBps: 1e4, goodsPriceBps: 1e4, lawPayBps: 1e4, upkeepBps: 1e4, levyMoneyBps: 1e4, robberySafeBps: 1e4 },
      easy: { taxBps: 1e4, goodsPriceBps: 16500, lawPayBps: 11500, upkeepBps: 8160, levyMoneyBps: 2e4, robberySafeBps: 2e4 }
    }
  },
  PURSE_TRIAL: {
    marker: "TRIAL",
    levyMaxPercent: 20,
    levyFreePercent: 2,
    levySatisfactionBpsPerPoint: 12e3,
    donateSatisfactionPerGoldMilli: 1e-3,
    donateSatisfactionCapPerWeek: 2,
    robberySafeBaseMilli: 15e3,
    robberySafePerSecurityMilli: 250,
    robberyChanceBpsPerGold: 120,
    robberyChanceCapBps: 2500,
    robberyRansomBps: 2500,
    robberyLossBps: 6e3,
    robberyChaseSecurityMin: 15,
    robberyChaseSuccessBpsPerSecurity: 250
  },
  SOCIETY_TRIAL: {
    rulesetId: "tile-society-23",
    standing: 50,
    laws: {
      active: [],
      votedWeek: null,
      repealedUntil: {},
      promise: null
    },
    order: {
      security: 30,
      crime: 10,
      authority: 50
    },
    crisis: {
      fallCause: null,
      stage: "none",
      weeksInStage: 0,
      hungerStreak: 0,
      calmStreak: 0,
      promise: null,
      lastChoice: null
    },
    pendingCard: null,
    stocksMilli: {
      stone: 0,
      wool: 0,
      cloth: 0,
      herbs: 0
    },
    outside: {
      "field-1": {
        wild: false,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      },
      "plain-1": {
        wild: false,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      },
      "forest-1": {
        wild: false,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: 6e4,
        capMilli: 6e4,
        deepShaft: false
      },
      "ore-1": {
        wild: false,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: 8e4,
        capMilli: 8e4,
        deepShaft: false
      },
      "plain-2": {
        wild: false,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      },
      "plain-3": {
        wild: false,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      },
      "forest-2": {
        wild: false,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: 6e4,
        capMilli: 6e4,
        deepShaft: false
      },
      "ore-2": {
        wild: false,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: 8e4,
        capMilli: 8e4,
        deepShaft: false
      },
      "field-2": {
        wild: false,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      },
      "plain-4": {
        wild: false,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      },
      "field-3": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      },
      "field-4": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      },
      "pasture-1": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      },
      "pasture-2": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      },
      "meadow-1": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      },
      "meadow-2": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      },
      "forest-3": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: 6e4,
        capMilli: 6e4,
        deepShaft: false
      },
      "rock-1": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: 1e5,
        capMilli: 1e5,
        deepShaft: false
      },
      "rock-2": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: 1e5,
        capMilli: 1e5,
        deepShaft: false
      },
      "plain-5": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      },
      "field-5": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      },
      "pasture-3": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      },
      "meadow-3": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      },
      "forest-4": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: 6e4,
        capMilli: 6e4,
        deepShaft: false
      },
      "forest-5": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: 6e4,
        capMilli: 6e4,
        deepShaft: false
      },
      "ore-3": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: 8e4,
        capMilli: 8e4,
        deepShaft: false
      },
      "ore-4": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: 8e4,
        capMilli: 8e4,
        deepShaft: false
      },
      "rock-3": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: 1e5,
        capMilli: 1e5,
        deepShaft: false
      },
      "plain-6": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      },
      "plain-7": {
        wild: true,
        clearMilli: 0,
        clearWorkers: 0,
        clearPaid: false,
        depositMilli: null,
        capMilli: null,
        deepShaft: false
      }
    },
    research: {
      topic: null,
      progressMilli: {
        "deep-mining": 0,
        "watch-patrols": 0,
        "barracks-drill": 0
      },
      paid: [],
      completed: []
    },
    classes: {
      free: 55,
      makers: {
        common: 20,
        elite: 0
      },
      luminaries: {
        common: 12,
        elite: 0
      },
      merchants: {
        common: 13,
        elite: 0
      },
      bound: {
        free: 0,
        makers: 0,
        luminaries: 0,
        merchants: 0
      }
    },
    satisfaction: {
      free: 80,
      makers: 80,
      luminaries: 80,
      merchants: 80,
      bound: 80
    },
    desperation: 0,
    tension: 0,
    debtPressure: {
      free: 0,
      makers: 0,
      luminaries: 0,
      merchants: 0
    },
    corruption: 50,
    luxuryStockMilli: 0,
    training: {
      target: null,
      progressMilli: 0
    },
    wallRing: 1
  },
  GOODS_STOCK_TRIAL: {
    initialFoodMilli: 4e4,
    initialGoodsMilli: 3e4,
    initialGoldMilli: 12e4,
    woodPerBatchMilli: 2e3,
    goodsPerBatchMilli: 2e3,
    capacityPerLevelMilli: 2e3,
    goldPerGoodsMilli: 1900
  },
  TILE_TRIAL_BALANCE: {
    initialWoodMilli: 8e3,
    initialIronMilli: 4e3,
    initialHappiness: 80,
    loggingWoodPerWorker: 2e3,
    mineIronPerWorker: 1e3,
    goodsDemandPerResident: 20,
    taxGoldPerResident: 240,
    goldPerServiceMilli: 1e3,
    foodDemandPerResident: 40
  },
  IMMIGRATION_TRIAL_DEFAULTS: {
    foodSupportBps: 11e3,
    catchupBps: 1e3,
    weeklyCapBps: 200
  },
  OUTSIDE_TRIAL: {
    deposit: {
      forest: 6e4,
      ore: 8e4,
      rock: 1e5
    },
    forestRegrowMilli: 3e3,
    clearWork: {
      fertile: 4e3,
      pasture: 4e3,
      meadow: 4e3,
      plain: 4e3,
      forest: 6e3,
      ore: 8e3,
      rock: 8e3
    },
    clearFeeGoldMilli: 2e3,
    forestClearWoodMilli: 5e3,
    perWorker: {
      wool: 1e3,
      herbs: 500,
      stone: 1e3
    },
    weaver: {
      woolPerBatchMilli: 2e3,
      clothPerBatchMilli: 1e3
    },
    workshopClothRecipe: {
      woodMilli: 1e3,
      clothMilli: 1e3
    },
    hospitalHerbsPerLevelMilli: 1e3,
    storage: {
      baseMilli: 4e4,
      warehousePerLevelMilli: 4e4
    },
    research: {
      "deep-mining": {
        workMilli: 8e3,
        goldMilli: 1e4
      },
      "watch-patrols": {
        workMilli: 6e3,
        goldMilli: 6e3
      },
      "barracks-drill": {
        workMilli: 8e3,
        goldMilli: 8e3
      }
    },
    deepShaft: {
      stoneMilli: 1e4,
      woodMilli: 5e3,
      goldMilli: 1e4,
      depositBonusMilli: 6e4,
      outputBps: 15e3
    },
    wallRing3StoneMilli: 3e4,
    level3StoneMilli: 5e3
  },
  RING4_TRIAL: {
    goldMilli: 1e5,
    woodMilli: 6e4,
    ironMilli: 3e4,
    stoneFactor: 1.5
  },
  RETAINERS_HALL_TRIAL: {
    maxPerCity: 2
  },
  SOCIETY_RING4_PLOTS: {
    housing: ["house-12", "house-13", "house-14"],
    service: ["service-7", "service-8"],
    specialist: ["spec-11", "spec-12"],
    slum: ["slum-7", "slum-8", "slum-9"]
  }
};

// packages/core/src/data/buildings.json
var buildings_default = {
  trial: {
    "sheep-pasture": {
      name: "Sheep Pasture",
      operation: "wool",
      terrain: [
        "pasture"
      ],
      maxLevel: 2,
      maxWorkers: 2,
      cost: {
        gold: 3e3,
        wood: 2e3,
        iron: 0
      },
      upkeepMilli: 7500
    },
    "herb-garden": {
      name: "Herb Garden",
      operation: "herbs",
      terrain: [
        "meadow"
      ],
      maxLevel: 2,
      maxWorkers: 2,
      cost: {
        gold: 2e3,
        wood: 1e3,
        iron: 0
      },
      upkeepMilli: 7500
    },
    quarry: {
      name: "Quarry",
      operation: "stone",
      terrain: [
        "rock"
      ],
      maxLevel: 3,
      maxWorkers: 2,
      cost: {
        gold: 3e3,
        wood: 1e3,
        iron: 1e3
      },
      upkeepMilli: 7500
    },
    weaver: {
      name: "Weaver",
      operation: "cloth",
      terrain: [
        "plain"
      ],
      maxLevel: 2,
      maxWorkers: 1,
      cost: {
        gold: 3e3,
        wood: 2e3,
        iron: 0
      },
      upkeepMilli: 500
    },
    "watch-house": {
      name: "Watch House",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 2,
      maxWorkers: 2,
      cost: {
        gold: 5e3,
        wood: 4e3,
        iron: 1e3
      },
      upkeepMilli: 500
    },
    "military-barracks": {
      name: "Military Barracks",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 2,
      maxWorkers: 4,
      cost: {
        gold: 8e3,
        wood: 6e3,
        iron: 4e3
      },
      upkeepMilli: 1e3
    },
    library: {
      name: "Library",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 2,
      maxWorkers: 1,
      cost: {
        gold: 8e3,
        wood: 6e3,
        iron: 2e3
      },
      upkeepMilli: 1e3
    },
    warehouse: {
      name: "Warehouse",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 3,
      maxWorkers: 1,
      cost: {
        gold: 6e3,
        wood: 8e3,
        iron: 0
      },
      upkeepMilli: 500
    },
    farm: {
      name: "Farm",
      operation: "farm",
      terrain: [
        "fertile"
      ],
      maxLevel: 1,
      maxWorkers: 5,
      cost: {
        gold: 3e3,
        wood: 1e3,
        iron: 0
      },
      upkeepMilli: 1e3
    },
    processor: {
      name: "Food Processor",
      operation: "processor",
      terrain: [
        "plain"
      ],
      maxLevel: 1,
      maxWorkers: 5,
      cost: {
        gold: 3e3,
        wood: 2e3,
        iron: 1e3
      },
      upkeepMilli: 500
    },
    logging: {
      name: "Logging Camp",
      operation: "logging",
      terrain: [
        "forest"
      ],
      maxLevel: 3,
      maxWorkers: 2,
      cost: {
        gold: 2e3,
        wood: 0,
        iron: 0
      },
      upkeepMilli: 7500
    },
    mine: {
      name: "Iron Mine",
      operation: "mine",
      terrain: [
        "ore"
      ],
      maxLevel: 3,
      maxWorkers: 2,
      cost: {
        gold: 3e3,
        wood: 1e3,
        iron: 0
      },
      upkeepMilli: 7500
    },
    workshop: {
      name: "Goods Workshop",
      operation: "goods",
      terrain: [
        "plain"
      ],
      maxLevel: 3,
      maxWorkers: 1,
      cost: {
        gold: 4e3,
        wood: 2e3,
        iron: 1e3
      },
      upkeepMilli: 500
    },
    "common-housing": {
      name: "Common Housing",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 3,
      maxWorkers: 0,
      cost: {
        gold: 4e3,
        wood: 4e3,
        iron: 0
      },
      upkeepMilli: 0
    },
    "makers-rowhouses": {
      name: "Makers' Rowhouses",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 3,
      maxWorkers: 0,
      cost: {
        gold: 5e3,
        wood: 5e3,
        iron: 1e3
      },
      upkeepMilli: 0
    },
    "scholars-quarters": {
      name: "Scholars' Quarters",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 3,
      maxWorkers: 0,
      cost: {
        gold: 6e3,
        wood: 4e3,
        iron: 1e3
      },
      upkeepMilli: 0
    },
    "merchant-townhouses": {
      name: "Merchant Townhouses",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 3,
      maxWorkers: 0,
      cost: {
        gold: 6e3,
        wood: 5e3,
        iron: 0
      },
      upkeepMilli: 0
    },
    "elite-manor": {
      name: "Elite Manor",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 2,
      maxWorkers: 0,
      cost: {
        gold: 15e3,
        wood: 1e4,
        iron: 4e3
      },
      upkeepMilli: 2e3
    },
    tavern: {
      name: "Tavern",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 2,
      maxWorkers: 2,
      cost: {
        gold: 4e3,
        wood: 3e3,
        iron: 0
      },
      upkeepMilli: 500
    },
    hospital: {
      name: "Hospital",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 2,
      maxWorkers: 2,
      cost: {
        gold: 8e3,
        wood: 4e3,
        iron: 2e3
      },
      upkeepMilli: 1e3
    },
    "town-hall": {
      name: "Town Hall",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 1,
      maxWorkers: 1,
      cost: {
        gold: 2e4,
        wood: 1e4,
        iron: 5e3
      },
      upkeepMilli: 2e3
    },
    "builders-yard": {
      name: "Builders' Yard",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 2,
      maxWorkers: 2,
      cost: {
        gold: 6e3,
        wood: 6e3,
        iron: 2e3
      },
      upkeepMilli: 1e3
    },
    academy: {
      name: "Academy",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 2,
      maxWorkers: 2,
      cost: {
        gold: 1e4,
        wood: 6e3,
        iron: 2e3
      },
      upkeepMilli: 1e3
    },
    "town-market": {
      name: "Market",
      operation: "market",
      terrain: [
        "town"
      ],
      maxLevel: 3,
      maxWorkers: 0,
      cost: {
        gold: 3e3,
        wood: 2e3,
        iron: 0
      },
      upkeepMilli: 500
    },
    "trading-post": {
      name: "Trading Post",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 2,
      maxWorkers: 2,
      cost: {
        gold: 8e3,
        wood: 6e3,
        iron: 0
      },
      upkeepMilli: 1e3
    },
    "counting-house": {
      name: "Counting House",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 2,
      maxWorkers: 2,
      cost: {
        gold: 8e3,
        wood: 4e3,
        iron: 1e3
      },
      upkeepMilli: 1e3
    },
    "slave-quarters": {
      name: "Slave Quarters",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 3,
      maxWorkers: 0,
      cost: {
        gold: 2e3,
        wood: 3e3,
        iron: 0
      },
      upkeepMilli: 200
    },
    "drug-store": {
      name: "Drug Store",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 1,
      maxWorkers: 0,
      cost: {
        gold: 8e3,
        wood: 4e3,
        iron: 2e3
      },
      upkeepMilli: 1e3
    },
    smithy: {
      name: "Smithy",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 2,
      maxWorkers: 1,
      cost: {
        gold: 1e4,
        wood: 6e3,
        iron: 6e3
      },
      upkeepMilli: 1e3
    },
    mansion: {
      name: "Mansion",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 3,
      maxWorkers: 0,
      cost: {
        gold: 2e4,
        wood: 0,
        iron: 0
      },
      upkeepMilli: 2e3
    },
    "retainers-hall": {
      name: "Retainers' Hall",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 2,
      maxWorkers: 0,
      cost: {
        gold: 15e3,
        wood: 0,
        iron: 0
      },
      upkeepMilli: 1e3
    },
    guild: {
      name: "Guild",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 1,
      maxWorkers: 0,
      cost: {
        gold: 8e3,
        wood: 0,
        iron: 0
      },
      upkeepMilli: 1e3
    },
    "auction-house": {
      name: "Auction House",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 1,
      maxWorkers: 0,
      cost: {
        gold: 12e3,
        wood: 0,
        iron: 0
      },
      upkeepMilli: 1e3
    },
    "slave-market": {
      name: "Slave Market",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 1,
      maxWorkers: 0,
      cost: {
        gold: 6e3,
        wood: 0,
        iron: 0
      },
      upkeepMilli: 1e3
    },
    brothel: {
      name: "Brothel",
      operation: "society",
      terrain: [
        "town"
      ],
      maxLevel: 1,
      maxWorkers: 0,
      cost: {
        gold: 8e3,
        wood: 4e3,
        iron: 2e3
      },
      upkeepMilli: 1500
    }
  },
  society: {
    "common-housing": {
      tier: "housing",
      staff: null,
      reserved: false,
      housing: {
        class: "free",
        byLevel: [
          30,
          50,
          70
        ]
      }
    },
    "makers-rowhouses": {
      tier: "housing",
      staff: null,
      reserved: false,
      housing: {
        class: "makers",
        byLevel: [
          15,
          25,
          35
        ]
      }
    },
    "scholars-quarters": {
      tier: "housing",
      staff: null,
      reserved: false,
      housing: {
        class: "luminaries",
        byLevel: [
          10,
          18,
          25
        ]
      }
    },
    "merchant-townhouses": {
      tier: "housing",
      staff: null,
      reserved: false,
      housing: {
        class: "merchants",
        byLevel: [
          15,
          25,
          35
        ]
      }
    },
    "elite-manor": {
      tier: "housing",
      staff: null,
      reserved: false,
      housing: {
        class: "elite",
        byLevel: [
          6,
          12
        ]
      }
    },
    tavern: {
      tier: "service",
      staff: "basic",
      reserved: false
    },
    hospital: {
      tier: "service",
      staff: "luminaries",
      reserved: false
    },
    "town-hall": {
      tier: "service",
      staff: "merchants",
      reserved: false
    },
    "builders-yard": {
      tier: "specialist",
      staff: "makers",
      reserved: false
    },
    academy: {
      tier: "specialist",
      staff: "luminaries",
      reserved: false
    },
    "town-market": {
      tier: "specialist",
      staff: "merchants",
      reserved: false
    },
    "trading-post": {
      tier: "specialist",
      staff: "merchants",
      reserved: false
    },
    "counting-house": {
      tier: "specialist",
      staff: "merchants",
      reserved: false
    },
    "slave-quarters": {
      tier: "slum",
      staff: null,
      reserved: false,
      housing: {
        class: "bound",
        byLevel: [
          25,
          45,
          70
        ]
      }
    },
    "military-barracks": {
      tier: "service",
      staff: "basic",
      reserved: false
    },
    "watch-house": {
      tier: "service",
      alsoTier: "slum",
      staff: "basic",
      reserved: false
    },
    warehouse: {
      tier: "specialist",
      staff: "makers",
      reserved: false
    },
    smithy: {
      tier: "specialist",
      staff: "makers",
      reserved: false
    },
    library: {
      tier: "specialist",
      staff: "luminaries",
      reserved: false
    },
    brothel: {
      tier: "slum",
      staff: null,
      reserved: false
    },
    "black-market": {
      tier: "slum",
      staff: null,
      reserved: true
    },
    arena: {
      tier: "slum",
      staff: null,
      reserved: true
    },
    "drug-store": {
      tier: "slum",
      staff: null,
      reserved: false
    },
    mansion: {
      tier: "estate",
      staff: null,
      reserved: false,
      npcBeds: [
        10,
        20,
        30
      ]
    },
    "retainers-hall": {
      tier: "estate",
      alsoTier: "housing",
      staff: null,
      reserved: false,
      npcBeds: [
        25,
        50
      ]
    },
    guild: {
      tier: "service",
      staff: null,
      reserved: false
    },
    "auction-house": {
      tier: "specialist",
      staff: null,
      reserved: false
    },
    "slave-market": {
      tier: "slum",
      staff: null,
      reserved: false
    }
  }
};

// packages/core/src/trial/society-map.ts
var plots = {};
for (const [prefix, tier2, ends] of [["house", "housing", [4, 8, 11]], ["service", "service", [2, 4, 6]], ["spec", "specialist", [3, 7, 10]], ["slum", "slum", [1, 3, 6]]]) {
  for (let i = 1; i <= ends[2]; i++) plots[prefix + "-" + i] = Object.freeze({ tier: tier2, ring: i <= ends[0] ? 1 : i <= ends[1] ? 2 : 3 });
}
var SOCIETY_RING4_PLOTS = deepFreeze(shipped(tuning_default).SOCIETY_RING4_PLOTS);
for (const tier2 of ["housing", "service", "specialist", "slum"]) {
  for (const id4 of SOCIETY_RING4_PLOTS[tier2]) plots[id4] = Object.freeze({ tier: tier2, ring: 4 });
}
var ESTATE_BUILDINGS = Object.freeze({ "estate-1": "mansion", "estate-2": "retainers-hall" });
for (const id4 of Object.keys(ESTATE_BUILDINGS)) plots[id4] = Object.freeze({ tier: "estate", ring: 1 });
var SOCIETY_PLOT_IDS = Object.freeze(Object.keys(plots));
function societyPlot(tileId) {
  return Object.hasOwn(plots, tileId) ? plots[tileId] : null;
}
var SOCIETY_BUILDINGS = deepFreeze(shipped(buildings_default).society);
var outside = { "sheep-pasture": "basic", "herb-garden": "basic", quarry: "basic", weaver: "makers", farm: "basic", logging: "basic", mine: "basic", processor: "makers", workshop: "makers" };
function societyStaff(typeId) {
  return Object.hasOwn(outside, typeId) ? outside[typeId] : Object.hasOwn(SOCIETY_BUILDINGS, typeId) ? SOCIETY_BUILDINGS[typeId].staff : null;
}

// packages/core/src/trial/catalog.ts
var IMMIGRATION_TRIAL_DEFAULTS = deepFreeze(shipped(tuning_default).IMMIGRATION_TRIAL_DEFAULTS);
var TRIAL_BUILDINGS = deepFreeze(shipped(buildings_default).trial);
var tuning = shipped(tuning_default);
var TILE_TRIAL_BALANCE = deepFreeze(tuning.TILE_TRIAL_BALANCE);
var RING4_TRIAL = deepFreeze(tuning.RING4_TRIAL);
var RETAINERS_HALL_TRIAL = deepFreeze(tuning.RETAINERS_HALL_TRIAL);
function npcBeds(typeId, level2) {
  if (!Number.isSafeInteger(level2) || level2 < 1 || !Object.hasOwn(SOCIETY_BUILDINGS, typeId)) return 0;
  return SOCIETY_BUILDINGS[typeId].npcBeds?.[level2 - 1] ?? 0;
}
function trialBuilding(typeId) {
  return Object.hasOwn(TRIAL_BUILDINGS, typeId) ? TRIAL_BUILDINGS[typeId] : void 0;
}
var WATCH_HOUSE_MAX_WORKERS = 2;
function buildingWorkerCap(typeId, level2) {
  return typeId === "watch-house" ? WATCH_HOUSE_MAX_WORKERS : trialBuilding(typeId).maxWorkers * level2;
}

// packages/core/src/data/npc-posts.json
var npc_posts_default = {
  marker: "TRIAL",
  places: {
    byLevel: [
      2,
      3,
      3
    ],
    "watch-house": 1
  },
  skills: {
    farm: "management",
    processor: "management",
    "sheep-pasture": "management",
    "herb-garden": "management",
    logging: "technical",
    mine: "technical",
    quarry: "technical",
    workshop: "technical",
    weaver: "technical",
    smithy: "technical",
    "town-market": "negotiation",
    "town-hall": "negotiation",
    "watch-house": "combat",
    "military-barracks": "combat",
    hospital: "medical",
    "drug-store": "medical"
  },
  helperDivisor: 2,
  rivalMin: 60,
  friendMin: 60,
  training: {
    weeks: 4,
    volunteers: 1,
    goodCombat: 70,
    goodWeeks: 3,
    goodVolunteers: 2,
    soldierSecurity: 1,
    soldiersPerLifeSaved: 4
  }
};

// packages/core/src/posts/catalog.ts
var NPC_POSTS = deepFreeze(shipped(npc_posts_default));
function postPlaces(typeId, level2) {
  if (!Object.hasOwn(NPC_POSTS.skills, typeId) || !Number.isSafeInteger(level2) || level2 < 1)
    return 0;
  return typeId === "watch-house" ? NPC_POSTS.places["watch-house"] : NPC_POSTS.places.byLevel[level2 - 1] ?? 0;
}

// packages/core/src/posts/invariants.ts
var count3 = (v) => Number.isSafeInteger(v) && v >= 0;
function isGarrisonShape(raw) {
  try {
    if (!raw || typeof raw !== "object" || !hasWeeklyKeys(raw, Object.keys(raw)))
      return false;
    for (const [id4, value] of Object.entries(raw)) {
      if (!id4.trim() || id4 !== id4.trim() || !hasWeeklyKeys(value, ["soldiers", "recruits"]) || !count3(value.soldiers))
        return false;
      const recruits = readDenseArray(value.recruits);
      if (!recruits || recruits.length !== NPC_POSTS.training.weeks || !recruits.every(count3))
        return false;
      const total = recruits.reduce((n, v) => n + v, value.soldiers);
      if (!Number.isSafeInteger(total) || total === 0)
        return false;
    }
    return true;
  } catch {
    return false;
  }
}
function isGarrison(raw, city) {
  if (!isGarrisonShape(raw))
    return false;
  const buildings = new Map(city.tiles.map((t) => [t.id, t.building]));
  return Object.entries(raw).every(([id4, row2]) => {
    const b2 = buildings.get(id4);
    return b2?.enabled && b2.typeId === "military-barracks" && row2.soldiers + row2.recruits.reduce((a2, b3) => a2 + b3, 0) <= b2.workers;
  });
}

// packages/core/src/data/research.json
var research_default = [
  {
    id: "deep-mining"
  },
  {
    id: "watch-patrols"
  },
  {
    id: "barracks-drill"
  }
];

// packages/core/src/data/outside-plots.json
var outside_plots_default = [
  {
    id: "field-1",
    terrain: "fertile",
    ring: 1
  },
  {
    id: "plain-1",
    terrain: "plain",
    ring: 1
  },
  {
    id: "forest-1",
    terrain: "forest",
    ring: 1
  },
  {
    id: "ore-1",
    terrain: "ore",
    ring: 1
  },
  {
    id: "plain-2",
    terrain: "plain",
    ring: 1
  },
  {
    id: "plain-3",
    terrain: "plain",
    ring: 1
  },
  {
    id: "forest-2",
    terrain: "forest",
    ring: 1
  },
  {
    id: "ore-2",
    terrain: "ore",
    ring: 1
  },
  {
    id: "field-2",
    terrain: "fertile",
    ring: 1
  },
  {
    id: "plain-4",
    terrain: "plain",
    ring: 1
  },
  {
    id: "field-3",
    terrain: "fertile",
    ring: 2
  },
  {
    id: "field-4",
    terrain: "fertile",
    ring: 2
  },
  {
    id: "pasture-1",
    terrain: "pasture",
    ring: 2
  },
  {
    id: "pasture-2",
    terrain: "pasture",
    ring: 2
  },
  {
    id: "meadow-1",
    terrain: "meadow",
    ring: 2
  },
  {
    id: "meadow-2",
    terrain: "meadow",
    ring: 2
  },
  {
    id: "forest-3",
    terrain: "forest",
    ring: 2
  },
  {
    id: "rock-1",
    terrain: "rock",
    ring: 2
  },
  {
    id: "rock-2",
    terrain: "rock",
    ring: 2
  },
  {
    id: "plain-5",
    terrain: "plain",
    ring: 2
  },
  {
    id: "field-5",
    terrain: "fertile",
    ring: 3
  },
  {
    id: "pasture-3",
    terrain: "pasture",
    ring: 3
  },
  {
    id: "meadow-3",
    terrain: "meadow",
    ring: 3
  },
  {
    id: "forest-4",
    terrain: "forest",
    ring: 3
  },
  {
    id: "forest-5",
    terrain: "forest",
    ring: 3
  },
  {
    id: "ore-3",
    terrain: "ore",
    ring: 3
  },
  {
    id: "ore-4",
    terrain: "ore",
    ring: 3
  },
  {
    id: "rock-3",
    terrain: "rock",
    ring: 3
  },
  {
    id: "plain-6",
    terrain: "plain",
    ring: 3
  },
  {
    id: "plain-7",
    terrain: "plain",
    ring: 3
  }
];

// packages/core/src/trial/outside.ts
var RESEARCH_TOPICS = deepFreeze(shipped(research_default.map((row2) => row2.id)));
var OUTSIDE_PLOTS = deepFreeze(shipped(outside_plots_default));
function outsidePlot(id4) {
  const plot = OUTSIDE_PLOTS.find((p) => p.id === id4);
  return plot ? { terrain: plot.terrain, ring: plot.ring } : null;
}
var OUTSIDE_TRIAL = deepFreeze(shipped(tuning_default).OUTSIDE_TRIAL);
var count4 = (n) => Number.isSafeInteger(n) && n >= 0;
function isOutsideState(raw) {
  if (!hasWeeklyKeys(raw, OUTSIDE_PLOTS.map((p) => p.id))) return false;
  for (const p of OUTSIDE_PLOTS) {
    const o = raw[p.id];
    if (!hasWeeklyKeys(o, ["wild", "clearMilli", "clearWorkers", "clearPaid", "depositMilli", "capMilli", "deepShaft"]) || typeof o.wild !== "boolean" || !count4(o.clearMilli) || !count4(o.clearWorkers) || typeof o.clearPaid !== "boolean" || typeof o.deepShaft !== "boolean") return false;
    if (p.terrain === "forest" || p.terrain === "ore" || p.terrain === "rock") {
      if (!count4(o.depositMilli) || !count4(o.capMilli) || o.depositMilli > o.capMilli) return false;
    } else if (o.depositMilli !== null || o.capMilli !== null || o.deepShaft) return false;
    if (o.deepShaft && p.terrain !== "ore" && p.terrain !== "rock") return false;
  }
  return true;
}
function isOutsideResearch(raw) {
  if (!hasWeeklyKeys(raw, ["topic", "progressMilli", "paid", "completed"]) || !hasWeeklyKeys(raw.progressMilli, RESEARCH_TOPICS)) return false;
  const progress = raw.progressMilli;
  if (!RESEARCH_TOPICS.every((topic) => count4(progress[topic]))) return false;
  const topics = (v) => {
    if (!Array.isArray(v) || Object.getPrototypeOf(v) !== Array.prototype) return null;
    const length = Object.getOwnPropertyDescriptor(v, "length")?.value;
    if (!Number.isSafeInteger(length) || length < 0 || Reflect.ownKeys(v).length !== length + 1) return null;
    const values = [];
    for (let i = 0; i < length; i++) {
      const d = Object.getOwnPropertyDescriptor(v, String(i));
      if (!d?.enumerable || !("value" in d) || !RESEARCH_TOPICS.includes(d.value)) return null;
      values.push(d.value);
    }
    return new Set(values).size === values.length ? values : null;
  };
  const paid = topics(raw.paid), completed = topics(raw.completed);
  return paid !== null && completed !== null && (raw.topic === null || RESEARCH_TOPICS.includes(raw.topic) && !completed.includes(raw.topic));
}

// packages/core/src/trial/goods-stock.ts
var GOODS_STOCK_RULESET = "tile-population-goods-01";
var GOODS_STOCK_TRIAL = deepFreeze(shipped(tuning_default).GOODS_STOCK_TRIAL);

// packages/core/src/data/laws.json
var laws_default = {
  catalog: {
    curfew: {
      name: "Curfew",
      tag: null,
      stances: {
        free: "against",
        makers: "neutral",
        luminaries: "neutral",
        merchants: "for"
      },
      effect: {
        securityTarget: 10,
        satisfaction: {
          free: -2
        }
      }
    },
    "watch-levy": {
      name: "Watch Levy",
      tag: null,
      stances: {
        free: "for",
        makers: "neutral",
        luminaries: "neutral",
        merchants: "against"
      },
      effect: {
        costMilli: 1e3,
        crimeTarget: -5
      }
    },
    "guild-charters": {
      name: "Guild Charters",
      tag: null,
      stances: {
        free: "neutral",
        makers: "for",
        luminaries: "neutral",
        merchants: "against"
      },
      effect: {
        satisfaction: {
          makers: 2,
          merchants: -2
        }
      }
    },
    "war-tithe": {
      name: "War Tithe",
      tag: null,
      stances: {
        free: "against",
        makers: "against",
        luminaries: "neutral",
        merchants: "against"
      },
      effect: {
        taxBps: 1e3,
        satisfaction: {
          free: -1,
          makers: -1,
          luminaries: -1,
          merchants: -1
        }
      }
    },
    "poor-relief": {
      name: "Poor Relief",
      tag: "light",
      stances: {
        free: "for",
        makers: "for",
        luminaries: "neutral",
        merchants: "against"
      },
      effect: {
        costMilli: 1500,
        desperation: -3,
        satisfaction: {
          free: 2
        }
      }
    },
    "free-assembly": {
      name: "Free Assembly",
      tag: "light",
      stances: {
        free: "for",
        makers: "neutral",
        luminaries: "for",
        merchants: "neutral"
      },
      effect: {
        tension: -3,
        authorityTarget: -5
      }
    },
    "public-punishments": {
      name: "Public Punishments",
      tag: "dark",
      stances: {
        free: "against",
        makers: "neutral",
        luminaries: "against",
        merchants: "for"
      },
      effect: {
        crimeTarget: -10,
        tension: 2
      }
    },
    "licensed-vice": {
      name: "Licensed Vice",
      tag: "dark",
      stances: {
        free: "neutral",
        makers: "for",
        luminaries: "against",
        merchants: "for"
      },
      effect: {
        incomeMilli: 1500,
        satisfaction: {
          luminaries: -2
        }
      }
    }
  },
  trial: {
    maxActive: 3,
    eliteWeight: 5,
    payMilliPerVote: 200,
    force: {
      satisfaction: -10,
      tension: 5,
      standing: -3,
      minSecurity: 40
    },
    promise: {
      weeks: 4,
      keptAuthority: 3,
      brokenSatisfaction: -10,
      brokenTension: 10
    },
    repeal: {
      authority: -5,
      cooldownWeeks: 4
    },
    corruptionPerTag: 10
  },
  messages: {
    CARD_PENDING: "Answer the crisis first.",
    UNKNOWN_LAW: "Choose a law from the Council list.",
    TOWN_HALL_CLOSED: "Staff the Town Hall to call a vote.",
    VOTE_USED: "The Council has already voted this week.",
    LAW_ACTIVE: "This law is already in force.",
    LAW_SLOTS_FULL: "Three laws are in force. Repeal one first.",
    LAW_COOLDOWN: "This law returns in week {N}.",
    LOBBY_INVALID: "Only groups with a vote that are not For can be lobbied.",
    VOTE_SHORT: "The vote would fail: For {F} \xB7 Against {A}.",
    LAW_INACTIVE: "This law is not in force."
  }
};

// packages/core/src/trial/law.ts
var LAW_IDS = Object.freeze(["curfew", "watch-levy", "guild-charters", "war-tithe", "poor-relief", "free-assembly", "public-punishments", "licensed-vice"]);
var groups = ["free", "makers", "luminaries", "merchants"];
var LAW_CATALOG = deepFreeze(shipped(laws_default).catalog);
var LAW_TRIAL = deepFreeze(shipped(laws_default).trial);
var LAW_MESSAGES = deepFreeze(shipped(laws_default).messages);
var isLawId = (v) => typeof v === "string" && LAW_IDS.includes(v);
var positive = (v) => Number.isSafeInteger(v) && v > 0;
function isLawsState(raw) {
  try {
    if (!hasWeeklyKeys(raw, ["active", "votedWeek", "repealedUntil", "promise"])) return false;
    const active = readDenseArray(raw.active);
    if (!active || active.length > LAW_TRIAL.maxActive || !active.every(isLawId) || new Set(active).size !== active.length || !(raw.votedWeek === null || positive(raw.votedWeek)) || !raw.repealedUntil || typeof raw.repealedUntil !== "object" || !hasWeeklyKeys(raw.repealedUntil, Object.keys(raw.repealedUntil)) || !Object.entries(raw.repealedUntil).every(([id4, week]) => isLawId(id4) && positive(week))) return false;
    const p = raw.promise;
    return p === null || hasWeeklyKeys(p, ["group", "lawId", "satisfactionAtVote", "weeksLeft"]) && groups.includes(p.group) && isLawId(p.lawId) && Number.isSafeInteger(p.satisfactionAtVote) && p.satisfactionAtVote >= 0 && p.satisfactionAtVote <= 100 && positive(p.weeksLeft) && p.weeksLeft <= LAW_TRIAL.promise.weeks;
  } catch {
    return false;
  }
}

// packages/core/src/trial/event-card.ts
var CARD_OPTIONS = Object.freeze(["pay", "promise", "force", "refuse"]);
var cardId = (source, kind3, week) => `${source}-${kind3}-w${week}`;
function isPendingCard(raw) {
  return hasWeeklyKeys(raw, ["id", "source", "kind", "week"]) && raw.source === "crisis" && ["demand", "protest", "rebellion"].includes(raw.kind) && Number.isSafeInteger(raw.week) && raw.week > 0 && raw.id === cardId("crisis", raw.kind, raw.week);
}

// packages/core/src/trial/crisis.ts
var CRISIS_TRIAL = deepFreeze(shipped(tuning_default).CRISIS_TRIAL);
var count5 = (n) => Number.isSafeInteger(n) && n >= 0;
var kind = (v) => ["demand", "protest", "rebellion"].includes(v);
function isCrisisState(raw, pendingCard) {
  if (!hasWeeklyKeys(raw, ["fallCause", "stage", "weeksInStage", "hungerStreak", "calmStreak", "promise", "lastChoice"]) || !["none", "warning", "demand", "protest", "rebellion", "fallen"].includes(raw.stage) || ![raw.weeksInStage, raw.hungerStreak, raw.calmStreak].every(count5)) return false;
  if (raw.stage === "fallen" ? !["rebellion", "assassination", "wounds"].includes(raw.fallCause) : raw.fallCause !== null) return false;
  if (raw.promise !== null && (!hasWeeklyKeys(raw.promise, ["stage", "weeksLeft"]) || !kind(raw.promise.stage) || ![1, 2].includes(raw.promise.weeksLeft))) return false;
  if (raw.lastChoice !== null && (!hasWeeklyKeys(raw.lastChoice, ["stage", "option", "goldMilli"]) || !kind(raw.lastChoice.stage) || !CARD_OPTIONS.includes(raw.lastChoice.option) || !count5(raw.lastChoice.goldMilli) || raw.lastChoice.option !== "pay" && raw.lastChoice.goldMilli !== 0)) return false;
  return pendingCard === null || isPendingCard(pendingCard) && pendingCard.kind === raw.stage;
}

// packages/core/src/trial/crime.ts
var CRIME_TRIAL = deepFreeze(shipped(tuning_default).CRIME_TRIAL);
function mixSeed(seed, week) {
  return (Math.imul(seed ^ 2654435769, 2246822507) ^ Math.imul(week + 1, 3266489909)) >>> 0;
}

// packages/core/src/trial/order.ts
var ORDER_TRIAL = deepFreeze(shipped(tuning_default).ORDER_TRIAL);
function isOrderState(raw) {
  return hasWeeklyKeys(raw, ["security", "crime", "authority"]) && Object.values(raw).every((n) => Number.isSafeInteger(n) && n >= 0 && n <= 100);
}
var GARRISON_TRIAL = deepFreeze(shipped(tuning_default).GARRISON_TRIAL);

// packages/core/src/data/npc-condition.json
var npc_condition_default = {
  marker: "TRIAL",
  wear: {
    levels: [
      25,
      50,
      75
    ],
    freeLoad: 2,
    perLoad: 3,
    actLoad: 2,
    extraLoad: 1,
    harassment: 10,
    rest: 2,
    restWorn: 1,
    permanentWeeks: 4,
    warnAt: 3,
    pastPerCount: 4,
    pastCap: 60
  },
  marks: {
    max: 5,
    harassmentPercent: 25,
    weeks: [
      2,
      4
    ],
    kinds: [
      "bruise",
      "scratch"
    ],
    regions: [
      "hand",
      "mouth",
      "breast",
      "ass",
      "armpit",
      "belly",
      "leg"
    ]
  },
  scent: {
    heavyMean: 50,
    alluringMind: 80,
    pleasantBelow: 25,
    alluring: {
      consent: 5,
      intimacyAffection: 2,
      harassmentPercent: 10
    }
  },
  exposure: {
    rags: 2,
    partial: 3,
    naked: 4,
    braless: 1,
    cap: 4
  },
  lewd: {
    consent: 5,
    alluringConsentMultiplier: 2,
    light: {
      stress: 4,
      obedience: -1
    }
  },
  missing: {
    naked: {
      light: {
        stress: 8,
        obedience: -2
      },
      middle: {
        stress: 4
      },
      dark: {
        arousal: 5
      }
    },
    braless: {
      light: {
        stress: 2
      }
    },
    pantieless: {
      light: {
        stress: 3
      },
      middle: {
        stress: 2
      },
      dark: {
        arousal: 5
      }
    },
    lifelong: {
      trust: -2,
      affection: -1
    }
  },
  dateBeautyDivisor: 5,
  harassment: {
    basePercent: 10,
    perExposure: 5,
    corruptionDivisor: 10,
    capPercent: 60,
    stress: 3,
    darkStress: 1
  },
  horny: {
    arousalMin: 80,
    loyalAbove: 80,
    requestMin: 40,
    neglectWeeks: 6,
    strayPercent: 30,
    perWeekPercent: 5,
    strayCapPercent: 70,
    reliefDivisor: 2
  },
  care: {
    ointment: {
      "ointment-1": 10,
      "ointment-2": 20,
      "ointment-3": 35
    },
    clearsPermanent: [
      "ointment-3"
    ],
    perfume: {
      "fresh-perfume": "fresh",
      "rose-perfume": "rose"
    },
    perfumeWeeks: 4,
    surgery: {
      priceMilli: 2e4,
      stress: 10
    }
  },
  sale: {
    levelBps: [
      1e4,
      9500,
      8800,
      8e3
    ],
    pleasantBps: 10500,
    heavyBps: 9500
  },
  workGroups: {
    field: [
      "farm",
      "processor",
      "sheep-pasture",
      "herb-garden"
    ],
    labour: [
      "logging",
      "mine",
      "quarry"
    ],
    craft: [
      "workshop",
      "weaver",
      "smithy"
    ],
    trade: [
      "town-market",
      "town-hall"
    ],
    guard: [
      "watch-house",
      "military-barracks"
    ],
    care: [
      "hospital",
      "drug-store"
    ]
  },
  gear: {
    arousalCap: 8,
    piercingEvery: 4,
    light: {
      stress: 2,
      stressCap: 6,
      underwearStress: 1
    },
    underwearConsent: 2,
    gag: {
      obedience: 1,
      negotiation: -20
    },
    longWeek: 4,
    wear: 3,
    wearCap: 74,
    takeOff: {
      base: 40,
      perObedience: 0.3,
      min: 10
    }
  },
  boredom: {
    enabled: true,
    work: {
      stress: 2,
      obedience: -1
    },
    casual: {
      stress: 1
    },
    takeOff: {
      base: 30,
      perObedience: 0.2,
      min: 10
    }
  },
  lust: {
    longWear: 1,
    drift: 1,
    riseMin: 5,
    percentPerPoint: 10,
    capPercent: 60,
    pheromoneWeeks: 2
  },
  potions: {
    "lust-potion": {
      arousal: 30,
      lust: 5
    },
    "love-potion": {
      affection: 10,
      consent: 10
    },
    "berserker-potion": {
      combat: 10,
      weeks: 2,
      stressAfter: 15
    },
    "mindbreak-potion": {
      obedience: 20,
      mind: 15,
      trust: -15,
      resentment: 10,
      stress: 20
    }
  },
  books: {
    lightStress: 3,
    "lust-book": {
      lust: 5,
      part: "vagina",
      sexExp: 5
    },
    "perverse-book": {
      mind: 5,
      part: "ass",
      sexExp: 5
    },
    "magic-book": {
      skill: 3
    }
  },
  condoms: {
    "magic-condom": {
      lust: 1,
      arousal: 10
    }
  },
  stones: {
    "rose-quartz": 5,
    "maiden-pearl": -5
  },
  drugStore: {
    always: [
      "lust-potion",
      "love-potion",
      "berserker-potion",
      "mindbreak-potion",
      "condom",
      "water",
      "purple-powder",
      "black-powder"
    ],
    hospital: [
      "lust-potion",
      "love-potion",
      "berserker-potion",
      "mindbreak-potion"
    ],
    shelf: {
      common: 2,
      rare: 1,
      epic: 1
    },
    steelBps: 600,
    lipsticks: [
      "lychee-lipstick",
      "cherry-lipstick",
      "strawberry-lipstick",
      "peach-lipstick",
      "grape-lipstick",
      "blackberry-lipstick"
    ]
  },
  text: {
    harassment: "Men bothered {names} at work this week.",
    warn: "{name}: one more week without rest and her {part} will not recover by itself.",
    permanent: "{name}: her {part} will not recover without strong medicine or surgery.",
    exposed: "{name} spent the week {state}.",
    stray: "Went looking for a man at the {venue}",
    takeOff: "{name} took off her {item}: she hated it.",
    bored: "{name} took off her Casual clothes: they bored her.",
    pheromone: "{name} smells of desire: her Lust rose fast.",
    berserk: "{name}: the Berserker Potion wore off."
  }
};

// packages/core/src/condition/catalog.ts
var NPC_CONDITION = deepFreeze(shipped(npc_condition_default));

// packages/core/src/data/mansion.json
var mansion_default = {
  trial: "TRIAL",
  calibrationNote: "TRIAL. R2 staff and room amounts are calibrated with seeded runs. R3 needs amounts use seeded calibration. R4 amounts are placeholders.",
  fitMultiplierBps: 15e3,
  furnitureFitMultiplierBps: 15e3,
  furnitureStatCap: 5,
  wifeAffectionMin: 80,
  wifeExpertParts: 2,
  wifeSaveHealth: 20,
  concubineRegen: 1,
  lustPoints: {
    fucktoy: 1,
    concubine: 2,
    wife: 3
  },
  needsGraceWeeks: 8,
  arousalPerWeek: 35,
  lustRequirementMax: 10,
  stressPenaltyFrom: 40,
  stressPenaltyMax: 10,
  comfortShortUpkeepBps: 15e3,
  maidsQuartersUpkeepBps: 9e3,
  defaultBuildType: "bedroom",
  roomTypes: {
    "master-suite": {
      name: "Master Suite",
      kind: "residence",
      unlockLevel: 1,
      maxCount: [
        1,
        1,
        1
      ],
      cost: [
        {
          gold: 1e3,
          wood: 250,
          iron: 100
        },
        {
          gold: 2e3,
          wood: 500,
          iron: 200
        },
        {
          gold: 3e3,
          wood: 750,
          iron: 300
        }
      ],
      upkeepMilli: [
        0,
        200,
        400
      ],
      beds: 5,
      maxSingleBeds: 0,
      furnitureSlots: [
        2,
        3,
        4
      ],
      fitRoles: [
        "fucktoy",
        "concubine",
        "wife"
      ],
      effects: [
        {
          kind: "playerStressRelief",
          level: 1,
          amount: 1
        },
        {
          kind: "playerArousalRelief",
          level: 2,
          amount: 5
        },
        {
          kind: "roleBonusBps",
          level: 3,
          amount: 15e3
        }
      ],
      starter: 1,
      suiteRoles: [
        "fucktoy",
        "concubine",
        "wife"
      ],
      migrationPriority: null,
      reportAccess: false
    },
    "maids-quarters": {
      name: "Maids' Quarters",
      kind: "residence",
      unlockLevel: 1,
      maxCount: [
        1,
        1,
        1
      ],
      cost: [
        {
          gold: 1e3,
          wood: 250,
          iron: 100
        },
        {
          gold: 2e3,
          wood: 500,
          iron: 200
        },
        {
          gold: 3e3,
          wood: 750,
          iron: 300
        }
      ],
      upkeepMilli: [
        0,
        200,
        400
      ],
      beds: 10,
      maxSingleBeds: 0,
      furnitureSlots: [
        2,
        3,
        4
      ],
      fitRoles: [
        "maid",
        "head-maid"
      ],
      effects: [
        {
          kind: "upkeepBps",
          level: 2,
          amount: 9e3
        },
        {
          kind: "comfort",
          level: 3,
          amount: 2
        },
        {
          kind: "roleBonusBps",
          level: 3,
          amount: 15e3
        }
      ],
      starter: null,
      suiteRoles: null,
      migrationPriority: 1,
      reportAccess: false
    },
    "guard-quarters": {
      name: "Guard Quarters",
      kind: "residence",
      unlockLevel: 2,
      maxCount: [
        1,
        1,
        1
      ],
      cost: [
        {
          gold: 1e3,
          wood: 250,
          iron: 100
        },
        {
          gold: 2e3,
          wood: 500,
          iron: 200
        },
        {
          gold: 3e3,
          wood: 750,
          iron: 300
        }
      ],
      upkeepMilli: [
        0,
        200,
        400
      ],
      beds: 10,
      maxSingleBeds: 0,
      furnitureSlots: [
        2,
        3,
        4
      ],
      fitRoles: [
        "guard",
        "captain"
      ],
      effects: [
        {
          kind: "chaseSuccessBps",
          level: 2,
          amount: 300
        },
        {
          kind: "roleBonusBps",
          level: 3,
          amount: 15e3
        },
        {
          kind: "fatalChanceBps",
          level: 3,
          amount: 200
        }
      ],
      starter: null,
      suiteRoles: null,
      migrationPriority: 2,
      reportAccess: false
    },
    "training-yard": {
      name: "Training Yard",
      kind: "function",
      unlockLevel: 2,
      maxCount: [
        1,
        1,
        1
      ],
      cost: [
        {
          gold: 1e3,
          wood: 250,
          iron: 100
        },
        {
          gold: 2e3,
          wood: 500,
          iron: 200
        },
        {
          gold: 3e3,
          wood: 750,
          iron: 300
        }
      ],
      upkeepMilli: [
        0,
        200,
        400
      ],
      beds: 0,
      maxSingleBeds: 0,
      furnitureSlots: [
        2,
        3,
        4
      ],
      fitRoles: [],
      effects: [
        {
          kind: "trainees",
          level: 1,
          amount: 2
        },
        {
          kind: "trainees",
          level: 2,
          amount: 2
        },
        {
          kind: "trainees",
          level: 3,
          amount: 2
        }
      ],
      starter: null,
      suiteRoles: null,
      migrationPriority: null,
      reportAccess: false
    },
    vault: {
      name: "Vault",
      kind: "function",
      unlockLevel: 1,
      maxCount: [
        1,
        1,
        1
      ],
      cost: [
        {
          gold: 1e3,
          wood: 250,
          iron: 100
        },
        {
          gold: 2e3,
          wood: 500,
          iron: 200
        },
        {
          gold: 3e3,
          wood: 750,
          iron: 300
        }
      ],
      upkeepMilli: [
        0,
        200,
        400
      ],
      beds: 0,
      maxSingleBeds: 0,
      furnitureSlots: [
        2,
        3,
        4
      ],
      fitRoles: [
        "accountant"
      ],
      effects: [
        {
          kind: "safeAmountMilli",
          level: 1,
          amount: 1500
        },
        {
          kind: "robberyChanceBps",
          level: 2,
          amount: 200
        },
        {
          kind: "vaultLossCapBps",
          level: 3,
          amount: 4e3
        }
      ],
      starter: null,
      suiteRoles: null,
      migrationPriority: null,
      reportAccess: false
    },
    bedroom: {
      name: "Bedrooms",
      kind: "residence",
      unlockLevel: 1,
      maxCount: [
        2,
        4,
        6
      ],
      cost: [
        {
          gold: 1e3,
          wood: 250,
          iron: 100
        },
        {
          gold: 2e3,
          wood: 500,
          iron: 200
        },
        {
          gold: 3e3,
          wood: 750,
          iron: 300
        }
      ],
      upkeepMilli: [
        0,
        200,
        400
      ],
      beds: 1,
      maxSingleBeds: 3,
      furnitureSlots: [
        2,
        3,
        4
      ],
      fitRoles: [],
      effects: [
        {
          kind: "npcStress",
          level: 2,
          amount: -2
        },
        {
          kind: "npcAffection",
          level: 3,
          amount: 1
        }
      ],
      starter: null,
      suiteRoles: null,
      migrationPriority: 3,
      reportAccess: false
    },
    dungeon: {
      name: "Dungeon",
      kind: "function",
      unlockLevel: 3,
      maxCount: [
        1,
        1,
        1
      ],
      cost: [
        {
          gold: 1e3,
          wood: 250,
          iron: 100
        },
        {
          gold: 2e3,
          wood: 500,
          iron: 200
        },
        {
          gold: 3e3,
          wood: 750,
          iron: 300
        }
      ],
      upkeepMilli: [
        0,
        200,
        400
      ],
      beds: 0,
      maxSingleBeds: 0,
      furnitureSlots: [
        2,
        3,
        4
      ],
      fitRoles: [],
      effects: [
        {
          kind: "npcObedience",
          level: 1,
          amount: 1
        },
        {
          kind: "playerArousalRelief",
          level: 1,
          amount: 4
        },
        {
          kind: "npcFear",
          level: 1,
          amount: 3
        },
        {
          kind: "npcResentment",
          level: 1,
          amount: 3
        },
        {
          kind: "npcObedience",
          level: 2,
          amount: 1
        },
        {
          kind: "playerArousalRelief",
          level: 2,
          amount: 4
        },
        {
          kind: "npcFear",
          level: 3,
          amount: -1
        },
        {
          kind: "npcResentment",
          level: 3,
          amount: -1
        }
      ],
      starter: null,
      suiteRoles: null,
      migrationPriority: null,
      reportAccess: false
    },
    "throne-room": {
      name: "Throne Room",
      kind: "function",
      unlockLevel: 1,
      maxCount: [
        1,
        1,
        1
      ],
      cost: [
        {
          gold: 1e3,
          wood: 250,
          iron: 100
        },
        {
          gold: 2e3,
          wood: 500,
          iron: 200
        },
        {
          gold: 3e3,
          wood: 750,
          iron: 300
        }
      ],
      upkeepMilli: [
        0,
        200,
        400
      ],
      beds: 0,
      maxSingleBeds: 0,
      furnitureSlots: [
        2,
        3,
        4
      ],
      fitRoles: [],
      effects: [
        {
          kind: "authority",
          level: 2,
          amount: 2
        },
        {
          kind: "authority",
          level: 3,
          amount: 2
        }
      ],
      starter: 2,
      suiteRoles: null,
      migrationPriority: null,
      reportAccess: true
    }
  },
  roles: {
    maid: {
      name: "Maid",
      cap: null,
      fitRoom: "maids-quarters",
      effects: [
        {
          kind: "comfort",
          level: 1,
          amount: 2
        }
      ]
    },
    "head-maid": {
      name: "Head Maid",
      cap: 1,
      fitRoom: "maids-quarters",
      effects: [
        {
          kind: "comfort",
          level: 1,
          amount: 2
        },
        {
          kind: "roleBonusBps",
          level: 1,
          amount: 11e3
        }
      ]
    },
    guard: {
      name: "Guard",
      cap: null,
      fitRoom: "guard-quarters",
      effects: [
        {
          kind: "fatalChanceBps",
          level: 1,
          amount: 150
        },
        {
          kind: "safeAmountMilli",
          level: 1,
          amount: 1e3
        }
      ]
    },
    captain: {
      name: "Captain",
      cap: 1,
      fitRoom: "guard-quarters",
      effects: [
        {
          kind: "fatalChanceBps",
          level: 1,
          amount: 300
        },
        {
          kind: "safeAmountMilli",
          level: 1,
          amount: 2e3
        },
        {
          kind: "roleBonusBps",
          level: 1,
          amount: 11e3
        }
      ]
    },
    accountant: {
      name: "Accountant",
      cap: 1,
      fitRoom: "vault",
      effects: [
        {
          kind: "upkeepBps",
          level: 1,
          amount: 6400
        },
        {
          kind: "authority",
          level: 1,
          amount: 2
        },
        {
          kind: "safeAmountMilli",
          level: 1,
          amount: 1e3
        }
      ]
    },
    fucktoy: {
      name: "Fucktoy",
      cap: null,
      fitRoom: "master-suite",
      effects: [
        {
          kind: "playerStressRelief",
          level: 1,
          amount: 2
        },
        {
          kind: "playerArousalRelief",
          level: 1,
          amount: 24
        },
        {
          kind: "lustPoints",
          level: 1,
          amount: 1
        }
      ]
    },
    concubine: {
      name: "Concubine",
      cap: 4,
      fitRoom: "master-suite",
      effects: [
        {
          kind: "playerStressRelief",
          level: 1,
          amount: 5
        },
        {
          kind: "playerArousalRelief",
          level: 1,
          amount: 29
        },
        {
          kind: "lustPoints",
          level: 1,
          amount: 2
        },
        {
          kind: "authority",
          level: 1,
          amount: 1
        },
        {
          kind: "playerRegen",
          level: 1,
          amount: 1
        }
      ]
    },
    wife: {
      name: "Wife",
      cap: 1,
      fitRoom: "master-suite",
      effects: [
        {
          kind: "playerArousalRelief",
          level: 1,
          amount: 36
        },
        {
          kind: "lustPoints",
          level: 1,
          amount: 3
        },
        {
          kind: "roleBonusBps",
          level: 1,
          amount: 11e3
        }
      ]
    }
  },
  furniture: {
    "single-bed": {
      name: "Single Bed",
      priceMoneyMilli: 1e4,
      fitRooms: [
        "bedroom"
      ],
      hobby: null,
      effects: [],
      addsBed: true
    },
    bookshelf: {
      name: "Bookshelf",
      priceMoneyMilli: 2e3,
      fitRooms: [
        "maids-quarters",
        "bedroom"
      ],
      hobby: "reading",
      effects: [
        {
          kind: "skillGrowth:management",
          level: 1,
          amount: 1
        }
      ],
      addsBed: false
    },
    armchair: {
      name: "Armchair",
      priceMoneyMilli: 4e3,
      fitRooms: [
        "bedroom"
      ],
      hobby: null,
      effects: [
        {
          kind: "npcStress",
          level: 1,
          amount: -2
        }
      ],
      addsBed: false
    },
    sofa: {
      name: "Sofa",
      priceMoneyMilli: 6e3,
      fitRooms: [
        "bedroom",
        "master-suite"
      ],
      hobby: null,
      effects: [
        {
          kind: "npcStress",
          level: 1,
          amount: -2
        },
        {
          kind: "npcJoy",
          level: 1,
          amount: 1
        }
      ],
      addsBed: false
    },
    "sex-toys": {
      name: "Sex Toys",
      priceMoneyMilli: 8e3,
      fitRooms: [
        "master-suite",
        "dungeon"
      ],
      hobby: null,
      effects: [
        {
          kind: "sexExpGrowth",
          level: 1,
          amount: 2
        },
        {
          kind: "playerArousalRelief",
          level: 1,
          amount: 2
        }
      ],
      addsBed: false
    },
    "mini-shrine": {
      name: "Mini Shrine",
      priceMoneyMilli: 4e3,
      fitRooms: [
        "bedroom"
      ],
      hobby: null,
      effects: [
        {
          kind: "npcMind",
          level: 1,
          amount: -1
        },
        {
          kind: "npcHope",
          level: 1,
          amount: 1
        }
      ],
      addsBed: false
    },
    "cooking-tools": {
      name: "Cooking Tools",
      priceMoneyMilli: 6e3,
      fitRooms: [
        "maids-quarters"
      ],
      hobby: "cooking",
      effects: [
        {
          kind: "nutrition",
          level: 1,
          amount: 1
        },
        {
          kind: "comfort",
          level: 1,
          amount: 2
        }
      ],
      addsBed: false
    },
    "pen-and-quill": {
      name: "Pen and Quill",
      priceMoneyMilli: 6e3,
      fitRooms: [
        "vault"
      ],
      hobby: null,
      effects: [
        {
          kind: "skillGrowth:negotiation",
          level: 1,
          amount: 2
        },
        {
          kind: "roleBonusBps",
          level: 1,
          amount: 11e3
        }
      ],
      addsBed: false
    },
    "incense-jar": {
      name: "Incense Jar",
      priceMoneyMilli: 4e3,
      fitRooms: [
        "master-suite"
      ],
      hobby: null,
      effects: [
        {
          kind: "npcStress",
          level: 1,
          amount: -1
        },
        {
          kind: "npcShame",
          level: 1,
          amount: -1
        }
      ],
      addsBed: false
    },
    "weapon-rack": {
      name: "Weapon Rack",
      priceMoneyMilli: 2e3,
      fitRooms: [
        "guard-quarters",
        "training-yard"
      ],
      hobby: null,
      effects: [
        {
          kind: "skillGrowth:combat",
          level: 1,
          amount: 1
        }
      ],
      addsBed: false
    },
    "medicine-cabinet": {
      name: "Medicine Cabinet",
      priceMoneyMilli: 4e3,
      fitRooms: [
        "master-suite"
      ],
      hobby: null,
      effects: [
        {
          kind: "skillGrowth:medical",
          level: 1,
          amount: 1
        },
        {
          kind: "playerRegen",
          level: 1,
          amount: 1
        }
      ],
      addsBed: false
    },
    "tool-bench": {
      name: "Tool Bench",
      priceMoneyMilli: 2e3,
      fitRooms: [
        "training-yard"
      ],
      hobby: null,
      effects: [
        {
          kind: "skillGrowth:technical",
          level: 1,
          amount: 1
        }
      ],
      addsBed: false
    },
    lute: {
      name: "Lute",
      priceMoneyMilli: 2e3,
      fitRooms: [
        "bedroom"
      ],
      hobby: "music",
      effects: [
        {
          kind: "npcJoy",
          level: 1,
          amount: 1
        }
      ],
      addsBed: false
    },
    "game-table": {
      name: "Game Table",
      priceMoneyMilli: 2e3,
      fitRooms: [
        "bedroom"
      ],
      hobby: "board_games",
      effects: [
        {
          kind: "npcJoy",
          level: 1,
          amount: 1
        }
      ],
      addsBed: false
    },
    telescope: {
      name: "Telescope",
      priceMoneyMilli: 2e3,
      fitRooms: [
        "bedroom"
      ],
      hobby: "stargazing",
      effects: [
        {
          kind: "npcJoy",
          level: 1,
          amount: 1
        }
      ],
      addsBed: false
    },
    shackles: {
      name: "Shackles",
      priceMoneyMilli: 4e3,
      fitRooms: [
        "dungeon"
      ],
      hobby: null,
      effects: [
        {
          kind: "npcObedience",
          level: 1,
          amount: 2
        }
      ],
      addsBed: false
    }
  },
  calibration: {
    comfortPerResident: 1,
    fatalChanceFloorBps: 1e3,
    stressPerShortfall: 2,
    stressReliefPerPoint: 1,
    comfortShortStress: 1,
    arousalPerLust: 1,
    trainingGainPerWeek: 1,
    trainingLevelThreeGain: 2,
    furnitureResaleBps: 5e3,
    hobbyJoy: 1,
    hobbyStressRelief: 1,
    lightReliefAffectionMin: 80,
    lightRoleStressRelief: 1,
    tavernStressRelief: 1
  },
  arousalStressMax: 10
};

// packages/core/src/mansion/types.ts
var MANSION_ROLES = ["maid", "head-maid", "guard", "captain", "accountant", "fucktoy", "concubine", "wife"];

// packages/core/src/mansion/catalog.ts
var EFFECT_KINDS = [
  "comfort",
  "upkeepBps",
  "safeAmountMilli",
  "fatalChanceBps",
  "chaseSuccessBps",
  "robberyChanceBps",
  "vaultLossCapBps",
  "authority",
  "playerStressRelief",
  "playerArousalRelief",
  "lustPoints",
  "playerRegen",
  "npcStress",
  "npcJoy",
  "npcHope",
  "npcShame",
  "npcAffection",
  "npcObedience",
  "npcFear",
  "npcResentment",
  "npcMind",
  "sexExpGrowth",
  "nutrition",
  "trainees",
  "roleBonusBps"
];
var ROOT_NUMBERS = [
  "fitMultiplierBps",
  "furnitureFitMultiplierBps",
  "wifeAffectionMin",
  "wifeExpertParts",
  "wifeSaveHealth",
  "concubineRegen",
  "needsGraceWeeks",
  "arousalPerWeek",
  "lustRequirementMax",
  "stressPenaltyFrom",
  "stressPenaltyMax",
  "comfortShortUpkeepBps",
  "maidsQuartersUpkeepBps",
  "arousalStressMax",
  "furnitureStatCap"
];
var LUST_POINTS = ["fucktoy", "concubine", "wife"];
var CALIBRATION = [
  "comfortPerResident",
  "fatalChanceFloorBps",
  "stressPerShortfall",
  "stressReliefPerPoint",
  "comfortShortStress",
  "arousalPerLust",
  "trainingGainPerWeek",
  "trainingLevelThreeGain",
  "furnitureResaleBps",
  "hobbyJoy",
  "hobbyStressRelief",
  "lightReliefAffectionMin",
  "lightRoleStressRelief",
  "tavernStressRelief"
];
var effectKinds = /* @__PURE__ */ new Set([...EFFECT_KINDS, ...REQUIRED_SKILLS.map((skill) => "skillGrowth:" + skill)]);
var isMansionRoomType = (value) => typeof value === "string" && Object.hasOwn(MANSION_CATALOG.roomTypes, value);
var isMansionFurniture = (value) => typeof value === "string" && Object.hasOwn(MANSION_CATALOG.furniture, value);
var isMansionRole = (value) => typeof value === "string" && MANSION_ROLES.includes(value);
var isSkillKey = (value) => typeof value === "string" && REQUIRED_SKILLS.includes(value);
var isRoomLevel = (value) => value === 1 || value === 2 || value === 3;
function bad(path, rule) {
  throw Error("mansion.json#" + path + ": " + rule);
}
function record(value, keys2, path) {
  if (typeof value !== "object" || value === null || !hasWeeklyKeys(value, Object.keys(value))) return bad(path, "expected a data object");
  const prefix = path ? path + "." : "";
  for (const key of keys2) if (!Object.hasOwn(value, key)) bad(prefix + key, "missing field");
  for (const key of Object.keys(value)) if (!keys2.includes(key)) bad(prefix + key, "unexpected field");
  return value;
}
function definitions(value, path) {
  if (typeof value !== "object" || value === null || !hasWeeklyKeys(value, Object.keys(value))) return bad(path, "expected a definition map");
  for (const id4 of Object.keys(value)) if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(id4)) bad(path + "." + id4, "invalid id");
  return value;
}
function list(value, path) {
  return readDenseArray(value) ?? bad(path, "expected a dense array");
}
function nonnegative(value, path) {
  if (typeof value !== "number" || !Number.isSafeInteger(value)) bad(path, "must be a safe integer");
  if (value < 0) bad(path, "must be \u2265 0");
}
function label(value, path) {
  if (typeof value !== "string" || !value || value !== value.trim()) bad(path, "expected nonempty text");
}
function level(value, path) {
  if (!isRoomLevel(value)) bad(path, "expected room level 1, 2 or 3");
}
function forLevels(value, path, check) {
  const entries = list(value, path);
  if (entries.length !== 3) bad(path, "expected three levels");
  entries.forEach((item, i) => check(item, path + "[" + i + "]"));
}
function effects(value, path) {
  list(value, path).forEach((item, i) => {
    const itemPath = path + "[" + i + "]";
    const row2 = record(item, ["kind", "level", "amount"], itemPath);
    if (typeof row2.kind !== "string" || !effectKinds.has(row2.kind)) bad(itemPath + ".kind", "unknown effect kind");
    level(row2.level, itemPath + ".level");
    if (row2.kind.startsWith("npc")) {
      if (!Number.isSafeInteger(row2.amount)) bad(itemPath + ".amount", "must be a safe integer");
    } else nonnegative(row2.amount, itemPath + ".amount");
  });
}
function validateMansionCatalog(raw) {
  const root = record(raw, ["trial", "calibrationNote", ...ROOT_NUMBERS, "lustPoints", "calibration", "defaultBuildType", "roomTypes", "roles", "furniture"], "");
  if (root.trial !== "TRIAL") bad("trial", "expected TRIAL");
  label(root.calibrationNote, "calibrationNote");
  for (const key of ROOT_NUMBERS) nonnegative(root[key], key);
  for (const [key, fields] of [["lustPoints", LUST_POINTS], ["calibration", CALIBRATION]]) {
    for (const [id4, value] of Object.entries(record(root[key], fields, key))) nonnegative(value, key + "." + id4);
  }
  const roomTypes = definitions(root.roomTypes, "roomTypes");
  const isRoomId = (id4) => typeof id4 === "string" && Object.hasOwn(roomTypes, id4);
  if (!isRoomId(root.defaultBuildType)) bad("defaultBuildType", "unknown room type");
  const starters = /* @__PURE__ */ new Set(), migrationPriorities = /* @__PURE__ */ new Set();
  const roomsWithExtraBeds = [];
  for (const [id4, value] of Object.entries(roomTypes)) {
    const p = "roomTypes." + id4;
    const row2 = record(value, [
      "name",
      "kind",
      "unlockLevel",
      "maxCount",
      "cost",
      "upkeepMilli",
      "beds",
      "maxSingleBeds",
      "furnitureSlots",
      "fitRoles",
      "effects",
      "starter",
      "suiteRoles",
      "migrationPriority",
      "reportAccess"
    ], p);
    label(row2.name, p + ".name");
    if (row2.kind !== "residence" && row2.kind !== "function") bad(p + ".kind", "unknown room kind");
    level(row2.unlockLevel, p + ".unlockLevel");
    for (const key of ["maxCount", "upkeepMilli", "furnitureSlots"]) forLevels(row2[key], p + "." + key, nonnegative);
    forLevels(row2.cost, p + ".cost", (item, itemPath) => {
      for (const [key, amount] of Object.entries(record(item, ["gold", "wood", "iron"], itemPath))) nonnegative(amount, itemPath + "." + key);
    });
    nonnegative(row2.beds, p + ".beds");
    nonnegative(row2.maxSingleBeds, p + ".maxSingleBeds");
    if (row2.maxSingleBeds !== 0) roomsWithExtraBeds.push(id4);
    if (row2.starter !== null) {
      if (row2.starter !== 1 && row2.starter !== 2 || starters.has(row2.starter) || row2.unlockLevel !== 1 || !row2.maxCount.every((count14) => count14 >= 1)) bad(p + ".starter", "expected a unique starter slot unlocked at level 1");
      starters.add(row2.starter);
    }
    if (row2.suiteRoles !== null && !list(row2.suiteRoles, p + ".suiteRoles").every(isMansionRole)) bad(p + ".suiteRoles", "unknown role");
    if (row2.migrationPriority !== null) {
      if (typeof row2.migrationPriority !== "number" || !Number.isSafeInteger(row2.migrationPriority) || row2.migrationPriority < 1 || migrationPriorities.has(row2.migrationPriority) || row2.starter !== null || row2.suiteRoles !== null) {
        bad(p + ".migrationPriority", "expected a unique positive migration priority on an unrestricted non-starter room");
      }
      migrationPriorities.add(row2.migrationPriority);
    }
    if (typeof row2.reportAccess !== "boolean") bad(p + ".reportAccess", "expected a boolean");
    if (!list(row2.fitRoles, p + ".fitRoles").every(isMansionRole)) bad(p + ".fitRoles", "unknown role");
    effects(row2.effects, p + ".effects");
  }
  if (starters.size !== 2) bad("roomTypes", "requires starter slots 1 and 2");
  for (const [id4, value] of Object.entries(record(root.roles, MANSION_ROLES, "roles"))) {
    const p = "roles." + id4;
    const row2 = record(value, ["name", "cap", "fitRoom", "effects"], p);
    label(row2.name, p + ".name");
    if (row2.cap !== null) nonnegative(row2.cap, p + ".cap");
    if (!isRoomId(row2.fitRoom)) bad(p + ".fitRoom", "unknown room type");
    effects(row2.effects, p + ".effects");
  }
  const bedFitRooms = /* @__PURE__ */ new Set();
  for (const [id4, value] of Object.entries(definitions(root.furniture, "furniture"))) {
    const p = "furniture." + id4;
    const row2 = record(value, ["name", "priceMoneyMilli", "fitRooms", "hobby", "effects", "addsBed"], p);
    label(row2.name, p + ".name");
    nonnegative(row2.priceMoneyMilli, p + ".priceMoneyMilli");
    const fitRooms = list(row2.fitRooms, p + ".fitRooms");
    if (!fitRooms.every(isRoomId)) bad(p + ".fitRooms", "unknown room type");
    if (typeof row2.addsBed !== "boolean") bad(p + ".addsBed", "expected a boolean");
    if (row2.addsBed) for (const roomId of fitRooms) bedFitRooms.add(roomId);
    if (row2.hobby !== null) label(row2.hobby, p + ".hobby");
    effects(row2.effects, p + ".effects");
  }
  for (const id4 of roomsWithExtraBeds) if (!bedFitRooms.has(id4)) bad("roomTypes." + id4 + ".maxSingleBeds", "requires compatible bed furniture");
  return root;
}
var MANSION_CATALOG = deepFreeze(validateMansionCatalog(mansion_default));
var MANSION_ROOM_TYPES = Object.freeze(Object.keys(MANSION_CATALOG.roomTypes));

// packages/core/src/data/npc-bonds.json
var npc_bonds_default = {
  marker: "TRIAL",
  drives: { needDecay: 10, emotionEase: 5, sadnessOnRefusal: 10 },
  intents: {
    rest: { enabled: true, base: 0, weights: { stress: 100, sadness: 60, arousal: -40 } },
    hobby: { enabled: true, base: 30, weights: { lowStress: 40, venueOpen: 20, arousal: -30 } },
    seekPlayer: { enabled: true, base: -20, weights: { arousal: 60, affection: 40, attraction: 30, intimacyUnmet: 40, resentment: -60, fear: -40, refusedRecently: -50 } },
    socialise: { enabled: true, base: 10, weights: { recognitionUnmet: 50, friends: 30, stress: -40 } },
    seekNpcPartner: { enabled: true, base: -40, weights: { loverLonely: 100, loverCloseness: 30, loverRivalry: -50 } },
    seekMan: { enabled: false, base: 0, weights: { arousal: 0, lust: 0, mind: 0 } }
  },
  outcomes: { restStress: -8, hobbyStress: -4, hobbyJoy: 5, socialiseRecognition: 10, partnerArousalDivisor: 2, partnerIntimacy: 50 },
  factorLabels: {
    stress: "high Stress",
    sadness: "sad",
    arousal: "high Arousal",
    lowStress: "low Stress",
    venueOpen: "a venue is open",
    affection: "fond of you",
    attraction: "drawn to you",
    intimacyUnmet: "longs for closeness",
    resentment: "resents you",
    fear: "afraid of you",
    refusedRecently: "you refused her",
    recognitionUnmet: "wants to be noticed",
    friends: "has friends here",
    loverLonely: "her lover is lonely too",
    loverCloseness: "close to her lover",
    loverRivalry: "quarrels with her lover",
    lust: "high Lust",
    mind: "Dark Mind"
  },
  venues: { tavern: "music" },
  bonds: {
    maxPerNpc: 5,
    newPerWeek: 1,
    startCloseness: 10,
    met: 2,
    sharedHobby: 1,
    notMet: -1,
    rivalJealousy: { jealousyMin: 50, affectionMin: 60, add: 2 },
    rivalMind: { gap: 40, add: 1 },
    rivalDecay: -1,
    lovers: { closenessMin: 80, neglectMin: 3, chancePercent: 10, endBelow: 60 },
    mindPull: { closenessMin: 60, step: 1 },
    home: { friendMin: 60, friendDivisor: 2, rivalMin: 60, rivalAdd: 1 },
    jealousyRival: { rivalryMin: 60, add: 2 },
    bands: { friend: 40, closeFriend: 60, rival: 60 },
    friendsFactorPerFriend: 25
  },
  arcs: {
    templates: {
      slave: { name: "Bound", stages: ["Wary", "Compliant", "Attached", "Devoted|Broken", "Yours"] },
      servant: { name: "Retainer", stages: ["Stranger", "Trusted", "Confidant", "Loyal", "Sworn"] },
      lifelong: { name: "Beloved", stages: ["Fond", "Close", "Intimate", "Beloved", "Bound for life"] }
    },
    gates: [
      { any: [["familiarity", 20]], weeks: 2, road: false },
      { any: [["trust", 30], ["obedience", 40]], weeks: 3, road: false },
      { any: [["affection", 50], ["obedience", 60]], weeks: 4, road: false },
      { any: [["affection", 65], ["fear", 60]], weeks: 4, road: true },
      { any: [["affection", 75], ["obedience", 80]], weeks: 5, road: true }
    ],
    road: { lightMax: 40, darkMin: 60 }
  },
  lordTraits: {
    tierMax: 3,
    light: { name: "Beloved Lord", newNpcTrust: 5, newNpcAffection: 5, slowNeglectAtTier: 3, harshResentment: 2, harshAffectionMin: 60 },
    dark: { name: "Feared Master", slaveConsent: 5, slaveObedience: 1, jealousyPerTierPercent: 50, kindPerTierPercent: -10 }
  },
  secrets: {
    sharePercent: 15,
    types: ["spy", "debtor", "noble", "thief"],
    revealWeeks: 8,
    skill: { fromWeek: 3, trustMin: 40, divisor: 4 },
    reveal: { spy: "was a spy for a rival house.", debtor: "fled a debt she cannot pay.", noble: "is a noble in hiding.", thief: "has been stealing." },
    answers: {
      spy: { accept: { trust: 10 }, punish: { fear: 10, resentment: 10 }, use: { wages: 4, resentment: 5, mind: 3 } },
      debtor: { accept: { wages: -6, trust: 15, affection: 5 }, punish: { fear: 8, resentment: 8 }, use: { obedience: 15, resentment: 5 } },
      noble: { accept: { trust: 10, respect: 5 }, punish: { fear: 10, resentment: 12 }, use: { wages: 8, resentment: 10, mind: 3 } },
      thief: { accept: { trust: 8 }, punish: { fear: 8, resentment: 8, obedience: 5 }, use: { wages: 3, mind: 5 } }
    }
  }
};

// packages/core/src/bonds/catalog.ts
var NPC_BONDS = deepFreeze(shipped(npc_bonds_default));

// packages/core/src/bonds/secrets.ts
function secretFor(seed, npcId) {
  const random = npcLifeRandom(seed, npcId + ":secret"), rules = NPC_BONDS.secrets;
  return random() < rules.sharePercent / 100 ? rules.types[Math.floor(random() * rules.types.length)] : null;
}

// packages/core/src/ntr/body.ts
function emptyNtr() {
  return {
    lanes: [{ id: "strangers", live: 0, core: 0 }],
    regulars: [],
    sharing: { live: 0, core: 0 },
    pleas: 0,
    caught: 0,
    lastView: null,
    planned: null,
    choice: null,
    discovered: [],
    confrontations: [],
    letGo: false,
    boundaries: {},
    lastTier: "pure",
    strayed: false,
    lastSceneWeek: null,
    doorstep: null
  };
}
function bodyFromCounters(counters) {
  const body = {};
  for (const part of Object.keys(NPC_NTR.body.parts)) {
    const outsiders = counters["sex." + part + ".outsider"] ?? 0;
    const player = Object.hasOwn(counters, "withPlayer." + part) ? counters["withPlayer." + part] : counters["sex." + part + ".player"] ?? 0;
    if (outsiders <= 0 && player <= 0) continue;
    const earlier = {};
    if (outsiders > 0) earlier.strangers = outsiders;
    if (player > 0) earlier.player = player;
    body[part] = { acts: { earlier }, how: { together: player, cheating: outsiders, shared: 0 } };
  }
  return body;
}
function addBody(body, part, act, partner, how) {
  if (!Object.hasOwn(NPC_NTR.body.parts, part) || ![...NPC_NTR.body.parts[part], "earlier"].includes(act) || !["player", "strangers", "r1", "r2", "r3"].includes(partner) || !["together", "cheating", "shared"].includes(how))
    throw new RangeError("Invalid body history key.");
  const current = body[part], count14 = (current?.acts[act]?.[partner] ?? 0) + 1;
  const bucket = (current?.how[how] ?? 0) + 1;
  if (!Number.isSafeInteger(count14) || !Number.isSafeInteger(bucket)) throw new RangeError("Body history count exceeds safe integer.");
  const partners = { ...current?.acts[act] ?? {}, [partner]: count14 };
  const acts = { ...current?.acts ?? {}, [act]: partners };
  const nextHow = { ...current?.how ?? { together: 0, cheating: 0, shared: 0 }, [how]: bucket };
  body[part] = { acts, how: nextHow };
}

// packages/core/src/data/npc-lipstick-text.json
var npc_lipstick_text_default = {
  scolded: `{name} saw another woman's lips on you. "Go and wash," she said, and looked at you a little too long.`,
  pleased: '{name} saw her own print on you. "That is not mine," she said, and blushed.',
  unanswered: "You never asked {name} about the man. She noticed.",
  allowed: "With {man} while you were away, as you allowed."
};

// packages/core/src/lipstick/rules.ts
var LIPSTICK_TEXT = Object.freeze(npc_lipstick_text_default);
var SCENE_OPEN = Object.freeze({ code: "SCENE_OPEN", message: "Answer the scene with her first." });

// packages/core/src/condition/rules.ts
function freshCondition(lust = 0) {
  const part = () => ({ wear: 0, worn: 0, permanent: false, load: 0, careWeek: null });
  return {
    parts: { hand: part(), mouth: part(), breast: part(), vagina: part(), ass: part() },
    marks: [],
    perfume: null,
    surgeryWeek: null,
    basics: { rags: true, bra: true, panties: true },
    lustOpen: lust,
    pheromoneUntil: null,
    gear: { nipple: null, vagina: null, anus: null, mouth: null },
    doses: { lust: null, love: null, berserker: null, mindbreak: null },
    loveGain: 0,
    berserkUntil: null,
    bookWeek: null,
    lipstick: null,
    prints: [],
    smearWeek: null
  };
}
function conditionFromBody(body, lust = 0) {
  const condition = freshCondition(lust), cap = BigInt(NPC_CONDITION.wear.pastCap), factor = BigInt(NPC_CONDITION.wear.pastPerCount);
  for (const key of Object.keys(condition.parts)) {
    const how = body[key]?.how;
    if (!how) continue;
    const wear = (BigInt(how.together) + BigInt(how.cheating) + BigInt(how.shared)) * factor;
    condition.parts[key].wear = Number(wear > cap ? cap : wear);
  }
  return condition;
}

// packages/core/src/data/npc-generator.json
var npc_generator_default = {
  cultures: {
    northreach: {
      name: "Northreach",
      given: [
        "Aelwen",
        "Ardis",
        "Belva",
        "Brinna",
        "Caldra",
        "Dagna",
        "Eirwyn",
        "Elvara",
        "Halla",
        "Iseld",
        "Jorva",
        "Kaelin",
        "Nerys",
        "Ragna",
        "Selka",
        "Ysra"
      ],
      epithets: [
        "Ashbrow",
        "Dawnford",
        "Fircrest",
        "Flintvale",
        "Frostmere",
        "Ironbrook",
        "Pineward",
        "Stonewake"
      ]
    },
    saltmere: {
      name: "Saltmere",
      given: [
        "Avelis",
        "Veylathenne",
        "Caedra",
        "Celyne",
        "Delyra",
        "Elvessa",
        "Fara",
        "Ilyne",
        "Inessa",
        "Jessa",
        "Lethra",
        "Marisel",
        "Nerelle",
        "Orielle",
        "Serrin",
        "Velora"
      ],
      epithets: [
        "Brighttide",
        "Gullhaven",
        "Netmender",
        "Pearlreach",
        "Reedquay",
        "Saltglass",
        "Seawick",
        "Ternwatch"
      ]
    },
    greywater: {
      name: "Greywater",
      given: [
        "Alwen",
        "Bressa",
        "Catril",
        "Delyn",
        "Elira",
        "Fennel",
        "Gressa",
        "Henna",
        "Ilwen",
        "Janna",
        "Kella",
        "Linet",
        "Merna",
        "Olyra",
        "Rilla",
        "Vessa"
      ],
      epithets: [
        "Barleyfold",
        "Birchmead",
        "Harvestmere",
        "Hearthbank",
        "Millstream",
        "Mossweir",
        "Oatbridge",
        "Willowfen"
      ]
    },
    ashfield: {
      name: "Ashfield",
      given: [
        "Adrel",
        "Anvara",
        "Berdine",
        "Carwen",
        "Delva",
        "Elsara",
        "Ferra",
        "Galdra",
        "Idrel",
        "Janelle",
        "Keldra",
        "Levara",
        "Merva",
        "Nelda",
        "Orlisse",
        "Tesrin"
      ],
      epithets: [
        "Anvilrow",
        "Brassmark",
        "Cinderlane",
        "Copperwell",
        "Emberloom",
        "Flintpress",
        "Inkstone",
        "Spindlewick"
      ]
    },
    sunroad: {
      name: "Sunroad",
      given: [
        "Aderin",
        "Anelis",
        "Basira",
        "Celara",
        "Dariel",
        "Esrine",
        "Ferya",
        "Galira",
        "Ilara",
        "Jasira",
        "Karessa",
        "Luriel",
        "Maysel",
        "Neraya",
        "Orissa",
        "Savel"
      ],
      epithets: [
        "Ambertrail",
        "Dustlark",
        "Flintgate",
        "Glassroad",
        "Longwater",
        "Rosecairn",
        "Saffronpath",
        "Waylark"
      ]
    }
  },
  originCulture: {
    frontier: "northreach",
    port_town: "saltmere",
    farming_village: "greywater",
    workshop_district: "ashfield",
    scholar_district: "ashfield",
    caravan: "sunroad"
  },
  sources: {
    city: {
      status: "servant",
      age: [30, 49],
      mind: [20, 70],
      skills: [15, 45],
      beauty: [40, 80],
      obedience: [20, 45],
      affection: [10, 25],
      past: [1, 4],
      socialClass: ["common", "skilled"]
    },
    guild: {
      status: "servant",
      mind: [
        30,
        70
      ],
      skills: [
        20,
        45
      ],
      beauty: [
        40,
        70
      ],
      obedience: [
        50,
        70
      ],
      affection: [
        20,
        60
      ],
      past: [
        0,
        3
      ],
      socialClass: [
        "common",
        "skilled"
      ]
    },
    "auction-house": {
      status: "slave",
      mind: [
        5,
        45
      ],
      skills: [
        10,
        30
      ],
      beauty: [
        45,
        75
      ],
      obedience: [
        45,
        65
      ],
      affection: [
        10,
        30
      ],
      past: [
        0,
        2
      ],
      socialClass: [
        "lower"
      ]
    },
    "slave-market": {
      status: "slave",
      mind: [
        55,
        95
      ],
      skills: [
        8,
        28
      ],
      beauty: [
        30,
        65
      ],
      obedience: [
        20,
        45
      ],
      affection: [
        10,
        30
      ],
      past: [
        5,
        12
      ],
      socialClass: [
        "lower"
      ]
    },
    "auction-house-lot": {
      status: "slave",
      mind: [
        5,
        45
      ],
      skills: [
        55,
        85
      ],
      beauty: [
        70,
        95
      ],
      obedience: [
        45,
        65
      ],
      affection: [
        10,
        30
      ],
      past: [
        0,
        3
      ],
      socialClass: [
        "lower"
      ]
    },
    "slave-market-lot": {
      status: "slave",
      mind: [
        55,
        95
      ],
      skills: [
        55,
        85
      ],
      beauty: [
        70,
        95
      ],
      obedience: [
        20,
        45
      ],
      affection: [
        10,
        30
      ],
      past: [
        10,
        20
      ],
      socialClass: [
        "lower"
      ]
    }
  },
  appearance: {
    presentation: [
      "feminine"
    ],
    skinTone: [
      "porcelain",
      "fair",
      "light_olive",
      "olive",
      "tan",
      "brown",
      "deep_brown"
    ],
    eyeColor: [
      "brown",
      "hazel",
      "green",
      "blue",
      "grey",
      "amber"
    ],
    hair: {
      color: [
        "black",
        "dark_brown",
        "brown",
        "auburn",
        "red",
        "blonde",
        "grey",
        "white"
      ],
      length: [
        "cropped",
        "short",
        "shoulder_length",
        "long"
      ],
      texture: [
        "straight",
        "wavy",
        "curly",
        "coily"
      ],
      style: [
        "loose",
        "tied_back",
        "braided",
        "bun"
      ]
    },
    face: {
      shape: [
        "oval",
        "round",
        "square",
        "heart_shaped",
        "long"
      ],
      features: [
        [
          "freckles"
        ],
        [
          "glasses"
        ],
        [
          "high_cheekbones"
        ],
        [
          "strong_jaw"
        ],
        [
          "scar"
        ]
      ]
    },
    build: [
      "very_slim",
      "slim",
      "average",
      "sturdy",
      "broad",
      "heavy_set"
    ],
    outfit: [
      "role_default"
    ]
  },
  figure: {
    heightCm: [
      155,
      180
    ],
    builds: {
      very_slim: {
        bmi10: [
          170,
          184
        ],
        waistCm: [
          56,
          60
        ]
      },
      slim: {
        bmi10: [
          185,
          204
        ],
        waistCm: [
          60,
          65
        ]
      },
      average: {
        bmi10: [
          205,
          234
        ],
        waistCm: [
          66,
          72
        ]
      },
      sturdy: {
        bmi10: [
          235,
          259
        ],
        waistCm: [
          72,
          78
        ]
      },
      broad: {
        bmi10: [
          260,
          289
        ],
        waistCm: [
          78,
          85
        ]
      },
      heavy_set: {
        bmi10: [
          290,
          340
        ],
        waistCm: [
          86,
          98
        ]
      }
    },
    bust: {
      small: {
        share: 30,
        overWaistCm: [
          14,
          17
        ]
      },
      medium: {
        share: 45,
        overWaistCm: [
          19,
          23
        ]
      },
      large: {
        share: 25,
        overWaistCm: [
          26,
          32
        ]
      }
    },
    hips: {
      narrow: {
        share: 30,
        overWaistCm: [
          22,
          24
        ]
      },
      medium: {
        share: 45,
        overWaistCm: [
          26,
          30
        ]
      },
      wide: {
        share: 25,
        overWaistCm: [
          33,
          40
        ]
      }
    }
  },
  originProfile: {
    frontier: {
      birthplaceId: "kestrel_ford",
      regionId: "northreach",
      upbringing: "frontier",
      occupation: "worker",
      guildClass: "common"
    },
    port_town: {
      birthplaceId: "tidewall",
      regionId: "saltmere",
      upbringing: "port_town",
      occupation: "trader",
      guildClass: "common"
    },
    farming_village: {
      birthplaceId: "millbrook",
      regionId: "greywater",
      upbringing: "farmstead",
      occupation: "farmer",
      guildClass: "common"
    },
    workshop_district: {
      birthplaceId: "cinder_hollow",
      regionId: "ashfield",
      upbringing: "city",
      occupation: "technician",
      guildClass: "skilled"
    },
    scholar_district: {
      birthplaceId: "cinder_hollow",
      regionId: "ashfield",
      upbringing: "city",
      occupation: "advisor",
      guildClass: "skilled"
    },
    caravan: {
      birthplaceId: "kestrel_ford",
      regionId: "northreach",
      upbringing: "frontier",
      occupation: "trader",
      guildClass: "common"
    }
  },
  preferences: [
    "privacy",
    "tenderness",
    "novelty",
    "roleplay"
  ],
  flaws: [
    "jealous",
    "lazy",
    "greedy",
    "impatient",
    "proud"
  ],
  price: {
    baseMilli: {
      guild: 6e3,
      "auction-house": 12e3,
      "slave-market": 1e4,
      lot: 4e4
    },
    skillPointBps: 8,
    beautyPointBps: 30,
    sexExpLevelBps: 100,
    levelValue: {
      novice: 0,
      professional: 1,
      expert: 2
    },
    conditionFactor: 1,
    sellShare: 0.6
  },
  P7B_TRIAL: {
    marker: "TRIAL",
    age: [
      18,
      55
    ],
    ageWeightYoung: 0.7,
    youngAge: [
      18,
      35
    ],
    olderAge: [
      36,
      55
    ],
    stockSize: 4,
    startGoldMilli: 12e4,
    npcCap: 100,
    traitCount: [
      1,
      2
    ],
    statRange: [
      0,
      100
    ],
    profileAxisRange: [
      30,
      70
    ],
    contractWeeks: 20,
    household: {
      unpaidAffectionLoss: 5,
      unpaidObedienceLoss: 5,
      mansionObedienceGain: 1,
      stressObedienceLoss: 2,
      unpaidRefusalWeeks: 3,
      stressRefusalHits: 3,
      lifelongAffectionMin: 75,
      lifelongObedienceMin: 50,
      lifelongAskGapWeeks: 10,
      renewalWageMultiplier: 1.25,
      renewalWageStepMilli: 1e3,
      quadrantSplit: 50
    },
    wageMilli: [
      1e3,
      2e3
    ],
    professionalAtCount: 4,
    expertAtCount: 12
  }
};

// packages/core/src/condition/gear.ts
var GEAR_PARTS = Object.freeze({ nipple: "breast", vagina: "vagina", anus: "ass", mouth: "mouth" });

// packages/core/src/data/npc-interaction.json
var npc_interaction_default = {
  marker: "TRIAL",
  actionPointsPerWeek: 5,
  actionPointsMax: 12,
  actions: {
    talk: { familiarity: 3, trust: 2 },
    gift: { affectionByRarity: { common: 2, rare: 4, epic: 6, legendary: 8 } },
    date: { affection: 5, stress: -10, mind: -1, hobbyMatch: { tavern: "music" }, hobbyMultiplier: 2 },
    intimacy: { lust: 2, sexExp: [5, 10], playerArousal: -25, mindByPart: { hand: 0, mouth: 0, breast: 0, vagina: 1, ass: 2 } },
    praise: { respect: 3, mind: -2 },
    discipline: { fear: 5, resentment: 4, obedience: 3, mind: 2 },
    orderRest: { stress: -15 }
  },
  consent: {
    base: 0,
    clamp: [5, 95],
    status: { slave: 0, servant: 5, lifelong: 10 },
    action: { date: 0, intimacy: -15 },
    bands: { likely: 70, uncertain: 40 },
    acceptRefusalTrust: 2
  },
  force: {
    base: 10,
    clamp: [5, 90],
    success: { fear: 5, resentment: 8, trust: -5, mind: 5, servantAffection: -5 },
    failure: { resentment: 12, trust: -8, obedience: -5 },
    renewalRefusedAt: 2
  },
  requests: { perWeek: 3, refuseAffection: -3, expireAffection: -3 },
  jealousy: { affectionMin: 60, perAction: 2, weeklyCap: 10, decay: 5 },
  traits: {
    privacy: { mansionIntimacy: 10, hallIntimacy: -10, tavernDate: -10 },
    tenderness: { kindMultiplier: 1.5, resentmentMultiplier: 2 },
    novelty: { repeatPenalty: -10 },
    roleplay: { dateMultiplier: 1.5 },
    jealous: { gainMultiplier: 2 },
    lazy: { restMultiplier: 1.5, workStressMultiplier: 1.5 },
    greedy: { giftMultiplier: 2, talkMultiplier: 0.5 },
    impatient: { requestMultiplier: 2 },
    proud: { praiseMultiplier: 1.5, disciplineResentmentMultiplier: 2 }
  },
  history: {
    talk: "You talked with her.",
    gift: "You gave her a gift.",
    date: "You spent time together at the {venue}.",
    intimacy: "You shared a private moment.",
    praise: "You praised her.",
    discipline: "You disciplined her.",
    orderRest: "You ordered her to rest."
  }
};

// packages/core/src/interaction/catalog.ts
var NPC_INTERACTION = deepFreeze(shipped(npc_interaction_default));

// packages/core/src/interaction/rules.ts
function createNpcInteraction(tsundere = false) {
  return { weeksNeglected: 0, consentLocked: false, forcedThisTerm: 0, orderedRest: false, lastActionWeek: {}, lastRefusedWeek: null, tsundere, noticed: null };
}
function createPlayerActionLog(week, training = false) {
  return { week, entries: training ? [{ seq: 0, action: "training", npcId: null, outcome: "done" }] : [], pending: null };
}

// packages/core/src/world/npc-content.ts
var NPC_MANAGER_BUILDING_TYPES = Object.freeze(["farm", "processor", "logging", "mine", "workshop", "town-hall", "town-market", "quarry", "sheep-pasture", "herb-garden", "weaver", "watch-house", "military-barracks", "smithy", "hospital", "drug-store"]);
var WORLD_TRAITS = deepFreeze2([
  { id: "frugal", name: "Frugal", summary: "Careful with materials. Intended: less waste where she manages. (effect not active yet)" },
  { id: "restless", name: "Restless", summary: "Dislikes staying on one post for long. Intended: stress builds on long single-post duty. (effect not active yet)" },
  { id: "steady_hands", name: "Steady Hands", summary: "Calm, precise hands. Intended: better medical work. (effect not active yet)" },
  { id: "blunt", name: "Blunt", summary: "Says exactly what she thinks. Intended: clear deals, but slower to win trust. (effect not active yet)" }
]);
function deepFreeze2(value) {
  if (value && typeof value === "object") {
    Object.values(value).forEach(deepFreeze2);
    Object.freeze(value);
  }
  return value;
}

// packages/core/src/data/npc-wander.json
var npc_wander_default = {
  places: {
    market: { building: "town-market", percent: 50, giftsPercent: 80, classWeights: { merchants: 3, makers: 3, free: 1, luminaries: 0, bound: 0 } },
    tavern: { building: "tavern", percent: 45, giftsPercent: 20, classWeights: { merchants: 1, makers: 3, free: 3, luminaries: 0, bound: 0 } },
    streets: { building: null, percent: 30, giftsPercent: 50, classWeights: { merchants: 1, makers: 1, free: 1, luminaries: 1, bound: 1 } }
  },
  emptyBonus: 15,
  bonusCap: 60,
  meetCap: 90,
  emptyStress: -5,
  knownMax: 3,
  actionsPerWeek: 2,
  start: { affection: [10, 25], trust: 10 },
  consentBase: 10,
  likeBonus: 2,
  talk: { affection: 3, trust: 2 },
  intimacyAbove: 50,
  suspicion: { talk: 2, gift: 5, date: 8, intimacy: 10, print: 10, quietWeek: -15, warnAt: 60, cardAt: 100 },
  leaveAfterWeeks: 6,
  husband: {
    pay: { goldByClass: { free: 15, bound: 15, makers: 20, merchants: 40, luminaries: 40 }, stepPercent: 50, suspicion: 50 },
    threaten: { standing: -3, trust: -10, affection: -5, suspicion: 20 },
    backOff: { affection: -10, weeks: 4 }
  },
  persuade: { above: 80, percent: 30, affection: -10, suspicion: 20, waitWeeks: 2 },
  rival: { live: 20, core: 15 },
  families: ["Amberford", "Briarstead", "Cedarvale", "Dawnwick", "Elmbridge", "Ferncrest", "Glenward", "Hazelcombe", "Ivydell", "Juniperhall", "Kestrelwood", "Larkhaven", "Mossbank", "Northcott", "Oakwarden", "Pinefield", "Quillstead", "Rosecombe", "Sagewater", "Thistleford", "Umberhall", "Valecrest", "Willowbank", "Yarrowdale", "Alderwell", "Birchmere", "Clovergate", "Dovecott", "Elderfen", "Foxbridge", "Gorsewood", "Heatherholt", "Irongate", "Laurelstead", "Maplehurst", "Nettlecombe", "Orchardwell", "Primrosehill", "Ravenholt", "Sorrelbank"]
};

// packages/core/src/data/npc-wander-text.json
var npc_wander_text_default = {
  source: "City",
  labels: {
    goOut: "Go out",
    visit: "Visit",
    persuade: "Persuade"
  },
  errors: {
    REFUSAL_OPEN: "Answer the pending refusal first.",
    NO_ACTION_POINTS: "No action points remain this week.",
    NO_ITEM: "Select an item in storage.",
    NO_TAVERN: "An operating Tavern is required for a Date.",
    BAD_PART: "Choose a valid part only for Intimacy.",
    NO_PLACE: "That place is not open. The building must run with full staff.",
    MEETING_OPEN: "Someone is waiting for your answer.",
    NO_MEETING: "Nobody is waiting for your answer.",
    UNKNOWN_WOMAN: "You do not know her.",
    HUSBAND_CARD: "Answer her husband first.",
    NO_HUSBAND_CARD: "Her husband is not at your gate.",
    STAY_AWAY: "You gave your word to stay away through week {week}.",
    VISITS_USED: "You have seen her twice this week.",
    INTIMACY_EARLY: "Her Affection must be above 50.",
    PERSUADE_EARLY: "Her Affection must be above 80.",
    ASK_LATER: "She needs time. Ask again in week {week}.",
    NOT_ENOUGH_MONEY: "There is not enough Money in your Purse."
  },
  warned: "{husband} has asked {name} where she was.",
  husband: "{husband} stands at your gate with his hat in his hand and his jaw set. He knows about {name}.",
  backedOff: "You left {husband} standing at the gate. You will have to stay away from {name} for a while.",
  left: "{name} has stopped looking for you in the crowd.",
  returned: "{name}'s contract is over. {husband} was waiting at the gate, and she went with him.",
  joined: "She left {husband} and came to you."
};

// packages/core/src/wander/catalog.ts
var NPC_WANDER = deepFreeze(shipped(npc_wander_default));
var WANDER_TEXT = deepFreeze(npc_wander_text_default);
var emptyWander = () => ({ bonus: 0, meeting: null, known: [] });

// packages/core/src/world/npc-generator.ts
var NPC_GENERATOR_CATALOG = deepFreeze(shipped(npc_generator_default));
var P7B_TRIAL = NPC_GENERATOR_CATALOG.P7B_TRIAL;
function cityKey(id4) {
  const match = /^npc_w([1-9][0-9]*)_city_(0|[1-9][0-9]*)$/.exec(id4);
  if (match && Number.isSafeInteger(+match[1]) && +match[2] < NPC_INTERACTION.actionPointsMax) return { week: +match[1], slot: +match[2] };
}
function cityNpcName(seed, week, slot, nameSalt) {
  const id4 = `npc_w${week}_city_${slot}`, random = npcLifeRandom(seed, id4), catalog4 = NPC_GENERATOR_CATALOG;
  const origin = drawOne(random, Object.keys(NPC_ORIGINS)), culture = catalog4.cultures[catalog4.originCulture[origin]];
  const given = drawOne(random, culture.given), families = [...NPC_WANDER.families], index = nameSalt % families.length;
  let family = "";
  for (let salt2 = 0; salt2 <= index; salt2++) family = families.splice(Math.floor(npcLifeRandom(seed, `${id4}:family:${salt2}`)() * families.length), 1)[0];
  return given + " " + family + (nameSalt < NPC_WANDER.families.length ? "" : "-" + nameSalt.toString(36));
}
var drawOne = (random, values) => values[Math.floor(random() * values.length)];
var drawRange = (random, [minimum, maximum]) => minimum + Math.floor(random() * (maximum - minimum + 1));
function drawEpithet(seed, id4, epithets, first, nameSalt) {
  const unused = epithets.filter((epithet2) => epithet2 !== first);
  let epithet = first;
  for (let attempt = 1; attempt <= nameSalt; attempt += 1) {
    const index = Math.floor(npcLifeRandom(seed, id4 + ":name:" + attempt)() * unused.length);
    epithet = unused.splice(index, 1)[0];
  }
  return epithet;
}
function marketNpcName(seed, week, source, slot, nameSalt) {
  const id4 = `npc_w${week}_${source}_${slot}`;
  const random = npcLifeRandom(seed, id4);
  const catalog4 = NPC_GENERATOR_CATALOG;
  const origin = drawOne(random, Object.keys(NPC_ORIGINS));
  const culture = catalog4.cultures[catalog4.originCulture[origin]];
  const given = drawOne(random, culture.given), first = drawOne(random, culture.epithets);
  const generatorSalt = nameSalt % culture.epithets.length;
  const epithet = drawEpithet(seed, id4, culture.epithets, first, generatorSalt);
  const suffix = nameSalt === generatorSalt ? "" : "-" + nameSalt.toString(36);
  return { name: given + " " + epithet + suffix, generatorSalt };
}
function drawDistinct(random, values, count14) {
  const remaining = [...values];
  return Array.from({ length: count14 }, () => remaining.splice(Math.floor(random() * remaining.length), 1)[0]);
}
function drawSize(random, sizes) {
  const rows = Object.values(sizes);
  let roll = random() * 100;
  const row2 = rows.find(({ share }) => (roll -= share) < 0) ?? rows[rows.length - 1];
  return drawRange(random, row2.overWaistCm);
}
function drawAppearance(random, seed, id4) {
  const { appearance: a2, figure } = NPC_GENERATOR_CATALOG;
  const look = {
    presentation: drawOne(random, a2.presentation),
    skinTone: drawOne(random, a2.skinTone),
    eyeColor: drawOne(random, a2.eyeColor),
    hair: {
      color: drawOne(random, a2.hair.color),
      length: drawOne(random, a2.hair.length),
      texture: drawOne(random, a2.hair.texture),
      style: drawOne(random, a2.hair.style)
    },
    face: { shape: drawOne(random, a2.face.shape), features: [...drawOne(random, a2.face.features)] },
    build: drawOne(random, a2.build)
  };
  const build = figure.builds[look.build], heightCm = drawRange(random, figure.heightCm);
  const weightKg = Math.round(drawRange(random, build.bmi10) * heightCm ** 2 / 1e5);
  const outfit = drawOne(random, a2.outfit), waistCm = drawRange(random, build.waistCm);
  const sizes = npcLifeRandom(seed, id4 + ":figure");
  const chestCm = waistCm + drawSize(sizes, figure.bust), hipsCm = waistCm + drawSize(sizes, figure.hips);
  return { ...look, heightCm, weightKg, outfit, measurements: { chestCm, waistCm, hipsCm, disclosure: "unknown" } };
}
function rollPast(life, random, range) {
  const counters = life.history.counters;
  let partners = 0;
  for (const part of Object.keys(life.sexExp)) {
    const count14 = drawRange(random, range);
    counters[`sex.${part}.outsider`] = count14;
    partners += count14;
    const level2 = count14 >= P7B_TRIAL.expertAtCount ? "expert" : count14 >= P7B_TRIAL.professionalAtCount ? "professional" : "novice";
    life.sexExp[part] = { level: level2, exp: Math.min(count14, P7A_TRIAL.sexExpCaps[level2]) };
  }
  counters["partners.outsider"] = partners;
  for (const key of ["brothel.customers", "act.threesome", "act.withNpc"]) counters[key] = drawRange(random, range);
}
function generateNpc(seed, week, source, slot, nameSalt = 0) {
  if (!Number.isSafeInteger(seed) || seed < 0 || seed > 4294967295 || !Number.isSafeInteger(week) || week <= 0 || !Number.isSafeInteger(nameSalt) || nameSalt < 0 || source !== "guild" && source !== "auction-house" && source !== "slave-market" && source !== "city" || (slot === "lot" ? source === "guild" || source === "city" : !Number.isSafeInteger(slot) || slot < 0 || slot >= (source === "city" ? NPC_INTERACTION.actionPointsMax : P7B_TRIAL.stockSize)))
    throw new RangeError("Invalid NPC generator key.");
  const id4 = `npc_w${week}_${source}_${slot}`;
  const random = npcLifeRandom(seed, id4);
  const catalog4 = NPC_GENERATOR_CATALOG;
  const sourceId = slot === "lot" && source !== "guild" && source !== "city" ? `${source}-lot` : source;
  const row2 = catalog4.sources[sourceId];
  const origin = drawOne(random, Object.keys(NPC_ORIGINS));
  const culture = catalog4.cultures[catalog4.originCulture[origin]];
  const given = drawOne(random, culture.given), first = drawOne(random, culture.epithets);
  if (source !== "city" && nameSalt >= culture.epithets.length) throw new RangeError("No more epithets are available for this NPC key.");
  const name2 = source === "city" ? cityNpcName(seed, week, slot, nameSalt) : given + " " + drawEpithet(seed, id4, culture.epithets, first, nameSalt);
  const age = source === "city" ? drawRange(random, row2.age) : drawRange(random, random() < P7B_TRIAL.ageWeightYoung ? P7B_TRIAL.youngAge : P7B_TRIAL.olderAge);
  const skills = {
    management: drawRange(random, row2.skills),
    technical: drawRange(random, row2.skills),
    medical: drawRange(random, row2.skills),
    combat: drawRange(random, row2.skills),
    negotiation: drawRange(random, row2.skills)
  };
  const traits = drawDistinct(random, WORLD_TRAITS.map((trait) => trait.id), drawRange(random, P7B_TRIAL.traitCount));
  const background = catalog4.originProfile[origin];
  const allowedClasses = row2.socialClass.filter((id5) => source !== "guild" || id5 === background.guildClass);
  const socialClass = drawOne(random, allowedClasses);
  const mind = drawRange(random, row2.mind);
  const lustBase = drawRange(random, P7A_TRIAL.lustBase);
  const beauty = drawRange(random, row2.beauty);
  const [firstHobby, secondHobby] = drawDistinct(random, Object.keys(NPC_HOBBIES), 2);
  const life = createNpcLifeFromDraws({
    mind,
    lustBase,
    beauty,
    birthWeek: week - age * P7A_TRIAL.weeksPerYear,
    origin,
    hobbies: [firstHobby, secondHobby]
  });
  const obedience = drawRange(random, row2.obedience);
  const affection = drawRange(random, row2.affection);
  const preference = { id: drawOne(random, catalog4.preferences), strength: drawRange(random, P7B_TRIAL.statRange) };
  const flaw = { id: drawOne(random, catalog4.flaws), strength: drawRange(random, P7B_TRIAL.statRange) };
  const appearance = drawAppearance(random, seed, id4);
  rollPast(life, random, row2.past);
  const [minimumWage, maximumWage] = P7B_TRIAL.wageMilli;
  const contract = row2.status === "servant" ? {
    weeksLeft: P7B_TRIAL.contractWeeks,
    wageMilli: drawRange(random, [minimumWage / SOCIAL_RESOURCE_SCALE, maximumWage / SOCIAL_RESOURCE_SCALE]) * SOCIAL_RESOURCE_SCALE,
    unpaidWeeks: 0,
    stressHits: 0
  } : null;
  const character = createNamedCharacter({
    id: id4,
    name: name2,
    gender: "female",
    age,
    occupation: background.occupation,
    socialClass,
    legalStatus: row2.status === "slave" ? "enslaved" : "contract_bound",
    skills
  });
  character.relationshipToPlayer.affection = affection;
  const household = {
    home: "estate-2",
    status: row2.status,
    obedience,
    contract,
    will: { preference, flaw },
    notice: null,
    lifelongAskWeek: null,
    source,
    boughtWeek: week,
    room: null,
    role: null,
    training: null
  };
  const profile = {
    id: id4,
    identity: {
      birthName: null,
      label: null,
      pronouns: "she",
      birthplaceId: background.birthplaceId,
      origin: { regionId: background.regionId, upbringing: background.upbringing },
      currentLocationId: "haven",
      biography: null
    },
    traits: { attractiveness: life.beauty, learningAptitude: drawRange(random, P7B_TRIAL.profileAxisRange), warmth: drawRange(random, P7B_TRIAL.profileAxisRange) },
    appearance
  };
  const secretId = secretFor(seed, id4);
  const body = bodyFromCounters(life.history.counters);
  return { npc: {
    character,
    traits,
    postTileId: null,
    life,
    household,
    interaction: createNpcInteraction(drawTsundere(seed, id4)),
    intent: null,
    arc: { stage: 0, stageWeek: week, road: null },
    secret: secretId === null ? null : { id: secretId, sinceWeek: week, revealed: false, answer: null },
    ntr: emptyNtr(),
    body,
    condition: conditionFromBody(body, life.lust),
    postLead: false
  }, profile };
}

// packages/core/src/world/npc-household.ts
var keys = ["home", "status", "obedience", "contract", "will", "notice", "lifelongAskWeek", "source", "boughtWeek"];
var [statMinimum, statMaximum] = P7B_TRIAL.statRange;
var count6 = (value) => Number.isSafeInteger(value) && value >= 0;
var positive2 = (value) => count6(value) && value > 0;
var stat2 = (value) => count6(value) && value >= statMinimum && value <= statMaximum;
var axis = (value, ids2) => hasWeeklyKeys(value, ["id", "strength"]) && typeof value.id === "string" && ids2.includes(value.id) && stat2(value.strength);
function isHistoricalNpcHousehold(raw) {
  return validHousehold(raw, true);
}
function isNpcHousehold(raw) {
  return validHousehold(raw, false);
}
function validHousehold(raw, historical) {
  try {
    if (!hasWeeklyKeys(raw, historical ? keys : [...keys, "room", "role", "training"])) return false;
    if (!historical && (!(raw.room === null || typeof raw.room === "string") || !(raw.role === null || isMansionRole(raw.role)) || !(raw.training === null || isSkillKey(raw.training)))) return false;
    if (typeof raw.home !== "string" || !raw.home || raw.home !== raw.home.trim() || !stat2(raw.obedience) || !positive2(raw.boughtWeek) || !hasWeeklyKeys(raw.will, ["preference", "flaw"]) || !axis(raw.will.preference, NPC_GENERATOR_CATALOG.preferences) || !axis(raw.will.flaw, NPC_GENERATOR_CATALOG.flaws)) return false;
    if (raw.source !== "guild" && raw.source !== "auction-house" && raw.source !== "slave-market" && (historical || raw.source !== "city")) return false;
    const noContractNotice = raw.notice === null || !historical && raw.notice === "request";
    if (raw.source !== "guild" && raw.source !== "city") return raw.status === "slave" && raw.contract === null && noContractNotice && raw.lifelongAskWeek === null;
    if (raw.lifelongAskWeek !== null && !positive2(raw.lifelongAskWeek)) return false;
    if (raw.status === "lifelong") return raw.contract === null && noContractNotice;
    if (raw.status !== "servant" || raw.notice !== null && raw.notice !== "renewal" && raw.notice !== "lifelong" && (historical || raw.notice !== "request")) return false;
    const contract = raw.contract;
    return hasWeeklyKeys(contract, ["weeksLeft", "wageMilli", "unpaidWeeks", "stressHits"]) && count6(contract.weeksLeft) && positive2(contract.wageMilli) && count6(contract.unpaidWeeks) && count6(contract.stressHits);
  } catch {
    return false;
  }
}
function homeBeds(city, tileId) {
  const building = city.tiles.find((tile) => tile.id === tileId)?.building;
  return building ? npcBeds(building.typeId, building.level) : 0;
}

// packages/core/src/mansion/rules.ts
var MANSION_TILE_ID = "estate-1";
function roleContractEnded({ contract, notice }) {
  return notice === "renewal" || contract?.weeksLeft === 0;
}
function npcTrainingSkill(npc) {
  return roleContractEnded(npc.household) ? null : npc.household.training;
}
function trainingYard(city) {
  return city.society?.mansion.rooms.find((room) => MANSION_CATALOG.roomTypes[room.typeId].effects.some((effect) => effect.kind === "trainees"));
}
function trainingLimit(city) {
  const yard = trainingYard(city);
  return yard ? MANSION_CATALOG.roomTypes[yard.typeId].effects.reduce((sum, effect) => sum + (effect.kind === "trainees" && effect.level <= yard.level ? effect.amount : 0), 0) : 0;
}
function trainingCount(npcs, playerSkill = null) {
  return Number(playerSkill !== null) + npcs.filter((npc) => npcTrainingSkill(npc) !== null).length;
}
function validTrainingCount(city, npcs, playerSkill = null) {
  return trainingCount(npcs, playerSkill) <= trainingLimit(city);
}
function mansionResidentRole(household) {
  return roleContractEnded(household) ? null : household.role;
}
var starterTypes = Object.entries(MANSION_CATALOG.roomTypes).flatMap(([typeId, type]) => type.starter === null ? [] : [{ id: "room-" + type.starter, typeId, seq: type.starter }]).sort((a2, b2) => a2.seq - b2.seq);
function createMansionState() {
  return {
    rooms: starterTypes.map(({ id: id4, typeId }) => ({ id: id4, typeId, level: 1, furniture: [] })),
    nextRoomSeq: starterTypes.length + 1
  };
}
function createPlayerNeeds(week) {
  return { lust: 0, arousal: 0, graceEndsWeek: week + MANSION_CATALOG.needsGraceWeeks, trainingSkill: null };
}
function mansionLevel(city) {
  const building = city.tiles.find((tile) => tile.id === MANSION_TILE_ID)?.building;
  return building?.typeId === "mansion" ? building.level : void 0;
}
function isMansionBedForRoom(furnitureId, roomTypeId) {
  const piece = MANSION_CATALOG.furniture[furnitureId];
  return piece?.addsBed === true && piece.fitRooms.includes(roomTypeId);
}
function roomBeds(room) {
  const { beds } = MANSION_CATALOG.roomTypes[room.typeId];
  return beds + room.furniture.filter((id4) => isMansionBedForRoom(id4, room.typeId)).length;
}

// packages/core/src/data/items.json
var items_default = {
  definitions: {
    "common-weapon": {
      name: "Plain Weapon",
      category: "equipment",
      rarity: "common",
      kind: "player",
      slot: "weapon",
      mainStat: "combat",
      regen: 1,
      basePriceMilli: 5e3
    },
    "rare-weapon": {
      name: "Fine Weapon",
      category: "equipment",
      rarity: "rare",
      kind: "npc",
      slot: "weapon",
      mainStat: "combat",
      secondaryStat: "negotiation",
      basePriceMilli: 15e3
    },
    "common-earrings": {
      name: "Plain Earrings",
      category: "accessory",
      rarity: "common",
      kind: "player",
      slot: "earrings",
      mainStat: "negotiation",
      regen: 1,
      basePriceMilli: 5e3
    },
    "rare-earrings": {
      name: "Fine Earrings",
      category: "accessory",
      rarity: "rare",
      kind: "npc",
      slot: "earrings",
      mainStat: "negotiation",
      secondaryStat: "management",
      basePriceMilli: 15e3
    },
    "common-necklace": {
      name: "Plain Necklace",
      category: "accessory",
      rarity: "common",
      kind: "player",
      slot: "necklace",
      mainStat: "management",
      regen: 1,
      basePriceMilli: 5e3
    },
    "rare-necklace": {
      name: "Fine Necklace",
      category: "accessory",
      rarity: "rare",
      kind: "npc",
      slot: "necklace",
      mainStat: "management",
      secondaryStat: "medical",
      basePriceMilli: 15e3
    },
    "common-ring": {
      name: "Plain Ring",
      category: "accessory",
      rarity: "common",
      kind: "player",
      slot: "ring",
      mainStat: "medical",
      regen: 1,
      basePriceMilli: 5e3
    },
    "rare-ring": {
      name: "Fine Ring",
      category: "accessory",
      rarity: "rare",
      kind: "npc",
      slot: "ring",
      mainStat: "medical",
      secondaryStat: "technical",
      basePriceMilli: 15e3
    },
    "common-hand": {
      name: "Plain Hand",
      category: "accessory",
      rarity: "common",
      kind: "player",
      slot: "hand",
      mainStat: "technical",
      regen: 1,
      basePriceMilli: 5e3
    },
    "rare-hand": {
      name: "Fine Hand",
      category: "accessory",
      rarity: "rare",
      kind: "npc",
      slot: "hand",
      mainStat: "technical",
      secondaryStat: "combat",
      basePriceMilli: 15e3
    },
    "common-top": {
      name: "Plain Top",
      category: "outfit",
      rarity: "common",
      kind: "player",
      slot: "top",
      mainStat: "combat",
      regen: 1,
      basePriceMilli: 5e3
    },
    "rare-top": {
      name: "Fine Top",
      category: "outfit",
      rarity: "rare",
      kind: "npc",
      slot: "top",
      style: "casual",
      exposure: 0,
      comfort: 2,
      beauty: 5,
      basePriceMilli: 15e3
    },
    "common-bottom": {
      name: "Plain Bottom",
      category: "outfit",
      rarity: "common",
      kind: "player",
      slot: "bottom",
      mainStat: "negotiation",
      regen: 1,
      basePriceMilli: 5e3
    },
    "rare-bottom": {
      name: "Fine Bottom",
      category: "outfit",
      rarity: "rare",
      kind: "npc",
      slot: "bottom",
      style: "casual",
      exposure: 0,
      comfort: 2,
      beauty: 5,
      basePriceMilli: 15e3
    },
    "common-shoes": {
      name: "Plain Shoes",
      category: "outfit",
      rarity: "common",
      kind: "player",
      slot: "shoes",
      mainStat: "management",
      regen: 1,
      basePriceMilli: 5e3
    },
    "rare-shoes": {
      name: "Fine Shoes",
      category: "outfit",
      rarity: "rare",
      kind: "npc",
      slot: "shoes",
      style: "casual",
      exposure: 0,
      comfort: 2,
      beauty: 5,
      basePriceMilli: 15e3
    },
    "epic-weapon": {
      name: "Masterwork weapon",
      category: "equipment",
      rarity: "epic",
      kind: "player",
      slot: "weapon",
      mainStat: "combat",
      secondaryStat: "negotiation",
      regen: 3,
      basePriceMilli: 4e4
    },
    "epic-top": {
      name: "Masterwork top",
      category: "outfit",
      rarity: "epic",
      kind: "player",
      slot: "top",
      mainStat: "negotiation",
      secondaryStat: "management",
      regen: 3,
      basePriceMilli: 4e4
    },
    "epic-hand": {
      name: "Masterwork hand",
      category: "accessory",
      rarity: "epic",
      kind: "npc",
      slot: "hand",
      mainStat: "management",
      secondaryStat: "medical",
      basePriceMilli: 4e4
    },
    "epic-necklace": {
      name: "Masterwork necklace",
      category: "accessory",
      rarity: "epic",
      kind: "npc",
      slot: "necklace",
      mainStat: "medical",
      secondaryStat: "technical",
      basePriceMilli: 4e4
    },
    "wardens-oath": {
      name: "Warden's Oath",
      category: "equipment",
      rarity: "legendary",
      kind: "npc",
      slot: "weapon",
      mainStat: "combat",
      secondaryStat: "management",
      trait: "warden",
      basePriceMilli: 0
    },
    "crown-of-embers": {
      name: "Crown of Embers",
      category: "accessory",
      rarity: "legendary",
      kind: "player",
      slot: "earrings",
      mainStat: "management",
      secondaryStat: "negotiation",
      regen: 5,
      trait: "crown",
      basePriceMilli: 0
    },
    "ironhide-gloves": {
      name: "Ironhide Gloves",
      category: "accessory",
      rarity: "legendary",
      kind: "player",
      slot: "hand",
      mainStat: "medical",
      secondaryStat: "combat",
      regen: 5,
      trait: "ironhide",
      basePriceMilli: 0
    },
    "ledger-of-plenty": {
      name: "Ledger of Plenty",
      category: "accessory",
      rarity: "legendary",
      kind: "npc",
      slot: "necklace",
      mainStat: "technical",
      secondaryStat: "management",
      trait: "ledger",
      basePriceMilli: 0
    },
    "common-set": {
      name: "Travelling Set",
      category: "outfit",
      rarity: "common",
      kind: "player",
      slot: "set",
      mainStat: "management",
      regen: 1,
      basePriceMilli: 15e3
    },
    "rare-set": {
      name: "Steward Set",
      category: "outfit",
      rarity: "rare",
      kind: "npc",
      slot: "set",
      mainStat: "management",
      secondaryStat: "negotiation",
      style: "work",
      group: "field",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 45e3
    },
    "heal-potion-1": {
      name: "Heal Potion I",
      category: "consumable",
      rarity: "common",
      basePriceMilli: 3e3
    },
    "heal-potion-2": {
      name: "Heal Potion II",
      category: "consumable",
      rarity: "rare",
      basePriceMilli: 8e3
    },
    "heal-potion-3": {
      name: "Heal Potion III",
      category: "consumable",
      rarity: "epic",
      basePriceMilli: 15e3
    },
    iron: {
      name: "Iron",
      category: "material",
      rarity: "common",
      basePriceMilli: 1e3,
      building: [
        "mine"
      ],
      family: "metal"
    },
    silver: {
      name: "Silver",
      category: "material",
      rarity: "rare",
      basePriceMilli: 3e3,
      building: [
        "mine"
      ],
      family: "metal"
    },
    gold: {
      name: "Gold",
      category: "material",
      rarity: "epic",
      basePriceMilli: 8e3,
      building: [
        "mine"
      ],
      family: "metal"
    },
    ruby: {
      name: "Ruby",
      category: "material",
      rarity: "legendary",
      basePriceMilli: 0,
      building: [
        "mine"
      ],
      family: "metal"
    },
    glass: {
      name: "Glass",
      category: "material",
      rarity: "common",
      basePriceMilli: 1e3,
      building: [
        "quarry"
      ],
      family: "mineral"
    },
    nitrate: {
      name: "Nitrate",
      category: "material",
      rarity: "rare",
      basePriceMilli: 3e3,
      building: [
        "quarry"
      ],
      family: "mineral"
    },
    amethyst: {
      name: "Amethyst",
      category: "material",
      rarity: "epic",
      basePriceMilli: 8e3,
      building: [
        "quarry"
      ],
      family: "mineral"
    },
    paper: {
      name: "Paper",
      category: "material",
      rarity: "common",
      basePriceMilli: 1e3,
      building: [
        "logging"
      ],
      family: "paper"
    },
    rubber: {
      name: "Rubber",
      category: "material",
      rarity: "rare",
      basePriceMilli: 3e3,
      building: [
        "logging"
      ],
      family: "paper"
    },
    linen: {
      name: "Linen",
      category: "material",
      rarity: "common",
      basePriceMilli: 1e3,
      building: [
        "weaver",
        "sheep-pasture"
      ],
      family: "cloth"
    },
    wool: {
      name: "Wool",
      category: "material",
      rarity: "rare",
      basePriceMilli: 3e3,
      building: [
        "weaver",
        "sheep-pasture"
      ],
      family: "cloth"
    },
    silk: {
      name: "Silk",
      category: "material",
      rarity: "epic",
      basePriceMilli: 8e3,
      building: [
        "weaver",
        "sheep-pasture"
      ],
      family: "cloth"
    },
    "green-leaf": {
      name: "Green Leaf",
      category: "material",
      rarity: "common",
      basePriceMilli: 1e3,
      building: [
        "herb-garden"
      ],
      family: "herb"
    },
    "red-leaf": {
      name: "Red Leaf",
      category: "material",
      rarity: "rare",
      basePriceMilli: 3e3,
      building: [
        "herb-garden"
      ],
      family: "herb"
    },
    "purple-leaf": {
      name: "Purple Leaf",
      category: "material",
      rarity: "epic",
      basePriceMilli: 8e3,
      building: [
        "herb-garden"
      ],
      family: "herb"
    },
    "common-weapon-npc": {
      name: "Retainer's Plain Weapon",
      category: "equipment",
      rarity: "common",
      kind: "npc",
      slot: "weapon",
      mainStat: "combat",
      basePriceMilli: 5e3
    },
    "rare-weapon-player": {
      name: "Lord's Fine Weapon",
      category: "equipment",
      rarity: "rare",
      kind: "player",
      slot: "weapon",
      mainStat: "combat",
      secondaryStat: "negotiation",
      regen: 2,
      basePriceMilli: 15e3
    },
    "epic-weapon-npc": {
      name: "Retainer's Masterwork Weapon",
      category: "equipment",
      rarity: "epic",
      kind: "npc",
      slot: "weapon",
      mainStat: "combat",
      secondaryStat: "negotiation",
      basePriceMilli: 4e4
    },
    "common-earrings-npc": {
      name: "Retainer's Plain Earrings",
      category: "accessory",
      rarity: "common",
      kind: "npc",
      slot: "earrings",
      mainStat: "negotiation",
      basePriceMilli: 5e3
    },
    "rare-earrings-player": {
      name: "Lord's Fine Earrings",
      category: "accessory",
      rarity: "rare",
      kind: "player",
      slot: "earrings",
      mainStat: "negotiation",
      secondaryStat: "management",
      regen: 2,
      basePriceMilli: 15e3
    },
    "epic-earrings-player": {
      name: "Lord's Masterwork Earrings",
      category: "accessory",
      rarity: "epic",
      kind: "player",
      slot: "earrings",
      mainStat: "negotiation",
      secondaryStat: "management",
      regen: 3,
      basePriceMilli: 4e4
    },
    "epic-earrings-npc": {
      name: "Retainer's Masterwork Earrings",
      category: "accessory",
      rarity: "epic",
      kind: "npc",
      slot: "earrings",
      mainStat: "negotiation",
      secondaryStat: "management",
      basePriceMilli: 4e4
    },
    "common-necklace-npc": {
      name: "Retainer's Plain Necklace",
      category: "accessory",
      rarity: "common",
      kind: "npc",
      slot: "necklace",
      mainStat: "management",
      basePriceMilli: 5e3
    },
    "rare-necklace-player": {
      name: "Lord's Fine Necklace",
      category: "accessory",
      rarity: "rare",
      kind: "player",
      slot: "necklace",
      mainStat: "management",
      secondaryStat: "medical",
      regen: 2,
      basePriceMilli: 15e3
    },
    "epic-necklace-player": {
      name: "Lord's Masterwork Necklace",
      category: "accessory",
      rarity: "epic",
      kind: "player",
      slot: "necklace",
      mainStat: "management",
      secondaryStat: "medical",
      regen: 3,
      basePriceMilli: 4e4
    },
    "common-ring-npc": {
      name: "Retainer's Plain Ring",
      category: "accessory",
      rarity: "common",
      kind: "npc",
      slot: "ring",
      mainStat: "medical",
      basePriceMilli: 5e3
    },
    "rare-ring-player": {
      name: "Lord's Fine Ring",
      category: "accessory",
      rarity: "rare",
      kind: "player",
      slot: "ring",
      mainStat: "medical",
      secondaryStat: "technical",
      regen: 2,
      basePriceMilli: 15e3
    },
    "epic-ring-player": {
      name: "Lord's Masterwork Ring",
      category: "accessory",
      rarity: "epic",
      kind: "player",
      slot: "ring",
      mainStat: "medical",
      secondaryStat: "technical",
      regen: 3,
      basePriceMilli: 4e4
    },
    "epic-ring-npc": {
      name: "Retainer's Masterwork Ring",
      category: "accessory",
      rarity: "epic",
      kind: "npc",
      slot: "ring",
      mainStat: "medical",
      secondaryStat: "technical",
      basePriceMilli: 4e4
    },
    "common-hand-npc": {
      name: "Retainer's Plain Hand",
      category: "accessory",
      rarity: "common",
      kind: "npc",
      slot: "hand",
      mainStat: "technical",
      basePriceMilli: 5e3
    },
    "rare-hand-player": {
      name: "Lord's Fine Hand",
      category: "accessory",
      rarity: "rare",
      kind: "player",
      slot: "hand",
      mainStat: "technical",
      secondaryStat: "combat",
      regen: 2,
      basePriceMilli: 15e3
    },
    "epic-hand-player": {
      name: "Lord's Masterwork Hand",
      category: "accessory",
      rarity: "epic",
      kind: "player",
      slot: "hand",
      mainStat: "technical",
      secondaryStat: "combat",
      regen: 3,
      basePriceMilli: 4e4
    },
    "common-top-npc": {
      name: "Retainer's Plain Top",
      category: "outfit",
      rarity: "common",
      kind: "npc",
      slot: "top",
      style: "casual",
      exposure: 0,
      comfort: 1,
      beauty: 2,
      basePriceMilli: 5e3
    },
    "rare-top-player": {
      name: "Lord's Fine Top",
      category: "outfit",
      rarity: "rare",
      kind: "player",
      slot: "top",
      mainStat: "combat",
      secondaryStat: "negotiation",
      regen: 2,
      basePriceMilli: 15e3
    },
    "epic-top-npc": {
      name: "Retainer's Masterwork Top",
      category: "outfit",
      rarity: "epic",
      kind: "npc",
      slot: "top",
      style: "casual",
      exposure: 1,
      comfort: 3,
      beauty: 10,
      basePriceMilli: 4e4
    },
    "common-bottom-npc": {
      name: "Retainer's Plain Bottom",
      category: "outfit",
      rarity: "common",
      kind: "npc",
      slot: "bottom",
      style: "casual",
      exposure: 0,
      comfort: 1,
      beauty: 2,
      basePriceMilli: 5e3
    },
    "rare-bottom-player": {
      name: "Lord's Fine Bottom",
      category: "outfit",
      rarity: "rare",
      kind: "player",
      slot: "bottom",
      mainStat: "negotiation",
      secondaryStat: "management",
      regen: 2,
      basePriceMilli: 15e3
    },
    "epic-bottom-player": {
      name: "Lord's Masterwork Bottom",
      category: "outfit",
      rarity: "epic",
      kind: "player",
      slot: "bottom",
      mainStat: "negotiation",
      secondaryStat: "management",
      regen: 3,
      basePriceMilli: 4e4
    },
    "epic-bottom-npc": {
      name: "Retainer's Masterwork Bottom",
      category: "outfit",
      rarity: "epic",
      kind: "npc",
      slot: "bottom",
      style: "casual",
      exposure: 1,
      comfort: 3,
      beauty: 10,
      basePriceMilli: 4e4
    },
    "common-shoes-npc": {
      name: "Retainer's Plain Shoes",
      category: "outfit",
      rarity: "common",
      kind: "npc",
      slot: "shoes",
      style: "casual",
      exposure: 0,
      comfort: 1,
      beauty: 2,
      basePriceMilli: 5e3
    },
    "rare-shoes-player": {
      name: "Lord's Fine Shoes",
      category: "outfit",
      rarity: "rare",
      kind: "player",
      slot: "shoes",
      mainStat: "management",
      secondaryStat: "medical",
      regen: 2,
      basePriceMilli: 15e3
    },
    "epic-shoes-player": {
      name: "Lord's Masterwork Shoes",
      category: "outfit",
      rarity: "epic",
      kind: "player",
      slot: "shoes",
      mainStat: "management",
      secondaryStat: "medical",
      regen: 3,
      basePriceMilli: 4e4
    },
    "epic-shoes-npc": {
      name: "Retainer's Masterwork Shoes",
      category: "outfit",
      rarity: "epic",
      kind: "npc",
      slot: "shoes",
      style: "casual",
      exposure: 0,
      comfort: 3,
      beauty: 10,
      basePriceMilli: 4e4
    },
    "common-set-npc": {
      name: "Retainer's Travelling Set",
      category: "outfit",
      rarity: "common",
      kind: "npc",
      slot: "set",
      mainStat: "management",
      style: "work",
      group: "field",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 15e3
    },
    "rare-set-player": {
      name: "Lord's Steward Set",
      category: "outfit",
      rarity: "rare",
      kind: "player",
      slot: "set",
      mainStat: "management",
      secondaryStat: "negotiation",
      regen: 2,
      basePriceMilli: 45e3
    },
    "epic-set-player": {
      name: "Lord's Noble Set",
      category: "outfit",
      rarity: "epic",
      kind: "player",
      slot: "set",
      mainStat: "management",
      secondaryStat: "negotiation",
      regen: 3,
      basePriceMilli: 12e4
    },
    "epic-set-npc": {
      name: "Retainer's Noble Set",
      category: "outfit",
      rarity: "epic",
      kind: "npc",
      slot: "set",
      mainStat: "management",
      secondaryStat: "negotiation",
      style: "work",
      group: "field",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 12e4
    },
    "common-labour-set": {
      name: "Plain Labour Set",
      category: "outfit",
      rarity: "common",
      kind: "npc",
      slot: "set",
      mainStat: "technical",
      style: "work",
      group: "labour",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 15e3
    },
    "rare-labour-set": {
      name: "Fine Labour Set",
      category: "outfit",
      rarity: "rare",
      kind: "npc",
      slot: "set",
      mainStat: "technical",
      secondaryStat: "management",
      style: "work",
      group: "labour",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 45e3
    },
    "epic-labour-set": {
      name: "Masterwork Labour Set",
      category: "outfit",
      rarity: "epic",
      kind: "npc",
      slot: "set",
      mainStat: "technical",
      secondaryStat: "management",
      style: "work",
      group: "labour",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 12e4
    },
    "common-craft-set": {
      name: "Plain Craft Set",
      category: "outfit",
      rarity: "common",
      kind: "npc",
      slot: "set",
      mainStat: "technical",
      style: "work",
      group: "craft",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 15e3
    },
    "rare-craft-set": {
      name: "Fine Craft Set",
      category: "outfit",
      rarity: "rare",
      kind: "npc",
      slot: "set",
      mainStat: "technical",
      secondaryStat: "negotiation",
      style: "work",
      group: "craft",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 45e3
    },
    "epic-craft-set": {
      name: "Masterwork Craft Set",
      category: "outfit",
      rarity: "epic",
      kind: "npc",
      slot: "set",
      mainStat: "technical",
      secondaryStat: "negotiation",
      style: "work",
      group: "craft",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 12e4
    },
    "common-trade-set": {
      name: "Plain Trade Set",
      category: "outfit",
      rarity: "common",
      kind: "npc",
      slot: "set",
      mainStat: "negotiation",
      style: "work",
      group: "trade",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 15e3
    },
    "rare-trade-set": {
      name: "Fine Trade Set",
      category: "outfit",
      rarity: "rare",
      kind: "npc",
      slot: "set",
      mainStat: "negotiation",
      secondaryStat: "management",
      style: "work",
      group: "trade",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 45e3
    },
    "epic-trade-set": {
      name: "Masterwork Trade Set",
      category: "outfit",
      rarity: "epic",
      kind: "npc",
      slot: "set",
      mainStat: "negotiation",
      secondaryStat: "management",
      style: "work",
      group: "trade",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 12e4
    },
    "common-guard-set": {
      name: "Plain Guard Set",
      category: "outfit",
      rarity: "common",
      kind: "npc",
      slot: "set",
      mainStat: "combat",
      style: "work",
      group: "guard",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 15e3
    },
    "rare-guard-set": {
      name: "Fine Guard Set",
      category: "outfit",
      rarity: "rare",
      kind: "npc",
      slot: "set",
      mainStat: "combat",
      secondaryStat: "technical",
      style: "work",
      group: "guard",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 45e3
    },
    "epic-guard-set": {
      name: "Masterwork Guard Set",
      category: "outfit",
      rarity: "epic",
      kind: "npc",
      slot: "set",
      mainStat: "combat",
      secondaryStat: "technical",
      style: "work",
      group: "guard",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 12e4
    },
    "common-care-set": {
      name: "Plain Care Set",
      category: "outfit",
      rarity: "common",
      kind: "npc",
      slot: "set",
      mainStat: "medical",
      style: "work",
      group: "care",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 15e3
    },
    "rare-care-set": {
      name: "Fine Care Set",
      category: "outfit",
      rarity: "rare",
      kind: "npc",
      slot: "set",
      mainStat: "medical",
      secondaryStat: "management",
      style: "work",
      group: "care",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 45e3
    },
    "epic-care-set": {
      name: "Masterwork Care Set",
      category: "outfit",
      rarity: "epic",
      kind: "npc",
      slot: "set",
      mainStat: "medical",
      secondaryStat: "management",
      style: "work",
      group: "care",
      exposure: 0,
      comfort: 0,
      beauty: 0,
      basePriceMilli: 12e4
    },
    "common-lewd-set": {
      name: "Plain Lewd Set",
      category: "outfit",
      rarity: "common",
      kind: "npc",
      slot: "set",
      style: "lewd",
      exposure: 3,
      comfort: 0,
      beauty: 2,
      basePriceMilli: 15e3
    },
    "rare-lewd-set": {
      name: "Fine Lewd Set",
      category: "outfit",
      rarity: "rare",
      kind: "npc",
      slot: "set",
      style: "lewd",
      exposure: 3,
      comfort: 0,
      beauty: 5,
      basePriceMilli: 45e3
    },
    "epic-lewd-set": {
      name: "Masterwork Lewd Set",
      category: "outfit",
      rarity: "epic",
      kind: "npc",
      slot: "set",
      style: "lewd",
      exposure: 3,
      comfort: 0,
      beauty: 10,
      basePriceMilli: 12e4
    },
    "ointment-1": {
      name: "Ointment I",
      category: "consumable",
      rarity: "common",
      basePriceMilli: 3e3
    },
    "ointment-2": {
      name: "Ointment II",
      category: "consumable",
      rarity: "rare",
      basePriceMilli: 8e3
    },
    "ointment-3": {
      name: "Ointment III",
      category: "consumable",
      rarity: "epic",
      basePriceMilli: 15e3
    },
    "fresh-perfume": {
      name: "Fresh Perfume",
      category: "consumable",
      rarity: "common",
      basePriceMilli: 5e3
    },
    "rose-perfume": {
      name: "Rose Perfume",
      category: "consumable",
      rarity: "rare",
      basePriceMilli: 8e3
    },
    "nipple-ring": {
      name: "Nipple Ring",
      category: "accessory",
      rarity: "common",
      kind: "npc",
      slot: "nipple",
      intimate: {
        type: "piercing",
        arousal: 1,
        max: 3
      },
      basePriceMilli: 5e3
    },
    "nipple-barbell": {
      name: "Nipple Barbell",
      category: "accessory",
      rarity: "rare",
      kind: "npc",
      slot: "nipple",
      intimate: {
        type: "piercing",
        arousal: 1,
        max: 4
      },
      basePriceMilli: 15e3
    },
    "gem-barbell": {
      name: "Gem Barbell",
      category: "accessory",
      rarity: "epic",
      kind: "npc",
      slot: "nipple",
      intimate: {
        type: "piercing",
        arousal: 1,
        max: 5
      },
      basePriceMilli: 4e4
    },
    "bullet-vibrator": {
      name: "Bullet Vibrator",
      category: "accessory",
      rarity: "common",
      kind: "npc",
      slot: "vagina",
      intimate: {
        type: "toy",
        arousal: 2
      },
      basePriceMilli: 5e3
    },
    dildo: {
      name: "Dildo",
      category: "accessory",
      rarity: "rare",
      kind: "npc",
      slot: "vagina",
      intimate: {
        type: "toy",
        arousal: 3
      },
      basePriceMilli: 15e3
    },
    buttplug: {
      name: "Buttplug",
      category: "accessory",
      rarity: "common",
      kind: "npc",
      slot: "anus",
      intimate: {
        type: "toy",
        arousal: 2
      },
      basePriceMilli: 5e3
    },
    "gem-buttplug": {
      name: "Gem Buttplug",
      category: "accessory",
      rarity: "epic",
      kind: "npc",
      slot: "anus",
      intimate: {
        type: "toy",
        arousal: 4
      },
      basePriceMilli: 4e4
    },
    "mouth-gag": {
      name: "Mouth Gag",
      category: "accessory",
      rarity: "common",
      kind: "npc",
      slot: "mouth",
      intimate: {
        type: "toy",
        arousal: 2
      },
      basePriceMilli: 5e3
    },
    "lace-bra": {
      name: "Lace Bra",
      category: "outfit",
      rarity: "common",
      kind: "npc",
      slot: "bra",
      intimate: {
        type: "underwear",
        arousal: 0
      },
      beauty: 2,
      basePriceMilli: 5e3
    },
    "satin-bra": {
      name: "Satin Bra",
      category: "outfit",
      rarity: "rare",
      kind: "npc",
      slot: "bra",
      intimate: {
        type: "underwear",
        arousal: 0
      },
      beauty: 4,
      basePriceMilli: 15e3
    },
    "silk-bra": {
      name: "Silk Bra",
      category: "outfit",
      rarity: "epic",
      kind: "npc",
      slot: "bra",
      intimate: {
        type: "underwear",
        arousal: 0
      },
      beauty: 6,
      basePriceMilli: 4e4
    },
    "lace-panties": {
      name: "Lace Panties",
      category: "outfit",
      rarity: "common",
      kind: "npc",
      slot: "panties",
      intimate: {
        type: "underwear",
        arousal: 0
      },
      beauty: 2,
      basePriceMilli: 5e3
    },
    "satin-panties": {
      name: "Satin Panties",
      category: "outfit",
      rarity: "rare",
      kind: "npc",
      slot: "panties",
      intimate: {
        type: "underwear",
        arousal: 0
      },
      beauty: 4,
      basePriceMilli: 15e3
    },
    "silk-panties": {
      name: "Silk Panties",
      category: "outfit",
      rarity: "epic",
      kind: "npc",
      slot: "panties",
      intimate: {
        type: "underwear",
        arousal: 0
      },
      beauty: 6,
      basePriceMilli: 4e4
    },
    "used-condom": {
      name: "Used Condom",
      category: "accessory",
      rarity: "common",
      kind: "npc",
      slot: "necklace",
      intimate: {
        type: "keepsake",
        arousal: 1
      },
      basePriceMilli: 0
    },
    "lust-potion": {
      name: "Lust Potion",
      category: "consumable",
      rarity: "rare",
      basePriceMilli: 8e3
    },
    "love-potion": {
      name: "Love Potion",
      category: "consumable",
      rarity: "rare",
      basePriceMilli: 15e3
    },
    "berserker-potion": {
      name: "Berserker Potion",
      category: "consumable",
      rarity: "rare",
      basePriceMilli: 8e3
    },
    "mindbreak-potion": {
      name: "Mindbreak Potion",
      category: "consumable",
      rarity: "epic",
      basePriceMilli: 4e4
    },
    condom: {
      name: "Condom",
      category: "consumable",
      rarity: "common",
      basePriceMilli: 3e3
    },
    "magic-condom": {
      name: "Magic Condom",
      category: "consumable",
      rarity: "rare",
      basePriceMilli: 8e3
    },
    "lust-book": {
      name: "Lust Book",
      category: "consumable",
      rarity: "rare",
      basePriceMilli: 15e3
    },
    "perverse-book": {
      name: "Perverse Book",
      category: "consumable",
      rarity: "rare",
      basePriceMilli: 15e3
    },
    "magic-book": {
      name: "Magic Book",
      category: "consumable",
      rarity: "epic",
      basePriceMilli: 3e4
    },
    "rose-quartz": {
      name: "Rose Quartz",
      category: "consumable",
      rarity: "rare",
      basePriceMilli: 15e3
    },
    "maiden-pearl": {
      name: "Maiden Pearl",
      category: "consumable",
      rarity: "rare",
      basePriceMilli: 15e3
    },
    steel: {
      name: "Steel",
      category: "material",
      rarity: "rare",
      basePriceMilli: 3e3,
      family: "metal"
    },
    water: {
      name: "Water",
      category: "material",
      rarity: "common",
      basePriceMilli: 1e3,
      family: "paper"
    },
    "purple-powder": {
      name: "Purple Powder",
      category: "material",
      rarity: "common",
      basePriceMilli: 1e3,
      family: "paper"
    },
    "black-powder": {
      name: "Black Powder",
      category: "material",
      rarity: "common",
      basePriceMilli: 1e3,
      family: "paper"
    },
    "purple-paint": {
      name: "Purple Paint",
      category: "material",
      rarity: "common",
      basePriceMilli: 1e3,
      family: "paper"
    },
    "black-paint": {
      name: "Black Paint",
      category: "material",
      rarity: "common",
      basePriceMilli: 1e3,
      family: "paper"
    },
    book: {
      name: "Book",
      category: "material",
      rarity: "common",
      basePriceMilli: 1e3,
      family: "paper"
    },
    "lychee-lipstick": {
      name: "Lychee Lipstick",
      category: "consumable",
      rarity: "common",
      basePriceMilli: 5e3
    },
    "cherry-lipstick": {
      name: "Cherry Lipstick",
      category: "consumable",
      rarity: "common",
      basePriceMilli: 5e3
    },
    "strawberry-lipstick": {
      name: "Strawberry Lipstick",
      category: "consumable",
      rarity: "common",
      basePriceMilli: 5e3
    },
    "peach-lipstick": {
      name: "Peach Lipstick",
      category: "consumable",
      rarity: "common",
      basePriceMilli: 5e3
    },
    "grape-lipstick": {
      name: "Grape Lipstick",
      category: "consumable",
      rarity: "rare",
      basePriceMilli: 15e3
    },
    "blackberry-lipstick": {
      name: "Blackberry Lipstick",
      category: "consumable",
      rarity: "rare",
      basePriceMilli: 15e3
    }
  },
  ITEM_TRIAL: {
    marker: "TRIAL",
    bonuses: {
      common: {
        main: 2,
        secondary: 0,
        regen: 1
      },
      rare: {
        main: 4,
        secondary: 1,
        regen: 2
      },
      epic: {
        main: 8,
        secondary: 2,
        regen: 3
      },
      legendary: {
        main: 12,
        secondary: 4,
        regen: 5
      }
    },
    setMultiplier: 3,
    marketCounts: {
      common: 4,
      rare: 2,
      epic: 2
    },
    marketPricesMilli: {
      common: 5e3,
      rare: 15e3,
      epic: 4e4
    },
    resaleBps: 3e3,
    potionPricesMilli: {
      "1": 3e3,
      "2": 8e3,
      "3": 15e3
    },
    potionHeal: {
      "1": 5,
      "2": 10,
      "3": 15
    },
    findOddsBps: {
      common: 2500,
      rare: 1e3,
      epic: 600
    },
    materialOddsBps: {
      common: 2e3,
      rare: 600,
      epic: 200,
      legendary: 50
    },
    stackCap: 999,
    inventoryCap: 50,
    consumableCap: 50,
    storageCap: 20,
    storageWeeks: 3,
    effects: {
      threshold: 50,
      outputStep: 5,
      outputPercent: 1,
      outputCapPercent: 10,
      securityStep: 10,
      securityCap: 5,
      authorityStep: 10,
      marketStep: 5,
      marketCapPercent: 10,
      fatalStep: 5,
      fatalCap: 10,
      woundStep: 10,
      woundFloor: 10,
      wardenSecurity: 3,
      crownAuthority: 3,
      ironhideWoundReduction: 5,
      ledgerOutputPercent: 5
    }
  }
};

// packages/core/src/data/recipes.json
var recipes_default = {
  recipes: {
    "refine-silver": {
      kind: "refine",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "iron",
          count: 2
        }
      ],
      output: "silver",
      feeMilli: 1e3
    },
    "refine-gold": {
      kind: "refine",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "silver",
          count: 2
        }
      ],
      output: "gold",
      feeMilli: 3e3
    },
    "refine-nitrate": {
      kind: "refine",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "glass",
          count: 2
        }
      ],
      output: "nitrate",
      feeMilli: 1e3
    },
    "refine-amethyst": {
      kind: "refine",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "nitrate",
          count: 2
        }
      ],
      output: "amethyst",
      feeMilli: 3e3
    },
    "refine-wool": {
      kind: "refine",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "linen",
          count: 2
        }
      ],
      output: "wool",
      feeMilli: 1e3
    },
    "refine-silk": {
      kind: "refine",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "wool",
          count: 2
        }
      ],
      output: "silk",
      feeMilli: 3e3
    },
    "refine-red-leaf": {
      kind: "refine",
      workshops: [
        "hospital",
        "drug-store"
      ],
      inputs: [
        {
          defId: "green-leaf",
          count: 2
        }
      ],
      output: "red-leaf",
      feeMilli: 1e3
    },
    "refine-purple-leaf": {
      kind: "refine",
      workshops: [
        "hospital",
        "drug-store"
      ],
      inputs: [
        {
          defId: "red-leaf",
          count: 2
        }
      ],
      output: "purple-leaf",
      feeMilli: 3e3
    },
    "upgrade-rare-weapon-player": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-weapon",
          count: 1
        },
        {
          defId: "silver",
          count: 1
        }
      ],
      output: "rare-weapon-player",
      feeMilli: 3e3
    },
    "upgrade-rare-weapon": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-weapon-npc",
          count: 1
        },
        {
          defId: "silver",
          count: 1
        }
      ],
      output: "rare-weapon",
      feeMilli: 3e3
    },
    "upgrade-epic-weapon": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-weapon-player",
          count: 1
        },
        {
          defId: "gold",
          count: 1
        }
      ],
      output: "epic-weapon",
      feeMilli: 8e3
    },
    "upgrade-epic-weapon-npc": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-weapon",
          count: 1
        },
        {
          defId: "gold",
          count: 1
        }
      ],
      output: "epic-weapon-npc",
      feeMilli: 8e3
    },
    "upgrade-rare-earrings-player": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-earrings",
          count: 1
        },
        {
          defId: "nitrate",
          count: 1
        }
      ],
      output: "rare-earrings-player",
      feeMilli: 3e3
    },
    "upgrade-rare-earrings": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-earrings-npc",
          count: 1
        },
        {
          defId: "nitrate",
          count: 1
        }
      ],
      output: "rare-earrings",
      feeMilli: 3e3
    },
    "upgrade-epic-earrings-player": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-earrings-player",
          count: 1
        },
        {
          defId: "amethyst",
          count: 1
        }
      ],
      output: "epic-earrings-player",
      feeMilli: 8e3
    },
    "upgrade-epic-earrings-npc": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-earrings",
          count: 1
        },
        {
          defId: "amethyst",
          count: 1
        }
      ],
      output: "epic-earrings-npc",
      feeMilli: 8e3
    },
    "upgrade-rare-necklace-player": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-necklace",
          count: 1
        },
        {
          defId: "nitrate",
          count: 1
        }
      ],
      output: "rare-necklace-player",
      feeMilli: 3e3
    },
    "upgrade-rare-necklace": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-necklace-npc",
          count: 1
        },
        {
          defId: "nitrate",
          count: 1
        }
      ],
      output: "rare-necklace",
      feeMilli: 3e3
    },
    "upgrade-epic-necklace-player": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-necklace-player",
          count: 1
        },
        {
          defId: "amethyst",
          count: 1
        }
      ],
      output: "epic-necklace-player",
      feeMilli: 8e3
    },
    "upgrade-epic-necklace": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-necklace",
          count: 1
        },
        {
          defId: "amethyst",
          count: 1
        }
      ],
      output: "epic-necklace",
      feeMilli: 8e3
    },
    "upgrade-rare-ring-player": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-ring",
          count: 1
        },
        {
          defId: "nitrate",
          count: 1
        }
      ],
      output: "rare-ring-player",
      feeMilli: 3e3
    },
    "upgrade-rare-ring": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-ring-npc",
          count: 1
        },
        {
          defId: "nitrate",
          count: 1
        }
      ],
      output: "rare-ring",
      feeMilli: 3e3
    },
    "upgrade-epic-ring-player": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-ring-player",
          count: 1
        },
        {
          defId: "amethyst",
          count: 1
        }
      ],
      output: "epic-ring-player",
      feeMilli: 8e3
    },
    "upgrade-epic-ring-npc": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-ring",
          count: 1
        },
        {
          defId: "amethyst",
          count: 1
        }
      ],
      output: "epic-ring-npc",
      feeMilli: 8e3
    },
    "upgrade-rare-hand-player": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-hand",
          count: 1
        },
        {
          defId: "silver",
          count: 1
        }
      ],
      output: "rare-hand-player",
      feeMilli: 3e3
    },
    "upgrade-rare-hand": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-hand-npc",
          count: 1
        },
        {
          defId: "silver",
          count: 1
        }
      ],
      output: "rare-hand",
      feeMilli: 3e3
    },
    "upgrade-epic-hand-player": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-hand-player",
          count: 1
        },
        {
          defId: "gold",
          count: 1
        }
      ],
      output: "epic-hand-player",
      feeMilli: 8e3
    },
    "upgrade-epic-hand": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-hand",
          count: 1
        },
        {
          defId: "gold",
          count: 1
        }
      ],
      output: "epic-hand",
      feeMilli: 8e3
    },
    "upgrade-rare-top-player": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-top",
          count: 1
        },
        {
          defId: "wool",
          count: 1
        }
      ],
      output: "rare-top-player",
      feeMilli: 3e3
    },
    "upgrade-rare-top": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-top-npc",
          count: 1
        },
        {
          defId: "wool",
          count: 1
        }
      ],
      output: "rare-top",
      feeMilli: 3e3
    },
    "upgrade-epic-top": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-top-player",
          count: 1
        },
        {
          defId: "silk",
          count: 1
        }
      ],
      output: "epic-top",
      feeMilli: 8e3
    },
    "upgrade-epic-top-npc": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-top",
          count: 1
        },
        {
          defId: "silk",
          count: 1
        }
      ],
      output: "epic-top-npc",
      feeMilli: 8e3
    },
    "upgrade-rare-bottom-player": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-bottom",
          count: 1
        },
        {
          defId: "wool",
          count: 1
        }
      ],
      output: "rare-bottom-player",
      feeMilli: 3e3
    },
    "upgrade-rare-bottom": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-bottom-npc",
          count: 1
        },
        {
          defId: "wool",
          count: 1
        }
      ],
      output: "rare-bottom",
      feeMilli: 3e3
    },
    "upgrade-epic-bottom-player": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-bottom-player",
          count: 1
        },
        {
          defId: "silk",
          count: 1
        }
      ],
      output: "epic-bottom-player",
      feeMilli: 8e3
    },
    "upgrade-epic-bottom-npc": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-bottom",
          count: 1
        },
        {
          defId: "silk",
          count: 1
        }
      ],
      output: "epic-bottom-npc",
      feeMilli: 8e3
    },
    "upgrade-rare-shoes-player": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-shoes",
          count: 1
        },
        {
          defId: "wool",
          count: 1
        }
      ],
      output: "rare-shoes-player",
      feeMilli: 3e3
    },
    "upgrade-rare-shoes": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-shoes-npc",
          count: 1
        },
        {
          defId: "wool",
          count: 1
        }
      ],
      output: "rare-shoes",
      feeMilli: 3e3
    },
    "upgrade-epic-shoes-player": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-shoes-player",
          count: 1
        },
        {
          defId: "silk",
          count: 1
        }
      ],
      output: "epic-shoes-player",
      feeMilli: 8e3
    },
    "upgrade-epic-shoes-npc": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-shoes",
          count: 1
        },
        {
          defId: "silk",
          count: 1
        }
      ],
      output: "epic-shoes-npc",
      feeMilli: 8e3
    },
    "upgrade-rare-set-player": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-set",
          count: 1
        },
        {
          defId: "wool",
          count: 1
        }
      ],
      output: "rare-set-player",
      feeMilli: 3e3
    },
    "upgrade-rare-set": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-set-npc",
          count: 1
        },
        {
          defId: "wool",
          count: 1
        }
      ],
      output: "rare-set",
      feeMilli: 3e3
    },
    "upgrade-epic-set-player": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-set-player",
          count: 1
        },
        {
          defId: "silk",
          count: 1
        }
      ],
      output: "epic-set-player",
      feeMilli: 8e3
    },
    "upgrade-epic-set-npc": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-set",
          count: 1
        },
        {
          defId: "silk",
          count: 1
        }
      ],
      output: "epic-set-npc",
      feeMilli: 8e3
    },
    "upgrade-heal-potion-2": {
      kind: "upgrade",
      workshops: [
        "hospital",
        "drug-store"
      ],
      inputs: [
        {
          defId: "heal-potion-1",
          count: 1
        },
        {
          defId: "red-leaf",
          count: 1
        }
      ],
      output: "heal-potion-2",
      feeMilli: 2e3
    },
    "upgrade-heal-potion-3": {
      kind: "upgrade",
      workshops: [
        "hospital",
        "drug-store"
      ],
      inputs: [
        {
          defId: "heal-potion-2",
          count: 1
        },
        {
          defId: "purple-leaf",
          count: 1
        }
      ],
      output: "heal-potion-3",
      feeMilli: 4e3
    },
    "brew-heal-potion-1": {
      kind: "fixed",
      workshops: [
        "hospital",
        "drug-store"
      ],
      inputs: [
        {
          defId: "green-leaf",
          count: 2
        }
      ],
      output: "heal-potion-1",
      feeMilli: 1e3
    },
    "upgrade-rare-labour-set": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-labour-set",
          count: 1
        },
        {
          defId: "wool",
          count: 1
        }
      ],
      output: "rare-labour-set",
      feeMilli: 3e3
    },
    "upgrade-epic-labour-set": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-labour-set",
          count: 1
        },
        {
          defId: "silk",
          count: 1
        }
      ],
      output: "epic-labour-set",
      feeMilli: 8e3
    },
    "upgrade-rare-craft-set": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-craft-set",
          count: 1
        },
        {
          defId: "wool",
          count: 1
        }
      ],
      output: "rare-craft-set",
      feeMilli: 3e3
    },
    "upgrade-epic-craft-set": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-craft-set",
          count: 1
        },
        {
          defId: "silk",
          count: 1
        }
      ],
      output: "epic-craft-set",
      feeMilli: 8e3
    },
    "upgrade-rare-trade-set": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-trade-set",
          count: 1
        },
        {
          defId: "wool",
          count: 1
        }
      ],
      output: "rare-trade-set",
      feeMilli: 3e3
    },
    "upgrade-epic-trade-set": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-trade-set",
          count: 1
        },
        {
          defId: "silk",
          count: 1
        }
      ],
      output: "epic-trade-set",
      feeMilli: 8e3
    },
    "upgrade-rare-guard-set": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-guard-set",
          count: 1
        },
        {
          defId: "wool",
          count: 1
        }
      ],
      output: "rare-guard-set",
      feeMilli: 3e3
    },
    "upgrade-epic-guard-set": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-guard-set",
          count: 1
        },
        {
          defId: "silk",
          count: 1
        }
      ],
      output: "epic-guard-set",
      feeMilli: 8e3
    },
    "upgrade-rare-care-set": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-care-set",
          count: 1
        },
        {
          defId: "wool",
          count: 1
        }
      ],
      output: "rare-care-set",
      feeMilli: 3e3
    },
    "upgrade-epic-care-set": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-care-set",
          count: 1
        },
        {
          defId: "silk",
          count: 1
        }
      ],
      output: "epic-care-set",
      feeMilli: 8e3
    },
    "upgrade-rare-lewd-set": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "common-lewd-set",
          count: 1
        },
        {
          defId: "wool",
          count: 1
        }
      ],
      output: "rare-lewd-set",
      feeMilli: 3e3
    },
    "upgrade-epic-lewd-set": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rare-lewd-set",
          count: 1
        },
        {
          defId: "silk",
          count: 1
        }
      ],
      output: "epic-lewd-set",
      feeMilli: 8e3
    },
    "upgrade-ointment-2": {
      kind: "upgrade",
      workshops: [
        "hospital",
        "drug-store"
      ],
      inputs: [
        {
          defId: "ointment-1",
          count: 1
        },
        {
          defId: "red-leaf",
          count: 1
        }
      ],
      output: "ointment-2",
      feeMilli: 2e3
    },
    "upgrade-ointment-3": {
      kind: "upgrade",
      workshops: [
        "hospital",
        "drug-store"
      ],
      inputs: [
        {
          defId: "ointment-2",
          count: 1
        },
        {
          defId: "purple-leaf",
          count: 1
        }
      ],
      output: "ointment-3",
      feeMilli: 4e3
    },
    "brew-ointment-1": {
      kind: "fixed",
      workshops: [
        "hospital",
        "drug-store"
      ],
      inputs: [
        {
          defId: "green-leaf",
          count: 2
        }
      ],
      output: "ointment-1",
      feeMilli: 1e3
    },
    "make-condom": {
      kind: "fixed",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rubber",
          count: 2
        }
      ],
      output: "condom",
      feeMilli: 1e3
    },
    "make-purple-paint": {
      kind: "fixed",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "water",
          count: 1
        },
        {
          defId: "purple-powder",
          count: 1
        }
      ],
      output: "purple-paint",
      feeMilli: 1e3
    },
    "make-magic-condom": {
      kind: "fixed",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "purple-paint",
          count: 1
        },
        {
          defId: "condom",
          count: 1
        }
      ],
      output: "magic-condom",
      feeMilli: 3e3
    },
    "make-dildo": {
      kind: "fixed",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "steel",
          count: 1
        },
        {
          defId: "rubber",
          count: 1
        }
      ],
      output: "dildo",
      feeMilli: 3e3
    },
    "make-black-paint": {
      kind: "fixed",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "water",
          count: 1
        },
        {
          defId: "black-powder",
          count: 1
        }
      ],
      output: "black-paint",
      feeMilli: 1e3
    },
    "make-buttplug": {
      kind: "fixed",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "black-paint",
          count: 1
        },
        {
          defId: "rubber",
          count: 1
        }
      ],
      output: "buttplug",
      feeMilli: 1e3
    },
    "make-gem-buttplug": {
      kind: "fixed",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "buttplug",
          count: 1
        },
        {
          defId: "amethyst",
          count: 1
        }
      ],
      output: "gem-buttplug",
      feeMilli: 1e4
    },
    "make-book": {
      kind: "fixed",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "paper",
          count: 2
        }
      ],
      output: "book",
      feeMilli: 1e3
    },
    "make-magic-book": {
      kind: "fixed",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "book",
          count: 1
        },
        {
          defId: "amethyst",
          count: 1
        }
      ],
      output: "magic-book",
      feeMilli: 8e3
    },
    "make-lust-book": {
      kind: "fixed",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "book",
          count: 1
        },
        {
          defId: "dildo",
          count: 1
        }
      ],
      output: "lust-book",
      feeMilli: 3e3
    },
    "make-perverse-book": {
      kind: "fixed",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "book",
          count: 1
        },
        {
          defId: "buttplug",
          count: 1
        }
      ],
      output: "perverse-book",
      feeMilli: 3e3
    },
    "make-nipple-ring": {
      kind: "fixed",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "iron",
          count: 2
        }
      ],
      output: "nipple-ring",
      feeMilli: 1e3
    },
    "upgrade-nipple-barbell": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "nipple-ring",
          count: 1
        },
        {
          defId: "silver",
          count: 1
        }
      ],
      output: "nipple-barbell",
      feeMilli: 3e3
    },
    "upgrade-gem-barbell": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "nipple-barbell",
          count: 1
        },
        {
          defId: "gold",
          count: 1
        }
      ],
      output: "gem-barbell",
      feeMilli: 8e3
    },
    "make-mouth-gag": {
      kind: "fixed",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rubber",
          count: 1
        },
        {
          defId: "linen",
          count: 1
        }
      ],
      output: "mouth-gag",
      feeMilli: 1e3
    },
    "make-bullet-vibrator": {
      kind: "fixed",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "rubber",
          count: 1
        },
        {
          defId: "iron",
          count: 1
        }
      ],
      output: "bullet-vibrator",
      feeMilli: 1e3
    },
    "make-lace-bra": {
      kind: "fixed",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "linen",
          count: 2
        }
      ],
      output: "lace-bra",
      feeMilli: 1e3
    },
    "upgrade-satin-bra": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "lace-bra",
          count: 1
        },
        {
          defId: "wool",
          count: 1
        }
      ],
      output: "satin-bra",
      feeMilli: 3e3
    },
    "upgrade-silk-bra": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "satin-bra",
          count: 1
        },
        {
          defId: "silk",
          count: 1
        }
      ],
      output: "silk-bra",
      feeMilli: 8e3
    },
    "make-lace-panties": {
      kind: "fixed",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "linen",
          count: 2
        }
      ],
      output: "lace-panties",
      feeMilli: 1e3
    },
    "upgrade-satin-panties": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "lace-panties",
          count: 1
        },
        {
          defId: "wool",
          count: 1
        }
      ],
      output: "satin-panties",
      feeMilli: 3e3
    },
    "upgrade-silk-panties": {
      kind: "upgrade",
      workshops: [
        "smithy"
      ],
      inputs: [
        {
          defId: "satin-panties",
          count: 1
        },
        {
          defId: "silk",
          count: 1
        }
      ],
      output: "silk-panties",
      feeMilli: 8e3
    },
    "make-lust-potion": {
      kind: "fixed",
      workshops: [
        "hospital",
        "drug-store"
      ],
      inputs: [
        {
          defId: "red-leaf",
          count: 2
        }
      ],
      output: "lust-potion",
      feeMilli: 2e3
    },
    "make-love-potion": {
      kind: "fixed",
      workshops: [
        "hospital",
        "drug-store"
      ],
      inputs: [
        {
          defId: "red-leaf",
          count: 1
        },
        {
          defId: "purple-leaf",
          count: 1
        }
      ],
      output: "love-potion",
      feeMilli: 2e3
    },
    "make-berserker-potion": {
      kind: "fixed",
      workshops: [
        "hospital",
        "drug-store"
      ],
      inputs: [
        {
          defId: "red-leaf",
          count: 1
        },
        {
          defId: "green-leaf",
          count: 2
        }
      ],
      output: "berserker-potion",
      feeMilli: 2e3
    },
    "make-mindbreak-potion": {
      kind: "fixed",
      workshops: [
        "hospital",
        "drug-store"
      ],
      inputs: [
        {
          defId: "purple-leaf",
          count: 2
        }
      ],
      output: "mindbreak-potion",
      feeMilli: 8e3
    }
  },
  CRAFT_TRIAL: {
    marker: "TRIAL",
    queueCap: 6,
    skillSteps: [
      60,
      80
    ],
    drugStoreBase: 1,
    slotFamily: {
      weapon: "metal",
      earrings: "mineral",
      necklace: "mineral",
      ring: "mineral",
      hand: "metal",
      top: "cloth",
      bottom: "cloth",
      shoes: "cloth",
      set: "cloth",
      nipple: "metal",
      vagina: "paper",
      anus: "paper",
      mouth: "paper",
      bra: "cloth",
      panties: "cloth"
    },
    fees: {
      refine: {
        rare: 1e3,
        epic: 3e3
      },
      upgrade: {
        rare: 3e3,
        epic: 8e3
      },
      potion: {
        "1": 1e3,
        "2": 2e3,
        "3": 4e3
      },
      fixed: {
        condom: 1e3,
        "purple-paint": 1e3,
        "magic-condom": 3e3,
        dildo: 3e3,
        "black-paint": 1e3,
        buttplug: 1e3,
        "gem-buttplug": 1e4,
        book: 1e3,
        "magic-book": 8e3,
        "lust-book": 3e3,
        "perverse-book": 3e3,
        "nipple-ring": 1e3,
        "mouth-gag": 1e3,
        "bullet-vibrator": 1e3,
        "lace-bra": 1e3,
        "lace-panties": 1e3,
        "lust-potion": 2e3,
        "love-potion": 2e3,
        "berserker-potion": 2e3,
        "mindbreak-potion": 8e3
      }
    },
    brews: [
      "lust-potion",
      "love-potion",
      "berserker-potion",
      "mindbreak-potion"
    ]
  }
};

// packages/core/src/trial/recipes.ts
var data = shipped(recipes_default);
var RECIPES = deepFreeze(data.recipes);
var CRAFT_TRIAL = deepFreeze(data.CRAFT_TRIAL);

// packages/core/src/trial/items.ts
var catalog2 = shipped(items_default);
var ITEM_CATALOG = deepFreeze(catalog2.definitions);
var ITEM_TRIAL = deepFreeze(catalog2.ITEM_TRIAL);
var ITEM_GOAL_IDS = Object.freeze(["calm", "authority", "week52", "research"]);
var ITEM_STREAM_SALT = Object.freeze({ market: 1230261553, find: 1230259761, material: 1230261554, legendary: 1230261297, steel: 1230263089, drug: 1230259249 });
function itemRandom(seed, week, stream) {
  return createSeededRandom(mixSeed(mixSeed(seed, week), ITEM_STREAM_SALT[stream]));
}
function drawItemMarket(seed, week) {
  const rng = itemRandom(seed, week, "market");
  const market = [];
  for (const rarity of ["common", "rare", "epic"]) {
    const pool = Object.keys(ITEM_CATALOG).filter((id4) => isMarketItem(ITEM_CATALOG[id4]) && ITEM_CATALOG[id4].rarity === rarity);
    for (let i = 0; i < ITEM_TRIAL.marketCounts[rarity]; i++) market.push({ defId: pool[Math.floor(rng() * pool.length)], priceMilli: ITEM_TRIAL.marketPricesMilli[rarity] });
  }
  return market;
}
var SHELF_RARITIES = ["common", "rare", "epic"];
var DRUG_SHELF_POOL = Object.fromEntries(SHELF_RARITIES.map((rarity) => [rarity, Object.keys(ITEM_CATALOG).filter((id4) => ITEM_CATALOG[id4].rarity === rarity && (Object.hasOwn(NPC_CONDITION.stones, id4) || !!ITEM_CATALOG[id4].intimate && ITEM_CATALOG[id4].intimate.type !== "keepsake"))]));
function drawDrugShelf(seed, week) {
  const rng = itemRandom(seed, week, "drug");
  return SHELF_RARITIES.flatMap((rarity) => Array.from({ length: NPC_CONDITION.drugStore.shelf[rarity] }, () => {
    const pool = DRUG_SHELF_POOL[rarity], defId = pool[Math.floor(rng() * pool.length)];
    return { defId, priceMilli: ITEM_CATALOG[defId].basePriceMilli };
  }));
}
function createItemsState(seed) {
  return {
    nextItemId: 1,
    inventory: [],
    consumables: [],
    materials: {},
    storage: [],
    equipped: {},
    market: drawItemMarket(seed, 1),
    goals: { calm: false, authority: false, week52: false, research: false, rebellionSeen: false, authorityStreak: 0 },
    drugShelf: drawDrugShelf(seed, 1)
  };
}
var isWearable = (d) => ["equipment", "accessory", "outfit"].includes(d.category);
var isMarketItem = (d) => isWearable(d) && !d.intimate;
var NPC_ONLY_SLOTS = Object.freeze(["nipple", "vagina", "anus", "mouth", "bra", "panties"]);
var OPEN_SLOTS = /* @__PURE__ */ new Set(["weapon", "earrings", "necklace", "ring", "hand", "top", "bottom", "shoes", "set", ...NPC_ONLY_SLOTS]);
var isOpenItemSlot = (slot) => OPEN_SLOTS.has(slot);
var count7 = (v) => Number.isSafeInteger(v) && v >= 0;
var plain = (v) => !!v && typeof v === "object" && hasWeeklyKeys(v, Object.keys(v));
var orderedKeys = (v, keys2) => hasWeeklyKeys(v, keys2, true);
var INSTANCE_KEYS = ["id", "defId"];
function isItemsState(raw, characterIds) {
  try {
    const keys2 = ["nextItemId", "inventory", "consumables", "materials", "storage", "equipped", "market", "goals", "drugShelf"];
    if (plain(raw) && Object.hasOwn(raw, "workshops")) keys2.push("workshops");
    if (!orderedKeys(raw, keys2) || !count7(raw.nextItemId) || raw.nextItemId < 1) return false;
    const nextItemId = raw.nextItemId, ids2 = /* @__PURE__ */ new Set();
    const instance = (v, category) => {
      if (!orderedKeys(v, INSTANCE_KEYS) || !count7(v.id) || v.id < 1 || v.id >= nextItemId || ids2.has(v.id) || typeof v.defId !== "string" || !Object.hasOwn(ITEM_CATALOG, v.defId)) return false;
      const d = ITEM_CATALOG[v.defId];
      if (!isWearable(d) && d.category !== "consumable") return false;
      if (category === "wearable" && !isWearable(d) || category === "consumable" && d.category !== "consumable") return false;
      ids2.add(v.id);
      return true;
    };
    const inventory = readDenseArray(raw.inventory), consumables = readDenseArray(raw.consumables), storage = readDenseArray(raw.storage), market = readDenseArray(raw.market), drugShelf = readDenseArray(raw.drugShelf);
    if (!inventory || !consumables || !storage || !market || !drugShelf || drugShelf.length > Object.values(NPC_CONDITION.drugStore.shelf).reduce((a2, b2) => a2 + b2, 0) || inventory.length > ITEM_TRIAL.inventoryCap || consumables.length > ITEM_TRIAL.consumableCap || storage.length > ITEM_TRIAL.storageCap || market.length > Object.values(ITEM_TRIAL.marketCounts).reduce((a2, b2) => a2 + b2, 0)) return false;
    for (const [list3, category] of [[inventory, "wearable"], [consumables, "consumable"]]) {
      let previousId = 0;
      for (const item of list3) {
        if (!instance(item, category) || item.id <= previousId) return false;
        previousId = item.id;
      }
    }
    let previousStorageId = 0;
    for (const entry of storage) {
      if (!orderedKeys(entry, ["item", "expiresWeek"]) || !count7(entry.expiresWeek) || entry.expiresWeek < 1 || !instance(entry.item, "any") || entry.item.id <= previousStorageId) return false;
      previousStorageId = entry.item.id;
    }
    if (!plain(raw.materials) || !Object.entries(raw.materials).every(([id4, n]) => Object.hasOwn(ITEM_CATALOG, id4) && ITEM_CATALOG[id4].category === "material" && count7(n) && n >= 1 && n <= ITEM_TRIAL.stackCap)) return false;
    if (!plain(raw.equipped)) return false;
    const known5 = new Set(characterIds);
    const ownerFirstIds = [];
    for (const [characterId, worn] of Object.entries(raw.equipped)) {
      if (!known5.has(characterId) || !plain(worn) || !Object.keys(worn).length) return false;
      if (Object.hasOwn(worn, "set") && ["top", "bottom", "shoes"].some((s2) => Object.hasOwn(worn, s2))) return false;
      let previousWornId = 0;
      for (const [slot, item] of Object.entries(worn)) {
        if (!isOpenItemSlot(slot) || !instance(item, "wearable") || item.id <= previousWornId) return false;
        if (previousWornId === 0) ownerFirstIds.push([characterId, item.id]);
        previousWornId = item.id;
        const d = ITEM_CATALOG[item.defId];
        if (d.slot !== slot || d.kind !== (characterId === "player" ? "player" : "npc")) return false;
      }
    }
    const ownerKeys = Object.keys(Object.fromEntries(ownerFirstIds.sort((a2, b2) => a2[1] - b2[1])));
    if (!Object.keys(raw.equipped).every((key, i) => key === ownerKeys[i])) return false;
    if (!market.every((v) => hasWeeklyKeys(v, ["defId", "priceMilli"]) && typeof v.defId === "string" && Object.hasOwn(ITEM_CATALOG, v.defId) && isMarketItem(ITEM_CATALOG[v.defId]) && ITEM_CATALOG[v.defId].rarity !== "legendary" && count7(v.priceMilli))) return false;
    const tiers = drugShelf.map((v) => hasWeeklyKeys(v, ["defId", "priceMilli"]) ? SHELF_RARITIES.findIndex((rarity) => DRUG_SHELF_POOL[rarity].includes(v.defId)) : -1);
    if (!tiers.every((tier2, i) => tier2 >= (tiers[i - 1] ?? 0) && drugShelf[i].priceMilli === ITEM_CATALOG[drugShelf[i].defId].basePriceMilli) || SHELF_RARITIES.some((rarity, tier2) => tiers.filter((t) => t === tier2).length > NPC_CONDITION.drugStore.shelf[rarity])) return false;
    if (!plain(raw.goals)) return false;
    const goals = raw.goals, goalKeys = [...ITEM_GOAL_IDS, "rebellionSeen", "authorityStreak"];
    if (!hasWeeklyKeys(goals, Object.hasOwn(goals, "pending") ? [...goalKeys, "pending"] : goalKeys) || !count7(goals.authorityStreak) || [...ITEM_GOAL_IDS, "rebellionSeen"].some((k) => typeof goals[k] !== "boolean")) return false;
    if (Object.hasOwn(goals, "pending")) {
      const pending = readDenseArray(goals.pending);
      if (!pending?.length) return false;
      let previous = -1;
      for (const goal of pending) {
        const index = ITEM_GOAL_IDS.indexOf(goal);
        if (index <= previous || goals[goal] !== true) return false;
        previous = index;
      }
    }
    if (Object.hasOwn(raw, "workshops")) {
      if (!plain(raw.workshops) || !Object.keys(raw.workshops).length) return false;
      let previousTile = "";
      for (const [tileId, workshop] of Object.entries(raw.workshops)) {
        if (tileId.trim() !== tileId || tileId <= previousTile || !orderedKeys(workshop, ["orders", "ready"])) return false;
        previousTile = tileId;
        const orders = readDenseArray(workshop.orders), ready = readDenseArray(workshop.ready);
        if (!orders || !ready || orders.length > CRAFT_TRIAL.queueCap || !orders.length && !ready.length) return false;
        for (const order of orders) {
          if (!orderedKeys(order, ["recipeId", "items", "materials", "feeMilli"]) || typeof order.recipeId !== "string" || !Object.hasOwn(RECIPES, order.recipeId)) return false;
          const recipe = RECIPES[order.recipeId], held = readDenseArray(order.items);
          if (order.feeMilli !== recipe.feeMilli || !held) return false;
          const materials = Object.fromEntries(Object.keys(ITEM_CATALOG).flatMap((id4) => recipe.inputs.filter((i) => i.defId === id4 && ITEM_CATALOG[id4].category === "material").map((i) => [id4, i.count])));
          if (!orderedKeys(order.materials, Object.keys(materials))) return false;
          for (const [id4, n] of Object.entries(materials)) if (order.materials[id4] !== n) return false;
          const inputs = recipe.inputs.filter((i) => ITEM_CATALOG[i.defId].category !== "material");
          if (held.length !== inputs.reduce((n, i) => n + i.count, 0)) return false;
          let previousHeldId = 0;
          for (const item of held) {
            if (!instance(item, "any") || item.id <= previousHeldId) return false;
            previousHeldId = item.id;
          }
          if (inputs.some((input) => held.filter((item) => item.defId === input.defId).length !== input.count)) return false;
        }
        for (const output of ready) {
          if (orderedKeys(output, ["item"])) {
            if (!instance(output.item, "any")) return false;
          } else if (!orderedKeys(output, ["material", "count"]) || typeof output.material !== "string" || !Object.hasOwn(ITEM_CATALOG, output.material) || ITEM_CATALOG[output.material].category !== "material" || !count7(output.count) || output.count < 1 || output.count > ITEM_TRIAL.stackCap) return false;
        }
      }
    }
    return true;
  } catch {
    return false;
  }
}

// packages/core/src/data/npc-acquisition.json
var npc_acquisition_default = {
  AUCTION_TRIAL: {
    marker: "TRIAL",
    rivalCount: [
      2,
      4
    ],
    ceilingBps: [
      8e3,
      13e3
    ],
    steadyBps: 9500,
    keenBps: 11500,
    openingBps: 7e3,
    openingStepMilli: 5e3,
    playerRaisesMilli: [
      5e3,
      25e3
    ],
    rivalStepMilli: 5e3
  },
  CARD_TRIAL: {
    marker: "TRIAL",
    topSkillCount: 2
  },
  rivalNames: [
    "Maevreth Dunfen",
    "Edris Thornwold",
    "Caelvessa Grenmoor",
    "Neralde Siltmere",
    "Ivrayne Copperfen",
    "Thesara Reedmark"
  ]
};

// packages/core/src/world/npc-price.ts
var { price } = NPC_GENERATOR_CATALOG;
var BASIS_POINTS = 1e4;
function npcValueMilli(npc, source, lot) {
  const baseMilli = price.baseMilli[source === "city" ? "guild" : lot ? "lot" : source];
  const skills = Object.values(npc.character.skills).reduce((total, value) => total + value, 0);
  const levels = Object.values(npc.life.sexExp).reduce((total, value) => total + price.levelValue[value.level], 0);
  const factorBps = BASIS_POINTS + skills * price.skillPointBps + npc.life.beauty * price.beautyPointBps + levels * price.sexExpLevelBps;
  const valueMilli = baseMilli * factorBps * price.conditionFactor / BASIS_POINTS;
  return Math.round(valueMilli / SOCIAL_RESOURCE_SCALE) * SOCIAL_RESOURCE_SCALE;
}

// packages/core/src/trial/acquisition.ts
var ACQUISITION_SOURCES = ["guild", "auction-house", "slave-market"];
var catalog3 = deepFreeze(shipped(npc_acquisition_default));
var { AUCTION_TRIAL, CARD_TRIAL } = catalog3;
var BPS = 1e4;
var possibleRecruits = ACQUISITION_SOURCES.length * P7B_TRIAL.stockSize + ACQUISITION_SOURCES.filter(isAuctionSource).length;
var departureCap = P7B_TRIAL.npcCap + possibleRecruits + NPC_WANDER.knownMax;
var ACQUISITION_NAME_SALT_MAX = 2 * (P7B_TRIAL.npcCap + possibleRecruits);
var emptyAcquisition = () => ({ week: 0, stock: [], lots: [], departures: [] });
var count8 = (value) => Number.isSafeInteger(value) && value >= 0;
var positive3 = (value) => count8(value) && value > 0;
var salt = (value) => count8(value) && value <= ACQUISITION_NAME_SALT_MAX;
var isAcquisitionSource = (value) => ACQUISITION_SOURCES.some((source) => source === value);
function isAuctionSource(value) {
  return value === "auction-house" || value === "slave-market";
}
function acquisitionNpc(seed, week, source, slot, nameSalt) {
  const { name: name2, generatorSalt } = marketNpcName(seed, week, source, slot, nameSalt);
  const generated = generateNpc(seed, week, source, slot, generatorSalt);
  generated.npc.character.name = name2;
  return generated;
}
function auctionOpeningMilli(value) {
  return Math.ceil(value * AUCTION_TRIAL.openingBps / (BPS * AUCTION_TRIAL.openingStepMilli)) * AUCTION_TRIAL.openingStepMilli;
}
function auctionRivals(seed, week, source, value = npcValueMilli(generateNpc(seed, week, source, "lot").npc, source, true)) {
  const random = npcLifeRandom(seed, `npc_w${week}_${source}_lot:rivals`);
  const [min, max] = AUCTION_TRIAL.rivalCount;
  const [floor, ceiling] = AUCTION_TRIAL.ceilingBps;
  const names = [...catalog3.rivalNames];
  return Array.from({ length: min + Math.floor(random() * (max - min + 1)) }, () => {
    const [name2] = names.splice(Math.floor(random() * names.length), 1);
    const ratio = floor + Math.floor(random() * (ceiling - floor + 1));
    return {
      name: name2,
      ceilingMilli: Math.floor(value * ratio / BPS),
      hint: ratio >= AUCTION_TRIAL.keenBps ? "Keen" : ratio >= AUCTION_TRIAL.steadyBps ? "Steady" : "Cautious"
    };
  });
}
var playerRaise = (value) => typeof value === "number" && AUCTION_TRIAL.playerRaisesMilli.includes(value);
function isStockOffer(raw) {
  return hasWeeklyKeys(raw, ["source", "slot", "nameSalt", "status"]) && isAcquisitionSource(raw.source) && count8(raw.slot) && raw.slot < P7B_TRIAL.stockSize && salt(raw.nameSalt) && (raw.status === "open" || raw.status === "bought");
}
function isAuctionLot(raw) {
  if (!hasWeeklyKeys(raw, ["source", "nameSalt", "priceMilli", "leader", "out", "status", "raises"]) || !isAuctionSource(raw.source) || !salt(raw.nameSalt) || !positive3(raw.priceMilli)) return false;
  const out = readDenseArray(raw.out), raises = readDenseArray(raw.raises);
  const [min, max] = AUCTION_TRIAL.rivalCount;
  if (!out || out.length < min || out.length > max || !out.every((entry) => typeof entry === "boolean") || !raises || raises.length > raw.priceMilli / AUCTION_TRIAL.playerRaisesMilli[0] || !raises.every((action2) => action2 === "withdraw" || playerRaise(action2))) return false;
  if (raw.status === "won") return raw.leader === "player" && raises.length > 0 && out.every(Boolean);
  const rivalLeads = count8(raw.leader) && raw.leader < out.length && out[raw.leader] === false;
  if (raw.status === "lost" || raw.status === "sold") return rivalLeads;
  return raw.status === "open" && (raises.length ? rivalLeads : raw.leader === null && out.every((flag) => !flag));
}
function isAcquisitionState(raw) {
  try {
    if (!hasWeeklyKeys(raw, ["week", "stock", "lots", "departures"]) || !count8(raw.week)) return false;
    const stock = readDenseArray(raw.stock), lots = readDenseArray(raw.lots), departures = readDenseArray(raw.departures);
    if (!stock || !lots || !departures || stock.length + lots.length > possibleRecruits || departures.length > departureCap || !stock.every(isStockOffer) || !lots.every(isAuctionLot) || !departures.every((entry) => hasWeeklyKeys(entry, ["kind", "name", "id"]) && typeof entry.id === "string" && (entry.kind === "sold" || entry.kind === "released" || entry.kind === "died") && typeof entry.name === "string" && !!entry.name && entry.name.trim() === entry.name)) return false;
    if (raw.week === 0) return !stock.length && !lots.length && !departures.length;
    return new Set(stock.map((offer) => `${offer.source}:${offer.slot}`)).size === stock.length && new Set(lots.map((lot) => lot.source)).size === lots.length;
  } catch {
    return false;
  }
}
function bestRival(rivals, out) {
  let winner = null;
  for (const [index, rival] of rivals.entries()) {
    if (!out[index] && (winner === null || rival.ceilingMilli > rivals[winner].ceilingMilli)) winner = index;
  }
  return winner;
}
function auctionRound(priceMilli, raise, out, rivals) {
  const playerBidMilli = priceMilli + raise, counter = playerBidMilli + AUCTION_TRIAL.rivalStepMilli;
  if (!Number.isSafeInteger(counter)) throw Error("Unsafe auction price.");
  const dropped = [];
  const flags = rivals.map((rival, index) => {
    if (out[index]) return true;
    if (rival.ceilingMilli >= counter) return false;
    dropped.push(index);
    return true;
  });
  const nextRival = bestRival(rivals, flags);
  return { priceMilli: nextRival === null ? playerBidMilli : counter, leader: nextRival ?? "player", out: flags, dropped, playerBidMilli };
}

// packages/core/src/mansion/invariants.ts
function isPlayerNeeds(raw) {
  return hasWeeklyKeys(raw, ["lust", "arousal", "graceEndsWeek", "trainingSkill"]) && [raw.lust, raw.arousal].every((value) => typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= 100) && typeof raw.graceEndsWeek === "number" && Number.isSafeInteger(raw.graceEndsWeek) && raw.graceEndsWeek >= 1 && (raw.trainingSkill === null || isSkillKey(raw.trainingSkill));
}
function isRoom(raw) {
  if (!hasWeeklyKeys(raw, ["id", "typeId", "level", "furniture"]) || typeof raw.id !== "string" || !/^room-[1-9]\d*$/.test(raw.id) || !isMansionRoomType(raw.typeId) || !isRoomLevel(raw.level)) return false;
  const furniture = readDenseArray(raw.furniture);
  if (!furniture || !furniture.every(isMansionFurniture)) return false;
  const typeId = raw.typeId;
  const furnishings = furniture.filter((id4) => !MANSION_CATALOG.furniture[id4].addsBed);
  if (furniture.some((id4) => MANSION_CATALOG.furniture[id4].addsBed && !isMansionBedForRoom(id4, typeId))) return false;
  const type = MANSION_CATALOG.roomTypes[typeId];
  return furniture.length - furnishings.length <= type.maxSingleBeds && furnishings.length <= type.furnitureSlots[raw.level - 1] && furnishings.length === new Set(furnishings).size;
}
function isMansionStructure(raw) {
  if (!hasWeeklyKeys(raw, ["rooms", "nextRoomSeq"]) || typeof raw.nextRoomSeq !== "number" || !Number.isSafeInteger(raw.nextRoomSeq)) return false;
  const rooms = readDenseArray(raw.rooms);
  if (!rooms || !rooms.every(isRoom)) return false;
  const roomsById = /* @__PURE__ */ new Map();
  for (const room of rooms) {
    if (roomsById.has(room.id) || Number(room.id.slice(5)) >= raw.nextRoomSeq) return false;
    roomsById.set(room.id, room);
  }
  return Object.entries(MANSION_CATALOG.roomTypes).every(([typeId, type]) => type.starter === null || roomsById.get("room-" + type.starter)?.typeId === typeId);
}
function isMansionState(raw, city, npcs) {
  if (!isMansionStructure(raw)) return false;
  const level2 = mansionLevel(city);
  const roomCountLevel = level2 ?? 1;
  const roomsById = /* @__PURE__ */ new Map(), counts = /* @__PURE__ */ new Map();
  for (const room of raw.rooms) {
    const type = MANSION_CATALOG.roomTypes[room.typeId];
    const count14 = (counts.get(room.typeId) ?? 0) + 1;
    if (type.unlockLevel > roomCountLevel || count14 > type.maxCount[roomCountLevel - 1]) return false;
    counts.set(room.typeId, count14);
    roomsById.set(room.id, room);
  }
  const occupants = /* @__PURE__ */ new Map(), roles = /* @__PURE__ */ new Map();
  for (const { household } of npcs) {
    if (household.home !== MANSION_TILE_ID) {
      if (household.room !== null || household.role !== null) return false;
      continue;
    }
    const room = household.room === null ? void 0 : roomsById.get(household.room);
    if (!level2 || !room) return false;
    const used = (occupants.get(room.id) ?? 0) + 1;
    if (used > roomBeds(room)) return false;
    occupants.set(room.id, used);
    const { suiteRoles } = MANSION_CATALOG.roomTypes[room.typeId];
    if (suiteRoles !== null && (household.role === null ? household.status !== "servant" && household.status !== "lifelong" : !suiteRoles.includes(household.role))) return false;
    const role = mansionResidentRole(household);
    if (role !== null) {
      const count14 = (roles.get(role) ?? 0) + 1, cap = MANSION_CATALOG.roles[role].cap;
      if (cap !== null && count14 > cap) return false;
      roles.set(role, count14);
    }
  }
  return validTrainingCount(city, npcs);
}

// packages/core/src/trial/society.ts
var SOCIETY_RULESET = "tile-society-23";
var SOCIETY_TRIAL = deepFreeze(shipped(tuning_default).SOCIETY_TRIAL);
var groups2 = ["makers", "luminaries", "merchants"];
var classes = ["free", ...groups2];
var count9 = (n) => Number.isSafeInteger(n) && n >= 0;
var score = (n) => count9(n) && n <= 100;
function createSocietyState(difficulty = "normal") {
  const state = {
    world: { "week": 1, "worldMetadata": { "worldSeed": 2026, "gameVersion": "0.1.0" }, "activeSettlementId": "settlement_haven_01", "settlements": { "settlement_haven_01": { "id": "settlement_haven_01", "name": "Haven", "status": "active", "foodProcessorOperational": true, "inventory": { "gold": GOODS_STOCK_TRIAL.initialGoldMilli, "wheat": 0, "food": GOODS_STOCK_TRIAL.initialFoodMilli, "wood": TILE_TRIAL_BALANCE.initialWoodMilli, "iron": TILE_TRIAL_BALANCE.initialIronMilli }, "cohorts": [{ "id": "weekly_middle", "occupation": "worker", "socialClass": "common", "legalStatus": "citizen", "count": 100, "averageHealth": 80, "morale": 80, "productivity": 80, "resentment": 0, "loyalty": 80, "livingStandard": "decent" }] } } },
    revision: 0,
    phase: "planning",
    tiles: [{ "id": "field-1", "terrain": "fertile", "building": { "typeId": "farm", "level": 1, "workers": 2, "enabled": true } }, { "id": "plain-1", "terrain": "plain", "building": { "typeId": "processor", "level": 1, "workers": 2, "enabled": true } }, { "id": "forest-1", "terrain": "forest", "building": null }, { "id": "ore-1", "terrain": "ore", "building": null }, { "id": "plain-2", "terrain": "plain", "building": null }, { "id": "plain-3", "terrain": "plain", "building": null }, { "id": "forest-2", "terrain": "forest", "building": null }, { "id": "ore-2", "terrain": "ore", "building": null }, { "id": "field-2", "terrain": "fertile", "building": null }, { "id": "plain-4", "terrain": "plain", "building": null }, { "id": "house-1", "terrain": "town", "building": { "typeId": "common-housing", "level": 3, "workers": 0, "enabled": true } }, { "id": "house-2", "terrain": "town", "building": { "typeId": "makers-rowhouses", "level": 2, "workers": 0, "enabled": true } }, { "id": "house-3", "terrain": "town", "building": { "typeId": "scholars-quarters", "level": 2, "workers": 0, "enabled": true } }, { "id": "house-4", "terrain": "town", "building": { "typeId": "merchant-townhouses", "level": 1, "workers": 0, "enabled": true } }, { "id": "house-5", "terrain": "town", "building": null }, { "id": "house-6", "terrain": "town", "building": null }, { "id": "house-7", "terrain": "town", "building": null }, { "id": "house-8", "terrain": "town", "building": null }, { "id": "house-9", "terrain": "town", "building": null }, { "id": "house-10", "terrain": "town", "building": null }, { "id": "house-11", "terrain": "town", "building": null }, { "id": "service-1", "terrain": "town", "building": null }, { "id": "service-2", "terrain": "town", "building": null }, { "id": "service-3", "terrain": "town", "building": null }, { "id": "service-4", "terrain": "town", "building": null }, { "id": "service-5", "terrain": "town", "building": null }, { "id": "service-6", "terrain": "town", "building": null }, { "id": "spec-1", "terrain": "town", "building": { "typeId": "town-market", "level": 1, "workers": 0, "enabled": true } }, { "id": "spec-2", "terrain": "town", "building": null }, { "id": "spec-3", "terrain": "town", "building": null }, { "id": "spec-4", "terrain": "town", "building": null }, { "id": "spec-5", "terrain": "town", "building": null }, { "id": "spec-6", "terrain": "town", "building": null }, { "id": "spec-7", "terrain": "town", "building": null }, { "id": "spec-8", "terrain": "town", "building": null }, { "id": "spec-9", "terrain": "town", "building": null }, { "id": "spec-10", "terrain": "town", "building": null }, { "id": "slum-1", "terrain": "town", "building": null }, { "id": "slum-2", "terrain": "town", "building": null }, { "id": "slum-3", "terrain": "town", "building": null }, { "id": "slum-4", "terrain": "town", "building": null }, { "id": "slum-5", "terrain": "town", "building": null }, { "id": "slum-6", "terrain": "town", "building": null }, { "id": "house-12", "terrain": "town", "building": null }, { "id": "house-13", "terrain": "town", "building": null }, { "id": "house-14", "terrain": "town", "building": null }, { "id": "service-7", "terrain": "town", "building": null }, { "id": "service-8", "terrain": "town", "building": null }, { "id": "spec-11", "terrain": "town", "building": null }, { "id": "spec-12", "terrain": "town", "building": null }, { "id": "slum-7", "terrain": "town", "building": null }, { "id": "slum-8", "terrain": "town", "building": null }, { "id": "slum-9", "terrain": "town", "building": null }, { "id": "estate-1", "terrain": "town", "building": { "typeId": "mansion", "level": 1, "workers": 0, "enabled": true } }, { "id": "estate-2", "terrain": "town", "building": { "typeId": "retainers-hall", "level": 1, "workers": 0, "enabled": true } }],
    happiness: TILE_TRIAL_BALANCE.initialHappiness,
    goodsStock: { rulesetId: GOODS_STOCK_RULESET, amountMilli: GOODS_STOCK_TRIAL.initialGoodsMilli },
    society: { ...structuredClone(SOCIETY_TRIAL), items: createItemsState(2026), acquisition: emptyAcquisition(), difficulty, mansion: createMansionState(), garrison: {} }
  };
  state.tiles.splice(10, 0, ...OUTSIDE_PLOTS.slice(10).map((p) => ({ id: p.id, terrain: p.terrain, building: null })));
  return state;
}
function isSocietyState(raw) {
  try {
    if (!hasWeeklyKeys(raw, ["rulesetId", "difficulty", "standing", "laws", "crisis", "pendingCard", "order", "classes", "satisfaction", "desperation", "tension", "debtPressure", "corruption", "luxuryStockMilli", "training", "wallRing", "stocksMilli", "outside", "research", "items", "acquisition", "mansion", "garrison"]) || raw.difficulty !== "normal" && raw.difficulty !== "easy" || !isAcquisitionState(raw.acquisition) || raw.rulesetId !== SOCIETY_RULESET || !isLawsState(raw.laws) || !hasWeeklyKeys(raw.classes, [...classes, "bound"]) || !count9(raw.classes.free) || !hasWeeklyKeys(raw.classes.bound, classes) || !Object.values(raw.classes.bound).every(count9)) return false;
    for (const group of groups2) {
      const tier2 = raw.classes[group];
      if (!hasWeeklyKeys(tier2, ["common", "elite"]) || !count9(tier2.common) || !count9(tier2.elite)) return false;
    }
    return isGarrisonShape(raw.garrison) && isMansionStructure(raw.mansion) && (hasWeeklyKeys(raw.items, ["nextItemId", "inventory", "consumables", "materials", "storage", "equipped", "market", "goals", "drugShelf"]) || hasWeeklyKeys(raw.items, ["nextItemId", "inventory", "consumables", "materials", "storage", "equipped", "market", "goals", "drugShelf", "workshops"])) && raw.items.equipped !== null && typeof raw.items.equipped === "object" && isItemsState(raw.items, ["player", ...Object.keys(raw.items.equipped)]) && hasWeeklyKeys(raw.stocksMilli, ["stone", "wool", "cloth", "herbs"]) && Object.values(raw.stocksMilli).every(count9) && isCrisisState(raw.crisis, raw.pendingCard) && isOrderState(raw.order) && isOutsideState(raw.outside) && isOutsideResearch(raw.research) && hasWeeklyKeys(raw.satisfaction, [...classes, "bound"]) && Object.values(raw.satisfaction).every(score) && hasWeeklyKeys(raw.debtPressure, classes) && Object.values(raw.debtPressure).every(score) && score(raw.standing) && score(raw.desperation) && score(raw.tension) && score(raw.corruption) && count9(raw.luxuryStockMilli) && hasWeeklyKeys(raw.training, ["target", "progressMilli"]) && (raw.training.target === null || groups2.includes(raw.training.target)) && count9(raw.training.progressMilli) && (raw.wallRing === 1 || raw.wallRing === 2 || raw.wallRing === 3 || raw.wallRing === 4);
  } catch {
    return false;
  }
}
function societyPopulation(s2) {
  const values = [s2.classes.free, ...groups2.flatMap((group) => [s2.classes[group].common, s2.classes[group].elite]), ...classes.map((key) => s2.classes.bound[key])];
  let total = 0;
  for (const value of values) {
    if (!count9(value) || !Number.isSafeInteger(total + value)) throw Error("Unsafe society population.");
    total += value;
  }
  return total;
}

// packages/core/src/trial/acquisition-replay.ts
function replaysLot(seed, week, lot) {
  const { source } = lot;
  const value = npcValueMilli(generateNpc(seed, week, source, "lot").npc, source, true);
  const rivals = auctionRivals(seed, week, source, value);
  let price2 = auctionOpeningMilli(value);
  let leader = null;
  let out = rivals.map(() => false);
  let withdrawn = false;
  for (const action2 of lot.raises) {
    if (withdrawn || leader === "player") return false;
    if (action2 === "withdraw") {
      leader ??= bestRival(rivals, out);
      if (leader === null) return false;
      withdrawn = true;
      continue;
    }
    if (!playerRaise(action2)) return false;
    const round = auctionRound(price2, action2, out, rivals);
    price2 = round.priceMilli;
    leader = round.leader;
    out = round.out;
  }
  const status = withdrawn ? "lost" : leader === "player" ? "won" : "open";
  return lot.priceMilli === price2 && lot.leader === leader && lot.status === status && lot.out.length === out.length && lot.out.every((flag, index) => flag === out[index]);
}
function isAcquisitionReplay(city) {
  const state = city.society.acquisition;
  const { week, worldMetadata: { worldSeed } } = city.world;
  if (state.week !== 0 && state.week !== week) return false;
  const sources = [];
  for (let i = 0; i < state.stock.length; i += P7B_TRIAL.stockSize) {
    const current = state.stock[i].source;
    if (sources.includes(current)) return false;
    sources.push(current);
    for (let slot = 0; slot < P7B_TRIAL.stockSize; slot += 1) {
      const offer = state.stock[i + slot];
      if (!offer || offer.source !== current || offer.slot !== slot) return false;
    }
  }
  const auctions = sources.filter(isAuctionSource);
  return state.lots.length === auctions.length && state.lots.every((lot, index) => lot.source === auctions[index] && replaysLot(worldSeed, week, lot));
}
function acquisitionKey(id4) {
  const match = /^npc_w([1-9][0-9]*)_([a-z-]+)_(lot|0|[1-9][0-9]*)$/.exec(id4);
  if (!match) return;
  const [, weekText, source, slotText] = match;
  const boughtWeek = Number(weekText);
  const slot = slotText === "lot" ? "lot" : Number(slotText);
  if (!Number.isSafeInteger(boughtWeek) || !isAcquisitionSource(source) || (slot === "lot" ? !isAuctionSource(source) : slot >= P7B_TRIAL.stockSize)) return;
  return { boughtWeek, source, slot };
}
function matchesEarlierDeparture({ id: id4, name: name2, kind: kind3 }, seed, week) {
  const key = acquisitionKey(id4);
  if (!key || key.boughtWeek >= week || kind3 === "sold" && key.source === "guild") return false;
  const { boughtWeek, source, slot } = key;
  for (let salt2 = 0; salt2 <= ACQUISITION_NAME_SALT_MAX; salt2 += 1) {
    if (marketNpcName(seed, boughtWeek, source, slot, salt2).name === name2) return true;
  }
  return false;
}
function isImportedDeath({ kind: kind3, id: id4, name: name2 }, week) {
  if (kind3 !== "died" || week <= 1 || id4 === "player" || !id4 || id4.length > 64 || id4.trim() !== id4 || name2.length > 64) return false;
  if (!id4.startsWith("npc_w")) return true;
  const boughtWeek = acquisitionKey(id4)?.boughtWeek;
  return boughtWeek !== void 0 && boughtWeek < week;
}
function hasAcquisitionRosterProof(city, npcs) {
  const state = city.society.acquisition;
  const { week, worldMetadata: { worldSeed: seed } } = city.world;
  if (city.tiles.some(({ building }) => building?.enabled && isAcquisitionSource(building.typeId) && !state.stock.some((offer) => offer.source === building.typeId))) return false;
  const offers = state.stock.flatMap((offer) => {
    const entry = { source: offer.source, slot: offer.slot, nameSalt: offer.nameSalt, taken: offer.status === "bought" };
    if (offer.slot !== P7B_TRIAL.stockSize - 1) return [entry];
    const lot = state.lots.find((lot2) => lot2.source === offer.source);
    return lot ? [entry, { source: lot.source, slot: "lot", nameSalt: lot.nameSalt, taken: lot.status === "won" }] : [entry];
  }).map((offer) => ({
    ...offer,
    id: `npc_w${state.week}_${offer.source}_${offer.slot}`,
    name: marketNpcName(seed, state.week, offer.source, offer.slot, offer.nameSalt).name
  }));
  const byId = new Map(offers.map((offer) => [offer.id, offer]));
  if (new Set(offers.map((offer) => offer.name)).size !== offers.length) return false;
  const reserved = /* @__PURE__ */ new Set();
  const occupiedIds = /* @__PURE__ */ new Set();
  const taken = /* @__PURE__ */ new Set();
  let cityJoined = 0, cityDeparted = 0;
  const cityName = (id4, name2) => {
    const key = cityKey(id4);
    if (!key || key.week > week) return false;
    for (let salt2 = 0; salt2 <= ACQUISITION_NAME_SALT_MAX; salt2++) if (cityNpcName(seed, key.week, key.slot, salt2) === name2) return true;
    return false;
  };
  for (const npc of npcs) {
    const { id: id4, name: name2 } = npc.character;
    occupiedIds.add(id4);
    const offer = byId.get(id4);
    if (npc.household.source === "city") {
      const key = cityKey(id4);
      if (!key || key.week > npc.household.boughtWeek || !cityName(id4, name2)) return false;
      if (npc.household.boughtWeek === week) cityJoined++;
      reserved.add(name2);
      continue;
    }
    if (id4.startsWith("npc_w")) {
      const key = acquisitionKey(id4);
      if (!key || npc.household.source !== key.source || npc.household.boughtWeek !== key.boughtWeek || key.boughtWeek === week && !offer) return false;
    }
    if (offer) {
      if (!offer.taken || offer.name !== name2) return false;
      taken.add(id4);
    } else reserved.add(name2);
  }
  const hasSlaveMarket = state.stock.some((offer) => offer.source === "slave-market");
  let wifeDeath = false;
  for (const departure of state.departures) {
    const { id: id4, name: name2, kind: kind3 } = departure;
    if (kind3 === "died") {
      if (wifeDeath) return false;
      wifeDeath = true;
    }
    if (occupiedIds.has(id4) || reserved.has(name2) || kind3 === "sold" && !hasSlaveMarket) return false;
    occupiedIds.add(id4);
    if (cityKey(id4)) {
      if (kind3 === "sold" || !cityName(id4, name2)) return false;
      reserved.add(name2);
      cityDeparted++;
      continue;
    }
    const offer = byId.get(id4);
    if (offer) {
      if (!offer.taken || offer.name !== name2 || kind3 === "sold" && offer.source === "guild") return false;
      taken.add(id4);
    } else {
      if (!matchesEarlierDeparture(departure, seed, state.week) && !isImportedDeath(departure, state.week)) return false;
      reserved.add(name2);
    }
  }
  for (const offer of offers) {
    if (offer.taken !== taken.has(offer.id)) return false;
    for (let salt2 = 0; salt2 < offer.nameSalt; salt2 += 1) {
      if (!reserved.has(marketNpcName(seed, state.week, offer.source, offer.slot, salt2).name)) return false;
    }
    if (reserved.has(offer.name)) return false;
    reserved.add(offer.name);
  }
  const openingCount = npcs.length + state.departures.length - taken.size - cityJoined - cityDeparted;
  return openingCount >= 0 && openingCount <= P7B_TRIAL.npcCap;
}

// packages/core/src/trial/state.ts
var integer = (n) => Number.isSafeInteger(n) && n >= 0;
function isTileTrialState(raw) {
  try {
    if (!hasTileKeys(raw)) return false;
    if (Object.hasOwn(raw, "goodsStock") && !(hasWeeklyKeys(raw.goodsStock, ["rulesetId", "amountMilli"]) && raw.goodsStock.rulesetId === GOODS_STOCK_RULESET && integer(raw.goodsStock.amountMilli))) return false;
    if (!isSocietyState(raw.society)) return false;
    const s2 = raw;
    if (!isCanonicalGameState(s2.world) || !s2.world.activeSettlementId || !integer(s2.revision) || !["planning", "report"].includes(s2.phase) || !Number.isFinite(s2.happiness) || s2.happiness < 0 || s2.happiness > 100 || !Array.isArray(s2.tiles)) return false;
    if (s2.society) {
      if (s2.society.acquisition.week > s2.world.week) return false;
      const settlement = s2.world.settlements[s2.world.activeSettlementId];
      const cohorts = readDenseArray(settlement.cohorts);
      if (!cohorts) return false;
      let population = 0;
      for (const cohort of cohorts) {
        population += cohort.count;
        if (!Number.isSafeInteger(population)) return false;
      }
      if (societyPopulation(s2.society) !== population) return false;
    }
    const ids2 = /* @__PURE__ */ new Set();
    let workers = 0;
    const assigned = { basic: 0, makers: 0, luminaries: 0, merchants: 0 };
    if (s2.society) {
      for (const p of OUTSIDE_PLOTS) {
        const o = s2.society.outside[p.id];
        if (o.clearWorkers > 0 && (!o.wild || p.ring > s2.society.wallRing)) return false;
        assigned.basic += o.clearWorkers;
        if (!Number.isSafeInteger(assigned.basic)) return false;
      }
    }
    const tiles = readDenseArray(s2.tiles);
    if (!tiles) return false;
    for (const t of tiles) {
      if (!hasWeeklyKeys(t, ["id", "terrain", "building"]) || typeof t.id !== "string" || !t.id.trim() || ids2.has(t.id) || typeof t.terrain !== "string" || !t.terrain.trim()) return false;
      ids2.add(t.id);
      const outside2 = outsidePlot(t.id), o = s2.society?.outside[t.id];
      if (outside2 && o) {
        if (o.wild && t.building !== null) return false;
        const exhausted = (outside2.terrain === "ore" || outside2.terrain === "rock") && o.depositMilli === 0;
        if (t.terrain !== (exhausted ? "plain" : outside2.terrain)) return false;
      }
      if (t.building === null) continue;
      const b2 = t.building;
      if (!hasWeeklyKeys(b2, ["typeId", "level", "workers", "enabled"]) || typeof b2.typeId !== "string") return false;
      const d = trialBuilding(b2.typeId);
      if (!d || !d.terrain.includes(t.terrain) || !integer(b2.level) || b2.level < 1 || b2.level > d.maxLevel || !integer(b2.workers) || b2.workers > buildingWorkerCap(b2.typeId, b2.level) || typeof b2.enabled !== "boolean" || !b2.enabled && b2.workers !== 0) return false;
      if (s2.society) {
        const outside3 = outsidePlot(t.id);
        if (outside3 && outside3.ring > s2.society.wallRing) return false;
        const plot = societyPlot(t.id), info = Object.hasOwn(SOCIETY_BUILDINGS, b2.typeId) ? SOCIETY_BUILDINGS[b2.typeId] : void 0;
        if (b2.typeId === "market" || plot && (t.terrain !== "town" || plot.ring > s2.society.wallRing || !info || info.tier !== plot.tier && info.alsoTier !== plot.tier) || !plot && info) return false;
        const staff = societyStaff(b2.typeId);
        if (staff) {
          assigned[staff] += b2.workers;
          if (!Number.isSafeInteger(assigned[staff])) return false;
        }
      }
      workers += b2.workers;
      if (!Number.isSafeInteger(workers)) return false;
    }
    if (s2.society) {
      if (!isGarrison(s2.society.garrison, s2) || !isMansionState(s2.society.mansion, s2, [])) return false;
      const c = s2.society.classes;
      const bound = Object.values(c.bound).reduce((a2, b2) => a2 + b2, 0);
      return assigned.basic <= Math.floor(c.free / 10) + Math.floor(bound / 10) && ["makers", "luminaries", "merchants"].every((k) => assigned[k] <= Math.floor(c[k].common / 10));
    }
    return false;
  } catch {
    return false;
  }
}
function isTileTrialPlanningState(raw) {
  try {
    if (!hasTileKeys(raw) || raw.phase !== "planning" || !Array.isArray(raw.tiles) || !isSocietyState(raw.society)) return false;
    const tiles = raw.tiles;
    if (Object.getPrototypeOf(tiles) !== Array.prototype || Reflect.ownKeys(tiles).length !== tiles.length + 1) return false;
    const expected = createSocietyState().tiles;
    if (tiles.length !== expected.length) return false;
    for (let i = 0; i < tiles.length; i++) {
      const entry = Object.getOwnPropertyDescriptor(tiles, String(i));
      if (!entry?.enumerable || !("value" in entry) || !hasWeeklyKeys(entry.value, ["id", "terrain", "building"]) || entry.value.id !== expected[i].id) return false;
    }
    for (let i = 0; i < tiles.length; i++) {
      const p = outsidePlot(expected[i].id), society = raw.society;
      const exhausted = p && (p.terrain === "ore" || p.terrain === "rock") && society?.outside?.[expected[i].id]?.depositMilli === 0;
      if (tiles[i].terrain !== (exhausted ? "plain" : expected[i].terrain)) return false;
    }
    for (const [id4, typeId] of Object.entries(ESTATE_BUILDINGS)) {
      const building = tiles.find((tile) => tile.id === id4)?.building;
      if (!building || building.typeId !== typeId || !building.enabled || building.workers !== 0) return false;
    }
    for (const typeId of ["guild", "auction-house", "slave-market"]) {
      if (tiles.filter((tile) => tile.building?.typeId === typeId).length > 1) return false;
    }
    if (tiles.filter((tile) => tile.building?.typeId === "retainers-hall").length > RETAINERS_HALL_TRIAL.maxPerCity) return false;
    return isTileTrialState(raw) && isAcquisitionReplay(raw);
  } catch {
    return false;
  }
}
var TILE_KEYS = ["world", "revision", "phase", "tiles", "happiness"];
function hasTileKeys(raw) {
  return hasWeeklyKeys(raw, [...TILE_KEYS, "goodsStock", "society"]);
}

// packages/core/src/world/generate.ts
var id = (value) => typeof value === "string" && value.length > 0 && value.length <= 64 && value.trim() === value;
var budget = (value) => Number.isSafeInteger(value) && value >= 0;
var invalid = () => ({ success: false, error: { code: "INVALID_WORLD_CONFIG", message: "Outside world configuration is invalid." } });
function configRecord(raw, keys2) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const prototype = Object.getPrototypeOf(raw);
  if (prototype !== Object.prototype && prototype !== null) return null;
  const captured = Object.create(null, Object.getOwnPropertyDescriptors(raw));
  return hasWeeklyKeys(captured, keys2) ? captured : null;
}
function validateOutsideWorldConfig(raw) {
  try {
    const config = configRecord(raw, ["scenarioId", "generator", "cityRulesetId", "actors", "tiles", "depositBudget", "lootBudget", "depositResources"]);
    if (!config || !id(config.scenarioId) || !id(config.generator) || config.cityRulesetId !== SOCIETY_RULESET) return invalid();
    const actors = readDenseArray(config.actors), tiles = readDenseArray(config.tiles), resources = readDenseArray(config.depositResources);
    if (!actors?.length || !actors.every(id) || new Set(actors).size !== actors.length || !tiles || !resources?.length || !resources.every((r) => r === "wheat" || r === "wood" || r === "iron") || new Set(resources).size !== resources.length) return invalid();
    const ids2 = /* @__PURE__ */ new Set();
    let eligible = 0;
    const capturedTiles = [];
    for (const rawTile of tiles) {
      const tile = configRecord(rawTile, ["id", "owner", "eligible", "knownBy"]);
      if (!tile || !id(tile.id) || ids2.has(tile.id) || !(tile.owner === null || id(tile.owner) && actors.includes(tile.owner)) || typeof tile.eligible !== "boolean") return invalid();
      const known5 = readDenseArray(tile.knownBy);
      if (!known5 || !known5.every(id) || !known5.every((actor) => actors.includes(actor)) || !known5.every((actor, i) => i === 0 || actors.indexOf(known5[i - 1]) < actors.indexOf(actor)) || tile.owner !== null && !known5.includes(tile.owner)) return invalid();
      ids2.add(tile.id);
      if (tile.eligible) eligible++;
      capturedTiles.push({ id: tile.id, owner: tile.owner, eligible: tile.eligible, knownBy: known5 });
    }
    if (!budget(config.depositBudget) || !budget(config.lootBudget) || config.depositBudget > eligible || config.lootBudget > eligible - config.depositBudget) return invalid();
    return { success: true, value: {
      scenarioId: config.scenarioId,
      generator: config.generator,
      cityRulesetId: config.cityRulesetId,
      actors,
      tiles: capturedTiles,
      depositBudget: config.depositBudget,
      lootBudget: config.lootBudget,
      depositResources: resources
    } };
  } catch {
    return invalid();
  }
}
function createOutsideWorld(config, seed) {
  try {
    const checked = validateOutsideWorldConfig(config);
    if (!checked.success) return checked;
    if (!Number.isSafeInteger(seed) || seed < 0 || seed > 4294967295) {
      return { success: false, error: { code: "INVALID_WORLD_SEED", message: "World seed must be a uint32 integer." } };
    }
    const c = checked.value, random = createSeededRandom(seed);
    const eligible = c.tiles.flatMap((tile, i) => tile.eligible ? [i] : []);
    for (let i = eligible.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [eligible[i], eligible[j]] = [eligible[j], eligible[i]];
    }
    const tiles = c.tiles.map((tile) => ({ id: tile.id, owner: tile.owner, knownBy: [...tile.knownBy], feature: null }));
    for (let i = 0; i < c.depositBudget; i++) tiles[eligible[i]].feature = { kind: "deposit", resource: c.depositResources[Math.floor(random() * c.depositResources.length)] };
    for (let i = c.depositBudget; i < c.depositBudget + c.lootBudget; i++) tiles[eligible[i]].feature = { kind: "loot", claimedBy: null };
    return { success: true, value: { scenarioId: c.scenarioId, generator: c.generator, seed, actors: [...c.actors], tiles } };
  } catch {
    return { success: false, error: { code: "WORLD_GENERATION_FAILED", message: "Could not create the outside world." } };
  }
}

// packages/core/src/world/scenario.ts
var OUTSIDE_TRIAL_SCENARIO = Object.freeze({
  scenarioId: "outside-trial-01",
  generator: "outside-gen-01",
  cityRulesetId: SOCIETY_RULESET,
  actors: Object.freeze(["player", "ai-1", "ai-2"]),
  tiles: Object.freeze(Array.from({ length: 90 }, (_, i) => {
    const owner = i < 5 ? "ai-1" : i < 10 ? "ai-2" : null;
    return Object.freeze({ id: `o${String(i + 1).padStart(2, "0")}`, owner, eligible: i >= 10, knownBy: Object.freeze(owner ? [owner] : []) });
  })),
  depositBudget: 6,
  lootBudget: 12,
  depositResources: Object.freeze(["wheat", "wood", "iron"])
});
var SUPPORTED_OUTSIDE_GENERATORS = Object.freeze(["outside-gen-01"]);
function scenarioById(id4) {
  return id4 === OUTSIDE_TRIAL_SCENARIO.scenarioId ? OUTSIDE_TRIAL_SCENARIO : void 0;
}

// packages/core/src/world/session.ts
var WORLD_SESSION_CITY_RULESET = SOCIETY_RULESET;
var id2 = (value) => typeof value === "string" && value.length > 0 && value.length <= 64 && value.trim() === value;
function createWorldSession(seed, difficulty = "normal") {
  try {
    const outside2 = createOutsideWorld(OUTSIDE_TRIAL_SCENARIO, seed);
    if (!outside2.success) return outside2;
    const city = createSocietyState(difficulty);
    city.world.worldMetadata.worldSeed = outside2.value.seed;
    city.society.items = createItemsState(outside2.value.seed);
    return { success: true, value: { city, outside: outside2.value } };
  } catch {
    return { success: false, error: { code: "WORLD_GENERATION_FAILED", message: "Could not create the world session." } };
  }
}
function outsideProvenance(raw) {
  try {
    if (!raw || typeof raw !== "object") return "malformed";
    const generator = Object.getOwnPropertyDescriptor(raw, "generator"), scenario = Object.getOwnPropertyDescriptor(raw, "scenarioId");
    if (!generator?.enumerable || !("value" in generator) || !id2(generator.value) || !scenario?.enumerable || !("value" in scenario) || !id2(scenario.value)) return "malformed";
    return SUPPORTED_OUTSIDE_GENERATORS.includes(generator.value) && scenarioById(scenario.value) ? "supported" : "unsupported";
  } catch {
    return "malformed";
  }
}
function isWorldSessionState(raw) {
  try {
    if (!hasWeeklyKeys(raw, ["city", "outside"]) || !isTileTrialPlanningState(raw.city) || !hasWeeklyKeys(raw.outside, ["scenarioId", "generator", "seed", "actors", "tiles"]) || outsideProvenance(raw.outside) !== "supported") return false;
    const o = raw.outside, scenario = scenarioById(o.scenarioId);
    if (scenario.cityRulesetId !== WORLD_SESSION_CITY_RULESET || !Number.isSafeInteger(o.seed) || o.seed < 0 || o.seed > 4294967295) return false;
    const actors = readDenseArray(o.actors), tiles = readDenseArray(o.tiles);
    if (!actors || actors.length !== scenario.actors.length || !actors.every((a2, i) => a2 === scenario.actors[i]) || !tiles || tiles.length !== scenario.tiles.length) return false;
    let deposits = 0, loot = 0;
    for (let i = 0; i < tiles.length; i++) {
      const tile = tiles[i];
      if (!hasWeeklyKeys(tile, ["id", "owner", "feature", "knownBy"]) || !id2(tile.id) || tile.id !== scenario.tiles[i].id || !(tile.owner === null || actors.includes(tile.owner))) return false;
      const known5 = readDenseArray(tile.knownBy);
      if (!known5 || !known5.every((a2) => actors.includes(a2)) || !known5.every((a2, j) => j === 0 || actors.indexOf(known5[j - 1]) < actors.indexOf(a2))) return false;
      const feature = tile.feature;
      if (feature === null) continue;
      if (!scenario.tiles[i].eligible) return false;
      if (hasWeeklyKeys(feature, ["kind", "resource"]) && feature.kind === "deposit" && scenario.depositResources.includes(feature.resource)) deposits++;
      else if (hasWeeklyKeys(feature, ["kind", "claimedBy"]) && feature.kind === "loot" && (feature.claimedBy === null || known5.includes(feature.claimedBy))) loot++;
      else return false;
    }
    return deposits === scenario.depositBudget && loot === scenario.lootBudget;
  } catch {
    return false;
  }
}

// packages/core/src/bonds/invariants.ts
var count10 = (value) => Number.isSafeInteger(value) && value >= 0;
var stat3 = (value) => count10(value) && value <= 100;
var known3 = (value, catalog4) => typeof value === "string" && Object.hasOwn(catalog4, value);
var road = (value) => value === "light" || value === "dark";
function isNpcIntent(raw) {
  try {
    if (!hasWeeklyKeys(raw, ["id", "week", "hobby", "factors"]) || !known3(raw.id, NPC_BONDS.intents) || !count10(raw.week) || !(raw.hobby === null || known3(raw.hobby, NPC_HOBBIES))) return false;
    const factors = readDenseArray(raw.factors), labels = Object.values(NPC_BONDS.factorLabels);
    return !!factors && factors.length === 3 && factors.every((value) => typeof value === "string" && labels.includes(value));
  } catch {
    return false;
  }
}
function isNpcArc(raw) {
  try {
    return hasWeeklyKeys(raw, ["stage", "stageWeek", "road"]) && count10(raw.stage) && raw.stage <= 5 && count10(raw.stageWeek) && (raw.stage < 4 ? raw.road === null : road(raw.road));
  } catch {
    return false;
  }
}
function isNpcSecret(raw) {
  try {
    return hasWeeklyKeys(raw, ["id", "sinceWeek", "revealed", "answer"]) && known3(raw.id, NPC_BONDS.secrets.answers) && count10(raw.sinceWeek) && typeof raw.revealed === "boolean" && (raw.answer === null || raw.revealed && known3(raw.answer, NPC_BONDS.secrets.answers[raw.id]));
  } catch {
    return false;
  }
}
function isNpcBondList(raw, npcs) {
  try {
    const bonds = readDenseArray(raw);
    if (!bonds) return false;
    const ids2 = new Set(npcs.map((npc) => npc.character.id)), pairs = /* @__PURE__ */ new Set(), degrees = /* @__PURE__ */ new Map(), lovers = /* @__PURE__ */ new Set();
    for (const bond of bonds) {
      if (!hasWeeklyKeys(bond, ["a", "b", "closeness", "rivalry", "lovers", "since"]) || typeof bond.a !== "string" || typeof bond.b !== "string" || bond.a >= bond.b || !ids2.has(bond.a) || !ids2.has(bond.b) || !stat3(bond.closeness) || !stat3(bond.rivalry) || typeof bond.lovers !== "boolean" || !count10(bond.since)) return false;
      const key = JSON.stringify([bond.a, bond.b]);
      if (pairs.has(key)) return false;
      pairs.add(key);
      for (const id4 of [bond.a, bond.b]) {
        const degree = (degrees.get(id4) ?? 0) + 1;
        if (degree > NPC_BONDS.bonds.maxPerNpc || bond.lovers && lovers.has(id4)) return false;
        degrees.set(id4, degree);
        if (bond.lovers) lovers.add(id4);
      }
    }
    return true;
  } catch {
    return false;
  }
}
function isLordRoad(raw) {
  try {
    if (!hasWeeklyKeys(raw, ["light", "dark", "trait"]) || !count10(raw.light) || !count10(raw.dark)) return false;
    if (raw.light === 0 && raw.dark === 0) return raw.trait === null;
    const trait = raw.trait;
    if (!hasWeeklyKeys(trait, ["road", "tier"]) || !road(trait.road)) return false;
    const selected = trait.road === "light" ? raw.light : raw.dark;
    return selected > 0 && trait.tier === Math.min(NPC_BONDS.lordTraits.tierMax, selected);
  } catch {
    return false;
  }
}

// packages/core/src/interaction/types.ts
var INTERACTION_ACTIONS = ["talk", "gift", "date", "intimacy", "praise", "discipline", "orderRest"];

// packages/core/src/interaction/invariants.ts
var count11 = (value) => Number.isSafeInteger(value) && value >= 0;
var id3 = (value) => typeof value === "string" && value.length > 0 && value.length <= 64 && value.trim() === value;
var action = (value) => typeof value === "string" && INTERACTION_ACTIONS.includes(value);
var logAction = (value) => action(value) || ["training", "request", "ntrChoose", "bathe", "sceneFollow", "goOut", "visit", "persuade"].includes(value);
var outcomes = ["done", "refused", "refusalAccepted", "forced", "forceFailed"];
var parts = ["hand", "mouth", "breast", "vagina", "ass"];
function isNpcInteraction(raw) {
  try {
    if (!hasWeeklyKeys(raw, ["weeksNeglected", "consentLocked", "forcedThisTerm", "orderedRest", "lastActionWeek", "lastRefusedWeek", "tsundere", "noticed"]) || typeof raw.tsundere !== "boolean" || !(raw.noticed === null || raw.noticed === "scolded" || raw.noticed === "pleased") || !count11(raw.weeksNeglected) || !count11(raw.forcedThisTerm) || typeof raw.consentLocked !== "boolean" || typeof raw.orderedRest !== "boolean" || !(raw.lastRefusedWeek === null || count11(raw.lastRefusedWeek))) return false;
    const weeks = raw.lastActionWeek;
    return !!weeks && typeof weeks === "object" && hasWeeklyKeys(weeks, Object.keys(weeks)) && Object.entries(weeks).every(([key, value]) => action(key) && count11(value));
  } catch {
    return false;
  }
}
function isPlayerActionLog(raw) {
  try {
    if (!hasWeeklyKeys(raw, ["week", "entries", "pending"]) || !count11(raw.week) || raw.week < 1) return false;
    const entries = readDenseArray(raw.entries);
    if (!entries || entries.length > NPC_INTERACTION.actionPointsPerWeek) return false;
    for (const [index, entry] of entries.entries()) {
      if (!hasWeeklyKeys(entry, ["seq", "action", "npcId", "outcome"]) || entry.seq !== index || !logAction(entry.action) || typeof entry.outcome !== "string" || !outcomes.includes(entry.outcome) || ["ntrChoose", "bathe", "sceneFollow", "goOut"].includes(entry.action) && entry.outcome !== "done" || ["visit", "persuade"].includes(entry.action) && entry.outcome !== "done" && entry.outcome !== "refused" || (["training", "bathe", "goOut"].includes(entry.action) ? entry.npcId !== null : !id3(entry.npcId))) return false;
    }
    const pending = raw.pending;
    if (pending === null) return true;
    const venueKeys = ["venue", "condom"].filter((key) => pending && typeof pending === "object" && Object.hasOwn(pending, key));
    if (!hasWeeklyKeys(pending, ["seq", "npcId", "action", "part", ...venueKeys]) || !count11(pending.seq) || !id3(pending.npcId) || pending.action !== "date" && pending.action !== "intimacy" || !(pending.part === null || typeof pending.part === "string" && parts.includes(pending.part))) return false;
    if (venueKeys.includes("condom") && (pending.action !== "intimacy" || !count11(pending.condom) || pending.condom < 1)) return false;
    if (venueKeys.includes("venue") && (pending.action !== "date" || pending.venue !== "tavern" && pending.venue !== "brothel")) return false;
    const last = entries[entries.length - 1];
    return !!last && last.seq === pending.seq && last.npcId === pending.npcId && last.action === pending.action && last.outcome === "refused";
  } catch {
    return false;
  }
}

// packages/core/src/character/catalog.ts
var PLAYER_CHARACTER_ID = "player";
var CHARACTER_LIMITS = deepFreeze3({
  nameMax: 64,
  labelMax: 40,
  biographyMax: 1e3,
  ageMin: 18,
  ageMax: 90,
  heightCm: [140, 210],
  weightKg: [35, 180],
  chestCm: [60, 160],
  waistCm: [45, 150],
  hipsCm: [60, 170],
  faceFeaturesMax: 2
});
var SKIN_TONES = deepFreeze3([
  { id: "porcelain", word: "porcelain" },
  { id: "fair", word: "fair" },
  { id: "light_olive", word: "light olive" },
  { id: "olive", word: "olive" },
  { id: "tan", word: "tan" },
  { id: "brown", word: "brown" },
  { id: "deep_brown", word: "deep brown" }
]);
var EYE_COLORS = deepFreeze3([
  { id: "brown", word: "brown" },
  { id: "hazel", word: "hazel" },
  { id: "green", word: "green" },
  { id: "blue", word: "blue" },
  { id: "grey", word: "grey" },
  { id: "amber", word: "amber" }
]);
var HAIR_COLORS = deepFreeze3([
  { id: "black", word: "black" },
  { id: "dark_brown", word: "dark brown" },
  { id: "brown", word: "brown" },
  { id: "auburn", word: "auburn" },
  { id: "red", word: "red" },
  { id: "blonde", word: "blonde" },
  { id: "grey", word: "grey" },
  { id: "white", word: "white" }
]);
var HAIR_LENGTHS = deepFreeze3([
  { id: "cropped", word: "cropped" },
  { id: "short", word: "short" },
  { id: "shoulder_length", word: "shoulder-length" },
  { id: "long", word: "long" }
]);
var HAIR_TEXTURES = deepFreeze3([
  { id: "straight", word: "" },
  { id: "wavy", word: "wavy" },
  { id: "curly", word: "curly" },
  { id: "coily", word: "coily" }
]);
var HAIR_STYLES = deepFreeze3([
  { id: "loose", word: "" },
  { id: "tied_back", word: " tied back" },
  { id: "braided", word: " in a braid" },
  { id: "bun", word: " in a bun" }
]);
var FACE_SHAPES = deepFreeze3([
  { id: "oval", word: "oval" },
  { id: "round", word: "round" },
  { id: "square", word: "square" },
  { id: "heart_shaped", word: "heart-shaped" },
  { id: "long", word: "long" }
]);
var FACE_FEATURES = deepFreeze3([
  { id: "freckles", word: "is lightly freckled" },
  { id: "glasses", word: "is framed by glasses" },
  { id: "high_cheekbones", word: "has high cheekbones" },
  { id: "strong_jaw", word: "has a strong jaw" },
  { id: "scar", word: "carries a small scar" }
]);
var BUILDS = deepFreeze3([
  { id: "very_slim", short: "very slim", long: "a very slim build" },
  { id: "slim", short: "slim", long: "a slim build" },
  { id: "average", short: "average build", long: "an average build" },
  { id: "sturdy", short: "sturdy", long: "a sturdy build" },
  { id: "broad", short: "broad", long: "a broad build" },
  { id: "heavy_set", short: "heavy-set", long: "a heavy-set build" }
]);
var UPBRINGINGS = deepFreeze3([
  { id: "frontier", word: "on the frontier" },
  { id: "city", word: "in a city" },
  { id: "port_town", word: "in a port town" },
  { id: "farmstead", word: "on a farmstead" }
]);
var REGIONS = deepFreeze3([
  { id: "northreach", name: "Northreach" },
  { id: "saltmere", name: "Saltmere" },
  { id: "ashfield", name: "Ashfield" },
  { id: "greywater", name: "Greywater" }
]);
var PLACES = deepFreeze3([
  { id: "kestrel_ford", name: "Kestrel Ford", regionId: "northreach" },
  { id: "tidewall", name: "Tidewall", regionId: "saltmere" },
  { id: "cinder_hollow", name: "Cinder Hollow", regionId: "ashfield" },
  { id: "millbrook", name: "Millbrook", regionId: "greywater" },
  { id: "haven", name: "Haven", regionId: null }
]);
var PROFESSION_LABELS = deepFreeze3({
  unassigned: "unassigned",
  worker: "worker",
  technician: "technician",
  doctor: "doctor",
  farmer: "farmer",
  security: "security officer",
  manager: "manager",
  trader: "trader",
  advisor: "advisor",
  governor: "governor"
});
var PLAYER_PROFESSIONS = deepFreeze3(["worker", "technician", "doctor", "farmer", "security", "manager", "trader", "advisor"]);
var OUTFITS = deepFreeze3([
  { id: "work_clothes", phrase: "a wide-brimmed hat and work clothes" },
  { id: "canvas_jacket", phrase: "a canvas work jacket and heavy trousers" },
  { id: "padded_vest", phrase: "a padded vest and heavy boots" },
  { id: "reinforced_jacket", phrase: "a reinforced jacket and a lamp helmet" },
  { id: "leather_apron", phrase: "a leather apron over plain clothes" },
  { id: "ledger_vest", phrase: "a neat vest with a ledger at hand" },
  { id: "buttoned_coat", phrase: "a long buttoned coat over practical clothes" },
  { id: "travelling_coat", phrase: "a neat vest over a travelling coat" },
  { id: "plain_practical", phrase: "plain practical clothes" }
]);
var ROLE_OUTFITS = deepFreeze3({
  farm: "work_clothes",
  processor: "canvas_jacket",
  logging: "padded_vest",
  mine: "reinforced_jacket",
  workshop: "leather_apron",
  market: "ledger_vest"
});
var PROFESSION_OUTFITS = deepFreeze3({
  unassigned: "plain_practical",
  worker: "plain_practical",
  technician: "canvas_jacket",
  doctor: "buttoned_coat",
  farmer: "plain_practical",
  security: "plain_practical",
  manager: "plain_practical",
  trader: "travelling_coat",
  advisor: "plain_practical",
  governor: "plain_practical"
});
function deepFreeze3(value) {
  if (value && typeof value === "object") {
    Object.values(value).forEach(deepFreeze3);
    Object.freeze(value);
  }
  return value;
}

// packages/core/src/ntr/invariants.ts
var count12 = (value) => Number.isSafeInteger(value) && value >= 0;
var stat4 = (value) => count12(value) && value <= 100;
var text3 = (value) => typeof value === "string" && value.length > 0 && value.length <= 64 && value.trim() === value;
var known4 = (value, values) => typeof value === "string" && values.includes(value);
var map = (value) => !!value && typeof value === "object" && !Array.isArray(value) && hasWeeklyKeys(value, Object.keys(value));
var laneOrder = ["strangers", "r1", "r2", "r3"];
var kind2 = (value) => value === "harassment" || value === "encounter";
var meter = (value) => hasWeeklyKeys(value, ["live", "core"]) && stat4(value.live) && stat4(value.core) && value.live >= value.core;
function isNtrEventPart(kind3, part) {
  const parts3 = kind3 === "harassment" ? NPC_NTR.body.harassmentParts : kind3 === "encounter" ? NPC_NTR.body.intimacyAct : null;
  return parts3 !== null && typeof part === "string" && Object.hasOwn(parts3, part);
}
function isNpcNtr(raw, week) {
  try {
    if (!count12(week) || week < 1 || !hasWeeklyKeys(raw, [
      "lanes",
      "regulars",
      "sharing",
      "pleas",
      "caught",
      "lastView",
      "planned",
      "choice",
      "discovered",
      "confrontations",
      "letGo",
      "boundaries",
      "lastTier",
      "strayed",
      "lastSceneWeek",
      "doorstep"
    ]) || !(raw.lastSceneWeek === null || count12(raw.lastSceneWeek) && raw.lastSceneWeek >= 1 && raw.lastSceneWeek <= week) || !meter(raw.sharing) || !count12(raw.pleas) || !count12(raw.caught) || raw.caught > NPC_NTR.peek.caughtMax || !(raw.lastView === null || typeof raw.lastView === "string" && Object.hasOwn(NPC_NTR.peek.views, raw.lastView)) || typeof raw.letGo !== "boolean" || typeof raw.strayed !== "boolean" || !known4(raw.lastTier, ["pure", "curious", "willing", "corrupted"])) return false;
    const regulars = readDenseArray(raw.regulars), lanes = readDenseArray(raw.lanes);
    if (!regulars || regulars.length > NPC_NTR.regulars.max || !lanes) return false;
    const ids2 = /* @__PURE__ */ new Set(), names = /* @__PURE__ */ new Set();
    for (const regular of regulars) {
      if (!hasWeeklyKeys(regular, ["id", "name", "socialClass"]) || !known4(regular.id, laneOrder.slice(1)) || ids2.has(regular.id) || !text3(regular.name) || names.has(regular.name) || !known4(regular.socialClass, ["free", "makers", "luminaries", "merchants", "bound"])) return false;
      ids2.add(regular.id);
      names.add(regular.name);
    }
    const ordered = laneOrder.filter((id4) => id4 === "strangers" || ids2.has(id4));
    if (raw.doorstep !== null && (!hasWeeklyKeys(raw.doorstep, ["week", "laneId", "colour"]) || raw.doorstep.week !== week - 1 || week < 2 || !known4(raw.doorstep.laneId, ordered) || !(raw.doorstep.colour === null || isLipstickColour(raw.doorstep.colour)))) return false;
    if (lanes.length !== ordered.length || lanes.some((lane, i) => !hasWeeklyKeys(lane, ["id", "live", "core"]) || lane.id !== ordered[i] || !stat4(lane.live) || !stat4(lane.core) || lane.live < lane.core)) return false;
    if (raw.planned !== null) {
      const planned = raw.planned;
      if (!hasWeeklyKeys(planned, ["week", "kind", "laneId", "venue", "part", "absent"]) || planned.week !== week && planned.week !== week + 1 || !kind2(planned.kind) || !known4(planned.laneId, ordered) || !known4(planned.venue, ["post", ...NPC_NTR.venues]) || typeof planned.part !== "string" || !isNtrEventPart(planned.kind, planned.part) || typeof planned.absent !== "boolean") return false;
    }
    if (!(raw.choice === null || raw.planned !== null && known4(raw.choice, ["intervene", "peek"]))) return false;
    const discovered = readDenseArray(raw.discovered), cards = readDenseArray(raw.confrontations);
    if (!discovered || new Set(discovered).size !== discovered.length || !discovered.every((id4) => known4(id4, ordered)) || !cards || cards.length > NPC_NTR.confrontationsMax) return false;
    if (raw.letGo && (raw.choice !== null || cards.length !== 0)) return false;
    const cardIds = /* @__PURE__ */ new Set();
    for (const card of cards) {
      if (!hasWeeklyKeys(card, ["id", "laneId", "kind", "week"]) || !text3(card.id) || cardIds.has(card.id) || !known4(card.laneId, ordered) || !kind2(card.kind) || !count12(card.week) || card.week < 1 || card.week > week) return false;
      cardIds.add(card.id);
    }
    if (!map(raw.boundaries)) return false;
    return Object.entries(raw.boundaries).every(([id4, boundary]) => ordered.includes(id4) && hasWeeklyKeys(boundary, ["harassment", "encounter"]) && typeof boundary.harassment === "boolean" && typeof boundary.encounter === "boolean");
  } catch {
    return false;
  }
}
function isNpcBody(raw) {
  try {
    if (!map(raw)) return false;
    for (const [part, record3] of Object.entries(raw)) {
      if (!Object.hasOwn(NPC_NTR.body.parts, part) || !hasWeeklyKeys(record3, ["acts", "how"]) || !map(record3.acts) || !hasWeeklyKeys(record3.how, ["together", "cheating", "shared"]) || !count12(record3.how.together) || !count12(record3.how.cheating) || !count12(record3.how.shared)) return false;
      let sum = 0n;
      for (const [act, partners] of Object.entries(record3.acts)) {
        if (act !== "earlier" && !NPC_NTR.body.parts[part].includes(act) || !map(partners) || !Object.keys(partners).length) return false;
        for (const [partner, total] of Object.entries(partners)) {
          if (!known4(partner, ["player", ...laneOrder]) || !count12(total) || total === 0) return false;
          sum += BigInt(total);
        }
      }
      if (sum === 0n || sum !== BigInt(record3.how.together) + BigInt(record3.how.cheating) + BigInt(record3.how.shared)) return false;
    }
    return true;
  } catch {
    return false;
  }
}

// packages/core/src/condition/invariants.ts
var integer2 = (value, min, max = Number.MAX_SAFE_INTEGER) => Number.isSafeInteger(value) && value >= min && value <= max;
function isNpcCondition(raw, week) {
  try {
    if (!integer2(week, 1) || !hasWeeklyKeys(raw, [
      "parts",
      "marks",
      "perfume",
      "surgeryWeek",
      "basics",
      "lustOpen",
      "pheromoneUntil",
      "gear",
      "doses",
      "loveGain",
      "berserkUntil",
      "bookWeek",
      "lipstick",
      "prints",
      "smearWeek"
    ]) || !hasWeeklyKeys(raw.parts, ["hand", "mouth", "breast", "vagina", "ass"]) || !hasWeeklyKeys(raw.basics, ["rags", "bra", "panties"]) || !hasWeeklyKeys(raw.gear, ["nipple", "vagina", "anus", "mouth"]) || !hasWeeklyKeys(raw.doses, ["lust", "love", "berserker", "mindbreak"])) return false;
    const pastWeek = (value) => value === null || integer2(value, 1, week);
    if (!(raw.smearWeek === null || raw.smearWeek === week) || !isLipPrints(raw.prints, week, NPC_CONDITION.marks.regions) || !(raw.lipstick === null || hasWeeklyKeys(raw.lipstick, ["colour", "untilWeek"]) && isLipstickColour(raw.lipstick.colour) && integer2(raw.lipstick.untilWeek, week) && raw.lipstick.untilWeek - week < (raw.lipstick.colour === "strawberry" ? NPC_LIPSTICK.colours.strawberry.weeks : NPC_LIPSTICK.weeks))) return false;
    if (!pastWeek(raw.surgeryWeek) || !Object.values(raw.basics).every((value) => typeof value === "boolean")) return false;
    const comingWeek = (value) => value === null || integer2(value, week);
    if (!integer2(raw.lustOpen, 0, 100) || !comingWeek(raw.pheromoneUntil) || !comingWeek(raw.berserkUntil) || !pastWeek(raw.bookWeek) || !Object.values(raw.doses).every(pastWeek) || !integer2(raw.loveGain, 0, NPC_CONDITION.potions["love-potion"].affection) || raw.loveGain > 0 && raw.doses.love !== week) return false;
    for (const worn of Object.values(raw.gear))
      if (worn !== null && (!hasWeeklyKeys(worn, ["itemId", "weeks"]) || !integer2(worn.itemId, 1) || !integer2(worn.weeks, 1))) return false;
    for (const part of Object.values(raw.parts)) {
      if (!hasWeeklyKeys(part, ["wear", "worn", "permanent", "load", "careWeek"]) || !integer2(part.wear, 0, 100) || !integer2(part.worn, 0, NPC_CONDITION.wear.permanentWeeks - 1) || typeof part.permanent !== "boolean" || part.permanent && part.wear < NPC_CONDITION.wear.levels[2] || !integer2(part.load, 0) || !pastWeek(part.careWeek)) return false;
    }
    const marks = readDenseArray(raw.marks);
    if (!marks || marks.length > NPC_CONDITION.marks.max) return false;
    for (const mark of marks) {
      if (!hasWeeklyKeys(mark, ["region", "kind", "untilWeek"]) || !NPC_CONDITION.marks.regions.some((region) => region === mark.region) || !NPC_CONDITION.marks.kinds.some((kind3) => kind3 === mark.kind) || !integer2(mark.untilWeek, week)) return false;
    }
    return raw.perfume === null || hasWeeklyKeys(raw.perfume, ["kind", "untilWeek"]) && (raw.perfume.kind === "fresh" || raw.perfume.kind === "rose") && integer2(raw.perfume.untilWeek, week);
  } catch {
    return false;
  }
}

// packages/core/src/world/npc.ts
var CHARACTER_KEYS = ["id", "name", "gender", "age", "occupation", "socialClass", "legalStatus", "needs", "emotions", "relationshipToPlayer", "memories", "skills", "health"];
var GENDERS = ["female", "male", "other"];
var OCCUPATIONS = ["unassigned", "worker", "technician", "doctor", "farmer", "security", "manager", "trader", "advisor", "governor"];
var SOCIAL_CLASSES = ["lower", "common", "skilled", "administrative", "elite"];
var LEGAL_STATUSES = ["citizen", "free_resident", "contract_bound", "enslaved", "prisoner", "outsider"];
var text4 = (v) => typeof v === "string" && v.length > 0 && v.length <= 64 && v.trim() === v;
var stat5 = (v) => typeof v === "number" && Number.isFinite(v) && v >= 0 && v <= 100;
var stats = (v, keys2) => hasWeeklyKeys(v, keys2) && keys2.every((k) => stat5(v[k]));
var oneOf2 = (v, values) => typeof v === "string" && values.includes(v);
function managerSlotTileIds(city) {
  return city.tiles.filter((t) => t.building && NPC_MANAGER_BUILDING_TYPES.includes(t.building.typeId)).map((t) => t.id);
}
function isNamedCharacterRecord(c) {
  try {
    if (!hasWeeklyKeys(c, CHARACTER_KEYS) || !text4(c.id) || !text4(c.name) || !oneOf2(c.gender, GENDERS) || !Number.isSafeInteger(c.age) || c.age < 0 || !oneOf2(c.occupation, OCCUPATIONS) || !oneOf2(c.socialClass, SOCIAL_CLASSES) || !oneOf2(c.legalStatus, LEGAL_STATUSES) || !stat5(c.health) || !stats(c.needs, REQUIRED_NEEDS) || !stats(c.emotions, REQUIRED_EMOTIONS) || !stats(c.skills, REQUIRED_SKILLS) || !stats(c.relationshipToPlayer, REQUIRED_RELATIONSHIP)) return false;
    return readDenseArray(c.memories)?.length === 0;
  } catch {
    return false;
  }
}
function isWorldNpcList(raw, city) {
  return validNpcList(raw, city, false);
}
function validNpcList(raw, city, historical, complete = true) {
  try {
    const list3 = readDenseArray(raw);
    if (!list3 || list3.length > P7B_TRIAL.npcCap) return false;
    const slots = managerSlotTileIds(city), traitIds = WORLD_TRAITS.map((t) => t.id), ids2 = /* @__PURE__ */ new Set(), posts = /* @__PURE__ */ new Set();
    const names = /* @__PURE__ */ new Set(), residents = /* @__PURE__ */ new Map(), counts = /* @__PURE__ */ new Map(), leads = /* @__PURE__ */ new Map();
    const buildings = new Map(city.tiles.map((t) => [t.id, t.building]));
    for (const npc of list3) {
      const keys2 = ["character", "traits", "postTileId", "life", "household"];
      if (!hasWeeklyKeys(npc, historical ? keys2 : [...keys2, "interaction", "intent", "arc", "secret", "ntr", "body", "condition", "postLead"]) || !isNpcLife(npc.life)) return false;
      if (!historical && (!isNpcInteraction(npc.interaction) || !(npc.interaction.lastRefusedWeek === null || npc.interaction.lastRefusedWeek <= city.world.week) || !(npc.intent === null || isNpcIntent(npc.intent) && npc.intent.week <= city.world.week) || !isNpcArc(npc.arc) || npc.arc.stageWeek > city.world.week || !(npc.secret === null || isNpcSecret(npc.secret) && npc.secret.sinceWeek <= city.world.week) || !isNpcNtr(npc.ntr, city.world.week) || !isNpcBody(npc.body) || !isNpcCondition(npc.condition, city.world.week) || !Object.values(npc.condition.gear).every((worn) => worn === null || worn.itemId < (city.society?.items.nextItemId ?? 1)))) return false;
      const household = npc.household;
      const validateHousehold = historical ? isHistoricalNpcHousehold : isNpcHousehold;
      if (!validateHousehold(household)) return false;
      const c = npc.character, traits = readDenseArray(npc.traits);
      if (!isNamedCharacterRecord(c) || c.gender !== "female" || c.age < CHARACTER_LIMITS.ageMin || npcAge(npc.life, city.world.week) < CHARACTER_LIMITS.ageMin || !Number.isInteger(c.relationshipToPlayer.affection) || ids2.has(c.id) || names.has(c.name)) return false;
      const ntr = npc.ntr;
      if (!historical && ntr.planned !== null && (household.home === "estate-1" || !ntr.strayed && Math.floor((c.relationshipToPlayer.affection + c.relationshipToPlayer.attraction) / 2) < NPC_NTR.gate.bondMin)) return false;
      if (c.legalStatus !== (household.status === "slave" ? "enslaved" : "contract_bound") || household.boughtWeek > city.world.week) return false;
      if (!traits || !traits.every((t) => oneOf2(t, traitIds)) || new Set(traits).size !== traits.length) return false;
      const capacity = homeBeds(city, household.home);
      const used = (residents.get(household.home) ?? 0) + 1;
      if (used > capacity) return false;
      residents.set(household.home, used);
      const post = npc.postTileId;
      if (!historical && (typeof npc.postLead !== "boolean" || post === null && npc.postLead)) return false;
      if (post !== null && (household.home === "estate-1" || typeof post !== "string" || !slots.includes(post) || historical && posts.has(post))) return false;
      ids2.add(c.id);
      names.add(c.name);
      if (post !== null) {
        posts.add(post);
        const used2 = (counts.get(post) ?? 0) + 1;
        counts.set(post, used2);
        leads.set(post, (leads.get(post) ?? 0) + Number(npc.postLead));
        const b2 = buildings.get(post);
        if (!historical && complete && (!b2 || used2 > postPlaces(b2.typeId, b2.level))) return false;
      }
    }
    if (!historical && complete && [...posts].some((id4) => leads.get(id4) !== 1)) return false;
    return historical || !complete || isMansionState(city.society?.mansion, city, list3);
  } catch {
    return false;
  }
}
function isNpcWorldSessionState(raw) {
  try {
    return hasWeeklyKeys(raw, ["city", "outside", "npcs", "bonds"]) && isWorldSessionState({ city: raw.city, outside: raw.outside }) && isWorldNpcList(raw.npcs, raw.city) && isNpcBondList(raw.bonds, raw.npcs) && raw.bonds.every((bond) => bond.since <= raw.city.world.week);
  } catch {
    return false;
  }
}
function createNpcWorldSession(seed, difficulty = "normal") {
  const base = createWorldSession(seed, difficulty);
  if (!base.success) return base;
  return { success: true, value: { ...base.value, npcs: [], bonds: [] } };
}

// packages/core/src/data/validate.ts
var fail = (ref, field, rule) => {
  throw new CatalogError(ref, field, rule);
};
var child = (field, key) => field ? `${field}.${key}` : key;
var integer3 = (value, ref, field) => {
  if (!Number.isSafeInteger(value))
    fail(ref, field, "expected integer");
};
var nonnegative2 = (value, ref, field) => {
  if (!Number.isSafeInteger(value) || value < 0)
    fail(ref, field, "expected integer >= 0");
};
var positive4 = (value, ref, field) => {
  if (!Number.isSafeInteger(value) || value <= 0)
    fail(ref, field, "expected integer > 0");
};
var integerInRange = (min, max) => (value, ref, field) => {
  if (!Number.isSafeInteger(value) || value < min || value > max)
    fail(ref, field, "expected integer in [" + min + ", " + max + "]");
};
var probability = (value, ref, field) => {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0 || value > 1)
    fail(ref, field, "expected number in [0, 1]");
};
var text5 = (value, ref, field) => {
  if (typeof value !== "string" || !value.trim())
    fail(ref, field, "expected nonempty string");
};
var boolean = (value, ref, field) => {
  if (typeof value !== "boolean")
    fail(ref, field, "expected boolean");
};
function oneOf3(...values) {
  return (value, ref, field) => {
    if (!values.includes(value))
      fail(ref, field, `expected ${values.join(" | ")}`);
  };
}
var literal = (value) => oneOf3(value);
var optional = (rule) => (value, ref, field) => {
  if (value !== void 0)
    rule(value, ref, field);
};
function record2(value, ref, field) {
  if (!value || typeof value !== "object" || Array.isArray(value) || Object.getPrototypeOf(value) !== Object.prototype)
    fail(ref, field, "expected object");
  return value;
}
function object(shape) {
  return (value, ref, field) => {
    const fields = record2(value, ref, field);
    for (const key of Object.keys(fields))
      if (!Object.hasOwn(shape, key))
        fail(ref, child(field, key), "unexpected field");
    for (const [key, rule] of Object.entries(shape))
      rule(Object.hasOwn(fields, key) ? fields[key] : void 0, ref, child(field, key));
  };
}
function tuple(rules) {
  return (value, ref, field) => {
    if (!Array.isArray(value) || value.length !== rules.length)
      fail(ref, field, `expected array of length ${rules.length}`);
    rules.forEach((rule, i) => rule(value[i], ref, child(field, String(i))));
  };
}
function list2(rule) {
  return (value, ref, field) => {
    if (!Array.isArray(value) || value.length === 0)
      fail(ref, field, "expected nonempty array");
    value.forEach((v, i) => rule(v, ref, child(field, String(i))));
  };
}
var buildingSchema = object({
  name: text5,
  operation: oneOf3("farm", "processor", "logging", "mine", "goods", "market", "society", "wool", "herbs", "stone", "cloth"),
  terrain: list2(oneOf3("fertile", "pasture", "meadow", "forest", "ore", "rock", "plain", "town")),
  maxLevel: positive4,
  maxWorkers: nonnegative2,
  cost: object({
    gold: nonnegative2,
    wood: nonnegative2,
    iron: nonnegative2
  }),
  upkeepMilli: nonnegative2
});
var tier = oneOf3("housing", "service", "specialist", "slum", "estate");
var societyBuildingSchema = object({
  tier,
  alsoTier: optional(tier),
  staff: oneOf3("basic", "makers", "luminaries", "merchants", null),
  reserved: boolean,
  npcBeds: optional(list2(positive4)),
  housing: optional(object({
    class: oneOf3("free", "makers", "luminaries", "merchants", "elite", "bound"),
    byLevel: list2(nonnegative2)
  }))
});
var stance = oneOf3("for", "against", "neutral");
var classEffects = object({
  free: optional(integer3),
  makers: optional(integer3),
  luminaries: optional(integer3),
  merchants: optional(integer3)
});
var lawSchema = object({
  name: text5,
  tag: oneOf3("light", "dark", null),
  stances: object({
    free: stance,
    makers: stance,
    luminaries: stance,
    merchants: stance
  }),
  effect: object({
    securityTarget: optional(integer3),
    crimeTarget: optional(integer3),
    authorityTarget: optional(integer3),
    satisfaction: optional(classEffects),
    desperation: optional(integer3),
    tension: optional(integer3),
    taxBps: optional(integer3),
    costMilli: optional(nonnegative2),
    incomeMilli: optional(nonnegative2)
  })
});
var lawTrialSchema = object({
  "maxActive": nonnegative2,
  "eliteWeight": nonnegative2,
  "payMilliPerVote": nonnegative2,
  "force": object({
    "satisfaction": integer3,
    "tension": nonnegative2,
    "standing": integer3,
    "minSecurity": nonnegative2
  }),
  "promise": object({
    "weeks": nonnegative2,
    "keptAuthority": nonnegative2,
    "brokenSatisfaction": integer3,
    "brokenTension": nonnegative2
  }),
  "repeal": object({
    "authority": integer3,
    "cooldownWeeks": nonnegative2
  }),
  "corruptionPerTag": nonnegative2
});
var lawMessagesSchema = object({
  CARD_PENDING: text5,
  UNKNOWN_LAW: text5,
  TOWN_HALL_CLOSED: text5,
  VOTE_USED: text5,
  LAW_ACTIVE: text5,
  LAW_SLOTS_FULL: text5,
  LAW_COOLDOWN: text5,
  LOBBY_INVALID: text5,
  VOTE_SHORT: text5,
  LAW_INACTIVE: text5
});
var normalDifficultyBps = (value, ref, field) => {
  if (value !== 1e4) fail(ref, field, "must be 10000");
};
var difficultyProfileRule = (bps2, levyMoneyBps = bps2, robberySafeBps = bps2) => object({ taxBps: bps2, goodsPriceBps: bps2, lawPayBps: bps2, upkeepBps: bps2, levyMoneyBps, robberySafeBps });
var tuningSchemas = {
  DIFFICULTY_TRIAL: object({
    marker: literal("TRIAL"),
    profiles: object({ normal: difficultyProfileRule(normalDifficultyBps), easy: difficultyProfileRule(nonnegative2, positive4, integerInRange(1, 1e5)) })
  }),
  PURSE_TRIAL: object({
    marker: literal("TRIAL"),
    levyMaxPercent: literal(20),
    levyFreePercent: literal(2),
    levySatisfactionBpsPerPoint: nonnegative2,
    donateSatisfactionPerGoldMilli: probability,
    donateSatisfactionCapPerWeek: integerInRange(0, 100),
    robberySafeBaseMilli: nonnegative2,
    robberySafePerSecurityMilli: nonnegative2,
    robberyChanceBpsPerGold: integerInRange(1, 1e4),
    robberyChanceCapBps: integerInRange(1, 1e4),
    robberyRansomBps: integerInRange(0, 1e4),
    robberyLossBps: integerInRange(1, 1e4),
    robberyChaseSecurityMin: integerInRange(0, 100),
    robberyChaseSuccessBpsPerSecurity: integerInRange(1, 1e4)
  }),
  "ORDER_TRIAL": object({
    "newGame": object({
      "security": nonnegative2,
      "crime": nonnegative2,
      "authority": nonnegative2
    }),
    "drift": object({
      "security": nonnegative2,
      "crime": nonnegative2,
      "authority": nonnegative2
    }),
    "security": object({
      "base": nonnegative2,
      "perWallRing": nonnegative2,
      "watchHouseByLevel": tuple([
        nonnegative2,
        nonnegative2
      ]),
      "slumWatchHouseBonus": nonnegative2,
      "patrolsNumerator": nonnegative2,
      "patrolsDenominator": positive4,
      "barracksPerWorker": nonnegative2,
      "drilledPerWorker": nonnegative2,
      "residentsPerPoint": nonnegative2,
      "slumPenalty": nonnegative2,
      "darkPenalty": nonnegative2
    }),
    "crime": object({
      "base": nonnegative2,
      "perSlum": nonnegative2,
      "desperationDivisor": positive4,
      "dark": nonnegative2,
      "light": integer3,
      "securityDivisor": positive4
    }),
    "authority": object({
      "base": nonnegative2,
      "securityDivisor": positive4,
      "crimeDivisor": positive4,
      "townHall": nonnegative2,
      "satisfactionDivisor": positive4,
      "tensionDivisor": positive4
    }),
    "theft": object({
      "threshold": nonnegative2,
      "bpsPerPoint": nonnegative2
    }),
    "tensionDivisor": positive4,
    "satisfactionLoss": tuple([
      object({
        "crime": nonnegative2,
        "loss": nonnegative2
      }),
      object({
        "crime": nonnegative2,
        "loss": nonnegative2
      })
    ]),
    "tax": object({
      "bpsPerPoint": nonnegative2
    }),
    "immigration": object({
      "halveBelow": nonnegative2,
      "bonusAtOrAbove": nonnegative2
    }),
    "bands": object({
      "lowMax": nonnegative2,
      "fairMax": nonnegative2
    })
  }),
  "GARRISON_TRIAL": object({
    "securityPerStep": positive4,
    "soldiersPerStep": positive4,
    "cap": nonnegative2
  }),
  "CRIME_TRIAL": object({
    "baseChance": nonnegative2,
    "idleWatchHouse": nonnegative2,
    "bands": object({
      "minorMax": nonnegative2,
      "seriousMax": nonnegative2
    }),
    "weights": object({
      "robbery": nonnegative2,
      "smear": nonnegative2,
      "raid": nonnegative2,
      "assassination": nonnegative2
    }),
    "assassinationMinCrime": nonnegative2,
    "robberyBps": object({
      "minor": nonnegative2,
      "serious": nonnegative2,
      "severe": nonnegative2
    }),
    "smear": object({
      "minor": nonnegative2,
      "serious": nonnegative2,
      "severe": nonnegative2
    }),
    "raidDeaths": object({
      "minor": nonnegative2,
      "serious": nonnegative2,
      "severe": nonnegative2
    }),
    "fatal": object({
      "minCrime": nonnegative2,
      "maxSecurity": nonnegative2,
      "chance": probability
    }),
    "wound": object({
      "health": nonnegative2,
      "standing": nonnegative2,
      "authority": nonnegative2
    }),
    "standing": object({
      "newGame": nonnegative2,
      "drift": nonnegative2,
      "authorityDivisor": positive4
    })
  }),
  "CRISIS_TRIAL": object({
    "warningTension": nonnegative2,
    "demandHungerWeeks": nonnegative2,
    "happinessBelow": nonnegative2,
    "protest": object({
      "minWeeks": nonnegative2,
      "tension": nonnegative2
    }),
    "rebellion": object({
      "minWeeks": nonnegative2,
      "tension": nonnegative2
    }),
    "finalWeeks": nonnegative2,
    "calmWeeksToStepDown": nonnegative2,
    "pay": object({
      "demand": object({
        "milliPerResident": nonnegative2,
        "tension": integer3
      }),
      "protest": object({
        "milliPerResident": nonnegative2,
        "tension": integer3
      }),
      "rebellion": object({
        "milliPerResident": nonnegative2,
        "tension": integer3
      })
    }),
    "promise": object({
      "weeks": nonnegative2,
      "kept": object({
        "demand": integer3,
        "protest": integer3,
        "rebellion": integer3
      }),
      "keptAuthority": nonnegative2,
      "brokenTension": nonnegative2,
      "brokenAuthority": integer3
    }),
    "force": object({
      "security": object({
        "demand": nonnegative2,
        "protest": nonnegative2,
        "rebellion": nonnegative2
      }),
      "tension": object({
        "demand": integer3,
        "protest": integer3,
        "rebellion": integer3
      }),
      "authority": nonnegative2,
      "crime": nonnegative2,
      "satisfaction": integer3
    }),
    "refuse": object({
      "tension": nonnegative2
    })
  }),
  "SOCIETY_TRIAL": object({
    "rulesetId": literal("tile-society-23"),
    "standing": nonnegative2,
    "laws": object({
      "active": tuple([]),
      "votedWeek": literal(null),
      "repealedUntil": object({}),
      "promise": literal(null)
    }),
    "order": object({
      "security": nonnegative2,
      "crime": nonnegative2,
      "authority": nonnegative2
    }),
    "crisis": object({
      "fallCause": literal(null),
      "stage": literal("none"),
      "weeksInStage": nonnegative2,
      "hungerStreak": nonnegative2,
      "calmStreak": nonnegative2,
      "promise": literal(null),
      "lastChoice": literal(null)
    }),
    "pendingCard": literal(null),
    "stocksMilli": object({
      "stone": nonnegative2,
      "wool": nonnegative2,
      "cloth": nonnegative2,
      "herbs": nonnegative2
    }),
    "outside": object({
      "field-1": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      }),
      "plain-1": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      }),
      "forest-1": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": nonnegative2,
        "capMilli": nonnegative2,
        "deepShaft": boolean
      }),
      "ore-1": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": nonnegative2,
        "capMilli": nonnegative2,
        "deepShaft": boolean
      }),
      "plain-2": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      }),
      "plain-3": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      }),
      "forest-2": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": nonnegative2,
        "capMilli": nonnegative2,
        "deepShaft": boolean
      }),
      "ore-2": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": nonnegative2,
        "capMilli": nonnegative2,
        "deepShaft": boolean
      }),
      "field-2": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      }),
      "plain-4": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      }),
      "field-3": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      }),
      "field-4": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      }),
      "pasture-1": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      }),
      "pasture-2": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      }),
      "meadow-1": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      }),
      "meadow-2": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      }),
      "forest-3": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": nonnegative2,
        "capMilli": nonnegative2,
        "deepShaft": boolean
      }),
      "rock-1": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": nonnegative2,
        "capMilli": nonnegative2,
        "deepShaft": boolean
      }),
      "rock-2": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": nonnegative2,
        "capMilli": nonnegative2,
        "deepShaft": boolean
      }),
      "plain-5": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      }),
      "field-5": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      }),
      "pasture-3": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      }),
      "meadow-3": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      }),
      "forest-4": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": nonnegative2,
        "capMilli": nonnegative2,
        "deepShaft": boolean
      }),
      "forest-5": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": nonnegative2,
        "capMilli": nonnegative2,
        "deepShaft": boolean
      }),
      "ore-3": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": nonnegative2,
        "capMilli": nonnegative2,
        "deepShaft": boolean
      }),
      "ore-4": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": nonnegative2,
        "capMilli": nonnegative2,
        "deepShaft": boolean
      }),
      "rock-3": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": nonnegative2,
        "capMilli": nonnegative2,
        "deepShaft": boolean
      }),
      "plain-6": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      }),
      "plain-7": object({
        "wild": boolean,
        "clearMilli": nonnegative2,
        "clearWorkers": nonnegative2,
        "clearPaid": boolean,
        "depositMilli": literal(null),
        "capMilli": literal(null),
        "deepShaft": boolean
      })
    }),
    "research": object({
      "topic": literal(null),
      "progressMilli": object({
        "deep-mining": nonnegative2,
        "watch-patrols": nonnegative2,
        "barracks-drill": nonnegative2
      }),
      "paid": tuple([]),
      "completed": tuple([])
    }),
    "classes": object({
      "free": nonnegative2,
      "makers": object({
        "common": nonnegative2,
        "elite": nonnegative2
      }),
      "luminaries": object({
        "common": nonnegative2,
        "elite": nonnegative2
      }),
      "merchants": object({
        "common": nonnegative2,
        "elite": nonnegative2
      }),
      "bound": object({
        "free": nonnegative2,
        "makers": nonnegative2,
        "luminaries": nonnegative2,
        "merchants": nonnegative2
      })
    }),
    "satisfaction": object({
      "free": nonnegative2,
      "makers": nonnegative2,
      "luminaries": nonnegative2,
      "merchants": nonnegative2,
      "bound": nonnegative2
    }),
    "desperation": nonnegative2,
    "tension": nonnegative2,
    "debtPressure": object({
      "free": nonnegative2,
      "makers": nonnegative2,
      "luminaries": nonnegative2,
      "merchants": nonnegative2
    }),
    "corruption": nonnegative2,
    "luxuryStockMilli": nonnegative2,
    "training": object({
      "target": literal(null),
      "progressMilli": nonnegative2
    }),
    "wallRing": nonnegative2
  }),
  "GOODS_STOCK_TRIAL": object({
    "initialFoodMilli": nonnegative2,
    "initialGoodsMilli": nonnegative2,
    "initialGoldMilli": nonnegative2,
    "woodPerBatchMilli": nonnegative2,
    "goodsPerBatchMilli": nonnegative2,
    "capacityPerLevelMilli": nonnegative2,
    "goldPerGoodsMilli": nonnegative2
  }),
  "TILE_TRIAL_BALANCE": object({
    "initialWoodMilli": nonnegative2,
    "initialIronMilli": nonnegative2,
    "initialHappiness": nonnegative2,
    "loggingWoodPerWorker": nonnegative2,
    "mineIronPerWorker": nonnegative2,
    "goodsDemandPerResident": nonnegative2,
    "taxGoldPerResident": nonnegative2,
    "goldPerServiceMilli": nonnegative2,
    "foodDemandPerResident": nonnegative2
  }),
  "IMMIGRATION_TRIAL_DEFAULTS": object({
    "foodSupportBps": nonnegative2,
    "catchupBps": nonnegative2,
    "weeklyCapBps": nonnegative2
  }),
  "OUTSIDE_TRIAL": object({
    "deposit": object({
      "forest": nonnegative2,
      "ore": nonnegative2,
      "rock": nonnegative2
    }),
    "forestRegrowMilli": nonnegative2,
    "clearWork": object({
      "fertile": nonnegative2,
      "pasture": nonnegative2,
      "meadow": nonnegative2,
      "plain": nonnegative2,
      "forest": nonnegative2,
      "ore": nonnegative2,
      "rock": nonnegative2
    }),
    "clearFeeGoldMilli": nonnegative2,
    "forestClearWoodMilli": nonnegative2,
    "perWorker": object({
      "wool": nonnegative2,
      "herbs": nonnegative2,
      "stone": nonnegative2
    }),
    "weaver": object({
      "woolPerBatchMilli": nonnegative2,
      "clothPerBatchMilli": nonnegative2
    }),
    "workshopClothRecipe": object({
      "woodMilli": nonnegative2,
      "clothMilli": nonnegative2
    }),
    "hospitalHerbsPerLevelMilli": nonnegative2,
    "storage": object({
      "baseMilli": nonnegative2,
      "warehousePerLevelMilli": nonnegative2
    }),
    "research": object({
      "deep-mining": object({
        "workMilli": nonnegative2,
        "goldMilli": nonnegative2
      }),
      "watch-patrols": object({
        "workMilli": nonnegative2,
        "goldMilli": nonnegative2
      }),
      "barracks-drill": object({
        "workMilli": nonnegative2,
        "goldMilli": nonnegative2
      })
    }),
    "deepShaft": object({
      "stoneMilli": nonnegative2,
      "woodMilli": nonnegative2,
      "goldMilli": nonnegative2,
      "depositBonusMilli": nonnegative2,
      "outputBps": nonnegative2
    }),
    "wallRing3StoneMilli": nonnegative2,
    "level3StoneMilli": nonnegative2
  }),
  RING4_TRIAL: object({
    goldMilli: nonnegative2,
    woodMilli: nonnegative2,
    ironMilli: nonnegative2,
    stoneFactor: (value, ref, field) => {
      if (typeof value !== "number" || !Number.isFinite(value) || value <= 0)
        fail(ref, field, "expected finite number > 0");
    }
  }),
  RETAINERS_HALL_TRIAL: object({ maxPerCity: positive4 }),
  SOCIETY_RING4_PLOTS: object({
    housing: tuple(["house-12", "house-13", "house-14"].map(literal)),
    service: tuple(["service-7", "service-8"].map(literal)),
    specialist: tuple(["spec-11", "spec-12"].map(literal)),
    slum: tuple(["slum-7", "slum-8", "slum-9"].map(literal))
  })
};

// packages/core/src/wander/invariants.ts
var count13 = (n) => Number.isSafeInteger(n) && n >= 0;
var meter2 = (n) => count13(n) && n <= 100;
var parts2 = ["hand", "mouth", "breast", "vagina", "ass"];
function isWanderState(raw, { city, npcs }) {
  return validWander(raw, city.world.week, { city, npcs });
}
function isWanderRecord(raw, week) {
  return validWander(raw, week);
}
function hasWanderLogProof(wander, { city, npcs, actions }) {
  const week = city.world.week;
  if (actions.week !== week) return wander.known.length === 0 && wander.meeting === null && !actions.entries.some((entry) => entry.action === "goOut" || entry.action === "visit" || entry.action === "persuade");
  const visits = /* @__PURE__ */ new Map();
  for (const entry of actions.entries) {
    if (entry.action !== "visit" && entry.action !== "persuade") continue;
    const key = entry.npcId && cityKey(entry.npcId);
    if (!key || key.week > week) return false;
    const used = (visits.get(entry.npcId) ?? 0) + 1;
    if (used > NPC_WANDER.actionsPerWeek) return false;
    visits.set(entry.npcId, used);
  }
  const rows = [...wander.known, ...wander.meeting ? [wander.meeting] : []];
  const ids2 = [
    ...rows.map((row2) => row2.id),
    ...npcs.map((npc) => npc.character.id),
    ...city.society?.acquisition.departures.map((row2) => row2.id) ?? []
  ];
  for (const id4 of ids2) {
    const key = cityKey(id4);
    if (key?.week === week && actions.entries[key.slot]?.action !== "goOut") return false;
  }
  const husbands = /* @__PURE__ */ new Set();
  for (const row2 of rows) {
    if (husbands.has(row2.husband.name)) return false;
    husbands.add(row2.husband.name);
    const key = cityKey(row2.id);
    const used = visits.get(row2.id) ?? 0;
    if (used && (row2.card || row2.awayUntil !== null)) return false;
    if (row2.card && row2.payments >= week - key.week) return false;
    const intimacy = Object.values(row2.intimacy).reduce((sum, value) => sum + value, 0);
    if (intimacy > NPC_WANDER.actionsPerWeek * (week - key.week) + used) return false;
  }
  return true;
}
function validWander(raw, week, context) {
  try {
    if (!hasWeeklyKeys(raw, ["bonus", "meeting", "known"]) || !count13(raw.bonus) || raw.bonus > NPC_WANDER.bonusCap || raw.bonus % NPC_WANDER.emptyBonus) return false;
    const known5 = readDenseArray(raw.known);
    if (!known5 || known5.length > NPC_WANDER.knownMax) return false;
    const rows = [...known5, ...raw.meeting === null ? [] : [raw.meeting]];
    if (raw.meeting !== null && (known5.length >= NPC_WANDER.knownMax || context && context.city.phase !== "planning")) return false;
    if (rows.length === 0) return true;
    const departures = context?.city.society?.acquisition.departures ?? [];
    const ids2 = /* @__PURE__ */ new Set([...context?.npcs.map((n) => n.character.id) ?? [], ...departures.map((row2) => row2.id)]);
    const names = /* @__PURE__ */ new Set([...context?.npcs.map((n) => n.character.name) ?? [], ...departures.map((row2) => row2.name)]);
    const husbands = /* @__PURE__ */ new Set();
    for (const row2 of rows) {
      if (!hasWeeklyKeys(row2, [
        "id",
        "place",
        "nameSalt",
        "husband",
        "likes",
        "affection",
        "trust",
        "suspicion",
        "lastMetWeek",
        "awayUntil",
        "askFrom",
        "payments",
        "warned",
        "card",
        "intimacy",
        "lipstick"
      ]) || typeof row2.id !== "string" || ids2.has(row2.id) || !["market", "tavern", "streets"].includes(row2.place) || !count13(row2.nameSalt) || row2.nameSalt > ACQUISITION_NAME_SALT_MAX || !["gifts", "company"].includes(row2.likes) || !meter2(row2.affection) || !meter2(row2.trust) || !meter2(row2.suspicion) || !count13(row2.lastMetWeek) || row2.lastMetWeek < 1 || row2.lastMetWeek > week || row2.awayUntil !== null && !count13(row2.awayUntil) || row2.askFrom !== null && !count13(row2.askFrom) || !count13(row2.payments) || typeof row2.warned !== "boolean" || typeof row2.card !== "boolean") return false;
      const key = cityKey(row2.id);
      if (!key || key.week > week || row2.lastMetWeek < key.week || week - row2.lastMetWeek > NPC_WANDER.leaveAfterWeeks || row2.payments > week - key.week || row2.awayUntil !== null && (row2.awayUntil < week || row2.awayUntil >= week + NPC_WANDER.husband.backOff.weeks) || row2.askFrom !== null && row2.askFrom > week + NPC_WANDER.persuade.waitWeeks || row2.card && (row2.suspicion !== NPC_WANDER.suspicion.cardAt || row2.awayUntil !== null)) return false;
      if (!hasWeeklyKeys(row2.husband, ["name", "socialClass"]) || typeof row2.husband.name !== "string" || !row2.husband.name || row2.husband.name.length > 64 || row2.husband.name.trim() !== row2.husband.name || !["free", "makers", "merchants", "luminaries", "bound"].includes(row2.husband.socialClass)) return false;
      if (known5.includes(row2)) {
        if (husbands.has(row2.husband.name)) return false;
        husbands.add(row2.husband.name);
      }
      if (!row2.intimacy || typeof row2.intimacy !== "object" || !hasWeeklyKeys(row2.intimacy, Object.keys(row2.intimacy)) || !Object.entries(row2.intimacy).every(([key2, n]) => parts2.includes(key2) && count13(n))) return false;
      if (Object.values(row2.intimacy).reduce((sum, n) => sum + n, 0) > NPC_WANDER.actionsPerWeek * (week - key.week + 1)) return false;
      if (row2 === raw.meeting && (key.week !== week || row2.lastMetWeek !== week || row2.affection < NPC_WANDER.start.affection[0] || row2.affection > NPC_WANDER.start.affection[1] || row2.trust !== NPC_WANDER.start.trust || row2.suspicion !== 0 || row2.payments !== 0 || row2.awayUntil !== null || row2.askFrom !== null || row2.warned || row2.card || Object.keys(row2.intimacy).length !== 0 || row2.lipstick !== null)) return false;
      if (row2.lipstick !== null && (!hasWeeklyKeys(row2.lipstick, ["colour", "untilWeek"]) || !isLipstickColour(row2.lipstick.colour) || !count13(row2.lipstick.untilWeek) || row2.lipstick.untilWeek < week || row2.lipstick.untilWeek - week >= (row2.lipstick.colour === "strawberry" ? NPC_LIPSTICK.colours.strawberry.weeks : NPC_LIPSTICK.weeks))) return false;
      if (context) {
        const name2 = cityNpcName(context.city.world.worldMetadata.worldSeed, key.week, key.slot, row2.nameSalt);
        if (names.has(name2)) return false;
        names.add(name2);
      }
      ids2.add(row2.id);
    }
    return true;
  } catch {
    return false;
  }
}

// packages/core/src/trial/difficulty.ts
var DIFFICULTY_TRIAL = deepFreeze(shipped(tuning_default).DIFFICULTY_TRIAL);

// packages/core/src/character/purse.ts
var PURSE_TRIAL = deepFreeze(shipped(tuning_default).PURSE_TRIAL);

// packages/core/src/character/validate.ts
var ids = (list3) => list3.map((w) => w.id);
var oneOf4 = (v, values) => typeof v === "string" && values.includes(v);
var optText = (v, max) => v === null || typeof v === "string" && v.length > 0 && v.length <= max && v.trim() === v;
var axis2 = (v) => typeof v === "number" && Number.isFinite(v) && v >= 0 && v <= 100;
var int = (v, [min, max]) => Number.isSafeInteger(v) && v >= min && v <= max;
var keysOf = (v, required, optional2 = []) => hasWeeklyKeys(v, [...required, ...optional2.filter((k) => typeof v === "object" && v !== null && Object.hasOwn(v, k))]);
var adult = (c) => c.age >= CHARACTER_LIMITS.ageMin;
var inAgeRange = (c) => c.age >= CHARACTER_LIMITS.ageMin && c.age <= CHARACTER_LIMITS.ageMax;
var { levyMaxPercent } = PURSE_TRIAL;
var balanceRange = [0, Number.MAX_SAFE_INTEGER];
var DISCLOSURES = ["known", "unknown"];
function isCharacterProfile(raw, character) {
  try {
    if (!keysOf(raw, ["id", "identity", "traits", "appearance"], ["private"]) || raw.id !== character.id) return false;
    const { identity: i, traits: t, appearance: a2 } = raw;
    if (!keysOf(i, ["birthName", "label", "pronouns", "birthplaceId", "origin", "currentLocationId", "biography"]) || !optText(i.birthName, CHARACTER_LIMITS.nameMax) || !optText(i.label, CHARACTER_LIMITS.labelMax) || !optText(i.biography, CHARACTER_LIMITS.biographyMax) || !oneOf4(i.pronouns, ["she", "he", "they"]) || !PLACES.some((p) => p.id === i.birthplaceId && p.regionId !== null) || !oneOf4(i.currentLocationId, ids(PLACES)) || !keysOf(i.origin, ["regionId", "upbringing"]) || !oneOf4(i.origin.regionId, ids(REGIONS)) || !oneOf4(i.origin.upbringing, ids(UPBRINGINGS))) return false;
    if (!keysOf(t, ["attractiveness", "learningAptitude", "warmth"], ["intimacyKnowledge"]) || ![t.attractiveness, t.learningAptitude, t.warmth].every(axis2) || Object.hasOwn(t, "intimacyKnowledge") && !axis2(t.intimacyKnowledge)) return false;
    if (!keysOf(a2, ["presentation", "skinTone", "eyeColor", "hair", "face", "build", "heightCm", "weightKg", "outfit"], ["measurements"]) || !oneOf4(a2.presentation, ["feminine", "masculine", "androgynous"]) || !oneOf4(a2.skinTone, ids(SKIN_TONES)) || !oneOf4(a2.eyeColor, ids(EYE_COLORS)) || !oneOf4(a2.build, ids(BUILDS)) || !int(a2.heightCm, CHARACTER_LIMITS.heightCm) || !int(a2.weightKg, CHARACTER_LIMITS.weightKg) || !(a2.outfit === "role_default" || oneOf4(a2.outfit, ids(OUTFITS)))) return false;
    const h = a2.hair, f = a2.face;
    if (!keysOf(h, ["color", "length", "texture", "style"]) || !oneOf4(h.color, ids(HAIR_COLORS)) || !oneOf4(h.length, ids(HAIR_LENGTHS)) || !oneOf4(h.texture, ids(HAIR_TEXTURES)) || !oneOf4(h.style, ids(HAIR_STYLES))) return false;
    if (!keysOf(f, ["shape", "features"]) || !oneOf4(f.shape, ids(FACE_SHAPES))) return false;
    const features = readDenseArray(f.features);
    if (!features || features.length > CHARACTER_LIMITS.faceFeaturesMax || !features.every((x) => oneOf4(x, ids(FACE_FEATURES))) || new Set(features).size !== features.length) return false;
    if (Object.hasOwn(a2, "measurements")) {
      const m = a2.measurements;
      if (!keysOf(m, ["chestCm", "waistCm", "hipsCm", "disclosure"]) || !int(m.chestCm, CHARACTER_LIMITS.chestCm) || !int(m.waistCm, CHARACTER_LIMITS.waistCm) || !int(m.hipsCm, CHARACTER_LIMITS.hipsCm) || !oneOf4(m.disclosure, DISCLOSURES)) return false;
    }
    if (Object.hasOwn(raw, "private")) {
      const p = raw.private;
      if (!keysOf(p, ["intimateHistory"]) || !keysOf(p.intimateHistory, ["value", "disclosure"]) || !oneOf4(p.intimateHistory.value, ["none", "some"]) || !oneOf4(p.intimateHistory.disclosure, DISCLOSURES)) return false;
    }
    return adult(character) || !(Object.hasOwn(t, "intimacyKnowledge") || Object.hasOwn(raw, "private"));
  } catch {
    return false;
  }
}
function hasPlayerIdentity(raw) {
  const c = raw.character;
  if (!isNamedCharacterRecord(c) || c.id !== PLAYER_CHARACTER_ID || !PLAYER_PROFESSIONS.includes(c.occupation) || !inAgeRange(c) || !isCharacterProfile(raw.profile, c)) return false;
  const p = raw.profile;
  return p.appearance.measurements?.disclosure !== "unknown" && p.private?.intimateHistory.disclosure !== "unknown";
}
function isPlayerCharacter(raw) {
  try {
    return keysOf(raw, ["character", "profile", "purse", "needs", "actions", "road", "prints", "scene", "wander"]) && hasPlayerIdentity(raw) && isPlayerNeeds(raw.needs) && hasValidPurse(raw.purse) && isPlayerActionLog(raw.actions) && isLordRoad(raw.road) && isWanderRecord(raw.wander, raw.actions.week) && isLipPrints(raw.prints, raw.actions.week, [.../* @__PURE__ */ new Set([...NPC_LIPSTICK.regions.date, ...NPC_LIPSTICK.regions.intimacy])]) && isClueSceneRecord(raw.scene, raw.actions.week);
  } catch {
    return false;
  }
}
function hasValidPurse(purse) {
  if (!keysOf(purse, ["moneyMilli", "levyPercent", "donatedThisWeekMilli", "robbery"]) || !int(purse.moneyMilli, balanceRange) || !int(purse.levyPercent, [0, levyMaxPercent]) || !int(purse.donatedThisWeekMilli, balanceRange)) return false;
  const robbery = purse.robbery;
  return robbery === null || keysOf(robbery, ["id", "week", "excessMilli"]) && typeof robbery.id === "string" && robbery.id !== "" && robbery.id.trim() === robbery.id && int(robbery.week, balanceRange) && int(robbery.excessMilli, balanceRange) && robbery.excessMilli <= purse.moneyMilli;
}
function isCharacterLifeSessionState(raw) {
  try {
    if (!keysOf(raw, ["city", "outside", "npcs", "bonds", "player", "profiles"]) || !isNpcWorldSessionState({ city: raw.city, outside: raw.outside, npcs: raw.npcs, bonds: raw.bonds })) return false;
    const npcs = raw.npcs;
    if (!hasCharacterLifeProfiles(raw, npcs)) return false;
    const city = raw.city;
    if (city.society && !hasAcquisitionRosterProof(city, npcs)) return false;
    return !city.society || Object.keys(city.society.items.equipped).every((owner) => owner === PLAYER_CHARACTER_ID || npcs.some((npc) => npc.character.id === owner));
  } catch {
    return false;
  }
}
function hasCharacterLifeProfiles(raw, npcs) {
  if (!isPlayerCharacter(raw.player) || !validTrainingCount(raw.city, npcs, raw.player.needs.trainingSkill)) return false;
  const city = raw.city;
  if (!isWanderState(raw.player.wander, { city, npcs }) || !hasWanderLogProof(raw.player.wander, { city, npcs, actions: raw.player.actions })) return false;
  if (!isClueScene(raw.player.scene, { city, npcs }) || !isLipPrints(raw.player.prints, city.world.week, [.../* @__PURE__ */ new Set([...NPC_LIPSTICK.regions.date, ...NPC_LIPSTICK.regions.intimacy])])) return false;
  const condom = raw.player.actions.pending?.condom;
  if (condom !== void 0 && condom >= (raw.city.society?.items.nextItemId ?? 1)) return false;
  const profiles = readDenseArray(raw.profiles);
  return !!profiles && profiles.length === npcs.length && npcs.every((n, i) => inAgeRange(n.character) && n.character.id !== PLAYER_CHARACTER_ID && isCharacterProfile(profiles[i], n.character));
}

// packages/core/src/character/session.ts
var PLAYER_APPEARANCE_PRESETS = deepFreeze([
  { id: "practical", label: "Practical", appearance: {
    presentation: "androgynous",
    skinTone: "olive",
    eyeColor: "brown",
    hair: { color: "dark_brown", length: "short", texture: "straight", style: "loose" },
    face: { shape: "oval", features: [] },
    build: "average",
    heightCm: "170",
    weightKg: "68",
    measurements: null,
    outfit: "role_default"
  } },
  { id: "scholarly", label: "Scholarly", appearance: {
    presentation: "androgynous",
    skinTone: "fair",
    eyeColor: "blue",
    hair: { color: "auburn", length: "shoulder_length", texture: "wavy", style: "tied_back" },
    face: { shape: "long", features: ["glasses"] },
    build: "slim",
    heightCm: "165",
    weightKg: "56",
    measurements: null,
    outfit: "buttoned_coat"
  } },
  { id: "rugged", label: "Rugged", appearance: {
    presentation: "androgynous",
    skinTone: "tan",
    eyeColor: "hazel",
    hair: { color: "black", length: "cropped", texture: "curly", style: "loose" },
    face: { shape: "square", features: ["scar"] },
    build: "broad",
    heightCm: "180",
    weightKg: "82",
    measurements: null,
    outfit: "padded_vest"
  } }
]);
var DEFAULT_PLAYER_DRAFT = deepFreeze({
  currentName: "",
  birthName: "",
  label: "",
  pronouns: "they",
  gender: "other",
  age: "25",
  profession: "worker",
  birthplaceId: "kestrel_ford",
  regionId: "northreach",
  upbringing: "frontier",
  biography: "",
  traits: { attractiveness: "50", learningAptitude: "50", warmth: "50", intimacyKnowledge: null },
  appearance: structuredClone(PLAYER_APPEARANCE_PRESETS[0].appearance),
  intimateHistory: null
});
var NAME_MESSAGE = "Enter a name of 1\u201364 characters without leading or trailing spaces.";
var AXIS_NAMES = { attractiveness: "Attractiveness", learningAptitude: "Learning Aptitude", warmth: "Warmth", intimacyKnowledge: "Intimacy Knowledge" };
var MEASUREMENTS = [["chestCm", "Chest", CHARACTER_LIMITS.chestCm], ["waistCm", "Waist", CHARACTER_LIMITS.waistCm], ["hipsCm", "Hips", CHARACTER_LIMITS.hipsCm]];
var num = (s2) => typeof s2 === "string" && s2 !== "" && s2.trim() === s2 ? Number(s2) : NaN;
var int2 = (s2, [min, max]) => {
  const n = num(s2);
  return Number.isSafeInteger(n) && n >= min && n <= max;
};
var axis3 = (s2) => {
  const n = num(s2);
  return Number.isFinite(n) && n >= 0 && n <= 100;
};
var name = (s2) => typeof s2 === "string" && s2.length > 0 && s2.length <= CHARACTER_LIMITS.nameMax && s2.trim() === s2;
var oneOf5 = (v, list3) => typeof v === "string" && list3.some((w) => (typeof w === "string" ? w : w.id) === v);
var optionalText = (s2) => s2.trim() || null;
function validatePlayerDraft(draft) {
  const errors = {}, { traits: t, appearance: a2 } = draft;
  const check = (key, ok, message) => {
    if (!ok) errors[key] = message;
  };
  const choose = (key, ok, what) => check(key, ok, `Choose a valid ${what}.`);
  check("currentName", name(draft.currentName), NAME_MESSAGE);
  check("birthName", draft.birthName === "" || name(draft.birthName), NAME_MESSAGE);
  check("label", draft.label.trim().length <= CHARACTER_LIMITS.labelMax, `Label can be at most ${CHARACTER_LIMITS.labelMax} characters.`);
  choose("pronouns", oneOf5(draft.pronouns, ["she", "he", "they"]), "pronoun");
  choose("gender", oneOf5(draft.gender, ["female", "male", "other"]), "gender");
  check("age", int2(draft.age, [CHARACTER_LIMITS.ageMin, CHARACTER_LIMITS.ageMax]), `Age must be a whole number from ${CHARACTER_LIMITS.ageMin} to ${CHARACTER_LIMITS.ageMax}.`);
  choose("profession", oneOf5(draft.profession, PLAYER_PROFESSIONS), "profession");
  choose("birthplaceId", oneOf5(draft.birthplaceId, PLACES.filter((p) => p.regionId !== null)), "birthplace");
  choose("regionId", oneOf5(draft.regionId, REGIONS), "region");
  choose("upbringing", oneOf5(draft.upbringing, UPBRINGINGS), "upbringing");
  check("biography", draft.biography.trim().length <= CHARACTER_LIMITS.biographyMax, `Biography can be at most ${CHARACTER_LIMITS.biographyMax} characters.`);
  for (const key of ["attractiveness", "learningAptitude", "warmth", "intimacyKnowledge"]) {
    check(key, key === "intimacyKnowledge" && t[key] === null || axis3(t[key]), `${AXIS_NAMES[key]} must be a number from 0 to 100.`);
  }
  choose("presentation", oneOf5(a2.presentation, ["feminine", "masculine", "androgynous"]), "presentation");
  choose("skinTone", oneOf5(a2.skinTone, SKIN_TONES), "skin tone");
  choose("eyeColor", oneOf5(a2.eyeColor, EYE_COLORS), "eye color");
  choose("hairColor", oneOf5(a2.hair.color, HAIR_COLORS), "hair color");
  choose("hairLength", oneOf5(a2.hair.length, HAIR_LENGTHS), "hair length");
  choose("hairTexture", oneOf5(a2.hair.texture, HAIR_TEXTURES), "hair texture");
  choose("hairStyle", oneOf5(a2.hair.style, HAIR_STYLES), "hair style");
  choose("faceShape", oneOf5(a2.face.shape, FACE_SHAPES), "face shape");
  const features = readDenseArray(a2.face.features);
  choose("faceFeatures", features !== null && features.length <= CHARACTER_LIMITS.faceFeaturesMax && features.every((f) => oneOf5(f, FACE_FEATURES)) && new Set(features).size === features.length, "set of face features");
  choose("build", oneOf5(a2.build, BUILDS), "build");
  check("heightCm", int2(a2.heightCm, CHARACTER_LIMITS.heightCm), `Height must be a whole number from ${CHARACTER_LIMITS.heightCm[0]} to ${CHARACTER_LIMITS.heightCm[1]} cm.`);
  check("weightKg", int2(a2.weightKg, CHARACTER_LIMITS.weightKg), `Weight must be a whole number from ${CHARACTER_LIMITS.weightKg[0]} to ${CHARACTER_LIMITS.weightKg[1]} kg.`);
  for (const [key, label2, range] of MEASUREMENTS) {
    if (a2.measurements) check(key, int2(a2.measurements[key], range), `${label2} must be a whole number from ${range[0]} to ${range[1]} cm.`);
  }
  choose("outfit", a2.outfit === "role_default" || oneOf5(a2.outfit, OUTFITS), "outfit");
  choose("intimateHistory", draft.intimateHistory === null || oneOf5(draft.intimateHistory, ["none", "some"]), "intimate history");
  return errors;
}
function createPlayerCharacter(draft, startWeek = 1) {
  const invalid2 = (message) => ({ success: false, error: { code: "INVALID_PLAYER", message } });
  const errors = validatePlayerDraft(draft);
  if (Object.keys(errors).length > 0) return invalid2(Object.values(errors).join(" "));
  const { traits: t, appearance: a2 } = draft, m = a2.measurements;
  const character = createNamedCharacter({
    id: PLAYER_CHARACTER_ID,
    name: draft.currentName,
    gender: draft.gender,
    age: Number(draft.age),
    occupation: draft.profession,
    socialClass: "common",
    legalStatus: "citizen"
  });
  const value = { character, profile: {
    id: PLAYER_CHARACTER_ID,
    identity: {
      birthName: draft.birthName || null,
      label: optionalText(draft.label),
      pronouns: draft.pronouns,
      birthplaceId: draft.birthplaceId,
      origin: { regionId: draft.regionId, upbringing: draft.upbringing },
      currentLocationId: "haven",
      biography: optionalText(draft.biography)
    },
    traits: {
      attractiveness: Number(t.attractiveness),
      learningAptitude: Number(t.learningAptitude),
      warmth: Number(t.warmth),
      ...t.intimacyKnowledge !== null && { intimacyKnowledge: Number(t.intimacyKnowledge) }
    },
    appearance: {
      presentation: a2.presentation,
      skinTone: a2.skinTone,
      eyeColor: a2.eyeColor,
      hair: { color: a2.hair.color, length: a2.hair.length, texture: a2.hair.texture, style: a2.hair.style },
      face: { shape: a2.face.shape, features: [...a2.face.features] },
      build: a2.build,
      heightCm: Number(a2.heightCm),
      weightKg: Number(a2.weightKg),
      // The Player always knows their own measurements and history.
      ...m && { measurements: { chestCm: Number(m.chestCm), waistCm: Number(m.waistCm), hipsCm: Number(m.hipsCm), disclosure: "known" } },
      outfit: a2.outfit
    },
    ...draft.intimateHistory && { private: { intimateHistory: { value: draft.intimateHistory, disclosure: "known" } } }
  }, purse: { moneyMilli: 0, levyPercent: 0, donatedThisWeekMilli: 0, robbery: null }, needs: createPlayerNeeds(startWeek), actions: createPlayerActionLog(startWeek), road: { light: 0, dark: 0, trait: null }, prints: [], scene: null, wander: emptyWander() };
  return isPlayerCharacter(value) ? { success: true, value } : invalid2("The player character could not be created.");
}
function createCharacterLifeSession(seed, draft, difficulty = "normal") {
  const world = createNpcWorldSession(seed, difficulty);
  if (!world.success) return world;
  const player = createPlayerCharacter(draft, world.value.city.world.week);
  if (!player.success) return player;
  const value = { ...world.value, player: player.value, profiles: [] };
  return isCharacterLifeSessionState(value) ? { success: true, value } : { success: false, error: { code: "INVALID_SESSION", message: "Could not create the character life session." } };
}

// packages/core/src/mansion/furniture.ts
var statKinds = [
  "npcStress",
  "npcMind",
  "npcObedience",
  "npcJoy",
  "npcHope",
  "npcShame",
  "nutrition",
  "skillGrowth:management",
  "skillGrowth:technical",
  "skillGrowth:medical",
  "skillGrowth:combat",
  "skillGrowth:negotiation",
  "sexExpGrowth"
];
var emptyFurnitureDeltas = statKinds.map(() => 0);

// packages/core/src/mansion/effects.ts
var fullBps = 1e4;
function sumEffects(rows, level2) {
  const amounts = {};
  for (const row2 of rows) if (row2.level <= level2) amounts[row2.kind] = (amounts[row2.kind] ?? 0) + row2.amount;
  return amounts;
}
var roomLevels = new Map(Object.entries(MANSION_CATALOG.roomTypes).map(([id4, type]) => [id4, type.upkeepMilli.map((_, index) => sumEffects(type.effects, index + 1))]));
var roleEffects = new Map(MANSION_ROLES.map((role) => [role, sumEffects(MANSION_CATALOG.roles[role].effects, 1)]));
var bps = BigInt(fullBps);
var leadershipScale = bps ** 3n;
var boostedLeadershipScale = leadershipScale ** 2n;
var roleScale = bps * leadershipScale * boostedLeadershipScale;
var plainRoleScale = leadershipScale * boostedLeadershipScale;

// packages/core/src/wander/rules.ts
function wanderNpc(seed, row2) {
  const key = cityKey(row2.id);
  if (!key) throw new RangeError("Invalid city NPC key.");
  const result = generateNpc(seed, key.week, "city", key.slot, row2.nameSalt), relationship = result.npc.character.relationshipToPlayer;
  relationship.affection = row2.affection;
  relationship.trust = row2.trust;
  result.npc.condition.lipstick = row2.lipstick && { ...row2.lipstick };
  return result;
}
function joinNpc(session, row2, home, room) {
  const seed = session.city.world.worldMetadata.worldSeed, result = wanderNpc(seed, row2), { npc } = result;
  npc.household.home = home;
  npc.household.room = room;
  npc.household.boughtWeek = session.city.world.week;
  npc.household.contract.weeksLeft = P7B_TRIAL.contractWeeks;
  const random = npcLifeRandom(seed, "join:" + row2.id), [min, max] = NPC_INTERACTION.actions.intimacy.sexExp;
  for (const part of Object.keys(npc.life.sexExp)) {
    const acts = row2.intimacy[part] ?? 0;
    if (acts) npc.life.history.counters["withPlayer." + part] = acts;
    for (let i = 0; i < acts; i++) {
      addSexExp(npc.life, part, min + Math.floor(random() * (max - min + 1)));
      addBody(npc.body, part, NPC_NTR.body.intimacyAct[part], "player", "together");
    }
  }
  npc.ntr.lanes.push({ id: "r1", live: NPC_WANDER.rival.live, core: NPC_WANDER.rival.core });
  npc.ntr.regulars.push({ id: "r1", ...row2.husband });
  npc.ntr.discovered.push("r1");
  addRecent(npc.life, session.city.world.week, WANDER_TEXT.joined.replaceAll("{husband}", row2.husband.name));
  return result;
}

// packages/core/src/wander/__tests__/limits.ts
function limitSession() {
  const made2 = createCharacterLifeSession(42, { ...structuredClone(DEFAULT_PLAYER_DRAFT), currentName: "Limit Keeper" });
  if (!made2.success) throw Error(made2.error.message);
  const state = made2.value;
  state.city.world.week = 10;
  state.player.actions = createPlayerActionLog(10);
  state.player.wander = { bonus: 0, meeting: null, known: [{
    id: "npc_w1_city_0",
    nameSalt: 0,
    place: "streets",
    husband: { name: "Aldric", socialClass: "free" },
    likes: "gifts",
    affection: 10,
    trust: 10,
    suspicion: 0,
    lastMetWeek: 10,
    awayUntil: null,
    askFrom: null,
    payments: 0,
    warned: false,
    card: false,
    intimacy: {},
    lipstick: null
  }] };
  return state;
}
var row = (s2) => s2.player.wander.known[0];
var meeting = (s2) => {
  const woman = row(s2);
  woman.id = "npc_w10_city_0";
  s2.player.wander = { bonus: 0, meeting: woman, known: [] };
  outing(s2);
};
var outing = (s2) => {
  s2.player.actions.entries = [{ seq: 0, action: "goOut", npcId: null, outcome: "done" }];
};
var visit = (s2, action2 = "visit") => {
  s2.player.actions.entries.push({ seq: s2.player.actions.entries.length, action: action2, npcId: row(s2).id, outcome: "done" });
};
var limitCases = [
  ["away lower bound", (s2) => {
    row(s2).awayUntil = 10;
  }, (s2) => {
    row(s2).awayUntil = 9;
  }],
  ["away upper bound", (s2) => {
    row(s2).awayUntil = 13;
  }, (s2) => {
    row(s2).awayUntil = 14;
  }],
  ["ask upper bound", (s2) => {
    row(s2).askFrom = 12;
  }, (s2) => {
    row(s2).askFrom = 13;
  }],
  ["payment upper bound", (s2) => {
    row(s2).payments = 9;
  }, (s2) => {
    row(s2).payments = 10;
  }],
  ["quiet-week upper bound", (s2) => {
    row(s2).lastMetWeek = 4;
  }, (s2) => {
    row(s2).lastMetWeek = 3;
  }],
  ["card suspicion", (s2) => {
    Object.assign(row(s2), { card: true, suspicion: 100 });
  }, (s2) => {
    row(s2).suspicion = 99;
  }],
  ["card while away", (s2) => {
    Object.assign(row(s2), { card: true, suspicion: 100 });
  }, (s2) => {
    row(s2).awayUntil = 10;
  }],
  [
    "unique husbands",
    (s2) => {
      const second = structuredClone(row(s2));
      second.id = "npc_w1_city_1";
      second.husband.name = "Bram";
      s2.player.wander.known.push(second);
    },
    (s2) => {
      s2.player.wander.known[1].husband.name = row(s2).husband.name;
    }
  ],
  ["meeting phase", meeting, (s2) => {
    s2.city.phase = "report";
  }],
  ["meeting week", meeting, (s2) => {
    s2.player.wander.meeting.id = "npc_w9_city_0";
  }],
  ["meeting affection lower", meeting, (s2) => {
    s2.player.wander.meeting.affection = 9;
  }],
  ["meeting affection upper", (s2) => {
    meeting(s2);
    s2.player.wander.meeting.affection = 25;
  }, (s2) => {
    s2.player.wander.meeting.affection = 26;
  }],
  ["meeting trust", meeting, (s2) => {
    s2.player.wander.meeting.trust = 11;
  }],
  ...["suspicion", "payments", "warned", "card", "awayUntil", "askFrom", "intimacy", "lipstick"].map((key) => [
    "meeting initial " + key,
    meeting,
    (s2) => {
      Reflect.set(
        s2.player.wander.meeting,
        key,
        key === "warned" || key === "card" ? true : key === "intimacy" ? { hand: 1 } : key === "lipstick" ? { colour: "peach", untilWeek: 10 } : 10
      );
    }
  ]),
  [
    "meeting with three known",
    (s2) => {
      meeting(s2);
      s2.player.wander.known = [0, 1].map((slot) => ({
        ...structuredClone(limitSession().player.wander.known[0]),
        id: `npc_w1_city_${slot}`,
        husband: { name: ["Bram", "Caldor"][slot], socialClass: "free" }
      }));
    },
    (s2) => {
      s2.player.wander.known.push({ ...structuredClone(row(s2)), id: "npc_w1_city_2", husband: { name: "Darian", socialClass: "free" } });
    }
  ],
  ["current known outing proof", (s2) => {
    row(s2).id = "npc_w10_city_0";
    outing(s2);
  }, (s2) => {
    s2.player.actions.entries = [];
  }],
  ["current meeting outing proof", meeting, (s2) => {
    s2.player.actions.entries = [];
  }],
  ["current resident outing proof", (s2) => {
    row(s2).id = "npc_w10_city_0";
    outing(s2);
    const joined = joinNpc(s2, row(s2), "estate-2", null);
    s2.npcs.push(joined.npc);
    s2.profiles.push(joined.profile);
    s2.player.wander.known = [];
  }, (s2) => {
    s2.player.actions.entries = [];
  }],
  ["current departed outing proof", (s2) => {
    row(s2).id = "npc_w10_city_0";
    outing(s2);
    const name2 = cityNpcName(s2.outside.seed, 10, 0, 0);
    s2.city.society.acquisition = { ...emptyAcquisition(), week: 10, departures: [{ kind: "released", id: row(s2).id, name: name2 }] };
    s2.player.wander.known = [];
  }, (s2) => {
    s2.player.actions.entries = [];
  }],
  ["outing proof exact slot", (s2) => {
    row(s2).id = "npc_w10_city_1";
    outing(s2);
    s2.player.actions.entries.push({ seq: 1, action: "goOut", npcId: null, outcome: "done" });
  }, (s2) => {
    s2.player.actions.entries.pop();
  }],
  ...["visit", "persuade"].flatMap((action2) => [
    [action2 + " city key", (s2) => visit(s2, action2), (s2) => {
      s2.player.actions.entries[0].npcId = "departed-person";
    }],
    [action2 + " key week", (s2) => visit(s2, action2), (s2) => {
      s2.player.actions.entries[0].npcId = "npc_w11_city_0";
    }],
    [action2 + " per-woman weekly bound", (s2) => {
      visit(s2, action2);
      visit(s2, action2);
    }, (s2) => visit(s2, action2)],
    [action2 + " while away", (s2) => {
      row(s2).awayUntil = 13;
      row(s2).suspicion = 100;
    }, (s2) => visit(s2, action2)],
    [action2 + " with open card", (s2) => {
      row(s2).card = true;
      row(s2).suspicion = 100;
    }, (s2) => visit(s2, action2)]
  ]),
  ["mixed visits weekly bound", (s2) => {
    visit(s2);
    visit(s2, "persuade");
  }, (s2) => visit(s2)],
  ["open card payment capacity", (s2) => {
    Object.assign(row(s2), { card: true, suspicion: 100, payments: 8 });
  }, (s2) => {
    row(s2).payments = 9;
  }],
  ["meeting-week card capacity", (s2) => {
    row(s2).id = "npc_w10_city_0";
    outing(s2);
  }, (s2) => {
    row(s2).card = true;
    row(s2).suspicion = 100;
  }],
  ["intimacy without current visits", (s2) => {
    row(s2).intimacy = { hand: 18 };
  }, (s2) => {
    row(s2).intimacy.hand = 19;
  }],
  ["intimacy with one current visit", (s2) => {
    visit(s2);
    row(s2).intimacy = { hand: 19 };
  }, (s2) => {
    row(s2).intimacy.hand = 20;
  }],
  [
    "meeting-week intimacy capacity",
    (s2) => {
      row(s2).id = "npc_w10_city_0";
      outing(s2);
      visit(s2);
      row(s2).intimacy = { hand: 1 };
    },
    (s2) => {
      row(s2).intimacy.hand = 2;
    }
  ],
  ["meeting husband distinct from known", (s2) => {
    const known5 = structuredClone(row(s2));
    meeting(s2);
    s2.player.wander.meeting.husband.name = "Bram";
    s2.player.wander.known = [known5];
  }, (s2) => {
    s2.player.wander.meeting.husband.name = row(s2).husband.name;
  }]
];

// packages/core/src/__tests__/helpers/npcs.ts
var NPC_TEST_KEYS = [
  { week: 1, source: "guild", slot: 0 },
  { week: 1, source: "guild", slot: 1 },
  { week: 1, source: "guild", slot: 2 }
];
function withNpcs(session, keys2) {
  const next = structuredClone(session);
  const life = "profiles" in next ? next : void 0;
  const names = new Set(next.npcs.map((npc) => npc.character.name));
  const recruits = keys2.map(({ week, source, slot, nameSalt, homeTileId = "estate-2" }) => {
    if (life && week === life.city.world.week && source === "guild" && slot !== "lot") {
      return { homeTileId, recruit: () => buyGuildFixtureNpc(life, slot, names) };
    }
    const draw = (salt3) => generateNpc(next.outside.seed, week, source, slot, salt3);
    let salt2 = nameSalt ?? 0;
    let generated = draw(salt2);
    if (nameSalt === void 0) {
      while (names.has(generated.npc.character.name)) {
        generated = draw(++salt2);
      }
    }
    names.add(generated.npc.character.name);
    return { homeTileId, recruit: () => generated };
  });
  for (const { homeTileId, recruit } of recruits) {
    const generated = recruit();
    generated.npc.household.home = homeTileId;
    next.npcs.push(generated.npc);
    life?.profiles.push(generated.profile);
  }
  const valid = life ? isCharacterLifeSessionState(life) : isNpcWorldSessionState(next);
  if (!valid) throw new Error("Generated NPC fixture is invalid.");
  return next;
}
function buyGuildFixtureNpc(session, slot, names) {
  const { city } = session;
  const { week, worldMetadata: { worldSeed } } = city.world;
  const acquisition = city.society.acquisition;
  if (!acquisition.stock.some((offer2) => offer2.source === "guild")) {
    acquisition.week = week;
    const used = new Set(names);
    for (const { name: name2 } of acquisition.departures) used.add(name2);
    for (const { source, slot: slot2, nameSalt } of acquisition.stock) used.add(marketNpcName(worldSeed, week, source, slot2, nameSalt).name);
    for (const { source, nameSalt } of acquisition.lots) used.add(marketNpcName(worldSeed, week, source, "lot", nameSalt).name);
    for (let index = 0; index < P7B_TRIAL.stockSize; index += 1) {
      let nameSalt = 0;
      let { name: name2 } = marketNpcName(worldSeed, week, "guild", index, nameSalt);
      while (used.has(name2)) ({ name: name2 } = marketNpcName(worldSeed, week, "guild", index, ++nameSalt));
      used.add(name2);
      acquisition.stock.push({ source: "guild", slot: index, nameSalt, status: "open" });
    }
  }
  const offer = acquisition.stock.find((row2) => row2.source === "guild" && row2.slot === slot);
  if (!offer || offer.status !== "open") throw new Error("No open Guild offer for fixture slot.");
  offer.status = "bought";
  return acquisitionNpc(worldSeed, week, offer.source, offer.slot, offer.nameSalt);
}

// <stdin>
var made = createCharacterLifeSession(42, { ...DEFAULT_PLAYER_DRAFT, currentName: "Team Keeper" });
if (!made.success) throw Error("create");
var s = withNpcs(made.value, NPC_TEST_KEYS);
var show = (label2) => console.log(JSON.stringify({ label: label2, city: isTileTrialState(s.city), npcs: isWorldNpcList(s.npcs, s.city), bonds: isNpcBondList(s.bonds, s.npcs), life: isCharacterLifeSessionState(s) }));
show("start");
s.city.tiles.find((t) => t.id === "field-1").building.level = 2;
for (const [i, n] of s.npcs.entries()) {
  n.postTileId = "field-1";
  n.postLead = i === 0;
  n.character.skills = { management: 100, technical: 100, medical: 100, combat: 100, negotiation: 100 };
}
show("team");
s.city.tiles.find((t) => t.id === "field-1").building.level = 1;
s.npcs[2].postTileId = null;
s.npcs[2].postLead = false;
show("valid Farm team");
s.city.society.wallRing = 3;
show("wall ring");
s.city.tiles.find((t) => t.id === "house-5").building = { typeId: "retainers-hall", level: 1, workers: 0, enabled: true };
s.npcs[1].household.home = "house-5";
show("homes");
var inv = s.city.world.settlements[s.city.world.activeSettlementId].inventory;
for (const key of Object.keys(inv)) inv[key] = 1e8;
show("funding");
for (const n of s.npcs) {
  n.life.stress = 0;
  n.character.relationshipToPlayer.affection = 0;
  n.household.will = { preference: { id: "privacy", strength: 0 }, flaw: { id: "impatient", strength: 0 } };
}
show("traits");
var [a, b] = s.npcs.map((n) => n.character.id);
s.bonds = [{ a, b, closeness: 60, rivalry: 0, lovers: false, since: 1 }];
show("bonds");
var big = structuredClone(made.value);
for (const id4 of ["estate-2", "house-5"]) big.city.tiles.find((t) => t.id === id4).building = { typeId: "retainers-hall", level: 2, workers: 0, enabled: true };
for (let i = 0; i < 100; i++) {
  const { npc, profile } = generateNpc(42, 1, "guild", i % 4, i % 8);
  npc.character.id = profile.id = "load-resident-" + i;
  npc.character.name += " " + i;
  npc.household.home = i < 50 ? "estate-2" : "house-5";
  big.npcs.push(npc);
  big.profiles.push(profile);
}
console.log(JSON.stringify({ label: "100 rows before ring", life: isCharacterLifeSessionState(big), city: isTileTrialState(big.city), npcs: isWorldNpcList(big.npcs, big.city) }));
big.city.society.wallRing = 3;
console.log(JSON.stringify({ label: "100 rows after ring", life: isCharacterLifeSessionState(big) }));
