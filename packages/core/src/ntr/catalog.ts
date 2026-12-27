import json from '../data/npc-ntr.json' with { type: 'json' };
import { deepFreeze, shipped } from '../data/freeze.js';
import type { validateNpcNtr } from '../data/validate.js';

export interface NpcNtrCatalog {
  marker: 'TRIAL'; gate: { bondMin: number };
  tiers: { curious: number; willing: number; corrupted: number };
  coreSharePercent: number; settlePerWeek: number;
  neglectThresholds: Record<'veryClose' | 'close' | 'warm', [number, number]>;
  plan: { tierPercent: Record<'pure' | 'curious' | 'willing' | 'corrupted', number>;
    perNeglectWeekPercent: number; corruptionDivisor: number; arousalDivisor: number; capPercent: number;
    encounterPercent: Record<'pure' | 'curious' | 'willing' | 'corrupted', number>; laneWeightBonus: number };
  regulars: { max: number; familiarFace: { basePercent: number; liveDivisor: number; postBonusPercent: number; capPercent: number };
    classWeights: Record<'tavern' | 'brothel' | 'slum', Record<'merchants' | 'luminaries' | 'free' | 'makers' | 'bound', number>>;
    postClassWeights: Record<string, Record<'merchants' | 'luminaries' | 'free' | 'makers' | 'bound', number>>;
    names: string[] };
  intervene: { basePercent: number; perTierPercent: number; trustDivisor: number; clamp: [number, number]; successLive: number };
  outcomes: { harassment: { live: number; neglectLive: number; pureStress: number; arousal: number };
    encounter: { live: number; sexExp: [number, number]; lightShame: number; darkCorruption: number; cityCorruptionCapPerWeek: number } };
  tierBehaviour: {
    curious: { consent: number; affectionPerWeek: number; respectPerWeek: number };
    willing: { consent: number; affectionPerWeek: number; respectPerWeek: number; jealousyPercent: number };
    corrupted: { consent: number; refusePercent: number; affectionPerWeek: number; respectPerWeek: number; skipPercent: number };
  };
  letGo: { skipPercent: number; distractedBonusPercent: number };
  style: { publicMin: number; preference: Record<'novelty' | 'roleplay' | 'privacy' | 'tenderness', number>;
    flaw: Record<'proud' | 'impatient' | 'greedy' | 'jealous' | 'lazy', number>;
    coverPercent: number; showOff: { joy: number; stress: number } };
  gossip: { closenessMin: number; percent: number }; pleas: number[]; confrontationsMax: number;
  venues: ('tavern' | 'brothel' | 'slum')[];
  body: { parts: Record<string, string[]>; intimacyAct: Record<string, string>; harassmentParts: Record<string, string>;
    extras: Record<string, [string, number]>; labels: Record<string, string> };
  text: { warning: Record<'harassment' | 'encounter', string>; excuse: string[];
    event: Record<'harassment' | 'encounter', string>; tierUp: Record<'curious' | 'willing' | 'corrupted', string>;
    stranger: string; unidentifiedMan: string; confrontation: string; letGo: string; peeked: string; caught: string; view: Record<string, string> };
  peek: { caughtPercent: number; caughtMax: number; coverPerCatchPercent: number; stylePerCatch: number;
    spots: Record<'post' | 'tavern' | 'brothel' | 'slum', string>; clearPercent: number;
    views: Record<string, { clear: boolean; identifies: boolean; playerArousal: number }>;
    spotCover: Record<'post' | 'tavern' | 'brothel' | 'slum', string> };
}

export const NPC_NTR = deepFreeze(shipped<ReturnType<typeof validateNpcNtr>>(json));
