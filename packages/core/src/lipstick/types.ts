import type { LaneId } from '../ntr/types.js';

export const LIPSTICK_COLOURS = ['lychee', 'cherry', 'strawberry', 'peach', 'grape', 'blackberry'] as const;
export type LipstickColour = typeof LIPSTICK_COLOURS[number];
export type LordRegion = 'cheek' | 'hand' | 'neck' | 'chest' | 'belly';
export interface LipPrint<R> { from: string; name: string; colour: LipstickColour; region: R; untilWeek: number }
export interface ClueScene {
  npcId: string; kind: 'door' | 'away'; laneId: LaneId; week: number; mood: 'light' | 'middle' | 'dark';
  colour: LipstickColour | null; lips: 'smeared' | 'forgotten' | 'untouched' | null;
  act: 'kissing' | 'oral' | null;
  answer: 'truth' | 'excuse' | 'silent' | 'followed' | 'noticed' | null; view: string | null;
}
export interface NpcLipstickCatalog {
  marker: 'TRIAL';
  colours: {
    lychee: { closeness: number; live: number }; cherry: { dateConsent: number; harassmentPercent: number };
    strawberry: { affection: number; weeks: number }; peach: { stress: number; printWeeks: number };
    grape: { lust: number; lightStress: number }; blackberry: { obedience: number; affection: number };
  };
  weeks: number; printWeeks: number; printsMax: number;
  regions: { date: LordRegion[]; intimacy: LordRegion[] };
  tsundere: { percent: number; consent: number; resentment: number; attraction: number; affection: number };
  scene: {
    enabled: boolean; cooldownWeeks: number; doorPercent: number; awayPercent: { curious: number; willing: number; corrupted: number };
    kissingPercent: number; awayLive: number; silentLive: number; excuseTrust: number;
    truth: { base: number; trustDivisor: number; cap: number; smeared: number; forgotten: number };
    smeared: { atMind0: number; atMind100: number }; forgottenPercent: number;
  };
}
