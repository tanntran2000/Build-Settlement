import { MANSION_CATALOG, type EffectKind } from './catalog.js';
import { npcTrainingSkill, isIntimateMansionRole, isMansionBedForRoom, mansionResidentRole, MANSION_TILE_ID, roomBeds, roomOccupancy } from './rules.js';
import type { MansionRoom } from './types.js';
import type { WorldNpc } from '../world/npc.js';
import { P7A_TRIAL, type NpcLife, type SexPart } from '../world/npc-life.js';

const scale = 10000n;
const statKinds = ['npcStress','npcMind','npcObedience','npcJoy','npcHope','npcShame','nutrition',
  'skillGrowth:management','skillGrowth:technical','skillGrowth:medical','skillGrowth:combat','skillGrowth:negotiation','sexExpGrowth'] as const;
export type FurnitureDeltas = readonly number[];
const deltas = (amounts: FurnitureAmounts): FurnitureDeltas => statKinds.map(kind => furnitureDelta(amounts[kind]));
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

// Dispatch-local plan: shared room/recipient sums and hobby variants never enter a save.
export function compileNpcFurniture(compiled: readonly RoomFurniture[], npcs: readonly WorldNpc[]) {
  const byRoom = new Map(compiled.map(row => [row.room.id, row]));
  const groups = new Map<string, { rows: readonly RoomFurniture[]; key: string }>();
  const combinations = new Map<string, { amounts: FurnitureAmounts; hobbies: Map<string, number>; variants: Map<number, FurnitureDeltas> }>();
  const lookup = (npc: WorldNpc, training = npcTrainingSkill(npc) !== null): FurnitureDeltas => {
    const role = mansionResidentRole(npc.household), groupKey = (role ?? '') + '/' + Number(training);
    let group = groups.get(groupKey);
    if (!group) {
      const rows = compiled.filter(row => (row.trainees && training) || (row.intimate && isIntimateMansionRole(role)) || (role !== null && row.roles.includes(role)));
      group = { rows, key: rows.map(row => row.room.id).join('/') };
      groups.set(groupKey, group);
    }
    const common = group.rows;
    const key = (npc.household.room ?? '') + '/' + group.key;
    let combination = combinations.get(key);
    if (!combination) {
      const own = npc.household.room === null ? undefined : byRoom.get(npc.household.room);
      const rows = own && !common.includes(own) ? [own, ...common] : common;
      const amounts: FurnitureAmounts = {}, hobbies = new Map<string, number>();
      for (const row of rows) {
        for (const kind of statKinds) if (row.amounts[kind]) amounts[kind] = (amounts[kind] ?? 0n) + row.amounts[kind]!;
        for (const [hobby, count] of row.hobbies) hobbies.set(hobby, (hobbies.get(hobby) ?? 0) + count);
      }
      combination = { amounts, hobbies, variants: new Map() };
      combinations.set(key, combination);
    }
    const matches = npc.life.hobbies.reduce((sum, hobby) => sum + (combination!.hobbies.get(hobby) ?? 0), 0);
    let result = combination.variants.get(matches);
    if (!result) {
      const bonus = BigInt(matches);
      result = deltas({ ...combination.amounts,
        npcJoy: (combination.amounts.npcJoy ?? 0n) + bonus * BigInt(MANSION_CATALOG.calibration.hobbyJoy) * scale,
        npcStress: (combination.amounts.npcStress ?? 0n) - bonus * BigInt(MANSION_CATALOG.calibration.hobbyStressRelief) * scale });
      combination.variants.set(matches, result);
    }
    return result;
  };
  for (const npc of npcs) {
    if (npc.household.home !== MANSION_TILE_ID && npcTrainingSkill(npc) === null) continue;
    lookup(npc);
    // Expiry can clear training without changing a role; keep that closing variant ready.
    if (npcTrainingSkill(npc) !== null) lookup(npc, false);
  }
  return (npc: WorldNpc) => lookup(npc);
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
  applyNpcFurnitureDeltas(npc, deltas(amounts));
}
export function applyNpcFurnitureDeltas(npc: WorldNpc, values: FurnitureDeltas): void {
  npc.life.stress = clampFurnitureStat(npc.life.stress + values[0]);
  npc.life.mind = clampFurnitureStat(npc.life.mind + values[1]);
  npc.household.obedience = clampFurnitureStat(npc.household.obedience + values[2]);
  npc.character.emotions.joy = clampFurnitureStat(npc.character.emotions.joy + values[3]);
  npc.character.emotions.hope = clampFurnitureStat(npc.character.emotions.hope + values[4]);
  npc.character.emotions.shame = clampFurnitureStat(npc.character.emotions.shame + values[5]);
  npc.character.needs.nutrition = clampFurnitureStat(npc.character.needs.nutrition + values[6]);
  const skills = npc.character.skills;
  skills.management = clampFurnitureStat(skills.management + values[7]);
  skills.technical = clampFurnitureStat(skills.technical + values[8]);
  skills.medical = clampFurnitureStat(skills.medical + values[9]);
  skills.combat = clampFurnitureStat(skills.combat + values[10]);
  skills.negotiation = clampFurnitureStat(skills.negotiation + values[11]);
  growFurnitureSexExp(npc.life, values[12]);
}
