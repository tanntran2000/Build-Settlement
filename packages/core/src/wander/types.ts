import type { LipstickColour } from '../lipstick/types.js';
import type { NtrRegular } from '../ntr/types.js';
import type { SexPart } from '../world/npc-life.js';

export type WanderPlace = 'market' | 'tavern' | 'streets';
export interface Acquaintance {
  id: string; place: WanderPlace; nameSalt: number; husband: { name: string; socialClass: NtrRegular['socialClass'] };
  likes: 'gifts' | 'company'; affection: number; trust: number; suspicion: number; lastMetWeek: number; awayUntil: number | null;
  askFrom: number | null; payments: number; warned: boolean; card: boolean;
  intimacy: Partial<Record<SexPart, number>>; lipstick: { colour: LipstickColour; untilWeek: number } | null;
}
export interface WanderState { bonus: number; meeting: Acquaintance | null; known: Acquaintance[] }
