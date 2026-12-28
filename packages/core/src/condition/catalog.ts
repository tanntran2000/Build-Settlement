import json from '../data/npc-condition.json' with { type: 'json' };
import { deepFreeze, shipped } from '../data/freeze.js';
import type { validateNpcCondition } from '../data/validate.js';
import type { SexPart } from '../world/npc-life.js';
import type { BodyRegion, NpcMark } from './types.js';
export interface TakeOffRule { base: number; perObedience: number; min: number }
export interface NpcConditionCatalog {
  marker: 'TRIAL';
  wear: {
    levels: [number, number, number]; freeLoad: number; perLoad: number;
    actLoad: number; extraLoad: number; harassment: number; rest: number;
    restWorn: number; permanentWeeks: number; warnAt: number;
    pastPerCount: number; pastCap: number;
  };
  marks: {
    max: number; harassmentPercent: number; weeks: [number, number];
    kinds: NpcMark['kind'][]; regions: Exclude<BodyRegion, 'vagina'>[];
  };
  scent: {
    heavyMean: number; alluringMind: number; pleasantBelow: number;
    alluring: { consent: number; intimacyAffection: number; harassmentPercent: number };
  };
  exposure: { rags: number; partial: number; naked: number; braless: number; cap: number };
  lewd: {
    consent: number; alluringConsentMultiplier: number;
    light: { stress: number; obedience: number };
  };
  missing: {
    naked: { light: { stress: number; obedience: number }; middle: { stress: number }; dark: { arousal: number } };
    braless: { light: { stress: number } };
    pantieless: { light: { stress: number }; middle: { stress: number }; dark: { arousal: number } };
    lifelong: { trust: number; affection: number };
  };
  dateBeautyDivisor: number;
  harassment: { basePercent: number; perExposure: number; corruptionDivisor: number; capPercent: number; stress: number; darkStress: number };
  horny: { arousalMin: number; loyalAbove: number; requestMin: number; neglectWeeks: number; strayPercent: number; perWeekPercent: number; strayCapPercent: number; reliefDivisor: number };
  care: {
    ointment: { 'ointment-1': number; 'ointment-2': number; 'ointment-3': number };
    clearsPermanent: ('ointment-1' | 'ointment-2' | 'ointment-3')[];
    perfume: { 'fresh-perfume': 'fresh'; 'rose-perfume': 'rose' };
    perfumeWeeks: number; surgery: { priceMilli: number; stress: number };
  };
  sale: { levelBps: [number, number, number, number]; pleasantBps: number; heavyBps: number };
  workGroups: { field: string[]; labour: string[]; craft: string[]; trade: string[]; guard: string[]; care: string[] };
  gear: {
    arousalCap: number; piercingEvery: number; light: { stress: number; stressCap: number; underwearStress: number };
    underwearConsent: number; gag: { obedience: number; negotiation: number };
    longWeek: number; wear: number; wearCap: number; takeOff: TakeOffRule;
  };
  boredom: { enabled: boolean; work: { stress: number; obedience: number }; casual: { stress: number }; takeOff: TakeOffRule };
  lust: { longWear: number; drift: number; riseMin: number; percentPerPoint: number; capPercent: number; pheromoneWeeks: number };
  potions: {
    'lust-potion': { arousal: number; lust: number }; 'love-potion': { affection: number; consent: number };
    'berserker-potion': { combat: number; weeks: number; stressAfter: number };
    'mindbreak-potion': { obedience: number; mind: number; trust: number; resentment: number; stress: number };
  };
  books: {
    lightStress: number; 'lust-book': { lust: number; part: SexPart; sexExp: number };
    'perverse-book': { mind: number; part: SexPart; sexExp: number }; 'magic-book': { skill: number };
  };
  condoms: { 'magic-condom': { lust: number; arousal: number } };
  stones: { 'rose-quartz': number; 'maiden-pearl': number };
  drugStore: { always: string[]; hospital: string[]; lipsticks: string[]; shelf: Record<'common' | 'rare' | 'epic', number>; steelBps: number };
  text: { harassment: string; warn: string; permanent: string; exposed: string; stray: string; takeOff: string; bored: string; pheromone: string; berserk: string };
}
export const NPC_CONDITION: NpcConditionCatalog = deepFreeze(shipped<ReturnType<typeof validateNpcCondition>>(json));