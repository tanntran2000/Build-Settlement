import type { CharacterProfile } from '../character/types.js';
import type { NpcBond } from '../bonds/types.js';
import type { WorldNpc } from '../world/npc.js';

export interface Raiders {
  hold: number; haunted: boolean; homeWeek: number | null; inside: boolean; patient: string | null;
  healed: number; scars: number; wornOutUntil: number | null;
}
export type CampAnswer = { kind: 'word' | 'scout' | 'ransom' } |
  { kind: 'attack'; guards: number; soldiers: number; npcId: string | null; sell: string[] };
export interface CampNpc {
  npc: WorldNpc; profile: CharacterProfile; bonds: NpcBond[];
  week: number; mistreated: number; joined: boolean;
}
export interface Camp {
  leader: { name: string; week: number } | null; scouting: 0 | 1 | 2 | 3;
  ransoms: number; ransomWeek: number | null; quietUntil: number | null; executed: boolean;
  jailed: { name: string } | null; caught: { name: string } | null; nextPlanWeek: number;
  plan: { npcId: string; week: number; guarded: boolean } | null;
  event: { week: number; kind: 'quiet' | 'court' | 'men' | 'slip'; npcId: string } | null;
  answer: CampAnswer | null; held: CampNpc[];
  call: {npcId:string;week:number}|null;
}
export interface CampReport { lines: string[]; deaths?:number; sold?:string[] }
export interface CampAway { tileId:string; guards:number; recruits:number[]; soldiers:number }
