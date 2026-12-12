export type IntentId = 'rest' | 'hobby' | 'seekPlayer' | 'socialise' | 'seekNpcPartner' | 'seekMan';
export type SecretId = 'spy' | 'debtor' | 'noble' | 'thief';
export type SecretAnswer = 'accept' | 'punish' | 'use';
export interface NpcIntent { id: IntentId; week: number; hobby: string | null; factors: [string, string, string] }
export interface NpcArc { stage: 0 | 1 | 2 | 3 | 4 | 5; stageWeek: number; road: 'light' | 'dark' | null }
export interface NpcSecret { id: SecretId; sinceWeek: number; revealed: boolean; answer: SecretAnswer | null }
export interface NpcBond { a: string; b: string; closeness: number; rivalry: number; lovers: boolean; since: number }
export interface LordRoad { light: number; dark: number; trait: { road: 'light' | 'dark'; tier: 1 | 2 | 3 } | null }

export interface NpcBondsCatalog {
    marker: 'TRIAL';
    drives: { needDecay: number; emotionEase: number; sadnessOnRefusal: number };
    intents: Record<IntentId, { enabled: boolean; base: number; weights: Record<string, number> }>;
    outcomes: { restStress: number; hobbyStress: number; hobbyJoy: number; socialiseRecognition: number; partnerArousalDivisor: number; partnerIntimacy: number };
    factorLabels: Record<string, string>;
    venues: Record<string, string>;
    bonds: {
        maxPerNpc: number; newPerWeek: number; startCloseness: number; met: number; sharedHobby: number; notMet: number;
        rivalJealousy: { jealousyMin: number; affectionMin: number; add: number }; rivalMind: { gap: number; add: number }; rivalDecay: number;
        lovers: { closenessMin: number; neglectMin: number; chancePercent: number; endBelow: number };
        mindPull: { closenessMin: number; step: number }; home: { friendMin: number; friendDivisor: number; rivalMin: number; rivalAdd: number };
        jealousyRival: { rivalryMin: number; add: number }; bands: { friend: number; closeFriend: number; rival: number }; friendsFactorPerFriend: number;
    };
    arcs: {
        templates: Record<'slave' | 'servant' | 'lifelong', { name: string; stages: string[] }>;
        gates: { any: [string, number][]; weeks: number; road: boolean }[];
        road: { lightMax: number; darkMin: number };
    };
    lordTraits: {
        tierMax: number;
        light: { name: string; newNpcTrust: number; newNpcAffection: number; slowNeglectAtTier: number; harshResentment: number; harshAffectionMin: number };
        dark: { name: string; slaveConsent: number; slaveObedience: number; jealousyPerTierPercent: number; kindPerTierPercent: number };
    };
    secrets: {
        sharePercent: number; types: SecretId[]; revealWeeks: number;
        skill: { fromWeek: number; trustMin: number; divisor: number }; reveal: Record<SecretId, string>;
        answers: Record<SecretId, Record<SecretAnswer, Partial<Record<'trust' | 'fear' | 'resentment' | 'wages' | 'mind' | 'affection' | 'obedience' | 'respect', number>>>>;
    };
}
