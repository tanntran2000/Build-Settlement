import {
  buildingWorkerCap, canSpendMoney, hasWeeklyKeys, isLiveCharacterLifeSessionState, ITEM_CATALOG, ITEM_TRIAL, NPC_CONDITION, OUTSIDE_TRIAL,
  treatPart, trialBuilding, type CharacterLifeSessionState, type NpcCondition, type PartCondition, type SexPart,
  SCENE_OPEN, sceneOpen,
} from '@haven/core';
import type { CharacterLifeCommandResult } from './character-life-command.js';
import { trialSafe } from './tile-trial-week.js';

export const CARE_COMMAND_TYPES = ['BUY_CARE', 'APPLY_CARE', 'SURGERY'] as const;
export type CareCommandType = typeof CARE_COMMAND_TYPES[number];
const FIELDS = { BUY_CARE: ['tileId', 'defId'], APPLY_CARE: ['itemId', 'npcId', 'part'], SURGERY: ['tileId', 'npcId', 'part'] } as const;
const PARTS: readonly unknown[] = ['hand', 'mouth', 'breast', 'vagina', 'ass'] satisfies SexPart[];
const own = <T extends object>(values: T, key: unknown): key is keyof T => typeof key === 'string' && Object.hasOwn(values, key);

interface Shop { id: string; typeId: 'hospital' | 'drug-store'; herbsMilli: number }
// A Hospital works when it is enabled, fully staffed and can pay its week; a Drug Store needs no workers.
export function openShops(state: CharacterLifeSessionState): Shop[] {
  const { gold } = state.city.world.settlements[state.city.world.activeSettlementId!].inventory;
  return state.city.tiles.flatMap(({ id, building }): Shop[] => {
    if (!building?.enabled) return [];
    const { typeId, level, workers } = building;
    if (typeId === 'drug-store') return [{ id, typeId, herbsMilli: 0 }];
    return typeId === 'hospital' && workers === buildingWorkerCap(typeId, level) && gold >= trialSafe(trialBuilding(typeId)!.upkeepMilli * level)
      ? [{ id, typeId, herbsMilli: trialSafe(OUTSIDE_TRIAL.hospitalHerbsPerLevelMilli * level) }] : [];
  });
}
// Share the Herbs in the same tile order as End Week, without spending them in a projection.
export function suppliedHospitals(state: CharacterLifeSessionState): Shop[] {
  let left = state.city.society!.stocksMilli.herbs;
  return openShops(state).filter(shop => shop.typeId === 'hospital' && left >= shop.herbsMilli && (left -= shop.herbsMilli, true));
}

type Refusal = { code: string; message: string };
const refuse = (code: string, message: string): Refusal => ({ code, message });
const FAILED = refuse('EXECUTION_ERROR', 'The action failed validation; the original session was preserved.');
// The fields of a command, each read once. Anything but plain data is null, and no getter runs.
export function plainFields(raw: unknown): Record<string, unknown> | null {
  try {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
    const prototype = Object.getPrototypeOf(raw), fields = Object.create(null) as Record<string, unknown>;
    if (prototype !== Object.prototype && prototype !== null) return null;
    for (const key of Reflect.ownKeys(raw)) {
      const field = Object.getOwnPropertyDescriptor(raw, key);
      if (typeof key !== 'string' || !field?.enumerable || !('value' in field)) return null;
      fields[key] = field.value;
    }
    return fields;
  } catch { return null; }
}
// The last numbers a command would write. A button refuses here what the command could not count.
export const countable = (...values: number[]): Refusal | null => values.every(Number.isSafeInteger) ? null : FAILED;
function buyRefusal(state: CharacterLifeSessionState, { defId, tileId }: Record<string, unknown>): Refusal | null {
  const { care } = NPC_CONDITION, { herbs } = state.city.society!.stocksMilli;
  if (!own(care.ointment, defId) && !own(care.perfume, defId)) return refuse('ITEM_UNKNOWN', 'This item is no longer available.');
  if (!openShops(state).some(shop => shop.id === tileId && herbs >= shop.herbsMilli)) return refuse('NO_SHOP', 'This shop is not operating.');
  if (!canSpendMoney(state.player.purse, ITEM_CATALOG[defId].basePriceMilli)) return refuse('NOT_ENOUGH_MONEY', 'Not enough Money.');
  const { consumables, nextItemId } = state.city.society!.items;
  return consumables.length >= ITEM_TRIAL.consumableCap ? refuse('INVENTORY_FULL', 'There is no room in the inventory.') : countable(nextItemId + 1);
}
function surgeryRefusal(state: CharacterLifeSessionState, raw: Record<string, unknown>, condition: NpcCondition): Refusal | null {
  const { week } = state.city.world;
  const key = raw.part as SexPart | null, target = key && condition.parts[key];
  const scar = key === null && (state.npcs.find(n => n.character.id === raw.npcId)?.raiders?.scars ?? 0) > 0;
  if (!target && !scar) return refuse('INVALID_COMMAND', 'Choose a body part.');
  const hospitals = openShops(state).filter(shop => shop.herbsMilli > 0);
  if (!hospitals.some(shop => shop.id === raw.tileId)) return refuse('NO_SHOP', 'This Hospital is not operating.');
  const supplied = suppliedHospitals(state);
  if (!supplied.some(shop => shop.id === raw.tileId)) return refuse('NO_HERBS', 'Surgery failed: this Hospital is short of Herbs.');
  if (condition.surgeryWeek === week) return refuse('CARE_USED', 'She already had surgery this week.');
  if (state.npcs.filter(row => row.condition.surgeryWeek === week).length >= supplied.length) return refuse('HOSPITAL_FULL', 'Every Hospital with Herbs has a patient this week.');
  if (target && target.wear === 0 && !target.permanent) return refuse('NO_NEED', 'This part does not need care.');
  return canSpendMoney(state.player.purse, NPC_CONDITION.care.surgery.priceMilli) ? null : refuse('NOT_ENOUGH_MONEY', 'Not enough Money.');
}
const ointment = (part: PartCondition, defId: keyof typeof NPC_CONDITION.care.ointment) =>
  treatPart(part, NPC_CONDITION.care.ointment[defId], NPC_CONDITION.care.clearsPermanent.some(id => id === defId));
