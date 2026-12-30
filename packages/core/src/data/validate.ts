import npcBondsJson from './npc-bonds.json' with { type: 'json' };
import type { NpcPostsCatalog } from '../posts/catalog.js';
import type { NpcConditionCatalog } from '../condition/catalog.js';
import { LIPSTICK_COLOURS, type NpcLipstickCatalog } from '../lipstick/types.js';
import type { NpcBondsCatalog } from '../bonds/types.js';
import type { NpcNtrCatalog } from '../ntr/catalog.js';
import buildingJson from './buildings.json' with { type: 'json' };
import type { ImmigrationTrialConfig, TrialBuildingDefinition } from '../trial/catalog.js';
import type { SocietyBuildingInfo } from '../trial/society-map.js';
import type { LawDefinition } from '../trial/law.js';
import type { OutsideTerrain, OutsidePlotState } from '../trial/outside.js';
import type { ItemDefinition, ItemTrial } from '../trial/items.js';
import type { CraftTrial, RecipeDefinition } from '../trial/recipes.js';
import itemJson from './items.json' with { type: 'json' };
import npcLifeJson from './npc-life.json' with { type: 'json' };
import tuningJson from './tuning.json' with { type: 'json' };
import generatorNames from './npc-generator.json' with { type: 'json' };
import acquisitionNames from './npc-acquisition.json' with { type: 'json' };
import regularNames from './npc-ntr.json' with { type: 'json' };
import wanderJson from './npc-wander.json' with { type: 'json' };
import {
    BUILDS, CHARACTER_LIMITS, EYE_COLORS, FACE_FEATURES, FACE_SHAPES, HAIR_COLORS, HAIR_LENGTHS, HAIR_STYLES, HAIR_TEXTURES,
    OUTFITS, PLACES, PLAYER_PROFESSIONS, REGIONS, SKIN_TONES, UPBRINGINGS,
} from '../character/catalog.js';
import type { CharacterAppearance } from '../character/types.js';
import type { NpcInteractionCatalog } from '../interaction/types.js';
import type { Occupation } from '../domain/character.js';
import { hasWeeklyKeys } from '../domain/canonical-state.js';
import { readDenseArray } from '../world/arrays.js';
import { NPC_MANAGER_BUILDING_TYPES, WORLD_TRAITS } from '../world/npc-content.js';
import { SOCIAL_RESOURCE_SCALE } from '../social/profile.js';
type IMMIGRATION_TRIAL_DEFAULTSData = Readonly<ImmigrationTrialConfig>;
type TRIAL_BUILDINGSData = Readonly<Record<string, TrialBuildingDefinition>>;
type TILE_TRIAL_BALANCEData = Readonly<{
    initialWoodMilli: number;
    initialIronMilli: number;
    initialHappiness: 80;
    loggingWoodPerWorker: 2000;
    mineIronPerWorker: 1000;
    goodsDemandPerResident: 20;
    taxGoldPerResident: number;
    goldPerServiceMilli: 1000;
    foodDemandPerResident: 40;
}>;
type CRISIS_TRIALData = Readonly<{
    warningTension: 50;
    demandHungerWeeks: 3;
    happinessBelow: 30;
    protest: Readonly<{
        minWeeks: 2;
        tension: 75;
    }>;
    rebellion: Readonly<{
        minWeeks: 2;
        tension: 90;
    }>;
    finalWeeks: 4;
    calmWeeksToStepDown: 2;
    pay: Readonly<{
        demand: Readonly<{
            milliPerResident: 20;
            tension: -10;
        }>;
        protest: Readonly<{
            milliPerResident: 40;
            tension: -15;
        }>;
        rebellion: Readonly<{
            milliPerResident: 60;
            tension: -20;
        }>;
    }>;
    promise: Readonly<{
        weeks: 2;
        kept: Readonly<{
            demand: -15;
            protest: -20;
            rebellion: -25;
        }>;
        keptAuthority: 5;
        brokenTension: 10;
        brokenAuthority: -10;
    }>;
    force: Readonly<{
        security: Readonly<{
            demand: 40;
            protest: 55;
            rebellion: 70;
        }>;
        tension: Readonly<{
            demand: -10;
            protest: -15;
            rebellion: -20;
        }>;
        authority: 5;
        crime: 5;
        satisfaction: -5;
    }>;
    refuse: Readonly<{
        tension: 5;
    }>;
}>;
type RESEARCH_TOPICSData = readonly [
    "deep-mining",
    "watch-patrols",
    "barracks-drill"
];
type OUTSIDE_PLOTSData = readonly Readonly<{
    id: string;
    terrain: OutsideTerrain;
    ring: 1 | 2 | 3;
}>[];
type OUTSIDE_TRIALData = Readonly<{
    deposit: Readonly<{
        forest: 60000;
        ore: 80000;
        rock: 100000;
    }>;
    forestRegrowMilli: 3000;
    clearWork: Readonly<{
        fertile: 4000;
        pasture: 4000;
        meadow: 4000;
        plain: 4000;
        forest: 6000;
        ore: 8000;
        rock: 8000;
    }>;
    clearFeeGoldMilli: 2000;
    forestClearWoodMilli: 5000;
    perWorker: Readonly<{
        wool: 1000;
        herbs: 500;
        stone: 1000;
    }>;
    weaver: Readonly<{
        woolPerBatchMilli: 2000;
        clothPerBatchMilli: 1000;
    }>;
    workshopClothRecipe: Readonly<{
        woodMilli: 1000;
        clothMilli: 1000;
    }>;
    hospitalHerbsPerLevelMilli: 1000;
    storage: Readonly<{
        baseMilli: 40000;
        warehousePerLevelMilli: 40000;
    }>;
    research: Readonly<{
        'deep-mining': Readonly<{
            workMilli: 8000;
            goldMilli: 10000;
        }>;
        'watch-patrols': Readonly<{
            workMilli: 6000;
            goldMilli: 6000;
        }>;
        'barracks-drill': Readonly<{
            workMilli: 8000;
            goldMilli: 8000;
        }>;
    }>;
    deepShaft: Readonly<{
        stoneMilli: 10000;
        woodMilli: 5000;
        goldMilli: 10000;
        depositBonusMilli: 60000;
        outputBps: 15000;
    }>;
    wallRing3StoneMilli: 30000;
    level3StoneMilli: 5000;
}>;
type CRIME_TRIALData = Readonly<{
    baseChance: 5;
    idleWatchHouse: 2;
    bands: Readonly<{
        minorMax: 33;
        seriousMax: 66;
    }>;
    weights: Readonly<{
        robbery: 4;
        smear: 3;
        raid: 2;
        assassination: 1;
    }>;
    assassinationMinCrime: 70;
    robberyBps: Readonly<{
        minor: 500;
        serious: 1000;
        severe: 2000;
    }>;
    smear: Readonly<{
        minor: 3;
        serious: 6;
        severe: 10;
    }>;
    raidDeaths: Readonly<{
        minor: 1;
        serious: 2;
        severe: 3;
    }>;
    fatal: Readonly<{
        minCrime: 90;
        maxSecurity: 30;
        chance: 0.5;
    }>;
    wound: Readonly<{
        health: 20;
        standing: 5;
        authority: 5;
    }>;
    standing: Readonly<{
        newGame: 50;
        drift: 1;
        authorityDivisor: 5;
    }>;
}>;
type ORDER_TRIALData = Readonly<{
    newGame: Readonly<{
        security: 30;
        crime: 10;
        authority: 50;
    }>;
    drift: Readonly<{
        security: 5;
        crime: 5;
        authority: 3;
    }>;
    security: Readonly<{
        base: 10;
        perWallRing: 5;
        watchHouseByLevel: readonly number[];
        slumWatchHouseBonus: 5;
        patrolsNumerator: 3;
        patrolsDenominator: 2;
        barracksPerWorker: 2;
        drilledPerWorker: 3;
        residentsPerPoint: 20;
        slumPenalty: 3;
        darkPenalty: 5;
    }>;
    crime: Readonly<{
        base: 10;
        perSlum: 5;
        desperationDivisor: 5;
        dark: 10;
        light: -5;
        securityDivisor: 2;
    }>;
    authority: Readonly<{
        base: 40;
        securityDivisor: 5;
        crimeDivisor: 4;
        townHall: 10;
        satisfactionDivisor: 5;
        tensionDivisor: 10;
    }>;
    theft: Readonly<{
        threshold: 20;
        bpsPerPoint: 10;
    }>;
    tensionDivisor: 25;
    satisfactionLoss: readonly (Readonly<{
        crime: 70;
        loss: 2;
    }> | Readonly<{
        crime: 40;
        loss: 1;
    }>)[];
    tax: Readonly<{
        bpsPerPoint: 40;
    }>;
    immigration: Readonly<{
        halveBelow: 30;
        bonusAtOrAbove: 70;
    }>;
    bands: Readonly<{
        lowMax: 33;
        fairMax: 66;
    }>;
}>;
type GARRISON_TRIALData = Readonly<{
    securityPerStep: 3;
    soldiersPerStep: 4;
    cap: 12;
}>;
type LAW_CATALOGData = Readonly<Record<"curfew" | "watch-levy" | "guild-charters" | "war-tithe" | "poor-relief" | "free-assembly" | "public-punishments" | "licensed-vice", LawDefinition>>;
type LAW_TRIALData = Readonly<{
    maxActive: 3;
    eliteWeight: 5;
    payMilliPerVote: 200;
    force: Readonly<{
        satisfaction: -10;
        tension: 5;
        standing: -3;
        minSecurity: 40;
    }>;
    promise: Readonly<{
        weeks: 4;
        keptAuthority: 3;
        brokenSatisfaction: -10;
        brokenTension: 10;
    }>;
    repeal: Readonly<{
        authority: -5;
        cooldownWeeks: 4;
    }>;
    corruptionPerTag: 10;
}>;
type LAW_MESSAGESData = Readonly<{
    CARD_PENDING: "Answer the crisis first.";
    UNKNOWN_LAW: "Choose a law from the Council list.";
    TOWN_HALL_CLOSED: "Staff the Town Hall to call a vote.";
    VOTE_USED: "The Council has already voted this week.";
    LAW_ACTIVE: "This law is already in force.";
    LAW_SLOTS_FULL: "Three laws are in force. Repeal one first.";
    LAW_COOLDOWN: "This law returns in week {N}.";
    LOBBY_INVALID: "Only groups with a vote that are not For can be lobbied.";
    VOTE_SHORT: "The vote would fail: For {F} · Against {A}.";
    LAW_INACTIVE: "This law is not in force.";
}>;
type GOODS_STOCK_TRIALData = Readonly<{
    initialFoodMilli: number;
    initialGoodsMilli: number;
    initialGoldMilli: number;
    woodPerBatchMilli: 2000;
    goodsPerBatchMilli: 2000;
    capacityPerLevelMilli: 2000;
    goldPerGoodsMilli: number;
}>;
type SOCIETY_TRIALData = Readonly<{
    readonly rulesetId: "tile-society-24";
    readonly standing: 50;
    readonly laws: Readonly<{
        active: never[];
        votedWeek: null;
        repealedUntil: {};
        promise: null;
    }>;
    readonly order: Readonly<{
        security: 30;
        crime: 10;
        authority: 50;
    }>;
    readonly crisis: Readonly<{
        fallCause: null;
        stage: "none";
        weeksInStage: 0;
        hungerStreak: 0;
        calmStreak: 0;
        promise: null;
        lastChoice: null;
    }>;
    readonly pendingCard: null;
    readonly stocksMilli: Readonly<{
        stone: 0;
        wool: 0;
        cloth: 0;
        herbs: 0;
    }>;
    readonly outside: Readonly<Record<string, OutsidePlotState>>;
    readonly research: Readonly<{
        topic: null;
        progressMilli: Readonly<{
            'deep-mining': 0;
            'watch-patrols': 0;
            'barracks-drill': 0;
        }>;
        paid: never[];
        completed: never[];
    }>;
    readonly classes: Readonly<{
        free: 55;
        makers: Readonly<{
            common: 20;
            elite: 0;
        }>;
        luminaries: Readonly<{
            common: 12;
            elite: 0;
        }>;
        merchants: Readonly<{
            common: 13;
            elite: 0;
        }>;
        bound: Readonly<{
            free: 0;
            makers: 0;
            luminaries: 0;
            merchants: 0;
        }>;
    }>;
    readonly satisfaction: Readonly<{
        free: 80;
        makers: 80;
        luminaries: 80;
        merchants: 80;
        bound: 80;
    }>;
    readonly desperation: 0;
    readonly tension: 0;
    readonly debtPressure: Readonly<{
        free: 0;
        makers: 0;
        luminaries: 0;
        merchants: 0;
    }>;
    readonly corruption: 50;
    readonly luxuryStockMilli: 0;
    readonly training: Readonly<{
        target: null;
        progressMilli: 0;
    }>;
    readonly wallRing: 1;
}>;
type SOCIETY_BUILDINGSData = Readonly<Record<string, SocietyBuildingInfo>>;
export interface BuildingCatalog {
    trial: TRIAL_BUILDINGSData;
    society: SOCIETY_BUILDINGSData;
}
export interface LawCatalog {
    catalog: LAW_CATALOGData;
    trial: LAW_TRIALData;
    messages: LAW_MESSAGESData;
}
export interface TuningCatalog {
    ORDER_TRIAL: ORDER_TRIALData;
    GARRISON_TRIAL: GARRISON_TRIALData;
    CRIME_TRIAL: CRIME_TRIALData;
    CRISIS_TRIAL: CRISIS_TRIALData;
    DIFFICULTY_TRIAL: Readonly<{
        marker: "TRIAL";
        profiles: Readonly<Record<'normal' | 'easy', Readonly<{
            taxBps: number; goodsPriceBps: number; lawPayBps: number; upkeepBps: number; levyMoneyBps: number; robberySafeBps: number;
        }>>>;
    }>;
    PURSE_TRIAL: Readonly<{
        marker: "TRIAL";
        levyMaxPercent: 20;
        levyFreePercent: 2;
        levySatisfactionBpsPerPoint: number;
        donateSatisfactionPerGoldMilli: number;
        donateSatisfactionCapPerWeek: number;
        robberySafeBaseMilli: number;
        robberySafePerSecurityMilli: number;
        robberyChanceBpsPerGold: number;
        robberyChanceCapBps: number;
        robberyRansomBps: number;
        robberyLossBps: number;
        robberyChaseSecurityMin: number;
        robberyChaseSuccessBpsPerSecurity: number;
    }>;
    SOCIETY_TRIAL: SOCIETY_TRIALData;
    GOODS_STOCK_TRIAL: GOODS_STOCK_TRIALData;
    TILE_TRIAL_BALANCE: TILE_TRIAL_BALANCEData;
    IMMIGRATION_TRIAL_DEFAULTS: IMMIGRATION_TRIAL_DEFAULTSData;
    OUTSIDE_TRIAL: OUTSIDE_TRIALData;
    RING4_TRIAL: Readonly<{ goldMilli: number; woodMilli: number; ironMilli: number; stoneFactor: number }>;
    RETAINERS_HALL_TRIAL: Readonly<{ maxPerCity: number }>;
    SOCIETY_RING4_PLOTS: Readonly<Record<'housing' | 'service' | 'specialist' | 'slum', readonly string[]>>;
}
import { CatalogError } from './freeze.js';
export { deepFreeze, CatalogError } from './freeze.js';
export type NpcWanderCatalog = typeof wanderJson;
export function validateNpcWander(raw: unknown): NpcWanderCatalog {
    const bad = (path: string, rule: string): never => {
        const error = new CatalogError('npc-wander.json#', path, rule);
        error.message = `npc-wander.json#${path}: ${rule}`;
        throw error;
    };
    type Schema = ((value: unknown, path: string) => void) | { [key: string]: Schema };
    const integer = (min: number, max: number) => (value: unknown, path: string) => {
        if (!Number.isSafeInteger(value) || (value as number) < min || (value as number) > max) bad(path, `expected integer in [${min}, ${max}]`);
    };
    const percent = integer(0, 100), positive = integer(1, Number.MAX_SAFE_INTEGER), loss = integer(-100, 0);
    const literal = (expected: unknown) => (value: unknown, path: string) => { if (value !== expected) bad(path, `expected ${expected}`); };
    const weights = { merchants: percent, makers: percent, free: percent, luminaries: percent, bound: percent };
    const place = (building: string | null) => ({ building: literal(building), percent, giftsPercent: percent, classWeights: weights });
    const schema: Schema = {
        places: { market: place('town-market'), tavern: place('tavern'), streets: place(null) },
        emptyBonus: positive, bonusCap: percent, meetCap: percent, emptyStress: loss, knownMax: positive, actionsPerWeek: positive,
        start: { affection: (value, path) => {
            const list = readDenseArray(value);
            if (!list || list.length !== 2) bad(path, 'expected two integer bounds');
            list!.forEach((n, index) => percent(n, path + '.' + index));
            if ((list![0] as number) > (list![1] as number)) bad(path, 'expected ascending bounds');
        }, trust: percent }, consentBase: percent, likeBonus: percent, talk: { affection: percent, trust: percent }, intimacyAbove: percent,
        suspicion: { talk: percent, gift: percent, date: percent, intimacy: percent, print: percent, quietWeek: loss, warnAt: percent, cardAt: percent },
        leaveAfterWeeks: positive,
        husband: { pay: { goldByClass: { free: positive, bound: positive, makers: positive, merchants: positive, luminaries: positive }, stepPercent: percent, suspicion: percent },
            threaten: { standing: loss, trust: loss, affection: loss, suspicion: percent }, backOff: { affection: loss, weeks: positive } },
        persuade: { above: percent, percent, affection: loss, suspicion: percent, waitWeeks: positive }, rival: { live: percent, core: percent },
        families: (value, path) => {
            const list = readDenseArray(value);
            if (!list || list.length !== 40 || new Set(list).size !== 40) bad(path, 'expected 40 unique family names');
            const used = new Set([...Object.values(generatorNames.cultures).flatMap(c => [...c.given, ...c.epithets]),
                ...acquisitionNames.rivalNames.flatMap(name => name.split(' ')), ...regularNames.regulars.names]);
            for (const [i, name] of list!.entries()) if (typeof name !== 'string' || !/^[A-Z][a-z]+$/.test(name) || used.has(name))
                bad(path + '.' + i, 'expected distinct family word outside other name catalogs');
        },
    };
    const check = (value: unknown, shape: Schema, path = ''): void => {
        if (typeof shape === 'function') return shape(value, path);
        if (!hasWeeklyKeys(value, Object.keys(shape))) bad(path, 'expected exact plain data keys');
        for (const [key, rule] of Object.entries(shape)) check((value as Record<string, unknown>)[key], rule, path ? path + '.' + key : key);
    };
    check(raw, schema);
    const data = raw as NpcWanderCatalog;
    if (data.suspicion.warnAt >= data.suspicion.cardAt) bad('suspicion.warnAt', 'expected below cardAt');
    if (data.rival.core > data.rival.live) bad('rival.core', 'expected at most live');
    return data;
}
type Rule = (value: unknown, ref: string, field: string) => void;
const fail = (ref: string, field: string, rule: string): never => { throw new CatalogError(ref, field, rule); };
const child = (field: string, key: string) => field ? `${field}.${key}` : key;
const integer: Rule = (value, ref, field) => {
    if (!Number.isSafeInteger(value))
        fail(ref, field, 'expected integer');
};
const nonnegative: Rule = (value, ref, field) => {
    if (!Number.isSafeInteger(value) || (value as number) < 0)
        fail(ref, field, 'expected integer >= 0');
};
const positive: Rule = (value, ref, field) => {
    if (!Number.isSafeInteger(value) || (value as number) <= 0)
        fail(ref, field, 'expected integer > 0');
};
const integerInRange = (min: number, max: number): Rule => (value, ref, field) => {
    if (!Number.isSafeInteger(value) || (value as number) < min || (value as number) > max)
        fail(ref, field, 'expected integer in [' + min + ', ' + max + ']');
};
const probability: Rule = (value, ref, field) => {
    if (typeof value !== 'number' || !Number.isFinite(value) || value < 0 || value > 1)
        fail(ref, field, 'expected number in [0, 1]');
};
const text: Rule = (value, ref, field) => {
    if (typeof value !== 'string' || !value.trim())
        fail(ref, field, 'expected nonempty string');
};
const boolean: Rule = (value, ref, field) => {
    if (typeof value !== 'boolean')
        fail(ref, field, 'expected boolean');
};
function oneOf(...values: readonly unknown[]): Rule {
    return (value, ref, field) => { if (!values.includes(value))
        fail(ref, field, `expected ${values.join(' | ')}`); };
}
const literal = (value: unknown): Rule => oneOf(value);
const optional = (rule: Rule): Rule => (value, ref, field) => { if (value !== undefined)
    rule(value, ref, field); };
