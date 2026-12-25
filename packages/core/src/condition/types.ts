import type { SexPart } from '../world/npc-life.js';
import type { LipPrint, LipstickColour } from '../lipstick/types.js';
export interface PartCondition {
  wear: number; worn: number; permanent: boolean; load: number; careWeek: number | null;
}
export type BodyRegion = SexPart | 'armpit' | 'belly' | 'leg';
export interface NpcMark {
  region: BodyRegion; kind: 'bruise' | 'scratch'; untilWeek: number;
}
export interface NpcCondition {
  parts: Record<SexPart, PartCondition>;
  marks: NpcMark[];
  perfume: { kind: 'fresh' | 'rose'; untilWeek: number } | null;
  surgeryWeek: number | null;
  basics: { rags: boolean; bra: boolean; panties: boolean };
  // Her Lust when the open week began.
  lustOpen: number;
  // The last week in which she smells of desire.
  pheromoneUntil: number | null;
  // Closed weeks in a row with the same piece in each slot that shapes the body.
  gear: Record<GearSlot, { itemId: number; weeks: number } | null>;
  // The week of the last dose of each kind.
  doses: Record<PotionKind, number | null>;
  // Affection that this week's Love Potion gave and End Week takes back.
  loveGain: number;
  berserkUntil: number | null;
  bookWeek: number | null;
  lipstick: { colour: LipstickColour; untilWeek: number } | null;
  prints: LipPrint<BodyRegion>[];
  smearWeek: number | null;
}
export type GearSlot = 'nipple' | 'vagina' | 'anus' | 'mouth';
export type PotionKind = 'lust' | 'love' | 'berserker' | 'mindbreak';
export type Scent = 'pleasant' | 'alluring' | 'heavy' | 'neutral';