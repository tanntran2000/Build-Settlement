import {
  buildingWorkerCap, canSpendMoney, hasWeeklyKeys, isLiveCharacterLifeSessionState, ITEM_CATALOG, ITEM_TRIAL, NPC_CONDITION, OUTSIDE_TRIAL,
  treatPart, trialBuilding, type CharacterLifeSessionState, type SexPart,
} from '@haven/core';
import type { CharacterLifeCommandResult } from './character-life-command.js';
import { trialSafe } from './tile-trial-week.js';

export const CARE_COMMAND_TYPES = ['BUY_CARE', 'APPLY_CARE', 'SURGERY'] as const;
export type CareCommandType = typeof CARE_COMMAND_TYPES[number];
const FIELDS = { BUY_CARE: ['tileId', 'defId'], APPLY_CARE: ['itemId', 'npcId', 'part'], SURGERY: ['tileId', 'npcId', 'part'] } as const;
const PARTS: readonly unknown[] = ['hand', 'mouth', 'breast', 'vagina', 'ass'] satisfies SexPart[];
const fail = (code: string, message: string): CharacterLifeCommandResult => ({ success: false, error: { code, message } });
const own = <T extends object>(values: T, key: unknown): key is keyof T => typeof key === 'string' && Object.hasOwn(values, key);

// A Hospital works when it is enabled, fully staffed and can pay its week; a Drug Store needs no workers.
function openShops(state: CharacterLifeSessionState): { id: string; herbsMilli: number }[] {
  const { gold } = state.city.world.settlements[state.city.world.activeSettlementId!].inventory;
  return state.city.tiles.flatMap(({ id, building }) => {
    if (!building?.enabled || !['hospital', 'drug-store'].includes(building.typeId)) return [];
    const { typeId, level, workers } = building;
    if (typeId !== 'hospital') return [{ id, herbsMilli: 0 }];
    return workers === buildingWorkerCap(typeId, level) && gold >= trialSafe(trialBuilding(typeId)!.upkeepMilli * level)
      ? [{ id, herbsMilli: trialSafe(OUTSIDE_TRIAL.hospitalHerbsPerLevelMilli * level) }] : [];
  });
}

export function executeCareCommand(state: CharacterLifeSessionState, type: CareCommandType, raw: unknown): CharacterLifeCommandResult {
  try {
    if (!hasWeeklyKeys(raw, ['type', 'expectedRevision', ...FIELDS[type]])) return fail('INVALID_COMMAND', 'Choose the item, the person and the body part.');
    if (raw.expectedRevision !== state.city.revision) return fail('STALE_COMMAND', 'The plan changed. Refresh the action before retrying.');
    if (state.city.phase !== 'planning') return fail('FORBIDDEN', 'Read the report, then choose Plan next week.');
    const { care } = NPC_CONDITION, { week } = state.city.world, { herbs } = state.city.society!.stocksMilli;
    const next = structuredClone(state), { items } = next.city.society!, { purse } = next.player;
    next.npcs = next.npcs.map(npc => structuredClone(npc));

    if (type === 'BUY_CARE') {
      const { defId, tileId } = raw;
      if (!own(care.ointment, defId) && !own(care.perfume, defId)) return fail('ITEM_UNKNOWN', 'This item is no longer available.');
      if (!openShops(state).some(shop => shop.id === tileId && herbs >= shop.herbsMilli)) return fail('NO_SHOP', 'This shop is not operating.');
      const { basePriceMilli } = ITEM_CATALOG[defId];
      if (!canSpendMoney(purse, basePriceMilli)) return fail('NOT_ENOUGH_MONEY', 'Not enough Money.');
      if (items.consumables.length >= ITEM_TRIAL.consumableCap) return fail('INVENTORY_FULL', 'There is no room in the inventory.');
      items.consumables.push({ id: items.nextItemId, defId });
      items.nextItemId = trialSafe(items.nextItemId + 1);
      purse.moneyMilli -= basePriceMilli;
    } else {
      const { npcId, part } = raw, npc = next.npcs.find(row => row.character.id === npcId);
      if (part !== null && !PARTS.includes(part)) return fail('INVALID_COMMAND', 'Choose a body part.');
      if (!npc) return fail('UNKNOWN_NPC', 'Select a known NPC.');
      if (state.player.actions.pending?.npcId === npcId) return fail('REFUSAL_OPEN', 'Answer the pending refusal first.');
      const { condition } = npc, key = part as SexPart | null, target = key && condition.parts[key];
      if (type === 'SURGERY') {
        if (!key || !target) return fail('INVALID_COMMAND', 'Choose a body part.');
        const hospitals = openShops(state).filter(shop => shop.herbsMilli > 0);
        if (!hospitals.some(shop => shop.id === raw.tileId)) return fail('NO_SHOP', 'This Hospital is not operating.');
        // The Hospitals share one stock of Herbs, in the order in which End Week supplies them.
        let left = herbs; const supplied = hospitals.filter(shop => left >= shop.herbsMilli && (left -= shop.herbsMilli, true));
        if (!supplied.some(shop => shop.id === raw.tileId)) return fail('NO_HERBS', 'Surgery failed: this Hospital is short of Herbs.');
        if (condition.surgeryWeek === week) return fail('CARE_USED', 'She already had surgery this week.');
        if (state.npcs.filter(row => row.condition.surgeryWeek === week).length >= supplied.length) return fail('HOSPITAL_FULL', 'Every Hospital with Herbs has a patient this week.');
        if (target.wear === 0 && !target.permanent) return fail('NO_NEED', 'This part does not need care.');
        if (!canSpendMoney(purse, care.surgery.priceMilli)) return fail('NOT_ENOUGH_MONEY', 'Not enough Money.');
        condition.parts[key] = treatPart(target, target.wear, true);
        condition.surgeryWeek = week;
        npc.life.stress = Math.min(100, npc.life.stress + care.surgery.stress);
        purse.moneyMilli -= care.surgery.priceMilli;
      } else {
        const index = items.consumables.findIndex(item => item.id === raw.itemId), defId = items.consumables[index]?.defId;
        if (own(care.ointment, defId)) {
          if (!key || !target) return fail('INVALID_COMMAND', 'Choose a body part.');
          if (target.careWeek === week) return fail('CARE_USED', 'This part was already treated this week.');
          const treated = treatPart(target, care.ointment[defId], care.clearsPermanent.some(id => id === defId));
          // Nothing would change on a fresh part, or with a weak ointment on a permanent part at its floor.
          if (treated.wear === target.wear && treated.permanent === target.permanent) return fail('NO_NEED', 'This ointment would not help here.');
          condition.parts[key] = { ...treated, careWeek: week };
        } else if (own(care.perfume, defId)) {
          if (key !== null) return fail('INVALID_COMMAND', 'Perfume is not used on one body part.');
          condition.perfume = { kind: care.perfume[defId], untilWeek: trialSafe(week + care.perfumeWeeks - 1) };
        } else return fail('ITEM_UNKNOWN', 'This item is no longer available.');
        items.consumables.splice(index, 1);
      }
    }
    next.city.revision = trialSafe(next.city.revision + 1);
    if (isLiveCharacterLifeSessionState(next)) return { success: true, next };
  } catch { /* validation or overflow preserves the original session */ }
  return fail('EXECUTION_ERROR', 'The action failed validation; the original session was preserved.');
}