function record(value: unknown, ref: string, field: string): Record<string, unknown> {
    if (!value || typeof value !== 'object' || Array.isArray(value) || Object.getPrototypeOf(value) !== Object.prototype)
        fail(ref, field, 'expected object');
    return value as Record<string, unknown>;
}
function object(shape: Record<string, Rule>): Rule {
    return (value, ref, field) => {
        const fields = record(value, ref, field);
        for (const key of Object.keys(fields))
            if (!Object.hasOwn(shape, key))
                fail(ref, child(field, key), 'unexpected field');
        for (const [key, rule] of Object.entries(shape))
            rule(Object.hasOwn(fields, key) ? fields[key] : undefined, ref, child(field, key));
    };
}
function tuple(rules: Rule[]): Rule {
    return (value, ref, field) => {
        if (!Array.isArray(value) || value.length !== rules.length)
            fail(ref, field, `expected array of length ${rules.length}`);
        rules.forEach((rule, i) => rule((value as unknown[])[i], ref, child(field, String(i))));
    };
}
function list(rule: Rule): Rule {
    return (value, ref, field) => {
        if (!Array.isArray(value) || value.length === 0)
            fail(ref, field, 'expected nonempty array');
        (value as unknown[]).forEach((v, i) => rule(v, ref, child(field, String(i))));
    };
}
function catalog(value: unknown, file: string, ids: readonly string[], rule: Rule) {
    const entries = record(value, `${file}#catalog`, 'entries');
    for (const id of Object.keys(entries))
        if (!ids.includes(id))
            fail(`${file}#${id}`, 'id', 'unknown id');
    for (const id of ids)
        rule(entries[id], `${file}#${id}`, '');
}
const buildingSchema = object({
    name: text, operation: oneOf('farm', 'processor', 'logging', 'mine', 'goods', 'market', 'society', 'wool', 'herbs', 'stone', 'cloth'),
    terrain: list(oneOf('fertile', 'pasture', 'meadow', 'forest', 'ore', 'rock', 'plain', 'town')),
    maxLevel: positive, maxWorkers: nonnegative,
    cost: object({
        gold: nonnegative, wood: nonnegative, iron: nonnegative
    }), upkeepMilli: nonnegative,
});
const tier = oneOf('housing', 'service', 'specialist', 'slum', 'estate');
const societyBuildingSchema = object({
    tier, alsoTier: optional(tier), staff: oneOf('basic', 'makers', 'luminaries', 'merchants', null), reserved: boolean,
    npcBeds: optional(list(positive)),
    housing: optional(object({
        class: oneOf('free', 'makers', 'luminaries', 'merchants', 'elite', 'bound'), byLevel: list(nonnegative)
    })),
});
const stance = oneOf('for', 'against', 'neutral');
const classEffects = object({
    free: optional(integer), makers: optional(integer), luminaries: optional(integer), merchants: optional(integer)
});
const lawSchema = object({
    name: text, tag: oneOf('light', 'dark', null), stances: object({
        free: stance, makers: stance, luminaries: stance, merchants: stance
    }),
    effect: object({
        securityTarget: optional(integer), crimeTarget: optional(integer), authorityTarget: optional(integer),
        satisfaction: optional(classEffects), desperation: optional(integer), tension: optional(integer), taxBps: optional(integer),
        costMilli: optional(nonnegative), incomeMilli: optional(nonnegative)
    }),
});
const BUILDING_IDS = [
    "sheep-pasture", "herb-garden", "quarry", "weaver", "watch-house", "military-barracks", "library", "warehouse", "farm", "processor", "logging", "mine", "workshop", "common-housing", "makers-rowhouses", "scholars-quarters", "merchant-townhouses", "elite-manor", "tavern", "hospital", "town-hall", "builders-yard", "academy", "town-market", "trading-post", "counting-house", "slave-quarters", "drug-store", "smithy", "mansion", "retainers-hall", "guild", "auction-house", "slave-market", "brothel"
];
const SOCIETY_IDS = [
    "common-housing", "makers-rowhouses", "scholars-quarters", "merchant-townhouses", "elite-manor", "tavern", "hospital", "town-hall", "builders-yard", "academy", "town-market", "trading-post", "counting-house", "slave-quarters", "military-barracks", "watch-house", "warehouse", "smithy", "library", "brothel", "black-market", "arena", "drug-store", "mansion", "retainers-hall", "guild", "auction-house", "slave-market"
];
const LAW_IDS = [
    "curfew", "watch-levy", "guild-charters", "war-tithe", "poor-relief", "free-assembly", "public-punishments", "licensed-vice"
];
const PLOT_IDS = [
    "field-1", "plain-1", "forest-1", "ore-1", "plain-2", "plain-3", "forest-2", "ore-2", "field-2", "plain-4", "field-3", "field-4", "pasture-1", "pasture-2", "meadow-1", "meadow-2", "forest-3", "rock-1", "rock-2", "plain-5", "field-5", "pasture-3", "meadow-3", "forest-4", "forest-5", "ore-3", "ore-4", "rock-3", "plain-6", "plain-7"
];
const lawTrialSchema = object({
    "maxActive": nonnegative, "eliteWeight": nonnegative, "payMilliPerVote": nonnegative, "force": object({
        "satisfaction": integer, "tension": nonnegative, "standing": integer, "minSecurity": nonnegative
    }), "promise": object({
        "weeks": nonnegative, "keptAuthority": nonnegative, "brokenSatisfaction": integer, "brokenTension": nonnegative
    }), "repeal": object({
        "authority": integer, "cooldownWeeks": nonnegative
    }), "corruptionPerTag": nonnegative
});
const lawMessagesSchema = object({
    CARD_PENDING: text, UNKNOWN_LAW: text, TOWN_HALL_CLOSED: text, VOTE_USED: text, LAW_ACTIVE: text, LAW_SLOTS_FULL: text, LAW_COOLDOWN: text, LOBBY_INVALID: text, VOTE_SHORT: text, LAW_INACTIVE: text
});
const normalDifficultyBps: Rule = (value, ref, field) => {
    if (value !== 10000) fail(ref, field, 'must be 10000');
};
const difficultyProfileRule = (bps: Rule, levyMoneyBps: Rule = bps, robberySafeBps: Rule = bps): Rule =>
    object({ taxBps: bps, goodsPriceBps: bps, lawPayBps: bps, upkeepBps: bps, levyMoneyBps, robberySafeBps });
