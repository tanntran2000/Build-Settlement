import type { SexPart } from '../world/npc-life.js';
import type { LipstickColour } from '../lipstick/types.js';

export type LaneId = 'strangers' | 'r1' | 'r2' | 'r3' | 'leader';
export type NtrTier = 'pure' | 'curious' | 'willing' | 'corrupted';
export type NtrEventKind = 'harassment' | 'encounter';
export type NtrVenue = 'post' | 'tavern' | 'brothel' | 'slum';
export interface NtrLane { id: LaneId; live: number; core: number }
export interface NtrRegular {
  id: Exclude<LaneId, 'strangers' | 'leader'>; name: string; socialClass: 'free' | 'makers' | 'luminaries' | 'merchants' | 'bound';
}
export interface NtrPlanned { week: number; kind: NtrEventKind; laneId: LaneId; venue: NtrVenue; part: SexPart; absent: boolean }
export interface NtrConfrontation { id: string; laneId: LaneId; kind: NtrEventKind; week: number }
export interface NpcNtr {
  lanes: NtrLane[]; regulars: NtrRegular[]; sharing: { live: number; core: number }; pleas: number;
  caught: number; lastView: string | null; planned: NtrPlanned | null; choice: 'intervene' | 'peek' | null;
  discovered: LaneId[]; confrontations: NtrConfrontation[]; letGo: boolean;
  boundaries: Partial<Record<LaneId, { harassment: boolean; encounter: boolean }>>; lastTier: NtrTier; strayed: boolean;
  lastSceneWeek: number | null;
  doorstep: { week: number; laneId: LaneId; colour: LipstickColour | null } | null;
}
export type BodyHow = 'together' | 'cheating' | 'shared';
export type NpcBody = Partial<Record<string, {
  acts: Partial<Record<string, Partial<Record<string, number>>>>;
  how: { together: number; cheating: number; shared: number };
}>>;
