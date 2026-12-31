import type { TileTrialState } from '../trial/types.js';
import type { WorldNpc } from '../world/npc.js';
import { homeBeds } from '../world/npc-household.js';
import { MANSION_CATALOG } from './catalog.js';
import type { MansionFurnitureId, MansionRole, MansionRoom, MansionRoomTypeId, MansionState, PlayerNeeds, RoomLevel, SkillKey } from './types.js';

export const MANSION_TILE_ID = 'estate-1';
export const MANSION_STAFF_ROLES = ['maid', 'head-maid', 'guard', 'captain', 'accountant'] as const satisfies readonly MansionRole[];
export type MansionStaffRole = typeof MANSION_STAFF_ROLES[number];

export function isMansionStaffRole(value: unknown): value is MansionStaffRole {
  return (MANSION_STAFF_ROLES as readonly unknown[]).includes(value);
}

export function roleContractEnded({ contract, notice }: WorldNpc['household']): boolean {
  return notice === 'renewal' || contract?.weeksLeft === 0;
}

export function npcTrainingSkill(npc: WorldNpc): SkillKey | null {
  return roleContractEnded(npc.household) ? null : npc.household.training;
}

// This transient active-post view keeps the saved post reserved for next week.
export function npcCityPostActive(npc: WorldNpc): boolean {
  return npc.postTileId !== null && npcTrainingSkill(npc) === null && !npc.interaction.orderedRest && !npc.raiders?.patient;
}

export function trainingYard(city: TileTrialState): MansionRoom | undefined {
  return city.society?.mansion.rooms.find(room => MANSION_CATALOG.roomTypes[room.typeId].effects.some(effect => effect.kind === 'trainees'));
}

export function trainingLimit(city: TileTrialState): number {
  const yard = trainingYard(city);
  return yard ? MANSION_CATALOG.roomTypes[yard.typeId].effects.reduce((sum, effect) =>
    sum + (effect.kind === 'trainees' && effect.level <= yard.level ? effect.amount : 0), 0) : 0;
}

export function trainingCount(npcs: readonly WorldNpc[], playerSkill: SkillKey | null = null): number {
  return Number(playerSkill !== null) + npcs.filter(npc => npcTrainingSkill(npc) !== null).length;
}

export function validTrainingCount(city: TileTrialState, npcs: readonly WorldNpc[], playerSkill: SkillKey | null = null): boolean {
  return trainingCount(npcs, playerSkill) <= trainingLimit(city);
}

export const TRAINING_REFUSALS = {
  INVALID_COMMAND: 'Renew the contract before assigning training.',
  TRAINEE_LIMIT: 'The Training Yard has no free trainee place.',
} as const;

export function trainingRefusal(city: TileTrialState, npcs: readonly WorldNpc[], playerSkill: SkillKey | null,
  npc: WorldNpc | null, skill: SkillKey | null): keyof typeof TRAINING_REFUSALS | null {
  return trainingCandidateRefusal(trainingCount(npcs, playerSkill), trainingLimit(city), playerSkill, npc, skill);
}

export function trainingCandidateRefusal(used: number, limit: number, playerSkill: SkillKey | null,
  npc: WorldNpc | null, skill: SkillKey | null): keyof typeof TRAINING_REFUSALS | null {
  if (skill === null) return null;
  if (npc && roleContractEnded(npc.household)) return 'INVALID_COMMAND';
  const current = npc ? npcTrainingSkill(npc) : playerSkill;
  return used + Number(current === null) > limit ? 'TRAINEE_LIMIT' : null;
}

export function mansionResidentRole(household: WorldNpc['household']): MansionRole | null {
  return roleContractEnded(household) ? null : household.role;
}

export function isIntimateMansionRole(role: MansionRole | null): role is 'fucktoy' | 'concubine' | 'wife' {
  return role === 'fucktoy' || role === 'concubine' || role === 'wife';
}

export const SUITE_MOVE_REFUSAL = 'Only a Fucktoy, Concubine or Wife can move into the Master Suite.';

export const MANSION_ROLE_REFUSALS = {
  ROLE_NOT_RESIDENT: 'Choose a Mansion resident.',
  ROLE_CAP: 'That Mansion role is full.',
  INVALID_COMMAND: 'Renew the contract before assigning a role.',
  SUITE_ROLE_ONLY: 'Move the resident out of the Master Suite before changing her role.',
  CONCUBINE_SOURCE: 'Only a Fucktoy can become a Concubine.',
  WIFE_GATE: 'A Wife needs to be a Concubine with Affection 80 and 2 expert parts.',
} as const;