const tuningSchemas: Record<string, Rule> = {
    DIFFICULTY_TRIAL: object({
        marker: literal("TRIAL"),
        profiles: object({ normal: difficultyProfileRule(normalDifficultyBps), easy: difficultyProfileRule(nonnegative, positive, integerInRange(1, 100000)) })
    }),
    PURSE_TRIAL: object({
        marker: literal("TRIAL"),
        levyMaxPercent: literal(20),
        levyFreePercent: literal(2),
        levySatisfactionBpsPerPoint: nonnegative,
        donateSatisfactionPerGoldMilli: probability,
        donateSatisfactionCapPerWeek: integerInRange(0, 100),
        robberySafeBaseMilli: nonnegative,
        robberySafePerSecurityMilli: nonnegative,
        robberyChanceBpsPerGold: integerInRange(1, 10000),
        robberyChanceCapBps: integerInRange(1, 10000),
        robberyRansomBps: integerInRange(0, 10000),
        robberyLossBps: integerInRange(1, 10000),
        robberyChaseSecurityMin: integerInRange(0, 100),
        robberyChaseSuccessBpsPerSecurity: integerInRange(1, 10000),
    }),
    "ORDER_TRIAL": object({
        "newGame": object({
            "security": nonnegative, "crime": nonnegative, "authority": nonnegative
        }), "drift": object({
            "security": nonnegative, "crime": nonnegative, "authority": nonnegative
        }), "security": object({
            "base": nonnegative, "perWallRing": nonnegative, "watchHouseByLevel": tuple([
                nonnegative, nonnegative
            ]), "slumWatchHouseBonus": nonnegative, "patrolsNumerator": nonnegative, "patrolsDenominator": positive, "barracksPerWorker": nonnegative, "drilledPerWorker": nonnegative, "residentsPerPoint": nonnegative, "slumPenalty": nonnegative, "darkPenalty": nonnegative
        }), "crime": object({
            "base": nonnegative, "perSlum": nonnegative, "desperationDivisor": positive, "dark": nonnegative, "light": integer, "securityDivisor": positive
        }), "authority": object({
            "base": nonnegative, "securityDivisor": positive, "crimeDivisor": positive, "townHall": nonnegative, "satisfactionDivisor": positive, "tensionDivisor": positive
        }), "theft": object({
            "threshold": nonnegative, "bpsPerPoint": nonnegative
        }), "tensionDivisor": positive, "satisfactionLoss": tuple([
            object({
                "crime": nonnegative, "loss": nonnegative
            }), object({
                "crime": nonnegative, "loss": nonnegative
            })
        ]), "tax": object({
            "bpsPerPoint": nonnegative
        }), "immigration": object({
            "halveBelow": nonnegative, "bonusAtOrAbove": nonnegative
        }), "bands": object({
            "lowMax": nonnegative, "fairMax": nonnegative
        })
    }), "GARRISON_TRIAL": object({
        "securityPerStep": positive, "soldiersPerStep": positive, "cap": nonnegative
    }), "CRIME_TRIAL": object({
        "baseChance": nonnegative, "idleWatchHouse": nonnegative, "bands": object({
            "minorMax": nonnegative, "seriousMax": nonnegative
        }), "weights": object({
            "robbery": nonnegative, "smear": nonnegative, "raid": nonnegative, "assassination": nonnegative
        }), "assassinationMinCrime": nonnegative, "robberyBps": object({
            "minor": nonnegative, "serious": nonnegative, "severe": nonnegative
        }), "smear": object({
            "minor": nonnegative, "serious": nonnegative, "severe": nonnegative
        }), "raidDeaths": object({
            "minor": nonnegative, "serious": nonnegative, "severe": nonnegative
        }), "fatal": object({
            "minCrime": nonnegative, "maxSecurity": nonnegative, "chance": probability
        }), "wound": object({
            "health": nonnegative, "standing": nonnegative, "authority": nonnegative
        }), "standing": object({
            "newGame": nonnegative, "drift": nonnegative, "authorityDivisor": positive
        })
    }), "CRISIS_TRIAL": object({
        "warningTension": nonnegative, "demandHungerWeeks": nonnegative, "happinessBelow": nonnegative, "protest": object({
            "minWeeks": nonnegative, "tension": nonnegative
        }), "rebellion": object({
            "minWeeks": nonnegative, "tension": nonnegative
        }), "finalWeeks": nonnegative, "calmWeeksToStepDown": nonnegative, "pay": object({
            "demand": object({
                "milliPerResident": nonnegative, "tension": integer
            }), "protest": object({
                "milliPerResident": nonnegative, "tension": integer
            }), "rebellion": object({
                "milliPerResident": nonnegative, "tension": integer
            })
        }), "promise": object({
            "weeks": nonnegative, "kept": object({
                "demand": integer, "protest": integer, "rebellion": integer
            }), "keptAuthority": nonnegative, "brokenTension": nonnegative, "brokenAuthority": integer
        }), "force": object({
            "security": object({
                "demand": nonnegative, "protest": nonnegative, "rebellion": nonnegative
            }), "tension": object({
                "demand": integer, "protest": integer, "rebellion": integer
            }), "authority": nonnegative, "crime": nonnegative, "satisfaction": integer
        }), "refuse": object({
            "tension": nonnegative
        })
    }), "SOCIETY_TRIAL": object({
        "rulesetId": literal("tile-society-24"), "standing": nonnegative, "laws": object({
            "active": tuple([]), "votedWeek": literal(null), "repealedUntil": object({}), "promise": literal(null)
        }), "order": object({
            "security": nonnegative, "crime": nonnegative, "authority": nonnegative
        }), "crisis": object({
            "fallCause": literal(null), "stage": literal("none"), "weeksInStage": nonnegative, "hungerStreak": nonnegative, "calmStreak": nonnegative, "promise": literal(null), "lastChoice": literal(null)
        }), "pendingCard": literal(null), "stocksMilli": object({
            "stone": nonnegative, "wool": nonnegative, "cloth": nonnegative, "herbs": nonnegative
        }), "outside": object({
            "field-1": object({
                "wild": boolean, "clearMilli": nonnegative, "clearWorkers": nonnegative, "clearPaid": boolean, "depositMilli": literal(null), "capMilli": literal(null), "deepShaft": boolean
            }), "plain-1": object({
                "wild": boolean, "clearMilli": nonnegative, "clearWorkers": nonnegative, "clearPaid": boolean, "depositMilli": literal(null), "capMilli": literal(null), "deepShaft": boolean
            }), "forest-1": object({
                "wild": boolean, "clearMilli": nonnegative, "clearWorkers": nonnegative, "clearPaid": boolean, "depositMilli": nonnegative, "capMilli": nonnegative, "deepShaft": boolean
            }), "ore-1": object({
                "wild": boolean, "clearMilli": nonnegative, "clearWorkers": nonnegative, "clearPaid": boolean, "depositMilli": nonnegative, "capMilli": nonnegative, "deepShaft": boolean
            }), "plain-2": object({
                "wild": boolean, "clearMilli": nonnegative, "clearWorkers": nonnegative, "clearPaid": boolean, "depositMilli": literal(null), "capMilli": literal(null), "deepShaft": boolean
            }), "plain-3": object({
                "wild": boolean, "clearMilli": nonnegative, "clearWorkers": nonnegative, "clearPaid": boolean, "depositMilli": literal(null), "capMilli": literal(null), "deepShaft": boolean
            }), "forest-2": object({
                "wild": boolean, "clearMilli": nonnegative, "clearWorkers": nonnegative, "clearPaid": boolean, "depositMilli": nonnegative, "capMilli": nonnegative, "deepShaft": boolean
            }), "ore-2": object({
                "wild": boolean, "clearMilli": nonnegative, "clearWorkers": nonnegative, "clearPaid": boolean, "depositMilli": nonnegative, "capMilli": nonnegative, "deepShaft": boolean
            }), "field-2": object({
                "wild": boolean, "clearMilli": nonnegative, "clearWorkers": nonnegative, "clearPaid": boolean, "depositMilli": literal(null), "capMilli": literal(null), "deepShaft": boolean
            }), "plain-4": object({
                "wild": boolean, "clearMilli": nonnegative, "clearWorkers": nonnegative, "clearPaid": boolean, "depositMilli": literal(null), "capMilli": literal(null), "deepShaft": boolean
            }), "field-3": object({
                "wild": boolean, "clearMilli": nonnegative, "clearWorkers": nonnegative, "clearPaid": boolean, "depositMilli": literal(null), "capMilli": literal(null), "deepShaft": boolean
            }), "field-4": object({
                "wild": boolean, "clearMilli": nonnegative, "clearWorkers": nonnegative, "clearPaid": boolean, "depositMilli": literal(null), "capMilli": literal(null), "deepShaft": boolean
            }), "pasture-1": object({
                "wild": boolean, "clearMilli": nonnegative, "clearWorkers": nonnegative, "clearPaid": boolean, "depositMilli": literal(null), "capMilli": literal(null), "deepShaft": boolean
            }), "pasture-2": object({
                "wild": boolean, "clearMilli": nonnegative, "clearWorkers": nonnegative, "clearPaid": boolean, "depositMilli": literal(null), "capMilli": literal(null), "deepShaft": boolean
            }), "meadow-1": object({
                "wild": boolean, "clearMilli": nonnegative, "clearWorkers": nonnegative, "clearPaid": boolean, "depositMilli": literal(null), "capMilli": literal(null), "deepShaft": boolean
            }), "meadow-2": object({
                "wild": boolean, "clearMilli": nonnegative, "clearWorkers": nonnegative, "clearPaid": boolean, "depositMilli": literal(null), "capMilli": literal(null), "deepShaft": boolean
            }), "forest-3": object({
                "wild": boolean, "clearMilli": nonnegative, "clearWorkers": nonnegative, "clearPaid": boolean, "depositMilli": nonnegative, "capMilli": nonnegative, "deepShaft": boolean
            }), "rock-1": object({
                "wild": boolean, "clearMilli": nonnegative, "clearWorkers": nonnegative, "clearPaid": boolean, "depositMilli": nonnegative, "capMilli": nonnegative, "deepShaft": boolean
            }), "rock-2": object({
                "wild": boolean, "clearMilli": nonnegative, "clearWorkers": nonnegative, "clearPaid": boolean, "depositMilli": nonnegative, "capMilli": nonnegative, "deepShaft": boolean
            }), "plain-5": object({
                "wild": boolean, "clearMilli": nonnegative, "clearWorkers": nonnegative, "clearPaid": boolean, "depositMilli": literal(null), "capMilli": literal(null), "deepShaft": boolean
            }), "field-5": object({
                "wild": boolean, "clearMilli": nonnegative, "clearWorkers": nonnegative, "clearPaid": boolean, "depositMilli": literal(null), "capMilli": literal(null), "deepShaft": boolean
            }), "pasture-3": object({
                "wild": boolean, "clearMilli": nonnegative, "clearWorkers": nonnegative, "clearPaid": boolean, "depositMilli": literal(null), "capMilli": literal(null), "deepShaft": boolean
            }), "meadow-3": object({
                "wild": boolean, "clearMilli": nonnegative, "clearWorkers": nonnegative, "clearPaid": boolean, "depositMilli": literal(null), "capMilli": literal(null), "deepShaft": boolean
            }), "forest-4": object({
                "wild": boolean, "clearMilli": nonnegative, "clearWorkers": nonnegative, "clearPaid": boolean, "depositMilli": nonnegative, "capMilli": nonnegative, "deepShaft": boolean
            }), "forest-5": object({
                "wild": boolean, "clearMilli": nonnegative, "clearWorkers": nonnegative, "clearPaid": boolean, "depositMilli": nonnegative, "capMilli": nonnegative, "deepShaft": boolean
            }), "ore-3": object({
                "wild": boolean, "clearMilli": nonnegative, "clearWorkers": nonnegative, "clearPaid": boolean, "depositMilli": nonnegative, "capMilli": nonnegative, "deepShaft": boolean
            }), "ore-4": object({
                "wild": boolean, "clearMilli": nonnegative, "clearWorkers": nonnegative, "clearPaid": boolean, "depositMilli": nonnegative, "capMilli": nonnegative, "deepShaft": boolean
            }), "rock-3": object({
                "wild": boolean, "clearMilli": nonnegative, "clearWorkers": nonnegative, "clearPaid": boolean, "depositMilli": nonnegative, "capMilli": nonnegative, "deepShaft": boolean
            }), "plain-6": object({
                "wild": boolean, "clearMilli": nonnegative, "clearWorkers": nonnegative, "clearPaid": boolean, "depositMilli": literal(null), "capMilli": literal(null), "deepShaft": boolean
            }), "plain-7": object({
                "wild": boolean, "clearMilli": nonnegative, "clearWorkers": nonnegative, "clearPaid": boolean, "depositMilli": literal(null), "capMilli": literal(null), "deepShaft": boolean
            })
        }), "research": object({
            "topic": literal(null), "progressMilli": object({
                "deep-mining": nonnegative, "watch-patrols": nonnegative, "barracks-drill": nonnegative
            }), "paid": tuple([]), "completed": tuple([])
        }), "classes": object({
            "free": nonnegative, "makers": object({
                "common": nonnegative, "elite": nonnegative
            }), "luminaries": object({
                "common": nonnegative, "elite": nonnegative
            }), "merchants": object({
                "common": nonnegative, "elite": nonnegative
            }), "bound": object({
                "free": nonnegative, "makers": nonnegative, "luminaries": nonnegative, "merchants": nonnegative
            })
        }), "satisfaction": object({
            "free": nonnegative, "makers": nonnegative, "luminaries": nonnegative, "merchants": nonnegative, "bound": nonnegative
        }), "desperation": nonnegative, "tension": nonnegative, "debtPressure": object({
            "free": nonnegative, "makers": nonnegative, "luminaries": nonnegative, "merchants": nonnegative
        }), "corruption": nonnegative, "luxuryStockMilli": nonnegative, "training": object({
            "target": literal(null), "progressMilli": nonnegative
        }), "wallRing": nonnegative
    }), "GOODS_STOCK_TRIAL": object({
        "initialFoodMilli": nonnegative, "initialGoodsMilli": nonnegative, "initialGoldMilli": nonnegative, "woodPerBatchMilli": nonnegative, "goodsPerBatchMilli": nonnegative, "capacityPerLevelMilli": nonnegative, "goldPerGoodsMilli": nonnegative
    }), "TILE_TRIAL_BALANCE": object({
        "initialWoodMilli": nonnegative, "initialIronMilli": nonnegative, "initialHappiness": nonnegative, "loggingWoodPerWorker": nonnegative, "mineIronPerWorker": nonnegative, "goodsDemandPerResident": nonnegative, "taxGoldPerResident": nonnegative, "goldPerServiceMilli": nonnegative, "foodDemandPerResident": nonnegative
    }), "IMMIGRATION_TRIAL_DEFAULTS": object({
        "foodSupportBps": nonnegative, "catchupBps": nonnegative, "weeklyCapBps": nonnegative
    }), "OUTSIDE_TRIAL": object({
        "deposit": object({
            "forest": nonnegative, "ore": nonnegative, "rock": nonnegative
        }), "forestRegrowMilli": nonnegative, "clearWork": object({
            "fertile": nonnegative, "pasture": nonnegative, "meadow": nonnegative, "plain": nonnegative, "forest": nonnegative, "ore": nonnegative, "rock": nonnegative
        }), "clearFeeGoldMilli": nonnegative, "forestClearWoodMilli": nonnegative, "perWorker": object({
            "wool": nonnegative, "herbs": nonnegative, "stone": nonnegative
        }), "weaver": object({
            "woolPerBatchMilli": nonnegative, "clothPerBatchMilli": nonnegative
        }), "workshopClothRecipe": object({
            "woodMilli": nonnegative, "clothMilli": nonnegative
        }), "hospitalHerbsPerLevelMilli": nonnegative, "storage": object({
            "baseMilli": nonnegative, "warehousePerLevelMilli": nonnegative
        }), "research": object({
            "deep-mining": object({
                "workMilli": nonnegative, "goldMilli": nonnegative
            }), "watch-patrols": object({
                "workMilli": nonnegative, "goldMilli": nonnegative
            }), "barracks-drill": object({
                "workMilli": nonnegative, "goldMilli": nonnegative
            })
        }), "deepShaft": object({
            "stoneMilli": nonnegative, "woodMilli": nonnegative, "goldMilli": nonnegative, "depositBonusMilli": nonnegative, "outputBps": nonnegative
        }), "wallRing3StoneMilli": nonnegative, "level3StoneMilli": nonnegative
    }),
    RING4_TRIAL: object({
        goldMilli: nonnegative, woodMilli: nonnegative, ironMilli: nonnegative,
        stoneFactor: (value, ref, field) => {
            if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0)
                fail(ref, field, 'expected finite number > 0');
        }
    }),
    RETAINERS_HALL_TRIAL: object({ maxPerCity: positive }),
    SOCIETY_RING4_PLOTS: object({
        housing: tuple(['house-12', 'house-13', 'house-14'].map(literal)),
        service: tuple(['service-7', 'service-8'].map(literal)),
        specialist: tuple(['spec-11', 'spec-12'].map(literal)),
        slum: tuple(['slum-7', 'slum-8', 'slum-9'].map(literal))
    })
};
export function validateBuildings(json: unknown): BuildingCatalog {
    const data = record(json, 'buildings.json#catalog', 'entries');
    object({
        trial: () => { }, society: () => { }
    })(data, 'buildings.json#catalog', '');
    catalog(data.trial, 'buildings.json', BUILDING_IDS, buildingSchema);
    catalog(data.society, 'buildings.json', SOCIETY_IDS, societyBuildingSchema);
    const validated = data as unknown as BuildingCatalog;
    for (const [id, info] of Object.entries(validated.society)) {
        if (!info.npcBeds) continue;
        const maxLevel = validated.trial[id]?.maxLevel;
        if (info.npcBeds.length !== maxLevel)
            fail(`buildings.json#${id}`, 'npcBeds', `expected array of length ${maxLevel}`);
        for (const [index, beds] of info.npcBeds.entries()) {
            positive(beds, `buildings.json#${id}`, `npcBeds.${index}`);
            if (index > 0 && beds <= info.npcBeds[index - 1])
                fail(`buildings.json#${id}`, `npcBeds.${index}`, 'expected greater than previous level');
        }
    }
    return validated;
}
export function validateLaws(json: unknown): LawCatalog {
    const data = record(json, 'laws.json#catalog', 'entries');
    object({
        catalog: () => { }, trial: lawTrialSchema, messages: lawMessagesSchema
    })(data, 'laws.json#catalog', '');
    catalog(data.catalog, 'laws.json', LAW_IDS, lawSchema);
    return data as unknown as LawCatalog;
}
export function validateResearch(json: unknown): RESEARCH_TOPICSData {
    if (!Array.isArray(json) || json.length !== 3)
        fail('research.json#catalog', 'entries', 'expected array of length 3');
    const ids = [
        'deep-mining', 'watch-patrols', 'barracks-drill'
    ] as const;
    const entries = json as unknown[];
    for (const [i, entry] of entries.entries()) {
        const data = record(entry, 'research.json#catalog', String(i));
        object({
            id: literal(ids[i])
        })(data, `research.json#${String(data.id)}`, '');
    }
    return entries.map(entry => (entry as {
        id: string;
    }).id) as unknown as RESEARCH_TOPICSData;
}
export function validateOutsidePlots(json: unknown): OUTSIDE_PLOTSData {
    if (!Array.isArray(json) || json.length !== PLOT_IDS.length)
        fail('outside-plots.json#catalog', 'entries', `expected array of length ${PLOT_IDS.length}`);
    for (const [i, entry] of (json as unknown[]).entries()) {
        const data = record(entry, 'outside-plots.json#catalog', String(i));
        object({
            id: literal(PLOT_IDS[i]), terrain: oneOf('fertile', 'pasture', 'meadow', 'forest', 'ore', 'rock', 'plain'), ring: oneOf(1, 2, 3)
        })(data, `outside-plots.json#${String(data.id)}`, '');
    }
    return json as OUTSIDE_PLOTSData;
}
export function validateTuning(json: unknown): TuningCatalog {
    const data = record(json, 'tuning.json#catalog', 'entries');
    for (const id of Object.keys(data))
        if (!Object.hasOwn(tuningSchemas, id))
            fail(`tuning.json#${id}`, 'id', 'unknown id');
    for (const [id, rule] of Object.entries(tuningSchemas))
        rule(data[id], `tuning.json#${id}`, '');
    const tuning = data as unknown as TuningCatalog;
    const purse = tuning.PURSE_TRIAL;
    const maxSafeBps = Math.max(tuning.DIFFICULTY_TRIAL.profiles.normal.robberySafeBps,
        tuning.DIFFICULTY_TRIAL.profiles.easy.robberySafeBps);
    const safeAt100 = BigInt(purse.robberySafeBaseMilli) + 100n * BigInt(purse.robberySafePerSecurityMilli);
    if (safeAt100 * BigInt(maxSafeBps) / 10000n > BigInt(Number.MAX_SAFE_INTEGER))
        fail('tuning.json#PURSE_TRIAL', 'robberySafePerSecurityMilli', 'expected a safe integer amount at Security 100');
    if (purse.robberyRansomBps >= purse.robberyLossBps)
        fail('tuning.json#PURSE_TRIAL', 'robberyRansomBps', 'expected less than robberyLossBps');
    if (!Number.isSafeInteger(tuning.OUTSIDE_TRIAL.wallRing3StoneMilli * tuning.RING4_TRIAL.stoneFactor))
        fail('tuning.json#RING4_TRIAL', 'stoneFactor', 'expected a safe integer Stone cost');
    return tuning;
}

