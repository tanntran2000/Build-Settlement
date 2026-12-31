import type { LordRoad } from '../bonds/types.js';
import type { SexPart } from '../world/npc-life.js';

export const INTERACTION_ACTIONS = ['talk', 'gift', 'date', 'intimacy', 'praise', 'discipline', 'orderRest'] as const;
export type InteractionAction = typeof INTERACTION_ACTIONS[number];
export type LogAction = InteractionAction | 'training' | 'request' | 'ntrChoose' | 'bathe' | 'sceneFollow' | 'goOut' | 'visit' | 'persuade' | 'campGuard' | 'campWord' | 'campScout' | 'campInside' | 'campCallStop' | 'campCallFollow';
export type ActionOutcome = 'done' | 'refused' | 'refusalAccepted' | 'forced' | 'forceFailed';
export interface PlayerActionEntry { seq: number; action: LogAction; npcId: string | null; outcome: ActionOutcome }
export interface PlayerActionLog {
  week: number; entries: PlayerActionEntry[];
  pending: { seq: number; npcId: string; action: 'date' | 'intimacy'; part: SexPart | null; venue?: 'tavern' | 'brothel'; condom?: number } | null;
}
export interface NpcInteraction {
  weeksNeglected: number; consentLocked: boolean; forcedThisTerm: number; orderedRest: boolean;
  lastActionWeek: Partial<Record<InteractionAction, number>>;
  lastRefusedWeek: number | null;
  tsundere: boolean;
  noticed: 'scolded' | 'pleased' | null;
}
export interface InteractionReport {
  wander?: {line: 'warned' | 'husband' | 'backedOff' | 'left' | 'returned'; text: string}[];
  actions: { npcId: string; action: LogAction; outcome: ActionOutcome }[];
  requests: string[]; expired: string[];
  unasked?: string[];
  bonds?: { a: string; b: string; kind: 'friend' | 'closeFriend' | 'rival' | 'lovers' | 'loversEnded' }[];
  arcs?: { npcId: string; stage: number; road: 'light' | 'dark' | null }[];
  trait?: LordRoad['trait'];
  secrets?: string[];
  ntr?: { npcId: string; line: 'warning' | 'excuse' | 'event' | 'tierUp' | 'confrontation' | 'letGo' | 'peeked' | 'caught'; text: string }[];
  body?: { npcId: string | null; line: 'harassment' | 'warn' | 'permanent' | 'exposed' | 'takeOff' | 'bored' | 'pheromone' | 'potion' | 'tsundere' | 'scene'; text: string }[];
}
export interface NpcInteractionCatalog {
  marker: 'TRIAL'; actionPointsPerWeek: number; actionPointsMax: number;
  actions: {
    talk: { familiarity: number; trust: number };
    gift: { affectionByRarity: Record<'common' | 'rare' | 'epic' | 'legendary', number> };
    date: { affection: number; stress: number; mind: number; hobbyMatch: { tavern: string }; hobbyMultiplier: number };
    intimacy: { lust: number; sexExp: [number, number]; playerArousal: number; mindByPart: Record<SexPart, number> };
    praise: { respect: number; mind: number };
    discipline: { fear: number; resentment: number; obedience: number; mind: number };
    orderRest: { stress: number };
  };
  consent: { base: number; clamp: [number, number]; status: Record<'slave' | 'servant' | 'lifelong', number>;
    action: { date: number; intimacy: number }; bands: { likely: number; uncertain: number }; acceptRefusalTrust: number };
  force: { base: number; clamp: [number, number]; success: { fear: number; resentment: number; trust: number; mind: number; servantAffection: number };
    failure: { resentment: number; trust: number; obedience: number }; renewalRefusedAt: number };
  requests: { perWeek: number; refuseAffection: number; expireAffection: number };
  jealousy: { affectionMin: number; perAction: number; weeklyCap: number; decay: number };
  traits: {
    privacy: { mansionIntimacy: number; hallIntimacy: number; tavernDate: number };
    tenderness: { kindMultiplier: number; resentmentMultiplier: number }; novelty: { repeatPenalty: number };
    roleplay: { dateMultiplier: number }; jealous: { gainMultiplier: number };
    lazy: { restMultiplier: number; workStressMultiplier: number }; greedy: { giftMultiplier: number; talkMultiplier: number };
    impatient: { requestMultiplier: number }; proud: { praiseMultiplier: number; disciplineResentmentMultiplier: number };
  };
  history: Record<InteractionAction, string>;
}