export function mansionRoleRefusal(
  city: TileTrialState, npcs: readonly WorldNpc[], npc: WorldNpc, role: MansionRole | null,
): keyof typeof MANSION_ROLE_REFUSALS | null {
  const { household } = npc;
  if (household.home !== MANSION_TILE_ID) return 'ROLE_NOT_RESIDENT';
  if (role !== null && roleContractEnded(household)) return 'INVALID_COMMAND';
  const room = city.society?.mansion.rooms.find(row => row.id === household.room);
  const suiteRoles = room && MANSION_CATALOG.roomTypes[room.typeId].suiteRoles;
  if (suiteRoles && (role === null || !suiteRoles.includes(role))) return 'SUITE_ROLE_ONLY';
  const current = mansionResidentRole(household);
  if (role !== null && current !== role) {
    if (role === 'concubine' && current !== 'fucktoy') return 'CONCUBINE_SOURCE';
    const cap = MANSION_CATALOG.roles[role].cap;
    if (cap !== null && npcs.filter(row => row.household.home === MANSION_TILE_ID && mansionResidentRole(row.household) === role).length >= cap)
      return 'ROLE_CAP';
    if (role === 'wife' && (current !== 'concubine'
      || npc.character.relationshipToPlayer.affection < MANSION_CATALOG.wifeAffectionMin
      || Object.values(npc.life.sexExp).filter(part => part.level === 'expert').length < MANSION_CATALOG.wifeExpertParts))
      return 'WIFE_GATE';
  }
  return null;
}

const starterTypes = Object.entries(MANSION_CATALOG.roomTypes)
  .flatMap(([typeId, type]) => type.starter === null ? [] : [{ id: 'room-' + type.starter, typeId, seq: type.starter }])
  .sort((a, b) => a.seq - b.seq);

export function createMansionState(): MansionState {
  return {
    rooms: starterTypes.map(({ id, typeId }) => ({ id, typeId, level: 1, furniture: [] })),
    nextRoomSeq: starterTypes.length + 1,
  };
}

export function createPlayerNeeds(week: number): PlayerNeeds {
  return { lust: 0, arousal: 0, graceEndsWeek: week + MANSION_CATALOG.needsGraceWeeks, trainingSkill: null };
}

export function mansionLevel(city: TileTrialState): RoomLevel | undefined {
  const building = city.tiles.find(tile => tile.id === MANSION_TILE_ID)?.building;
  return building?.typeId === 'mansion' ? building.level as RoomLevel : undefined;
}

export function isMansionBedForRoom(furnitureId: MansionFurnitureId, roomTypeId: MansionRoomTypeId): boolean {
  const piece = MANSION_CATALOG.furniture[furnitureId];
  return piece?.addsBed === true && piece.fitRooms.includes(roomTypeId);
}

export function roomBeds(room: MansionRoom): number {
  const { beds } = MANSION_CATALOG.roomTypes[room.typeId];
  return beds + room.furniture.filter(id => isMansionBedForRoom(id, room.typeId)).length;
}

export function mansionResidents(state: { npcs: readonly WorldNpc[] }): WorldNpc[] {
  return state.npcs.filter(npc => npc.household.home === MANSION_TILE_ID);
}

export function roomOccupancy(npcs: readonly WorldNpc[], roomId: string): number {
  return npcs.filter(npc => npc.household.room === roomId).length;
}

export function canMoveToMansionRoom(city: TileTrialState, npcs: readonly WorldNpc[], npc: WorldNpc, room: MansionRoom) {
  const { suiteRoles } = MANSION_CATALOG.roomTypes[room.typeId];
  const role = mansionResidentRole(npc.household);
  if (suiteRoles && (role === null || !suiteRoles.includes(role))) return 'SUITE_ROLE_ONLY';
  if (npc.household.home !== MANSION_TILE_ID && mansionResidents({ npcs }).length >= homeBeds(city, MANSION_TILE_ID)) return 'MANSION_FULL';
  const occupiedByOthers = roomOccupancy(npcs, room.id) - Number(npc.household.room === room.id);
  return occupiedByOthers >= roomBeds(room) ? 'ROOM_FULL' : null;
}

export function mansionRecruitment(city: TileTrialState, npcs: readonly WorldNpc[]) {
  let firstRoomId: string | null = null;
  let free = 0;
  for (const room of city.society?.mansion.rooms ?? []) {
    if (MANSION_CATALOG.roomTypes[room.typeId].suiteRoles !== null) continue;
    const space = Math.max(0, roomBeds(room) - roomOccupancy(npcs, room.id));
    if (space > 0 && firstRoomId === null) firstRoomId = room.id;
    free += space;
  }
  free = Math.max(0, Math.min(free, homeBeds(city, MANSION_TILE_ID) - mansionResidents({ npcs }).length));
  return { free, roomId: free > 0 ? firstRoomId : null };
}