export function validateItems(json: unknown): {definitions:Record<string,ItemDefinition>;ITEM_TRIAL:ItemTrial} {
    const root = record(json, 'items.json#catalog', 'entries');
    object({definitions:()=>{},ITEM_TRIAL:()=>{}})(root,'items.json#catalog','');
    const definitions = record(root.definitions,'items.json#catalog','definitions');
    if (!Object.keys(definitions).length) fail('items.json#catalog','definitions','expected nonempty object');
    const rarity: Rule = (v,r,f) => { if(!['common','rare','epic','legendary'].includes(v as string)) fail(r,f,'expected one of common|rare|epic|legendary'); };
    const skill = oneOf('management','technical','medical','combat','negotiation');
    const upTo = (max:number):Rule => (v,r,f) => { nonnegative(v,r,f); if((v as number)>max)fail(r,f,`expected <= ${max}`); };
    const intimateSlots: Record<string, string[]> = {toy:['vagina','anus','mouth'],piercing:['nipple'],underwear:['bra','panties'],keepsake:['necklace']};
    const outfitKeys = {style:oneOf('work','casual','lewd'),exposure:upTo(4),comfort:upTo(3),beauty:upTo(10)};
    for (const [id,value] of Object.entries(definitions)) {
        const ref = `items.json#${id}`;
        if(!/^[a-z][a-z0-9-]*$/.test(id))fail(ref,'id','expected stable lowercase id');
        const d=record(value,ref,'definition');
        object({name:text,category:oneOf('material','equipment','accessory','outfit','consumable'),rarity,
            kind:optional(oneOf('player','npc')),slot:optional(text),mainStat:optional(skill),secondaryStat:optional(skill),
            regen:optional(nonnegative),exclusiveClass:optional(text),trait:optional(text),basePriceMilli:nonnegative,
            building:optional(list(oneOf('mine','quarry','logging','weaver','sheep-pasture','herb-garden'))),
            family:optional(oneOf('metal','mineral','cloth','herb','paper')),
            style:optional(outfitKeys.style),group:optional(oneOf('field','labour','craft','trade','guard','care')),
            exposure:optional(outfitKeys.exposure),comfort:optional(outfitKeys.comfort),beauty:optional(outfitKeys.beauty),
            intimate:optional(object({type:oneOf(...Object.keys(intimateSlots)),arousal:upTo(8),max:optional(upTo(8))}))})(d,ref,'');
        if(d.category==='material')oneOf('metal','mineral','cloth','herb','paper')(d.family,ref,'family');
        else if(d.family!==undefined)fail(ref,'family','material only');
        const wearable=['equipment','accessory','outfit'].includes(d.category as string);
        const intimate=d.intimate as ItemDefinition['intimate'];
        if(intimate){
            if(!wearable)fail(ref,'intimate','wearable only');
            const underwear=intimate.type==='underwear',piercing=intimate.type==='piercing';
            literal('npc')(d.kind,ref,'kind');literal(underwear?'outfit':'accessory')(d.category,ref,'category');
            oneOf(...intimateSlots[intimate.type])(d.slot,ref,'slot');oneOf('common','rare','epic')(d.rarity,ref,'rarity');
            for(const key of ['mainStat','secondaryStat','regen','exclusiveClass','trait','building','style','group','exposure','comfort'])if(d[key]!==undefined)fail(ref,key,'not for intimate items');
            if(underwear)outfitKeys.beauty(d.beauty,ref,'beauty');else if(d.beauty!==undefined)fail(ref,'beauty','underwear only');
            if(underwear!==(intimate.arousal===0))fail(ref,'intimate.arousal','expected 0 for underwear only');
            if(piercing!==(intimate.max!==undefined)||piercing&&intimate.max!<=intimate.arousal)fail(ref,'intimate.max','piercings need a maximum above their first arousal');
            continue;
        }
        const npcOutfit=d.category==='outfit'&&d.kind==='npc',plain=npcOutfit&&d.style!=='work';
        for(const [key,rule] of Object.entries(outfitKeys)){
            if(npcOutfit)rule(d[key],ref,key);
            else if(d[key]!==undefined)fail(ref,key,'NPC outfits only');
        }
        if(d.group!==undefined&&(!npcOutfit||plain))fail(ref,'group','work outfits only');
        if(plain)for(const key of ['mainStat','secondaryStat'])if(d[key]!==undefined)fail(ref,key,'work outfits only');
        if(wearable){
            oneOf('player','npc')(d.kind,ref,'kind'); if(!plain)skill(d.mainStat,ref,'mainStat');
            const slots=d.category==='equipment'?['weapon']:d.category==='accessory'?['earrings','necklace','ring','hand']:['top','bottom','shoes','set'];
            oneOf(...slots)(d.slot,ref,'slot');
            if(npcOutfit&&(d.slot==='set')!==(d.style!=='casual'))fail(ref,'style','casual outfits are single pieces; work and lewd outfits are sets');
            if(npcOutfit&&!plain)text(d.group,ref,'group');
            if(d.rarity!=='common'&&!plain)skill(d.secondaryStat,ref,'secondaryStat');
            if(npcOutfit&&d.rarity==='common'&&d.secondaryStat!==undefined)fail(ref,'secondaryStat','rare or better work outfits only');
            if(d.kind==='npc'&&d.regen!==undefined)fail(ref,'regen','Player only');
            if(d.kind==='player')nonnegative(d.regen,ref,'regen');
            if(d.rarity==='legendary')text(d.trait,ref,'trait');
            if(d.building!==undefined)fail(ref,'building','material only');
        } else {
            for(const key of ['kind','slot','mainStat','secondaryStat','regen','exclusiveClass','trait'])if(d[key]!==undefined)fail(ref,key,'wearable only');
            if(d.category!=='material'&&d.building!==undefined)fail(ref,'building','material only');
        }
    }
    const rarities = (rule:Rule)=>object({common:rule,rare:rule,epic:rule,legendary:rule});
    const sale = (rule:Rule)=>object({common:rule,rare:rule,epic:rule});
    const potions=object({'1':positive,'2':positive,'3':positive});
    const bps:Rule=(v,r,f)=>{nonnegative(v,r,f);if((v as number)>10000)fail(r,f,'expected <= 10000');};
    object({marker:literal('TRIAL'),bonuses:rarities(object({main:positive,secondary:nonnegative,regen:positive})),
        setMultiplier:positive,marketCounts:sale(positive),marketPricesMilli:sale(positive),resaleBps:bps,
        potionPricesMilli:potions,potionHeal:potions,findOddsBps:sale(bps),materialOddsBps:rarities(bps),
        stackCap:positive,inventoryCap:positive,consumableCap:positive,storageCap:positive,storageWeeks:positive,
        effects:object(Object.fromEntries(['threshold','outputStep','outputPercent','outputCapPercent','securityStep','securityCap','authorityStep','marketStep','marketCapPercent','fatalStep','fatalCap','woundStep','woundFloor','wardenSecurity','crownAuthority','ironhideWoundReduction','ledgerOutputPercent'].map(k=>[k,positive])))})(root.ITEM_TRIAL,'items.json#ITEM_TRIAL','');
    return root as unknown as {definitions:Record<string,ItemDefinition>;ITEM_TRIAL:ItemTrial};
}

export function validateRecipes(json: unknown): {recipes:Record<string,RecipeDefinition>;CRAFT_TRIAL:CraftTrial} {
    const root=record(json,'recipes.json#catalog','entries');
    object({recipes:()=>{},CRAFT_TRIAL:()=>{}})(root,'recipes.json#catalog','');
    const family=oneOf('metal','mineral','cloth','herb','paper');
    const fees=object({rare:nonnegative,epic:nonnegative});
    const steps:Rule=(value,ref,field)=>{
        if(!Array.isArray(value)||value.some((n,i)=>!Number.isSafeInteger(n)||n<0||n>100||i>0&&n<=value[i-1]))
            fail(ref,field,'expected strictly ascending skill steps in [0, 100]');
    };
    object({marker:literal('TRIAL'),queueCap:positive,skillSteps:steps,drugStoreBase:nonnegative,
        slotFamily:object(Object.fromEntries(['weapon','earrings','necklace','ring','hand','top','bottom','shoes','set','nipple','vagina','anus','mouth','bra','panties'].map(slot=>[slot,family]))),brews:list(text),
        fees:object({refine:fees,upgrade:fees,potion:object({'1':nonnegative,'2':nonnegative,'3':nonnegative}),
            fixed:(value,ref,field)=>{for(const [id,fee] of Object.entries(record(value,ref,field)))nonnegative(fee,ref,child(field,id));}})})(root.CRAFT_TRIAL,'recipes.json#CRAFT_TRIAL','');
    const trial=root.CRAFT_TRIAL as unknown as CraftTrial;
    const recipes=record(root.recipes,'recipes.json#catalog','recipes');
    if(!Object.keys(recipes).length)fail('recipes.json#catalog','recipes','expected nonempty object');
    // Read the validated data directly: importing the runtime ITEM_CATALOG here would
    // create a cycle through trial/items.ts, which also uses this validator module.
    const definitions=validateItems(itemJson).definitions;
    const tiers=['common','rare','epic'];
    for(const id of [...Object.keys(trial.fees.fixed),...trial.brews])if(!Object.hasOwn(definitions,id))fail('recipes.json#CRAFT_TRIAL',id,'unknown item id');
    for(const id of trial.brews)if(!id.endsWith('-potion')||definitions[id].category!=='consumable')fail('recipes.json#CRAFT_TRIAL','brews','expected potions');
    for(const [id,value] of Object.entries(recipes)){
        const ref=`recipes.json#${id}`;
        if(!/^[a-z][a-z0-9-]*$/.test(id))fail(ref,'id','expected stable lowercase id');
        object({kind:oneOf('refine','upgrade','fixed'),workshops:list(oneOf('smithy','hospital','drug-store')),
            inputs:list(object({defId:text,count:positive})),output:text,feeMilli:nonnegative})(value,ref,'');
        const recipe=value as RecipeDefinition;
        if(new Set(recipe.workshops).size!==recipe.workshops.length)fail(ref,'workshops','duplicate workshop');
        if(!Object.hasOwn(definitions,recipe.output))fail(ref,'output','unknown item id');
        const output=definitions[recipe.output];
        if(output.rarity==='legendary')fail(ref,'output','Legendary output is forbidden');
        for(const [i,input] of recipe.inputs.entries()){
            if(!Object.hasOwn(definitions,input.defId))fail(ref,`inputs.${i}.defId`,'unknown item id');
            if(definitions[input.defId].rarity==='legendary')fail(ref,`inputs.${i}.defId`,'Legendary input is forbidden');
        }
        const inputs=recipe.inputs.map(input=>definitions[input.defId]),make=recipe.kind==='fixed'&&id===`make-${recipe.output}`;
        const outputFamily=output.family??(output.slot?trial.slotFamily[output.slot as keyof CraftTrial['slotFamily']]:'herb');
        if(recipe.kind==='refine'){
            if(inputs.length!==1||recipe.inputs[0].count!==2||inputs[0].category!=='material'||output.category!=='material')fail(ref,'inputs','refine requires 2 of one material');
            if(inputs[0].family!==output.family)fail(ref,'inputs','refine materials must have the same family');
        }
        if(recipe.kind==='upgrade'){
            if(inputs.length!==2||recipe.inputs.some(input=>input.count!==1)||inputs[0].category==='material'||inputs[1].category!=='material')fail(ref,'inputs','upgrade requires 1 item and 1 material');
            const item=inputs[0],material=inputs[1];
            const line=(id:string)=>id.replace(/-\d$/,'');
            const potions=item.category==='consumable'&&output.category==='consumable'&&line(recipe.inputs[0].defId)===line(recipe.output);
            if(!potions&&(!item.slot||item.slot!==output.slot||item.kind!==output.kind))fail(ref,'output','upgrade must preserve slot and kind');
            if(material.family!==outputFamily)fail(ref,'inputs',`material family must be ${outputFamily}`);
            if(material.rarity!==output.rarity)fail(ref,'inputs','material rarity must equal output rarity');
        }
        // An order holds one chosen item, so a recipe can ask for no more than one.
        if(recipe.inputs.reduce((n,input,i)=>inputs[i].category==='material'?n:n+input.count,0)>1)fail(ref,'inputs','at most one finished item');
        if(recipe.kind!=='fixed'&&(tiers.indexOf(output.rarity)!==tiers.indexOf(inputs[0].rarity)+1||!['common','rare'].includes(inputs[0].rarity)))
            fail(ref,'output','rarity must be one tier above input');
        if(recipe.kind!=='fixed'&&id!==`${recipe.kind}-${recipe.output}`)fail(ref,'id',`expected ${recipe.kind}-${recipe.output}`);
        const allowed=make?trial.brews.includes(recipe.output)?['hospital','drug-store']:['smithy']:outputFamily==='herb'?['hospital','drug-store']:['metal','mineral','cloth'].includes(outputFamily)?['smithy']:[];
        if(!allowed.length||recipe.workshops.some(workshop=>!allowed.includes(workshop)))fail(ref,'workshops',`${outputFamily} recipes require ${allowed.join(' or ')}`);
        let expectedFee:number|undefined;
        if(make)expectedFee=Object.hasOwn(trial.fees.fixed,recipe.output)?trial.fees.fixed[recipe.output]:undefined;
        else if(output.category==='consumable'){
            const tier=/^(?:heal-potion|ointment)-([123])$/.exec(recipe.output)?.[1] as '1'|'2'|'3'|undefined;
            if(tier)expectedFee=trial.fees.potion[tier];
        } else if(recipe.kind!=='fixed')expectedFee=trial.fees[recipe.kind][output.rarity as 'rare'|'epic'];
        if(expectedFee===undefined)fail(ref,'feeMilli','no TRIAL fee for output');
        if(recipe.feeMilli!==expectedFee)fail(ref,'feeMilli',`must equal TRIAL fee ${expectedFee}`);
    }
    return root as unknown as {recipes:Record<string,RecipeDefinition>;CRAFT_TRIAL:CraftTrial};
}


