import {
  NPC_CAMP_TEXT, campResidents, settlePostLeads, actionPointsLeft, canMoveToMansionRoom, canSpendMoney, hasWeeklyKeys, isMansionRoomType, isMansionRole, isMansionFurniture, mansionLevel, mansionResidentRole, mansionRoleRefusal,
  isSkillKey, trainingRefusal, TRAINING_REFUSALS, furnitureBedInUse, furniturePlacementRefusal, furnitureResaleMilli, FURNITURE_REFUSALS,
  MANSION_CATALOG, MANSION_ROLE_REFUSALS, MANSION_TILE_ID, SUITE_MOVE_REFUSAL,
  type CharacterLifeSessionState, type NpcWorldSessionState, type RoomLevel, type WorldNpc,
  SCENE_OPEN, sceneOpen,
} from '@haven/core';
import type { CharacterLifeCommandResult } from './character-life-command.js';
import { trialSafe } from './tile-trial-week.js';

export const MANSION_COMMAND_TYPES = ['BUILD_ROOM', 'UPGRADE_ROOM', 'MOVE_TO_ROOM', 'SET_ROLE', 'BUY_FURNITURE', 'MOVE_FURNITURE', 'SELL_FURNITURE', 'SET_TRAINING'] as const;
export type MansionCommandType = typeof MANSION_COMMAND_TYPES[number];
export type RoomMoveErrorCode = 'INVALID_COMMAND' | 'SUITE_ROLE_ONLY' | 'MANSION_FULL' | 'ROOM_FULL';
const moveMessages = {
  SUITE_ROLE_ONLY: SUITE_MOVE_REFUSAL,
  MANSION_FULL: 'The Mansion has no free bed.',
  ROOM_FULL: 'That room has no free bed.',
};
const fail = (code: string, message: string): CharacterLifeCommandResult => ({ success: false, error: { code, message } });

export function moveNpcToMansionRoom(state: NpcWorldSessionState, npc: WorldNpc, roomId: string, residents:readonly WorldNpc[]=state.npcs): { code: RoomMoveErrorCode; message: string } | null {
  const room = state.city.society?.mansion.rooms.find(row => row.id === roomId);
  if (!room) return { code: 'INVALID_COMMAND', message: 'Select a Mansion room.' };
  const code = canMoveToMansionRoom(state.city, residents, npc, room);
  if (code) return { code, message: moveMessages[code] };
  if (npc.household.home !== MANSION_TILE_ID) npc.household.training = null;
  npc.household.home = MANSION_TILE_ID;
  npc.household.room = room.id;
  npc.postTileId = null;
  npc.ntr.planned = null;
  npc.ntr.choice = null;
  return null;
}

const fields = { BUILD_ROOM: ['typeId'], UPGRADE_ROOM: ['roomId'], MOVE_TO_ROOM: ['npcId', 'roomId'], SET_ROLE: ['npcId', 'role'],
  BUY_FURNITURE: ['roomId', 'furnitureId'], MOVE_FURNITURE: ['fromRoomId', 'furnitureId', 'toRoomId'], SELL_FURNITURE: ['roomId', 'furnitureId'], SET_TRAINING: ['npcId', 'skill'] };

