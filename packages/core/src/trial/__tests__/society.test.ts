import { describe,expect,it } from 'vitest';
import { createCharacterLifeSession,createWorldSession,DEFAULT_PLAYER_DRAFT,isLiveCharacterLifeSessionState,isTileTrialPlanningState,isTileTrialState } from '../../index.js';
import { createSocietyState,isSocietyState,SOCIETY_TRIAL,societyPopulation } from '../society.js';

it('creates the spec section 3 new game', () => {
  const s = createSocietyState();
  expect(s.society).toEqual({
    garrison: {}, rulesetId: 'tile-society-23', difficulty: 'normal', standing:50,
    acquisition: { week: 0, stock: [], lots: [], departures: [] },
    mansion: {"rooms":[{"id":"room-1","typeId":"master-suite","level":1,"furniture":[]},{"id":"room-2","typeId":"throne-room","level":1,"furniture":[]}],"nextRoomSeq":3},
    items: {
      nextItemId: 1, inventory: [], consumables: [], materials: {}, storage: [], equipped: {},
      market: [
        { defId: 'common-set', priceMilli: 5000 },
        { defId: 'common-hand-npc', priceMilli: 5000 },
        { defId: 'common-labour-set', priceMilli: 5000 },
        { defId: 'common-weapon-npc', priceMilli: 5000 },
        { defId: 'rare-guard-set', priceMilli: 15000 },
        { defId: 'rare-weapon', priceMilli: 15000 },
        { defId: 'epic-bottom-player', priceMilli: 40000 },
        { defId: 'epic-care-set', priceMilli: 40000 },
      ],
      goals: { calm: false, authority: false, week52: false, research: false, rebellionSeen: false, authorityStreak: 0 },
      drugShelf: [
        { defId: 'lace-bra', priceMilli: 5000 },
        { defId: 'bullet-vibrator', priceMilli: 5000 },
        { defId: 'dildo', priceMilli: 15000 },
        { defId: 'silk-bra', priceMilli: 40000 },
      ],
    },
    laws: {active:[],votedWeek:null,repealedUntil:{},promise:null},
    crisis: {fallCause:null,stage:'none',weeksInStage:0,hungerStreak:0,calmStreak:0,promise:null,lastChoice:null},
    pendingCard: null,
    order: {security:30,crime:10,authority:50},
    stocksMilli: {stone:0,wool:0,cloth:0,herbs:0},
    outside: s.society!.outside,
    research: {topic:null,progressMilli:{'deep-mining':0,'watch-patrols':0,'barracks-drill':0},paid:[],completed:[]},
    classes: { free: 55, makers: { common: 20, elite: 0 }, luminaries: { common: 12, elite: 0 }, merchants: { common: 13, elite: 0 }, bound: { free: 0, makers: 0, luminaries: 0, merchants: 0 } },
    satisfaction: { free: 80, makers: 80, luminaries: 80, merchants: 80, bound: 80 },
    desperation: 0, tension: 0, debtPressure: { free: 0, makers: 0, luminaries: 0, merchants: 0 },
    corruption: 50, luxuryStockMilli: 0, training: { target: null, progressMilli: 0 }, wallRing: 1,
  });
  expect(societyPopulation(s.society!)).toBe(100);
  expect(isTileTrialState(s)).toBe(true);
  expect(isTileTrialPlanningState(s)).toBe(true);
  const { society: extension, ...goods } = s;
  expect(extension).toBeDefined();
  expect(Object.isFrozen(SOCIETY_TRIAL)).toBe(true);
  s.society!.classes.makers.common = 0;
  expect(createSocietyState().society!.classes.makers.common).toBe(20);
});
const malformed: [string, (s: ReturnType<typeof createSocietyState>) => void][] = [
  ['population mismatch', s => { s.society!.classes.makers.common = 21; }],
  ['missing goods', s => { delete s.goodsStock; }],
  ['extra society key', s => { Object.assign(s.society!, { extra: 1 }); }],
  ['extra classes key', s => { Object.assign(s.society!.classes, { extra: 1 }); }],
  ['extra bound origin', s => { Object.assign(s.society!.classes.bound, { slaves: 0 }); }],
  ['negative count', s => { s.society!.classes.free = -1; }],
  ['fractional count', s => { s.society!.classes.free = 1.5; }],
  ['high satisfaction', s => { s.society!.satisfaction.bound = 101; }],
  ['extra satisfaction', s => { Object.assign(s.society!.satisfaction, { extra: 80 }); }],
  ['NaN corruption', s => { s.society!.corruption = NaN; }],
  ['invalid target', s => { Object.assign(s.society!.training, { target: 'free' }); }],
  ['extra training key', s => { Object.assign(s.society!.training, { extra: 0 }); }],
  ['invalid wall', s => { Object.assign(s.society!, { wallRing: 5 }); }],
  ['future ruleset', s => { Object.assign(s.society!, { rulesetId: 'future' }); }],
];
describe.each(malformed)('rejects malformed society: %s', (_name, mutate) => {
  it('rejects the whole city in both validators and economy detection', () => {
    const s = createSocietyState(); mutate(s);
    expect(isTileTrialState(s)).toBe(false);
    expect(isTileTrialPlanningState(s)).toBe(false);
  });
});
it('creates a society world session', () => {
  const result = createWorldSession(20261028);
  expect(result.success).toBe(true);
  if (!result.success) throw Error('Factory failed');
  expect(result.value.city.society).toEqual({ ...createSocietyState().society, items: {
    nextItemId: 1, inventory: [], consumables: [], materials: {}, storage: [], equipped: {},
    market: [
      { defId: 'common-craft-set', priceMilli: 5000 },
      { defId: 'common-bottom', priceMilli: 5000 },
      { defId: 'common-top-npc', priceMilli: 5000 },
      { defId: 'common-weapon-npc', priceMilli: 5000 },
      { defId: 'rare-trade-set', priceMilli: 15000 },
      { defId: 'rare-ring', priceMilli: 15000 },
      { defId: 'epic-top-npc', priceMilli: 40000 },
      { defId: 'epic-ring-player', priceMilli: 40000 },
    ],
    goals: { calm: false, authority: false, week52: false, research: false, rebellionSeen: false, authorityStreak: 0 },
    drugShelf: [
      { defId: 'lace-bra', priceMilli: 5000 },
      { defId: 'buttplug', priceMilli: 5000 },
      { defId: 'satin-panties', priceMilli: 15000 },
      { defId: 'gem-barbell', priceMilli: 40000 },
    ],
  } });
});
it('rejects accessors and non-plain society objects without reading getters', () => {
  let reads = 0;
  const s = createSocietyState().society!;
  Object.defineProperty(s, 'corruption', { enumerable: true, get() { reads++; return 50; } });
  expect(isSocietyState(s)).toBe(false); expect(reads).toBe(0);
  expect(isSocietyState(Object.create({ ...createSocietyState().society }))).toBe(false);
});
it('rejects unsafe population sums', () => {
  const s = createSocietyState().society!;
  s.classes.free = Number.MAX_SAFE_INTEGER;
  expect(() => societyPopulation(s)).toThrow();
});

it('accepts live society Character Life sessions and rejects society without Goods', () => {
  const result = createCharacterLifeSession(20261028, { ...structuredClone(DEFAULT_PLAYER_DRAFT), currentName: 'Synthetic Keeper' });
  expect(result.success).toBe(true);
  if (!result.success) throw Error('Factory failed');
  expect(isLiveCharacterLifeSessionState(result.value)).toBe(true);
  const malformed = structuredClone(result.value);
  delete malformed.city.goodsStock;
  expect(isLiveCharacterLifeSessionState(malformed)).toBe(false);
});