export interface NpcLifeCatalog {
    origins: Readonly<Record<string, Readonly<{ name: string; summary: string }>>>;
    hobbies: Readonly<Record<string, Readonly<{ name: string }>>>;
    P7A_TRIAL: Readonly<{
        marker: 'TRIAL'; lustBase: readonly [number, number]; beauty: readonly [number, number];
        stressWork: number; stressRest: number; stressHalveAuthority: number; stressHalveAffection: number;
        stressResume: number; arousalDivisor: number; weeksPerYear: number; recentCap: number;
        sexExpCaps: Readonly<{ novice: number; professional: number; expert: number }>;
    }>;
}
export function validateNpcLife(json: unknown): NpcLifeCatalog {
    const root = record(json, 'npc-life.json#catalog', 'entries');
    object({ origins: () => {}, hobbies: () => {}, P7A_TRIAL: () => {} })(root, 'npc-life.json#catalog', '');
    for (const [key, minimum, schema] of [
        ['origins', 1, object({ name: text, summary: text })],
        ['hobbies', 2, object({ name: text })],
    ] as const) {
        const entries = record(root[key], 'npc-life.json#catalog', key);
        if (Object.keys(entries).length < minimum) fail('npc-life.json#catalog', key, `expected at least ${minimum} entries`);
        for (const [id, value] of Object.entries(entries)) {
            const ref = `npc-life.json#${id}`;
            if (!/^[a-z][a-z0-9_]*$/.test(id)) fail(ref, 'id', 'expected stable lowercase id');
            schema(value, ref, '');
        }
    }
    const stat: Rule = (value, ref, field) => {
        if (!Number.isSafeInteger(value) || (value as number) < 0 || (value as number) > 100)
            fail(ref, field, 'expected integer in [0, 100]');
    };
    const range: Rule = (value, ref, field) => {
        if (!Array.isArray(value) || value.length !== 2 || !value.every(n => Number.isSafeInteger(n) && n >= 0 && n <= 100) || value[0] > value[1])
            fail(ref, field, 'expected ascending integer range in [0, 100]');
    };
    object({ marker: literal('TRIAL'), lustBase: range, beauty: range, stressWork: nonnegative, stressRest: nonnegative,
        stressHalveAuthority: stat, stressHalveAffection: stat, stressResume: stat, arousalDivisor: positive,
        weeksPerYear: positive, recentCap: positive, sexExpCaps: object({ novice: positive, professional: positive, expert: positive })
    })(root.P7A_TRIAL, 'npc-life.json#P7A_TRIAL', '');
    return root as unknown as NpcLifeCatalog;
}

type NpcRange = readonly [number, number];
type NpcSourceId = 'guild' | 'auction-house' | 'slave-market' | 'auction-house-lot' | 'slave-market-lot' | 'city';
type NpcSourceProfile = Readonly<{
    age?: NpcRange;
    status: 'slave' | 'servant';
    mind: NpcRange;
    skills: NpcRange;
    beauty: NpcRange;
    obedience: NpcRange;
    affection: NpcRange;
    past: NpcRange;
    socialClass: readonly ('lower' | 'common' | 'skilled')[];
}>;
type NpcChoices<T> = Readonly<{ [K in keyof T]-?: readonly T[K][] }>;
type NpcAppearanceChoices = NpcChoices<Omit<CharacterAppearance, 'hair' | 'face' | 'heightCm' | 'weightKg' | 'measurements'>> & Readonly<{
    hair: NpcChoices<CharacterAppearance['hair']>;
    face: NpcChoices<CharacterAppearance['face']>;
}>;
type NpcFigureSizes<K extends string> = Readonly<Record<K, Readonly<{ share: number; overWaistCm: NpcRange }>>>;
export interface NpcGeneratorCatalog {
    cultures: Readonly<Record<string, Readonly<{ name: string; given: readonly string[]; epithets: readonly string[] }>>>;
    originCulture: Readonly<Record<string, string>>;
    originProfile: Readonly<Record<string, Readonly<{
        birthplaceId: string; regionId: string; upbringing: string; occupation: Occupation; guildClass: 'common' | 'skilled';
    }>>>;
    sources: Readonly<Record<NpcSourceId, NpcSourceProfile>>;
    appearance: NpcAppearanceChoices;
    figure: Readonly<{
        heightCm: NpcRange; builds: Readonly<Record<string, Readonly<{ bmi10: NpcRange; waistCm: NpcRange }>>>;
        bust: NpcFigureSizes<'small' | 'medium' | 'large'>; hips: NpcFigureSizes<'narrow' | 'medium' | 'wide'>;
    }>;
    preferences: readonly string[];
    flaws: readonly string[];
    price: Readonly<{
        baseMilli: Readonly<Record<'guild' | 'auction-house' | 'slave-market' | 'lot', number>>;
        skillPointBps: number; beautyPointBps: number; sexExpLevelBps: number;
        levelValue: Readonly<Record<'novice' | 'professional' | 'expert', number>>;
        conditionFactor: number; sellShare: number;
    }>;
    P7B_TRIAL: Readonly<{
        marker: 'TRIAL'; age: NpcRange; ageWeightYoung: number; youngAge: NpcRange; olderAge: NpcRange;
        stockSize: number; startGoldMilli: number; npcCap: number; traitCount: NpcRange; statRange: NpcRange;
        profileAxisRange: NpcRange; contractWeeks: number; wageMilli: NpcRange;
        household: {
            unpaidAffectionLoss: number; unpaidObedienceLoss: number; mansionObedienceGain: number;
            stressObedienceLoss: number; unpaidRefusalWeeks: number; stressRefusalHits: number;
            lifelongAffectionMin: number; lifelongObedienceMin: number; lifelongAskGapWeeks: number;
            renewalWageMultiplier: number; renewalWageStepMilli: number; quadrantSplit: number;
        };
        professionalAtCount: number; expertAtCount: number;
    }>;
}
const npcSourceIds: readonly NpcSourceId[] = ['guild', 'auction-house', 'slave-market', 'auction-house-lot', 'slave-market-lot', 'city'];
const npcGeneratorFile = 'npc-generator.json';
const npcDataKey: Rule = (value, ref, field) => {
    if (typeof value !== 'string' || !/^[a-z][a-z0-9_]*$/.test(value)) fail(ref, field, 'expected stable lowercase id');
};
const nameWord: Rule = (value, ref, field) => {
    if (typeof value !== 'string' || !/^[A-Z][a-z]+$/.test(value)) fail(ref, field, 'expected one capitalized English word');
};
const within = ([minimum, maximum]: NpcRange): Rule => (value, ref, field) => {
    if (!Number.isSafeInteger(value) || (value as number) < minimum || (value as number) > maximum)
        fail(ref, field, `expected integer in [${minimum}, ${maximum}]`);
};
const ascending = (item: Rule): Rule => (value, ref, field) => {
    tuple([item, item])(value, ref, field);
    const [min, max] = value as NpcRange;
    if (min > max) fail(ref, field, 'expected an ascending inclusive range');
};
const denseChoices = (item: Rule, allowEmpty = false): Rule => (value, ref, field) => {
    const entries = readDenseArray(value);
    if (entries === null || (!allowEmpty && !entries.length)) fail(ref, field, allowEmpty ? 'expected dense array' : 'expected nonempty dense array');
    const checked = entries!;
    const keys = checked.map(entry => JSON.stringify(entry));
    if (new Set(keys).size !== keys.length) fail(ref, field, 'expected unique entries');
    checked.forEach((entry, index) => item(entry, ref, child(field, String(index))));
};
const npcWordIds = (entries: readonly { readonly id: string }[]) => oneOf(...entries.map(entry => entry.id));

export interface AcquisitionCatalog {
    AUCTION_TRIAL: Readonly<{
        marker: 'TRIAL'; rivalCount: NpcRange; ceilingBps: NpcRange; steadyBps: number; keenBps: number;
        openingBps: number; openingStepMilli: number; playerRaisesMilli: NpcRange; rivalStepMilli: number;
    }>;
    CARD_TRIAL: Readonly<{ marker: 'TRIAL'; topSkillCount: number }>;
    rivalNames: readonly string[];
}
export function validateNpcAcquisition(json: unknown): AcquisitionCatalog {
    const file = 'npc-acquisition.json';
    const ref = file + '#AUCTION_TRIAL';
    const root = record(json, file + '#catalog', 'entries');
    object({ AUCTION_TRIAL: record, CARD_TRIAL: record, rivalNames: denseChoices(text) })(root, file + '#catalog', '');
    object({ marker: literal('TRIAL'), rivalCount: ascending(positive), ceilingBps: ascending(positive),
        steadyBps: positive, keenBps: positive, openingBps: positive, openingStepMilli: positive,
        playerRaisesMilli: ascending(positive), rivalStepMilli: positive })(root.AUCTION_TRIAL, ref, '');
    object({ marker: literal('TRIAL'), topSkillCount: positive })(root.CARD_TRIAL, file + '#CARD_TRIAL', '');
    const data = root as unknown as AcquisitionCatalog;
    const auction = data.AUCTION_TRIAL;
    if (auction.rivalCount[1] > data.rivalNames.length) fail(ref, 'rivalCount', 'expected enough distinct rival names');
    if (!(auction.openingBps <= auction.ceilingBps[0] && auction.ceilingBps[0] < auction.steadyBps &&
        auction.steadyBps < auction.keenBps && auction.keenBps <= auction.ceilingBps[1]))
        fail(ref, 'ceilingBps', 'expected opening <= floor < steady < keen <= ceiling');
    if (auction.playerRaisesMilli[0] === auction.playerRaisesMilli[1]) fail(ref, 'playerRaisesMilli', 'expected two distinct raises');
    for (const field of ['openingStepMilli', 'rivalStepMilli'] as const) {
        if (auction[field] % SOCIAL_RESOURCE_SCALE) fail(ref, field, 'expected whole Gold steps');
    }
    for (const [index, amount] of auction.playerRaisesMilli.entries()) {
        if (amount % SOCIAL_RESOURCE_SCALE) fail(ref, 'playerRaisesMilli[' + index + ']', 'expected whole Gold steps');
    }
    return data;
}

