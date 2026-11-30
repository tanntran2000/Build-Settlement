import { MANSION_CATALOG, type EffectKind } from './catalog.js';
import { npcTrainingSkill, isIntimateMansionRole, isMansionBedForRoom, mansionResidentRole, roomBeds, roomOccupancy } from './rules.js';
import type { MansionRoom, SkillKey } from './types.js';
import type { WorldNpc } from '../world/npc.js';
import { P7A_TRIAL, type NpcLife, type SexPart } from '../world/npc-life.js';

const scale = 10000n;
export type FurnitureAmounts = Partial<Record<EffectKind, bigint>>;
export interface RoomFurniture {
  room: MansionRoom;
  amounts: FurnitureAmounts;
  hobbies: Map<string, number>;
  trainees: boolean;
  intimate: boolean;
  roles: readonly string[];
}
export const FURNITURE_REFUSALS = {
  FURNITURE_LIMIT: 'That piece has reached its room limit.',
  SLOT_FULL: 'That room has no free furniture slot.',
  BED_IN_USE: 'A resident is using that bed.',
  INVALID_COMMAND: 'Select a placed piece and a different destination room.',
} as const;

export function furnitureSlotsUsed(room: MansionRoom): number {
  return room.furniture.filter(id => !MANSION_CATALOG.furniture[id].addsBed).length;
}
export function furniturePlacementRefusal(room: MansionRoom, id: string): 'FURNITURE_LIMIT' | 'SLOT_FULL' | null {
  const piece = MANSION_CATALOG.furniture[id], type = MANSION_CATALOG.roomTypes[room.typeId];
  const count = room.furniture.filter(value => value === id).length;
  if (piece.addsBed ? !isMansionBedForRoom(id, room.typeId) || count >= type.maxSingleBeds : count > 0) return 'FURNITURE_LIMIT';
  return !piece.addsBed && furnitureSlotsUsed(room) >= type.furnitureSlots[room.level - 1] ? 'SLOT_FULL' : null;
}
export function furnitureBedInUse(room: MansionRoom, id: string, npcs: readonly WorldNpc[]): boolean {
  return isMansionBedForRoom(id, room.typeId) && roomOccupancy(npcs, room.id) > roomBeds(room) - 1;
}
export function furnitureResaleMilli(id: string): number {
  return Number(BigInt(MANSION_CATALOG.furniture[id].priceMoneyMilli) * BigInt(MANSION_CATALOG.calibration.furnitureResaleBps) / scale);
}
export function furnitureDelta(value: bigint | undefined): number {
  if (!value) return 0;
  const sign = value < 0n ? -1 : 1, magnitude = value < 0n ? -value : value;
  const cap = BigInt(MANSION_CATALOG.furnitureStatCap) * scale;
  return sign * Number((magnitude > cap ? cap : magnitude) / scale);
}
export function compileFurniture(rooms: readonly MansionRoom[]): RoomFurniture[] {
  return rooms.filter(room => room.furniture.length).map(room => {
    const amounts: FurnitureAmounts = {}, hobbies = new Map<string, number>();
    for (const id of room.furniture) {
      const piece = MANSION_CATALOG.furniture[id];
      const fit = BigInt(piece.fitRooms.includes(room.typeId) ? MANSION_CATALOG.furnitureFitMultiplierBps : 10000);
      for (const effect of piece.effects) {
        // A multiplier's neutral 10000 is never amplified by fit.
        const amount = effect.kind === 'roleBonusBps' ? Math.max(0, effect.amount - 10000) : effect.amount;
        amounts[effect.kind] = (amounts[effect.kind] ?? 0n) + BigInt(amount) * fit;
      }
      if (piece.hobby) hobbies.set(piece.hobby, (hobbies.get(piece.hobby) ?? 0) + 1);
    }
    const type = MANSION_CATALOG.roomTypes[room.typeId];
    return { room, amounts, hobbies, trainees: type.effects.some(e => e.kind === 'trainees'),
      intimate: type.effects.some(e => e.kind === 'npcObedience'), roles: type.kind === 'function' ? type.fitRoles : [] };
  });
}
export function furnitureForNpc(compiled: readonly RoomFurniture[], npc: WorldNpc): FurnitureAmounts {
  const total: FurnitureAmounts = {}, role = mansionResidentRole(npc.household);
  for (const row of compiled) {
    if (npc.household.room !== row.room.id && !(row.trainees && npcTrainingSkill(npc) !== null)
      && !(row.intimate && isIntimateMansionRole(role)) && !(role && row.roles.includes(role))) continue;
    for (const [key, value] of Object.entries(row.amounts)) {
      const kind = key as EffectKind;
      if (kind === 'roleBonusBps' && role !== 'accountant') continue;
      total[kind] = (total[kind] ?? 0n) + value!;
    }
    for (const hobby of npc.life.hobbies) {
      const matches = BigInt(row.hobbies.get(hobby) ?? 0);
      total.npcJoy = (total.npcJoy ?? 0n) + matches * BigInt(MANSION_CATALOG.calibration.hobbyJoy) * scale;
      total.npcStress = (total.npcStress ?? 0n) - matches * BigInt(MANSION_CATALOG.calibration.hobbyStressRelief) * scale;
    }
  }
  return total;
}

const parts: readonly SexPart[] = ['hand', 'mouth', 'breast', 'vagina', 'ass'];
const tiers = ['novice', 'professional', 'expert'] as const;
export function growFurnitureSexExp(life: NpcLife, gain: number): void {
  if (gain <= 0) return;
  const part = [...parts].sort((a, b) => tiers.indexOf(life.sexExp[a].level) - tiers.indexOf(life.sexExp[b].level)
    || life.sexExp[a].exp - life.sexExp[b].exp || parts.indexOf(a) - parts.indexOf(b))[0];
  const entry = life.sexExp[part];
  entry.exp += gain;
  while (entry.level !== 'expert' && entry.exp >= P7A_TRIAL.sexExpCaps[entry.level]) {
    entry.exp -= P7A_TRIAL.sexExpCaps[entry.level];
    entry.level = tiers[tiers.indexOf(entry.level) + 1];
  }
  entry.exp = Math.min(entry.exp, P7A_TRIAL.sexExpCaps[entry.level]);
}
export const clampFurnitureStat = (value: number) => Math.min(100, Math.max(0, value));
export function applyNpcFurniture(npc: WorldNpc, amounts: FurnitureAmounts): void {
  const add = (value: number, kind: EffectKind) => clampFurnitureStat(value + furnitureDelta(amounts[kind]));
  npc.life.stress = add(npc.life.stress, 'npcStress');
  npc.life.mind = add(npc.life.mind, 'npcMind');
  npc.household.obedience = add(npc.household.obedience, 'npcObedience');
  for (const [key, kind] of [['joy', 'npcJoy'], ['hope', 'npcHope'], ['shame', 'npcShame']] as const)
    npc.character.emotions[key] = add(npc.character.emotions[key], kind);
  npc.character.needs.nutrition = add(npc.character.needs.nutrition, 'nutrition');
  for (const key of Object.keys(npc.character.skills) as SkillKey[])
    npc.character.skills[key] = add(npc.character.skills[key], `skillGrowth:${key}`);
  growFurnitureSexExp(npc.life, furnitureDelta(amounts.sexExpGrowth));
}