export function executeMansionCommand(state: CharacterLifeSessionState, type: MansionCommandType, raw: unknown): CharacterLifeCommandResult {
  if (!hasWeeklyKeys(raw, ['type', 'expectedRevision', ...fields[type]])) return fail('INVALID_COMMAND', 'Unknown Mansion command fields.');
  if (raw.expectedRevision !== state.city.revision) return fail('STALE_COMMAND', 'The plan changed. Refresh the action before retrying.');
  if (state.city.phase !== 'planning') return fail('FORBIDDEN', 'Read the report, then choose Plan next week.');
  try {
    const next = structuredClone(state);
    next.npcs = next.npcs.map(npc => structuredClone(npc));
    const { city } = next, mansion = city.society!.mansion;
    if (type === 'SET_TRAINING') {
      const { npcId, skill } = raw;
      if (typeof npcId !== 'string' || (skill !== null && !isSkillKey(skill))) return fail('INVALID_COMMAND', 'Choose a known trainee and skill.');
      const npc = npcId === 'player' ? null : next.npcs.find(row => row.character.id === npcId);
      if (npc === undefined) return fail('UNKNOWN_NPC', 'Select a known NPC.');
      if (npc?.raiders?.patient && skill !== null) return fail('NPC_BUSY', NPC_CAMP_TEXT.patientBusy);
      if (npc && next.player.actions.pending?.npcId === npc.character.id) return fail('REFUSAL_OPEN', 'Answer the pending refusal first.');
      if (npc && sceneOpen(next, npc.character.id)) return { success: false, error: SCENE_OPEN };
      const joining = npc === null && skill !== null && next.player.needs.trainingSkill === null;
      if (joining && next.player.actions.pending) return fail('REFUSAL_OPEN', 'Answer the pending refusal first.');
      if (joining && actionPointsLeft(next) === 0) return fail('NO_ACTION_POINTS', 'No action points remain this week.');
      const code = trainingRefusal(city, next.npcs, next.player.needs.trainingSkill, npc, skill);
      if (code) return fail(code, TRAINING_REFUSALS[code]);
      if (npc) npc.household.training = skill;
      else {
        if (joining) next.player.actions.entries.push({ seq: next.player.actions.entries.length, action: 'training', npcId: null, outcome: 'done' });
        next.player.needs.trainingSkill = skill;
      }
    } else if (type === 'BUY_FURNITURE' || type === 'MOVE_FURNITURE' || type === 'SELL_FURNITURE') {
      const { furnitureId } = raw;
      const source = mansion.rooms.find(row => row.id === (type === 'MOVE_FURNITURE' ? raw.fromRoomId : raw.roomId));
      if (!source || !isMansionFurniture(furnitureId)) return fail('INVALID_COMMAND', FURNITURE_REFUSALS.INVALID_COMMAND);
      if (type !== 'BUY_FURNITURE' && !source.furniture.includes(furnitureId)) return fail('INVALID_COMMAND', FURNITURE_REFUSALS.INVALID_COMMAND);
      const destination = type === 'MOVE_FURNITURE' ? mansion.rooms.find(row => row.id === raw.toRoomId) : source;
      if (type === 'MOVE_FURNITURE' && (!destination || source === destination)) return fail('INVALID_COMMAND', FURNITURE_REFUSALS.INVALID_COMMAND);
      if (type !== 'BUY_FURNITURE' && furnitureBedInUse(source, furnitureId, campResidents(next))) return fail('BED_IN_USE', FURNITURE_REFUSALS.BED_IN_USE);
      if (type !== 'SELL_FURNITURE') {
        const refusal = furniturePlacementRefusal(destination!, furnitureId);
        if (refusal) return fail(refusal, FURNITURE_REFUSALS[refusal]);
      }
      const purse = next.player.purse, price = MANSION_CATALOG.furniture[furnitureId].priceMoneyMilli;
      if (type === 'BUY_FURNITURE') {
        if (!canSpendMoney(purse, price)) return fail('NOT_ENOUGH_MONEY', 'Not enough Money.');
        purse.moneyMilli -= price;
      } else source.furniture.splice(source.furniture.indexOf(furnitureId), 1);
      if (type === 'SELL_FURNITURE') purse.moneyMilli = trialSafe(purse.moneyMilli + furnitureResaleMilli(furnitureId));
      else destination!.furniture.push(furnitureId);
    } else if (type === 'SET_ROLE') {
      const { npcId, role } = raw;
      if (typeof npcId !== 'string' || (role !== null && !isMansionRole(role)))
        return fail('INVALID_COMMAND', 'Choose a Mansion staff role.');
      const npc = next.npcs.find(row => row.character.id === npcId);
      if (!npc) return fail('UNKNOWN_NPC', 'Select a known NPC.');
      if (next.player.actions.pending?.npcId === npc.character.id) return fail('REFUSAL_OPEN', 'Answer the pending refusal first.');
      if (sceneOpen(next, npc.character.id)) return { success: false, error: SCENE_OPEN };
      const refusal = mansionRoleRefusal(city, campResidents(next), npc, role);
      if (refusal) return fail(refusal === 'CONCUBINE_SOURCE' ? 'INVALID_COMMAND' : refusal, MANSION_ROLE_REFUSALS[refusal]);
      const pendingNpc = next.npcs.find(row => row.character.id === next.player.actions.pending?.npcId);
      if (pendingNpc && pendingNpc.household.role !== mansionResidentRole(pendingNpc.household))
        return fail('REFUSAL_OPEN', 'Answer the pending refusal first.');
      // A v15 checkpoint can carry an expired role until the next household action.
      for (const { household } of next.npcs) household.role = mansionResidentRole(household);
      npc.household.role = role;
      if (role === 'wife' && npc.household.status === 'servant') {
        npc.household.status = 'lifelong';
        npc.household.contract = null;
        npc.household.notice = null;
      }
    } else if (type === 'MOVE_TO_ROOM') {
      const npc = next.npcs.find(row => row.character.id === raw.npcId);
      if (typeof raw.roomId !== 'string' || typeof raw.npcId !== 'string') return fail('INVALID_COMMAND', 'Select an NPC and Mansion room.');
      if (!npc) return fail('UNKNOWN_NPC', 'Select a known NPC.');
      if (next.player.actions.pending?.npcId === npc.character.id) return fail('REFUSAL_OPEN', 'Answer the pending refusal first.');
      if (sceneOpen(next, npc.character.id)) return { success: false, error: SCENE_OPEN };
      if (npc.household.home !== MANSION_TILE_ID) return fail('NOT_A_HOME', 'Choose a Mansion resident.');
      const failure = moveNpcToMansionRoom(next, npc, raw.roomId, campResidents(next));
      if (failure) return { success: false, error: failure };
    } else {
      const room = type === 'UPGRADE_ROOM' ? mansion.rooms.find(row => row.id === raw.roomId) : undefined;
      const level = mansionLevel(city);
      const typeId = room?.typeId ?? raw.typeId;
      if (!level || !isMansionRoomType(typeId) || (type === 'UPGRADE_ROOM' && !room)) return fail('INVALID_COMMAND', 'Select a Mansion room type or room.');
      const config = MANSION_CATALOG.roomTypes[typeId];
      if (room?.level === 3) return fail('ROOM_MAX_LEVEL', 'That room is already level 3.');
      if (!room && config.unlockLevel > level) return fail('ROOM_LOCKED', 'Needs Mansion level ' + config.unlockLevel + '.');
      if (!room && mansion.rooms.filter(row => row.typeId === typeId).length >= config.maxCount[level - 1]) {
        return fail('ROOM_LIMIT', 'The Mansion has reached the limit for this room type.');
      }
      const nextLevel = (room ? room.level + 1 : 1) as RoomLevel;
      const inventory = city.world.settlements[city.world.activeSettlementId!].inventory;
      const { gold, wood, iron } = config.cost[nextLevel - 1];
      if (inventory.gold < gold) return fail('NOT_ENOUGH_GOLD', 'There is not enough Gold for that room.');
      if (inventory.wood < wood || inventory.iron < iron) return fail('INSUFFICIENT_RESOURCES', 'There is not enough Wood or Iron for that room.');
      inventory.gold -= gold;
      inventory.wood -= wood;
      inventory.iron -= iron;
      if (room) room.level = nextLevel;
      else {
        mansion.rooms.push({ id: 'room-' + mansion.nextRoomSeq, typeId, level: nextLevel, furniture: [] });
        mansion.nextRoomSeq = trialSafe(mansion.nextRoomSeq + 1);
      }
    }
    settlePostLeads(next.npcs, city);
    city.revision = trialSafe(city.revision + 1);
    return { success: true, next };
  } catch { return fail('EXECUTION_ERROR', 'The Mansion action failed; the original session was preserved.'); }
}