export function validateNpcGenerator(json: unknown): NpcGeneratorCatalog {
    const ref = `${npcGeneratorFile}#catalog`;
    const root = record(json, ref, 'entries');
    if (!hasWeeklyKeys(root, Object.keys(root))) fail(ref, 'entries', 'expected plain data fields');
    object({ cultures: () => {}, originCulture: record, originProfile: record, sources: () => {},
        appearance: record, figure: ntrMap(() => {}), preferences: denseChoices(npcDataKey), flaws: denseChoices(npcDataKey), price: record, P7B_TRIAL: record,
    })(root, ref, '');
    const cultures = record(root.cultures, ref, 'cultures');
    const cultureIds = Object.keys(cultures);
    if (!cultureIds.length) fail(ref, 'cultures', 'expected at least one culture');
    for (const id of cultureIds) {
        npcDataKey(id, `${npcGeneratorFile}#${id}`, 'id');
        record(cultures[id], `${npcGeneratorFile}#cultures`, id);
    }
    catalog(cultures, npcGeneratorFile, cultureIds, object({ name: text, given: denseChoices(nameWord), epithets: denseChoices(nameWord) }));
    const originIds = Object.keys(npcLifeJson.origins);
    object(Object.fromEntries(originIds.map(id => [id, oneOf(...cultureIds)])))(root.originCulture, `${npcGeneratorFile}#originCulture`, '');
    const originRule = object({
        birthplaceId: npcWordIds(PLACES.filter(place => place.regionId !== null)), regionId: npcWordIds(REGIONS),
        upbringing: npcWordIds(UPBRINGINGS), occupation: oneOf(...PLAYER_PROFESSIONS), guildClass: oneOf('common', 'skilled'),
    });
    object(Object.fromEntries(originIds.map(id => [id, originRule])))(root.originProfile, `${npcGeneratorFile}#originProfile`, '');
    const trialRef = `${npcGeneratorFile}#P7B_TRIAL`;
    const age = ascending(within([CHARACTER_LIMITS.ageMin, CHARACTER_LIMITS.ageMax]));
    const stats = within([0, 100]);
    object({
        marker: literal('TRIAL'), age, ageWeightYoung: probability, youngAge: age, olderAge: age, stockSize: positive,
        startGoldMilli: literal(tuningJson.GOODS_STOCK_TRIAL.initialGoldMilli), npcCap: positive, traitCount: ascending(positive),
        statRange: ascending(stats), profileAxisRange: ascending(stats), contractWeeks: positive, wageMilli: ascending(positive),
        professionalAtCount: positive, expertAtCount: positive,
        household: object({
            unpaidAffectionLoss: stats, unpaidObedienceLoss: stats, mansionObedienceGain: stats, stressObedienceLoss: stats,
            unpaidRefusalWeeks: positive, stressRefusalHits: positive, lifelongAffectionMin: stats, lifelongObedienceMin: stats,
            lifelongAskGapWeeks: positive,
            renewalWageMultiplier: (value, ref, field) => {
                if (typeof value !== 'number' || !Number.isFinite(value) || value < 1)
                    fail(ref, field, 'expected finite number >= 1');
            },
            renewalWageStepMilli: literal(SOCIAL_RESOURCE_SCALE), quadrantSplit: stats,
        }),
    })(root.P7B_TRIAL, trialRef, '');
    const trial = root.P7B_TRIAL as NpcGeneratorCatalog['P7B_TRIAL'];
    if (trial.traitCount[1] > WORLD_TRAITS.length)
        fail(trialRef, 'traitCount', `expected at most ${WORLD_TRAITS.length} available traits`);
    if (trial.youngAge[0] !== trial.age[0] || trial.youngAge[1] + 1 !== trial.olderAge[0] || trial.olderAge[1] !== trial.age[1])
        fail(trialRef, 'age', 'expected young and older ranges to partition the adult age range');
    if (trial.professionalAtCount >= trial.expertAtCount)
        fail(trialRef, 'expertAtCount', 'expected greater than professionalAtCount');
    if (trial.wageMilli.some(wage => wage % SOCIAL_RESOURCE_SCALE !== 0))
        fail(trialRef, 'wageMilli', 'expected whole Gold amounts in milli');
    const sourceRange = ascending(stats);
    const sources = record(root.sources, ref, 'sources');
    for (const id of Object.keys(sources)) {
        if (!npcSourceIds.includes(id as NpcSourceId)) fail(`${npcGeneratorFile}#${id}`, 'id', 'unknown id');
    }
    for (const id of npcSourceIds) {
        const guild = id === 'guild' || id === 'city';
        record(sources[id], `${npcGeneratorFile}#sources`, id);
        object({
            ...(id === 'city' ? { age } : {}),
            status: literal(guild ? 'servant' : 'slave'), mind: sourceRange, skills: sourceRange, beauty: sourceRange,
            obedience: sourceRange, affection: sourceRange, past: ascending(nonnegative),
            socialClass: denseChoices(guild ? oneOf('common', 'skilled') : literal('lower')),
        })(sources[id], `${npcGeneratorFile}#${id}`, '');
        const classes = (sources[id] as NpcSourceProfile).socialClass;
        if (guild && (!classes.includes('common') || !classes.includes('skilled')))
            fail(`${npcGeneratorFile}#${id}`, 'socialClass', 'expected common and skilled');
    }
    object({
        presentation: denseChoices(literal('feminine')), skinTone: denseChoices(npcWordIds(SKIN_TONES)), eyeColor: denseChoices(npcWordIds(EYE_COLORS)),
        hair: object({ color: denseChoices(npcWordIds(HAIR_COLORS)), length: denseChoices(npcWordIds(HAIR_LENGTHS)),
            texture: denseChoices(npcWordIds(HAIR_TEXTURES)), style: denseChoices(npcWordIds(HAIR_STYLES)) }),
        face: object({ shape: denseChoices(npcWordIds(FACE_SHAPES)), features: denseChoices(denseChoices(npcWordIds(FACE_FEATURES), true)) }),
        build: denseChoices(npcWordIds(BUILDS)),
        outfit: denseChoices(oneOf('role_default', ...OUTFITS.map(outfit => outfit.id))),
    })(root.appearance, `${npcGeneratorFile}#appearance`, '');
    const figureRef = `${npcGeneratorFile}#figure`;
    const span = (item: Rule): Rule => (value, rowRef, field) => {
        const entries = readDenseArray(value);
        if (entries?.length !== 2) fail(rowRef, field, 'expected array of length 2');
        ascending(item)(entries, rowRef, field);
    };
    const size = ntrObject({ share: positive, overWaistCm: span(positive) });
    ntrObject({
        heightCm: span(within(CHARACTER_LIMITS.heightCm)),
        builds: ntrObject(Object.fromEntries(BUILDS.map(build => [build.id, ntrObject({ bmi10: span(positive), waistCm: span(within(CHARACTER_LIMITS.waistCm)) })]))),
        bust: ntrObject({ small: size, medium: size, large: size }), hips: ntrObject({ narrow: size, medium: size, wide: size }),
    })(root.figure, figureRef, '');
    const figure = root.figure as NpcGeneratorCatalog['figure'], waists = Object.values(figure.builds).flatMap(build => [...build.waistCm]);
    for (const [key, limit] of [['bust', CHARACTER_LIMITS.chestCm], ['hips', CHARACTER_LIMITS.hipsCm]] as const) {
        const sizes: { share: number; overWaistCm: NpcRange }[] = Object.values(figure[key]);
        if (sizes.reduce((sum, row) => sum + row.share, 0) !== 100) fail(figureRef, key, 'expected shares that total 100');
        const over = sizes.flatMap(row => [...row.overWaistCm]);
        if (Math.min(...waists) + Math.min(...over) < limit[0] || Math.max(...waists) + Math.max(...over) > limit[1])
            fail(figureRef, key, `expected every total in [${limit[0]}, ${limit[1]}]`);
    }
    for (const [id, { bmi10 }] of Object.entries(figure.builds)) {
        const [least, most] = bmi10.map((bmi, index) => Math.round(bmi * figure.heightCm[index] ** 2 / 100_000));
        if (least < CHARACTER_LIMITS.weightKg[0] || most > CHARACTER_LIMITS.weightKg[1])
            fail(figureRef, `builds.${id}.bmi10`, `expected every weight in [${CHARACTER_LIMITS.weightKg[0]}, ${CHARACTER_LIMITS.weightKg[1]}]`);
    }
    object({
        baseMilli: object({ guild: positive, 'auction-house': positive, 'slave-market': positive, lot: positive }),
        skillPointBps: positive, beautyPointBps: positive, sexExpLevelBps: positive,
        levelValue: object({ novice: nonnegative, professional: positive, expert: positive }),
        conditionFactor: literal(1), sellShare: probability,
    })(root.price, `${npcGeneratorFile}#price`, '');
    return root as unknown as NpcGeneratorCatalog;
}

// Interaction data uses a file#path diagnostic, including the root with no path.
type InteractionRule = (value: unknown, path: string) => void;
type InteractionSchema = InteractionRule | { [key: string]: InteractionSchema };
const interactionBad = (path: string, rule: string): never => {
    const error = new CatalogError('npc-interaction.json#', path, rule);
    error.message = `npc-interaction.json#${path}: ${rule}`;
    throw error;
};
const interactionNonnegative: InteractionRule = (value, path) => {
    if (!Number.isSafeInteger(value) || (value as number) < 0) interactionBad(path, 'expected integer >= 0');
};
const interactionPositive: InteractionRule = (value, path) => {
    if (!Number.isSafeInteger(value) || (value as number) <= 0) interactionBad(path, 'expected integer > 0');
};
const interactionNonpositive: InteractionRule = (value, path) => {
    if (!Number.isSafeInteger(value) || (value as number) > 0) interactionBad(path, 'expected integer <= 0');
};
const interactionMultiplier: InteractionRule = (value, path) => {
    if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) interactionBad(path, 'expected finite number >= 0');
};
const interactionLiteral = (expected: string): InteractionRule => (value, path) => {
    if (value !== expected) interactionBad(path, `expected ${expected}`);
};
const interactionText: InteractionRule = (value, path) => {
    if (typeof value !== 'string' || !value.length || value.length > 64 || value.trim() !== value)
        interactionBad(path, 'expected nonempty trimmed text of at most 64 characters');
};
const interactionDateText: InteractionRule = (value, path) => {
    interactionText(value, path);
    if (!(value as string).includes('{venue}')) interactionBad(path, 'expected {venue}');
};
const interactionBounds = (percent: boolean): InteractionRule => (value, path) => {
    const entries = readDenseArray(value);
    if (!entries || entries.length !== 2 || entries.some(n => !Number.isSafeInteger(n) || (n as number) < 0 || percent && (n as number) > 100) ||
        (entries[0] as number) >= (entries[1] as number))
        interactionBad(path, percent ? 'expected ascending integer bounds in [0, 100]' : 'expected ascending nonnegative integer bounds');
};
function checkInteractionData(value: unknown, schema: InteractionSchema, path = ''): void {
    if (typeof schema === 'function') return schema(value, path);
    if (!value || typeof value !== 'object' || Array.isArray(value)) return interactionBad(path, 'expected data object');
    if (!hasWeeklyKeys(value, Object.keys(value))) return interactionBad(path, 'expected plain data fields');
    for (const key of Object.keys(schema)) if (!Object.hasOwn(value, key)) interactionBad(path, `missing key ${key}`);
    for (const key of Object.keys(value)) if (!Object.hasOwn(schema, key)) interactionBad(path, `unexpected key ${key}`);
    for (const [key, nested] of Object.entries(schema)) checkInteractionData(value[key], nested, path ? `${path}.${key}` : key);
}
export function validateNpcInteraction(value: unknown): NpcInteractionCatalog {
    const n = interactionNonnegative, p = interactionPositive, loss = interactionNonpositive, m = interactionMultiplier;
    checkInteractionData(value, {
        marker: interactionLiteral('TRIAL'), actionPointsPerWeek: p, actionPointsMax: n,
        actions: {
            talk: { familiarity: n, trust: n }, gift: { affectionByRarity: { common: n, rare: n, epic: n, legendary: n } },
            date: { affection: n, stress: loss, mind: loss, hobbyMatch: { tavern: interactionLiteral('music') }, hobbyMultiplier: m },
            intimacy: { lust: n, sexExp: interactionBounds(false), playerArousal: loss, mindByPart: { hand: n, mouth: n, breast: n, vagina: n, ass: n } },
            praise: { respect: n, mind: loss }, discipline: { fear: n, resentment: n, obedience: n, mind: n }, orderRest: { stress: loss },
        },
        consent: { base: n, clamp: interactionBounds(true), status: { slave: n, servant: n, lifelong: n }, action: { date: n, intimacy: loss },
            bands: { likely: n, uncertain: n }, acceptRefusalTrust: n },
        force: { base: n, clamp: interactionBounds(true), success: { fear: n, resentment: n, trust: loss, mind: n, servantAffection: loss },
            failure: { resentment: n, trust: loss, obedience: loss }, renewalRefusedAt: p },
        requests: { perWeek: p, refuseAffection: loss, expireAffection: loss },
        jealousy: { affectionMin: n, perAction: n, weeklyCap: n, decay: n },
        traits: {
            privacy: { mansionIntimacy: n, hallIntimacy: loss, tavernDate: loss }, tenderness: { kindMultiplier: m, resentmentMultiplier: m },
            novelty: { repeatPenalty: loss }, roleplay: { dateMultiplier: m }, jealous: { gainMultiplier: m },
            lazy: { restMultiplier: m, workStressMultiplier: m }, greedy: { giftMultiplier: m, talkMultiplier: m },
            impatient: { requestMultiplier: m }, proud: { praiseMultiplier: m, disciplineResentmentMultiplier: m },
        },
        history: { talk: interactionText, gift: interactionText, date: interactionDateText, intimacy: interactionText,
            praise: interactionText, discipline: interactionText, orderRest: interactionText },
    });
    const data = value as NpcInteractionCatalog;
    if (data.actionPointsMax < data.actionPointsPerWeek) interactionBad('actionPointsMax', 'expected integer >= actionPointsPerWeek');
    const { uncertain, likely } = data.consent.bands;
    if (uncertain >= likely || likely > 100) interactionBad('consent.bands', 'expected uncertain < likely in [0, 100]');
    return data;
}

type BondsRule = (value: unknown, path: string) => void;
type BondsSchema = BondsRule | { [key: string]: BondsSchema };
const bondsBad = (path: string, rule: string): never => {
    const error = new CatalogError('npc-bonds.json#', path, rule);
    error.message = `npc-bonds.json#${path}: ${rule}`;
    throw error;
};
function bondsPlain(value: unknown, path: string): Record<string, unknown> {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return bondsBad(path, 'expected data object');
    if (!hasWeeklyKeys(value, Object.keys(value))) return bondsBad(path, 'expected plain data fields');
    return value;
}
function checkBondsData(value: unknown, schema: BondsSchema, path = ''): void {
    if (typeof schema === 'function') return schema(value, path);
    const data = bondsPlain(value, path);
    for (const key of Object.keys(schema)) if (!Object.hasOwn(data, key)) bondsBad(path, `missing key ${key}`);
    for (const key of Object.keys(data)) if (!Object.hasOwn(schema, key)) bondsBad(path, `unexpected key ${key}`);
    for (const [key, nested] of Object.entries(schema)) checkBondsData(data[key], nested, path ? `${path}.${key}` : key);
}
const bondsInteger: BondsRule = (value, path) => {
    if (!Number.isSafeInteger(value)) bondsBad(path, 'expected safe integer');
};
const bondsRange = (min: number, max: number): BondsRule => (value, path) => {
    if (!Number.isSafeInteger(value) || (value as number) < min || (value as number) > max)
        bondsBad(path, `expected integer in [${min}, ${max}]`);
};
const bondsPositive: BondsRule = (value, path) => {
    if (!Number.isSafeInteger(value) || (value as number) <= 0) bondsBad(path, 'expected integer > 0');
};
const bondsChoice = (...values: (string | boolean)[]): BondsRule => (value, path) => {
    if (!values.includes(value as string | boolean)) bondsBad(path, `expected ${values.join(' or ')}`);
};
const bondsText: BondsRule = (value, path) => {
    if (typeof value !== 'string' || !value.length || value.trim() !== value || value.length > 80)
        bondsBad(path, 'expected nonempty trimmed text of at most 80 characters');
};
const bondsFactors = ['stress', 'sadness', 'arousal', 'lowStress', 'venueOpen', 'affection', 'attraction',
    'intimacyUnmet', 'resentment', 'fear', 'refusedRecently', 'recognitionUnmet', 'friends',
    'loverLonely', 'loverCloseness', 'loverRivalry', 'lust', 'mind'];
