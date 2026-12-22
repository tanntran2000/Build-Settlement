import type { SexPart } from '../world/npc-life.js';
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
}
export type Scent = 'pleasant' | 'alluring' | 'heavy' | 'neutral';