function applyRefusal(state: CharacterLifeSessionState, raw: Record<string, unknown>, condition: NpcCondition): Refusal | null {
  const { care } = NPC_CONDITION, key = raw.part as SexPart | null, target = key && condition.parts[key];
  const defId = state.city.society!.items.consumables.find(item => item.id === raw.itemId)?.defId;
  if (own(care.perfume, defId)) return key === null ? countable(state.city.world.week + (care.perfumeWeeks - 1)) : refuse('INVALID_COMMAND', 'Perfume is not used on one body part.');
  if (!own(care.ointment, defId)) return refuse('ITEM_UNKNOWN', 'This item is no longer available.');
  if (!target) return refuse('INVALID_COMMAND', 'Choose a body part.');
  if (target.careWeek === state.city.world.week) return refuse('CARE_USED', 'This part was already treated this week.');
  const treated = ointment(target, defId);
  // Nothing would change on a fresh part, or with a weak ointment on a permanent part at its floor.
  return treated.wear === target.wear && treated.permanent === target.permanent ? refuse('NO_NEED', 'This ointment would not help here.') : null;
}
// The refusal of a command, or null. It never copies the game, so a screen can ask for every button.
export function careAvailability(state: CharacterLifeSessionState, type: CareCommandType, command: unknown): Refusal | null {
  const raw = plainFields(command);
  try {
    if (state.city.society!.crisis.stage === 'fallen') return refuse('CITY_FALLEN', 'The city has fallen. Start a New Game.');
    if (!hasWeeklyKeys(raw, ['type', 'expectedRevision', ...FIELDS[type]]) || raw.type !== type) return refuse('INVALID_COMMAND', 'Choose the item, the person and the body part.');
    if (raw.expectedRevision !== state.city.revision) return refuse('STALE_COMMAND', 'The plan changed. Refresh the action before retrying.');
    if (state.city.phase !== 'planning') return refuse('FORBIDDEN', 'Read the report, then choose Plan next week.');
    if (type === 'BUY_CARE') return buyRefusal(state, raw) ?? countable(state.city.revision + 1);
    if (raw.part !== null && !PARTS.includes(raw.part)) return refuse('INVALID_COMMAND', 'Choose a body part.');
    const npc = state.npcs.find(row => row.character.id === raw.npcId);
    if (!npc) return refuse('UNKNOWN_NPC', 'Select a known NPC.');
    if (state.player.actions.pending?.npcId === raw.npcId) return refuse('REFUSAL_OPEN', 'Answer the pending refusal first.');
    if (sceneOpen(state, npc.character.id)) return SCENE_OPEN;
    return (type === 'SURGERY' ? surgeryRefusal(state, raw, npc.condition) : applyRefusal(state, raw, npc.condition)) ?? countable(state.city.revision + 1);
  } catch { return FAILED; }
}

export function executeCareCommand(state: CharacterLifeSessionState, type: CareCommandType, command: unknown): CharacterLifeCommandResult {
  const raw = plainFields(command);
  const refusal = careAvailability(state, type, raw);
  if (refusal) return { success: false, error: refusal };
  try {
    const { defId: bought, itemId, npcId, part } = raw as unknown as { defId: string; itemId: number; npcId: string; part: SexPart };
    const { care } = NPC_CONDITION, { week } = state.city.world;
    const next = structuredClone(state), { items } = next.city.society!, { purse } = next.player;
    next.npcs = next.npcs.map(npc => structuredClone(npc));
    if (type === 'BUY_CARE') {
      items.consumables.push({ id: items.nextItemId, defId: bought });
      items.nextItemId = trialSafe(items.nextItemId + 1);
      purse.moneyMilli -= ITEM_CATALOG[bought].basePriceMilli;
    } else {
      const { condition, life, raiders } = next.npcs.find(row => row.character.id === npcId)!;
      if (type === 'SURGERY') {
        if (part === null) raiders!.scars--;
        else condition.parts[part] = treatPart(condition.parts[part], condition.parts[part].wear, true);
        condition.surgeryWeek = week;
        life.stress = Math.min(100, life.stress + care.surgery.stress);
        purse.moneyMilli -= care.surgery.priceMilli;
      } else {
        const index = items.consumables.findIndex(item => item.id === itemId), { defId } = items.consumables[index];
        if (own(care.ointment, defId)) condition.parts[part] = { ...ointment(condition.parts[part], defId), careWeek: week };
        else condition.perfume = { kind: care.perfume[defId as keyof typeof care.perfume], untilWeek: trialSafe(week + (care.perfumeWeeks - 1)) };
        items.consumables.splice(index, 1);
      }
    }
    next.city.revision = trialSafe(next.city.revision + 1);
    if (isLiveCharacterLifeSessionState(next)) return { success: true, next };
  } catch { /* validation or overflow preserves the original session */ }
  return { success: false, error: FAILED };
}