const bondsIntentIds = ['rest', 'hobby', 'seekPlayer', 'socialise', 'seekNpcPartner', 'seekMan'];
const bondsSecretIds = ['spy', 'debtor', 'noble', 'thief'];
const bondsWeights: BondsRule = (value, path) => {
    const data = bondsPlain(value, path);
    if (Object.keys(data).length < 3) bondsBad(path, 'expected at least 3 weights');
    for (const [key, weight] of Object.entries(data)) {
        if (!bondsFactors.includes(key)) bondsBad(`${path}.${key}`, 'unknown factor');
        bondsInteger(weight, `${path}.${key}`);
    }
};
const bondsVenues: BondsRule = (value, path) => {
    const data = bondsPlain(value, path);
    for (const [id, hobby] of Object.entries(data)) {
        if (!Object.hasOwn(buildingJson.trial, id) && !Object.hasOwn(buildingJson.society, id))
            bondsBad(`${path}.${id}`, 'unknown building');
        if (typeof hobby !== 'string' || !Object.hasOwn(npcLifeJson.hobbies, hobby)) bondsBad(`${path}.${id}`, 'unknown hobby');
    }
};
const bondsGateStats = ['familiarity', 'trust', 'obedience', 'affection', 'fear'];
const bondsGates: BondsRule = (value, path) => {
    const entries = readDenseArray(value);
    if (!entries || entries.length !== 5) return bondsBad(path, 'expected array of length 5');
    entries.forEach((entry, index) => checkBondsData(entry, {
        any: (raw, nested) => {
            const pairs = readDenseArray(raw);
            if (!pairs?.length) return bondsBad(nested, 'expected nonempty dense array');
            pairs.forEach((pair, i) => {
                const fields = readDenseArray(pair);
                if (!fields || fields.length !== 2) return bondsBad(`${nested}.${i}`, 'expected stat and threshold pair');
                bondsChoice(...bondsGateStats)(fields[0], `${nested}.${i}.0`);
                bondsRange(0, 100)(fields[1], `${nested}.${i}.1`);
            });
        }, weeks: bondsPositive, road: bondsChoice(true, false),
    }, `${path}.${index}`));
};
const bondsStages: BondsRule = (value, path) => {
    const entries = readDenseArray(value);
    if (!entries || entries.length !== 5) return bondsBad(path, 'expected array of length 5');
    entries.forEach((entry, index) => bondsText(entry, `${path}.${index}`));
};
const bondsSecretTypes: BondsRule = (value, path) => {
    const entries = readDenseArray(value);
    if (!entries || entries.length !== bondsSecretIds.length || entries.some((id, index) => id !== bondsSecretIds[index]))
        bondsBad(path, 'expected spy, debtor, noble, thief in order');
};
const bondsAnswerEffects: BondsRule = (value, path) => {
    const data = bondsPlain(value, path);
    if (!Object.keys(data).length) bondsBad(path, 'expected at least one effect');
    const keys = ['trust', 'fear', 'resentment', 'wages', 'mind', 'affection', 'obedience', 'respect'];
    for (const [key, delta] of Object.entries(data)) {
        if (!keys.includes(key)) bondsBad(path, `unexpected key ${key}`);
        bondsInteger(delta, `${path}.${key}`);
    }
};
export function validateNpcBonds(value: unknown): NpcBondsCatalog {
    const n = bondsRange(0, Number.MAX_SAFE_INTEGER), p = bondsPositive, stat = bondsRange(0, 100), signed = bondsInteger;
    const loss = bondsRange(-Number.MAX_SAFE_INTEGER, 0);
    checkBondsData(value, {
        marker: bondsChoice('TRIAL'), drives: { needDecay: stat, emotionEase: stat, sadnessOnRefusal: stat },
        intents: Object.fromEntries(bondsIntentIds.map(id => [id, {
            enabled: id === 'seekMan' ? bondsChoice(false) : bondsChoice(true, false), base: signed, weights: bondsWeights,
        }])),
        outcomes: { restStress: loss, hobbyStress: loss, hobbyJoy: stat, socialiseRecognition: stat, partnerArousalDivisor: p, partnerIntimacy: stat },
        factorLabels: Object.fromEntries(bondsFactors.map(id => [id, bondsText])), venues: bondsVenues,
        bonds: {
            maxPerNpc: p, newPerWeek: p, startCloseness: stat, met: n, sharedHobby: n, notMet: loss,
            rivalJealousy: { jealousyMin: stat, affectionMin: stat, add: stat }, rivalMind: { gap: stat, add: stat }, rivalDecay: loss,
            lovers: { closenessMin: stat, neglectMin: n, chancePercent: stat, endBelow: stat },
            mindPull: { closenessMin: stat, step: stat }, home: { friendMin: stat, friendDivisor: p, rivalMin: stat, rivalAdd: stat },
            jealousyRival: { rivalryMin: stat, add: stat }, bands: { friend: stat, closeFriend: stat, rival: stat }, friendsFactorPerFriend: stat,
        },
        arcs: { templates: Object.fromEntries(['slave', 'servant', 'lifelong'].map(id => [id, { name: bondsText, stages: bondsStages }])),
            gates: bondsGates, road: { lightMax: stat, darkMin: stat } },
        lordTraits: {
            tierMax: p,
            light: { name: bondsText, newNpcTrust: stat, newNpcAffection: stat, slowNeglectAtTier: p, harshResentment: stat, harshAffectionMin: stat },
            dark: { name: bondsText, slaveConsent: stat, slaveObedience: stat, jealousyPerTierPercent: n, kindPerTierPercent: loss },
        },
        secrets: { sharePercent: stat, types: bondsSecretTypes, revealWeeks: p,
            skill: { fromWeek: p, trustMin: stat, divisor: p }, reveal: Object.fromEntries(bondsSecretIds.map(id => [id, bondsText])),
            answers: Object.fromEntries(bondsSecretIds.map(id => [id, { accept: bondsAnswerEffects, punish: bondsAnswerEffects, use: bondsAnswerEffects }])),
        },
    });
    const data = value as NpcBondsCatalog;
    if (data.arcs.road.lightMax >= data.arcs.road.darkMin) bondsBad('arcs.road', 'expected lightMax < darkMin');
    return data;
}

// NTR uses the shared closed-schema rules and its own catalog error reference.
const ntrObject = (shape: Record<string, Rule>): Rule => (value, ref, field) => {
    const data = record(value, ref, field);
    if (!hasWeeklyKeys(data, Object.keys(data))) fail(ref, field, 'expected plain data fields');
    object(shape)(data, ref, field);
};
const ntrMap = (rule: Rule): Rule => (value, ref, field) => {
    const data = record(value, ref, field);
    if (!hasWeeklyKeys(data, Object.keys(data))) fail(ref, field, 'expected plain data fields');
    for (const [key, entry] of Object.entries(data)) rule(entry, ref, child(field, key));
};
const ntrNames: Rule = (value, ref, field) => {
    const entries = readDenseArray(value);
    if (!entries || entries.length < 3) return fail(ref, field, 'expected at least 3 names');
    entries.forEach((entry, i) => text(entry, ref, child(field, String(i))));
    if (new Set(entries).size !== entries.length) fail(ref, field, 'expected unique names');
};
const ntrPleas: Rule = (value, ref, field) => {
    const entries = readDenseArray(value);
    if (!entries?.length) return fail(ref, field, 'expected nonempty array');
    if (entries.some((entry, i) => !Number.isSafeInteger(entry) || (entry as number) <= 0 ||
        i > 0 && (entries[i - 1] as number) <= (entry as number)))
        fail(ref, field, 'expected descending positive integers');
};

export function validateNpcNtr(value: unknown): NpcNtrCatalog {
    const ref = 'npc-ntr.json#', stat = integerInRange(0, 100), loss = integerInRange(-Number.MAX_SAFE_INTEGER, 0);
    const parts = ['hand', 'mouth', 'breast', 'vagina', 'ass'], venues = ['tavern', 'brothel', 'slum'];
    const spots = ['post', ...venues], tiers = ['pure', 'curious', 'willing', 'corrupted'];
    const fields = (keys: string[], rule: Rule) => ntrObject(Object.fromEntries(keys.map(key => [key, rule])));
    const template = (...tokens: string[]): Rule => (raw, file, field) => {
        text(raw, file, field);
        for (const token of tokens) if (!(raw as string).includes(token)) fail(file, field, 'expected ' + token);
    };
    const bodyParts: Rule = (raw, file, field) => {
        const data = record(raw, file, field);
        for (const key of Object.keys(data)) if (!parts.includes(key)) fail(file, child(field, key), 'unknown part');
        fields(parts, list(text))(data, file, field);
    };
    const postClassWeights: Rule = (raw, file, field) => {
        fields(['merchants', 'luminaries', 'free', 'makers', 'bound'], nonnegative)(raw, file, field);
        if (Object.values(raw as Record<string, number>).reduce((sum, weight) => sum + weight, 0) <= 0)
            fail(file, field, 'expected positive row sum');
    };
    const views: Rule = (raw, file, field) => {
        ntrMap(ntrObject({ clear: boolean, identifies: boolean, playerArousal: stat }))(raw, file, field);
        if (!Object.values(raw as NpcNtrCatalog['peek']['views']).some(view => view.clear))
            fail(file, field, 'expected at least one clear view');
    };
    try {
        ntrObject({
            marker: literal('TRIAL'), gate: ntrObject({ bondMin: stat }),
            tiers: fields(['curious', 'willing', 'corrupted'], stat), coreSharePercent: stat, settlePerWeek: nonnegative,
            neglectThresholds: fields(['veryClose', 'close', 'warm'], tuple([stat, positive])),
            plan: ntrObject({ tierPercent: fields(tiers, stat), perNeglectWeekPercent: stat, corruptionDivisor: positive,
                arousalDivisor: positive, capPercent: stat, encounterPercent: fields(tiers, stat), laneWeightBonus: nonnegative }),
            regulars: ntrObject({ max: integerInRange(1, 3),
                familiarFace: ntrObject({ basePercent: stat, liveDivisor: integerInRange(1, 100), postBonusPercent: stat, capPercent: stat }),
                classWeights: fields(venues, fields(['merchants', 'luminaries', 'free', 'makers', 'bound'], positive)),
                postClassWeights: fields([...NPC_MANAGER_BUILDING_TYPES], postClassWeights), names: ntrNames }),
            intervene: ntrObject({ basePercent: stat, perTierPercent: stat, trustDivisor: positive,
                clamp: tuple([stat, stat]), successLive: loss }),
            outcomes: ntrObject({ harassment: ntrObject({ live: stat, neglectLive: stat, pureStress: stat, arousal: stat }),
                encounter: ntrObject({ live: stat, sexExp: tuple([stat, stat]), lightShame: stat, darkCorruption: stat,
                    cityCorruptionCapPerWeek: stat }) }),
            tierBehaviour: ntrObject({ curious: ntrObject({ consent: loss, affectionPerWeek: loss, respectPerWeek: loss }),
                willing: ntrObject({ consent: loss, affectionPerWeek: loss, respectPerWeek: loss, jealousyPercent: stat }),
                corrupted: ntrObject({ consent: loss, refusePercent: stat, affectionPerWeek: loss, respectPerWeek: loss, skipPercent: stat }) }),
            letGo: ntrObject({ skipPercent: stat, distractedBonusPercent: stat }),
            style: ntrObject({ publicMin: stat, preference: fields(['novelty', 'roleplay', 'privacy', 'tenderness'], integer),
                flaw: fields(['proud', 'impatient', 'greedy', 'jealous', 'lazy'], integer), coverPercent: stat,
                showOff: ntrObject({ joy: stat, stress: loss }) }),
            gossip: ntrObject({ closenessMin: stat, percent: stat }), pleas: ntrPleas, confrontationsMax: positive,
            venues: list(oneOf(...venues)),
            body: ntrObject({ parts: bodyParts, intimacyAct: fields(parts, text),
                harassmentParts: fields(['mouth', 'breast', 'vagina', 'ass'], text),
                extras: fields(['mouth', 'vagina'], tuple([text, stat])), labels: ntrMap(text) }),
            text: ntrObject({ warning: fields(['harassment', 'encounter'], template('{name}')), excuse: list(template('{name}')),
                event: fields(['harassment', 'encounter'], template('{name}')), tierUp: fields(['curious', 'willing', 'corrupted'], template('{name}')),
                stranger: text, unidentifiedMan: text, confrontation: template('{name}'), letGo: template('{name}'), peeked: template('{spot}'), caught: template('{name}'), view: ntrMap(text) }),
            peek: ntrObject({ caughtPercent: stat, caughtMax: nonnegative, coverPerCatchPercent: stat, stylePerCatch: stat,
                spots: fields(spots, text), clearPercent: stat, views, spotCover: fields(spots, text) }),
        })(value, ref, '');
        const data = value as NpcNtrCatalog;
        if (!(data.tiers.curious < data.tiers.willing && data.tiers.willing < data.tiers.corrupted))
            fail(ref, 'tiers', 'expected ascending thresholds');
        if (data.intervene.clamp[0] > data.intervene.clamp[1]) fail(ref, 'intervene.clamp', 'expected ascending bounds');
        for (const [part, acts] of Object.entries(data.body.parts)) {
            for (const act of [...acts, 'earlier']) text(data.body.labels[act], ref, 'body.labels.' + act);
            if (!acts.includes(data.body.intimacyAct[part])) fail(ref, 'body.intimacyAct.' + part, 'expected an act of ' + part);
        }
        for (const [part, act] of Object.entries(data.body.harassmentParts))
            if (!data.body.parts[part].includes(act)) fail(ref, 'body.harassmentParts.' + part, 'expected an act of ' + part);
        for (const [part, [act]] of Object.entries(data.body.extras))
            if (!data.body.parts[part].includes(act)) fail(ref, 'body.extras.' + part, 'expected an act of ' + part);
        for (const spot of spots) {
            const viewId = data.peek.spotCover[spot as keyof typeof data.peek.spotCover];
            if (!Object.hasOwn(data.peek.views, viewId) || data.peek.views[viewId].clear !== false)
                fail(ref, 'peek.spotCover.' + spot, 'expected an obscured view');
        }
        for (const [id, view] of Object.entries(data.peek.views))
            template(...(view.clear ? view.identifies ? ['{name}', '{man}'] : ['{name}'] : ['{spot}']))(data.text.view[id], ref, 'text.view.' + id);
        return data;
    } catch (error) {
        if (error instanceof CatalogError && error.ref === ref) error.message = error.message.replace(ref + '.', ref);
        throw error;
    }
}

// Condition data follows the NTR closed-schema pattern and keeps its own diagnostics.
export function validateNpcLipstick(value: unknown, definitions: unknown = itemJson.definitions): NpcLipstickCatalog {
    const ref = 'npc-lipstick.json#', percent = integerInRange(0, 100), delta = integerInRange(-100, 100);
    const regions = (allowed: string[]): Rule => (raw, file, field) => {
        const entries = readDenseArray(raw);
        if (!entries?.length || new Set(entries).size !== entries.length) return fail(file, field, 'expected unique nonempty dense array');
        entries.forEach((entry, index) => oneOf(...allowed)(entry, file, child(field, String(index))));
    };
    try {
        ntrObject({ marker: literal('TRIAL'), colours: ntrObject({
            lychee: ntrObject({ closeness: delta, live: delta }), cherry: ntrObject({ dateConsent: delta, harassmentPercent: percent }),
            strawberry: ntrObject({ affection: delta, weeks: positive }), peach: ntrObject({ stress: delta, printWeeks: positive }),
            grape: ntrObject({ lust: delta, lightStress: delta }), blackberry: ntrObject({ obedience: delta, affection: delta }),
        }), weeks: positive, printWeeks: positive, printsMax: positive,
        regions: ntrObject({ date: regions(['cheek', 'hand', 'neck']), intimacy: regions(['neck', 'chest', 'belly']) }),
        tsundere: ntrObject({ percent, consent: delta, resentment: delta, attraction: delta, affection: delta }),
        scene: ntrObject({ enabled: boolean, cooldownWeeks: positive, doorPercent: percent,
            awayPercent: ntrObject({ curious: percent, willing: percent, corrupted: percent }), kissingPercent: percent,
            awayLive: delta, silentLive: delta, excuseTrust: delta,
            truth: ntrObject({ base: percent, trustDivisor: positive, cap: percent, smeared: percent, forgotten: percent }),
            smeared: ntrObject({ atMind0: percent, atMind100: percent }), forgottenPercent: percent }),
        })(value, ref, '');
        const data = value as NpcLipstickCatalog, items = record(definitions, ref, 'colours');
        for (const colour of LIPSTICK_COLOURS) {
            const item = Object.hasOwn(items, colour + '-lipstick') ? items[colour + '-lipstick'] : undefined;
            if (!item || typeof item !== 'object' || (item as ItemDefinition).category !== 'consumable')
                fail(ref, 'colours.' + colour, 'expected a lipstick consumable item');
        }
        if (Object.values(data.scene.smeared).some(chance => chance + data.scene.forgottenPercent > 100))
            fail(ref, 'scene.smeared', 'smeared plus forgottenPercent must not exceed 100');
        return data;
    } catch (error) {
        if (error instanceof CatalogError && error.ref === ref) error.message = error.message.replace(ref + '.', ref);
        throw error;
    }
}

export function validateNpcCondition(value: unknown): NpcConditionCatalog {
    const ref = 'npc-condition.json#', stat = integerInRange(0, 100);
    const fields = (keys: string[], rule: Rule) => ntrObject(Object.fromEntries(keys.map(key => [key, rule])));
    const denseTuple = (rules: Rule[]): Rule => (raw, file, field) => {
        const entries = readDenseArray(raw);
        if (!entries || entries.length !== rules.length) fail(file, field, `expected array of length ${rules.length}`);
        tuple(rules)(entries, file, field);
    };
    const choices = (rule: Rule): Rule => (raw, file, field) => {
        const entries = readDenseArray(raw);
        if (!entries?.length) return fail(file, field, 'expected nonempty dense array');
        entries.forEach((entry, i) => rule(entry, file, child(field, String(i))));
        if (new Set(entries).size !== entries.length) fail(file, field, 'expected unique values');
    };
    const region: Rule = (raw, file, field) => {
        if (!['hand', 'mouth', 'breast', 'ass', 'armpit', 'belly', 'leg'].includes(raw as string))
            fail(file, field, 'unknown mark region');
    };
    const template = (...tokens: string[]): Rule => (raw, file, field) => {
        text(raw, file, field);
        const source = raw as string;
        for (const token of tokens)
            if (!source.includes(token)) fail(file, field, 'missing placeholder ' + token);
        // A space keeps the text around a removed token from joining into a new one.
        if (/[{}]/.test(tokens.reduce((rest, token) => rest.replaceAll(token, ' '), source)))
            fail(file, field, 'unknown placeholder');
    };
    const group: Rule = (raw, file) => {
        const entries = readDenseArray(raw);
        if (!entries?.length || entries.some(entry => typeof entry !== 'string'))
            fail(file, 'workGroups', 'expected every manager building exactly once');
    };
    const takeOff = ntrObject({ base: stat, perObedience: probability, min: stat });
    try {
        ntrObject({
            marker: literal('TRIAL'),
            wear: ntrObject({ levels: denseTuple([stat, stat, stat]), freeLoad: nonnegative, perLoad: nonnegative,
                actLoad: nonnegative, extraLoad: nonnegative, harassment: nonnegative, rest: nonnegative,
                restWorn: nonnegative, permanentWeeks: positive, warnAt: positive, pastPerCount: nonnegative, pastCap: stat }),
            marks: ntrObject({ max: positive, harassmentPercent: stat, weeks: denseTuple([positive, positive]),
                kinds: choices(oneOf('bruise', 'scratch')), regions: choices(region) }),
            scent: ntrObject({ heavyMean: stat, alluringMind: stat, pleasantBelow: stat,
                alluring: ntrObject({ consent: stat, intimacyAffection: stat, harassmentPercent: stat }) }),
            exposure: fields(['rags', 'partial', 'naked', 'braless', 'cap'], integerInRange(0, 4)),
            lewd: ntrObject({ consent: stat, alluringConsentMultiplier: positive,
                light: ntrObject({ stress: stat, obedience: integer }) }),
            missing: ntrObject({
                naked: ntrObject({ light: ntrObject({ stress: stat, obedience: integer }),
                    middle: ntrObject({ stress: stat }), dark: ntrObject({ arousal: stat }) }),
                braless: ntrObject({ light: ntrObject({ stress: stat }) }),
                pantieless: ntrObject({ light: ntrObject({ stress: stat }), middle: ntrObject({ stress: stat }),
                    dark: ntrObject({ arousal: stat }) }),
                lifelong: ntrObject({ trust: integer, affection: integer }),
            }),
            dateBeautyDivisor: positive,
            harassment: ntrObject({ basePercent: stat, perExposure: stat, corruptionDivisor: positive,
                capPercent: stat, stress: stat, darkStress: stat }),
            horny: ntrObject({ arousalMin: stat, loyalAbove: stat, requestMin: stat, neglectWeeks: positive,
                strayPercent: stat, perWeekPercent: stat, strayCapPercent: stat, reliefDivisor: positive }),
            care: ntrObject({ ointment: fields(['ointment-1', 'ointment-2', 'ointment-3'], stat),
                clearsPermanent: choices(oneOf('ointment-1', 'ointment-2', 'ointment-3')),
                perfume: ntrObject({ 'fresh-perfume': literal('fresh'), 'rose-perfume': literal('rose') }),
                perfumeWeeks: positive, surgery: ntrObject({ priceMilli: positive, stress: stat }) }),
            sale: ntrObject({ levelBps: denseTuple([nonnegative, nonnegative, nonnegative, nonnegative]),
                pleasantBps: nonnegative, heavyBps: nonnegative }),
            workGroups: fields(['field', 'labour', 'craft', 'trade', 'guard', 'care'], group),
            text: ntrObject({ harassment: template('{names}'), warn: template('{name}', '{part}'),
                permanent: template('{name}', '{part}'), exposed: template('{name}', '{state}'), stray: template('{venue}'),
                takeOff: template('{name}', '{item}'), bored: template('{name}'), pheromone: template('{name}'), berserk: template('{name}') }),
            gear: ntrObject({ arousalCap: stat, piercingEvery: positive,
                light: ntrObject({ stress: stat, stressCap: stat, underwearStress: stat }), underwearConsent: stat,
                gag: ntrObject({ obedience: integer, negotiation: integerInRange(-100, 0) }),
                longWeek: positive, wear: stat, wearCap: stat, takeOff }),
            boredom: ntrObject({ enabled: boolean, work: ntrObject({ stress: stat, obedience: integer }),
                casual: ntrObject({ stress: stat }), takeOff }),
            lust: ntrObject({ longWear: stat, drift: stat, riseMin: stat, percentPerPoint: stat, capPercent: stat, pheromoneWeeks: positive }),
            potions: ntrObject({ 'lust-potion': fields(['arousal', 'lust'], stat), 'love-potion': fields(['affection', 'consent'], stat),
                'berserker-potion': ntrObject({ combat: stat, weeks: positive, stressAfter: stat }),
                'mindbreak-potion': fields(['obedience', 'mind', 'trust', 'resentment', 'stress'], integerInRange(-100, 100)) }),
            books: ntrObject({ lightStress: stat, 'lust-book': ntrObject({ lust: stat, part: literal('vagina'), sexExp: nonnegative }),
                'perverse-book': ntrObject({ mind: stat, part: literal('ass'), sexExp: nonnegative }), 'magic-book': ntrObject({ skill: positive }) }),
            condoms: ntrObject({ 'magic-condom': fields(['lust', 'arousal'], stat) }),
            stones: fields(['rose-quartz', 'maiden-pearl'], integerInRange(-100, 100)),
            drugStore: ntrObject({ always: choices(text), hospital: choices(text), lipsticks: choices(text), shelf: fields(['common', 'rare', 'epic'], positive),
                steelBps: integerInRange(0, 10000) }),
        })(value, ref, '');
        const data = value as NpcConditionCatalog;
        if (data.wear.levels.some((level, i, levels) => i > 0 && levels[i - 1] >= level))
            fail(ref, 'wear.levels', 'expected strictly ascending levels');
        if (data.wear.warnAt >= data.wear.permanentWeeks) fail(ref, 'wear.warnAt', 'expected less than permanentWeeks');
        if (data.marks.weeks[0] > data.marks.weeks[1]) fail(ref, 'marks.weeks', 'expected ascending week range');
        if (data.sale.levelBps.some((bps, i, levels) => i > 0 && levels[i - 1] < bps))
            fail(ref, 'sale.levelBps', 'expected nonincreasing levelBps');
        if (data.gear.wearCap >= data.wear.levels[2]) fail(ref, 'gear.wearCap', 'expected below the last wear level');
        if (data.drugStore.hospital.some(id => !data.drugStore.always.includes(id))) fail(ref, 'drugStore.hospital', 'expected goods of the Drug Store');
        if (data.drugStore.hospital.some(id => !Object.hasOwn(data.potions, id))) fail(ref, 'drugStore.hospital', 'expected potions');
        const managers = Object.values(data.workGroups).flat();
        if (managers.length !== NPC_MANAGER_BUILDING_TYPES.length || new Set(managers).size !== managers.length ||
            managers.some(id => !NPC_MANAGER_BUILDING_TYPES.includes(id)))
            fail(ref, 'workGroups', 'expected every manager building exactly once');
        return data;
    } catch (error) {
        if (error instanceof CatalogError && error.ref === ref) error.message = error.message.replace(ref + '.', ref);
        throw error;
    }
}

export function validateNpcPosts(value: unknown): NpcPostsCatalog {
  const ref = 'npc-posts.json#', stat = integerInRange(0,100);
  const fields = (keys: string[], rule: Rule) => ntrObject(Object.fromEntries(keys.map(key=>[key,rule])));
  const denseTuple = (rules: Rule[]): Rule => (raw,file,field) => {
    const values=readDenseArray(raw); if(!values || values.length!==rules.length) return fail(file,field,'expected dense tuple');
    rules.forEach((rule,i)=>rule(values[i],file,child(field,String(i))));
  };
  try {
    ntrObject({marker: literal('TRIAL'), places: ntrObject({byLevel: denseTuple([positive,positive,positive]), 'watch-house': positive}),
      skills: fields([...NPC_MANAGER_BUILDING_TYPES], oneOf('management','technical','medical','combat','negotiation')),
      helperDivisor: positive, rivalMin: stat, friendMin: stat,
      training: ntrObject({weeks:positive,volunteers:positive,goodCombat:stat,goodWeeks:positive,goodVolunteers:positive,soldierSecurity:positive,soldiersPerLifeSaved:positive})})(value,ref,'');
    const data=value as NpcPostsCatalog;
    if(data.friendMin!==npcBondsJson.bonds.home.friendMin)fail(ref,'friendMin','expected NPC_BONDS.bonds.home.friendMin');
    if(data.rivalMin!==npcBondsJson.bonds.home.rivalMin)fail(ref,'rivalMin','expected NPC_BONDS.bonds.home.rivalMin');
    if(data.training.goodWeeks>data.training.weeks)fail(ref,'training.goodWeeks','expected no more than training.weeks');
    return data;
  } catch(error) { if(error instanceof CatalogError)error.message=error.message.replace(ref+'.',ref); throw error; }
}

export function validateNpcCamp(value: unknown): import('../camp/catalog.js').CampCatalog {
    const ref = 'npc-camp.json#', stat = integerInRange(0, 100), negative = integerInRange(-100, 0);
    const fields = (keys: string[], rule: Rule) => ntrObject(Object.fromEntries(keys.map(key => [key, rule])));
    const pair = (a: Rule, b = a): Rule => (raw, file, field) => {
        const list = readDenseArray(raw);
        if (!list || list.length !== 2) return fail(file, field, 'expected dense pair');
        a(list[0], file, child(field, '0')); b(list[1], file, child(field, '1'));
    };
    try {
        ntrObject({ marker: literal('TRIAL'), enabled: boolean,
            kidnap: ntrObject({ fromWeek: positive, waitWeeks: positive, base: stat, crimeDivisor: positive, securityDivisor: positive,
                clamp: pair(stat), takenPercent: stat, joinedMax: positive, heldMax: positive }),
            hold: ntrObject({ start: stat, perWeek: stat, low: pair(stat), middle: pair(stat) }),
            events: ntrObject({ court: fields(['percent', 'lane', 'hold'], stat),
                men: ntrObject({ base: stat, perWeek: stat, cap: stat, hold: stat, stress: stat, scarsMax: positive,
                    scarBeauty: stat, wornOutWeeks: positive, bruises: denseChoices(oneOf('hand', 'belly', 'leg')) }),
                slip: ntrObject({ percent: stat, relationshipMin: stat, hold: negative, scouting: positive }) }),
            answers: ntrObject({ word: fields(['hold', 'lane'], negative), scoutMax: integerInRange(1, 3),
                ransom: ntrObject({ moneyMilli: positive, stepMilli: positive, strength: positive, fadeWeeks: positive }) }),
            rescue: ntrObject({ base: stat, perForce: positive, perScouting: stat, soldierWeight: positive, combatFrom: stat,
                combatDivisor: positive, combatCap: stat, clamp: pair(stat), strength: ntrObject({ base: positive, crimeDivisor: positive, perJoined: positive }),
                wonLossStep: positive, wonLossMax: nonnegative, lostPercent: stat, leaderTakenPercent: stat }),
            joined: ntrObject({ at: stat, crimeChance: stat, foil: stat, backHold: stat, backTrust: stat, homeTrust: negative, salePercent: stat }),
            home: ntrObject({ haunted: ntrObject({ hold: stat, endBelow: stat, stress: stat, consent: negative, call: stat }),
                hospital: ntrObject({ moneyMilli: positive, hold: negative, medicalFrom: stat, medicalStep: positive }),
                own: ntrObject({ talk: negative, gift: negative, date: negative, intimacy: negative, weekCap: stat }), force: stat, discipline: stat }),
            call: ntrObject({ holdMin: stat, divisor: positive, lane: stat, hold: stat }), inside: ntrObject({ stress: stat }),
            betrayal: ntrObject({ holdMin: stat, divisor: positive, mansionDivisor: positive, raidWeight: positive, deaths: positive, robberyPercent: positive, holdAfter: stat }),
            leader: ntrObject({ take: ntrObject({ base: stat, perScouting: stat, perForce: positive, clamp: pair(stat) }),
                execute: ntrObject({ quietWeeks: positive, security: stat }), jail: ntrObject({ quietWeeks: positive, moneyMilli: positive, treatment: stat }),
                ransom: ntrObject({ quietWeeks: positive, moneyMilli: positive }) }),
            masochistic: ntrObject({ percent: stat, afterIntimacies: positive, affection: stat, stress: negative }),
        })(value, ref, '');
        const data = value as import('../camp/catalog.js').CampCatalog;
        for (const [name, range] of [['kidnap.clamp', data.kidnap.clamp], ['rescue.clamp', data.rescue.clamp], ['leader.take.clamp', data.leader.take.clamp]] as const)
            if (range[0] > range[1]) fail(ref, name, 'expected ascending limits');
        if (data.hold.low[0] >= data.hold.middle[0]) fail(ref, 'hold.middle', 'expected threshold above low');
        return data;
    } catch (error) {
        if (error instanceof CatalogError) error.message = error.message.replace(ref + '.', ref);
        throw error;
    }
}
