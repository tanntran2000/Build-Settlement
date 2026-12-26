import {
  addRecent, addSexExp, canForce, canSpendMoney, hasWeeklyKeys, isLiveCharacterLifeSessionState, isWearable, ITEM_CATALOG, ITEM_TRIAL, NPC_BONDS, NPC_CONDITION,
  type CharacterLifeSessionState, type ItemsState, type PotionKind, type Skills, type WorldNpc,
  SCENE_OPEN, sceneOpen,
} from '@haven/core';
import type { CharacterLifeCommandResult } from './character-life-command.js';
import { countable, openShops, plainFields } from './npc-care-command.js';
import { trialSafe } from './tile-trial-week.js';

export const GIFT_COMMAND_TYPES = ['BUY_DRUG', 'BUY_SHELF', 'GIVE_ITEM'] as const;
export type GiftCommandType = typeof GIFT_COMMAND_TYPES[number];
type Refusal = { code: string; message: string };
const FIELDS = { BUY_DRUG: ['tileId', 'defId'], BUY_SHELF: ['tileId', 'offerIndex'], GIVE_ITEM: ['itemId', 'npcId'] } as const;
const POTIONS: Readonly<Record<string, PotionKind>> = { 'lust-potion': 'lust', 'love-potion': 'love', 'berserker-potion': 'berserker', 'mindbreak-potion': 'mindbreak' };
const refuse = (code: string, message: string): Refusal => ({ code, message });
const FAILED = refuse('EXECUTION_ERROR', 'The action failed validation; the original session was preserved.');
const own = <T extends object>(values: T, key: unknown): key is keyof T => typeof key === 'string' && Object.hasOwn(values, key);
const clamp = (value: number) => Math.min(100, Math.max(0, Math.trunc(value)));

function hasRoom(items: ItemsState, defId: string): boolean {
  const { category } = ITEM_CATALOG[defId];
  return category === 'material' ? (items.materials[defId] ?? 0) < ITEM_TRIAL.stackCap
    : category === 'consumable' ? items.consumables.length < ITEM_TRIAL.consumableCap : items.inventory.length < ITEM_TRIAL.inventoryCap;
}
function buyRefusal(state: CharacterLifeSessionState, raw: Record<string, unknown>): Refusal | null {
  const { items, stocksMilli: { herbs } } = state.city.society!, { always, hospital, lipsticks } = NPC_CONDITION.drugStore;
  const shop = openShops(state).find(row => row.id === raw.tileId && herbs >= row.herbsMilli && (raw.type === 'BUY_DRUG' || row.typeId === 'drug-store'));
  const offer = raw.type === 'BUY_SHELF' ? Number.isSafeInteger(raw.offerIndex) ? items.drugShelf[raw.offerIndex as number] : undefined
    : [...always, ...lipsticks].includes(raw.defId as string) ? { defId: raw.defId as string, priceMilli: ITEM_CATALOG[raw.defId as string].basePriceMilli } : undefined;
  if (!offer) return refuse('ITEM_UNKNOWN', 'This item is no longer available.');
  if (!shop) return refuse('NO_SHOP', 'This shop is not operating.');
  if (shop.typeId === 'hospital' && !hospital.includes(offer.defId)) return refuse('ITEM_UNKNOWN', 'The Hospital does not sell this.');
  if (!canSpendMoney(state.player.purse, offer.priceMilli)) return refuse('NOT_ENOUGH_MONEY', 'Not enough Money.');
  if (!hasRoom(items, offer.defId)) return refuse('INVENTORY_FULL', 'There is no room in the inventory.');
  return ITEM_CATALOG[offer.defId].category === 'material' ? null : countable(items.nextItemId + 1);
}
function giveRefusal(state: CharacterLifeSessionState, raw: Record<string, unknown>): Refusal | null {
  const { week } = state.city.world, { condition, character } = state.npcs.find(row => row.character.id === raw.npcId) ?? {};
  if (!condition || !character) return refuse('UNKNOWN_NPC', 'Select a known NPC.');
  if (state.player.actions.pending?.npcId === raw.npcId) return refuse('REFUSAL_OPEN', 'Answer the pending refusal first.');
  if (sceneOpen(state, character.id)) return SCENE_OPEN;
  const defId = state.city.society!.items.consumables.find(item => item.id === raw.itemId)?.defId;
  const potion = own(POTIONS, defId) ? POTIONS[defId] : null, book = own(NPC_CONDITION.books, defId);
  if (!potion && !book) return refuse('ITEM_UNKNOWN', 'This item is no longer available.');
  if ((defId === 'magic-book') !== Object.hasOwn(raw, 'skill') || defId === 'magic-book' && !own(character.skills, raw.skill))
    return refuse('INVALID_COMMAND', 'Choose a skill only for the Magic Book.');
  if (book) {
    if (condition.bookWeek === week) return refuse('BOOK_USED', 'She already read a book this week.');
    return defId === 'magic-book' && character.skills[raw.skill as keyof Skills] >= 100 ? refuse('NO_NEED', 'She cannot learn more of this skill.') : null;
  }
  if (potion === 'berserker' && condition.berserkUntil !== null) return refuse('STILL_ACTIVE', 'The last Berserker Potion still works.');
  if (condition.doses[potion!] === week) return refuse('DOSE_USED', 'She already drank this potion this week.');
  if (potion === 'mindbreak' && !canForce(state.npcs.find(row => row.character.id === raw.npcId)!)) return refuse('LIFELONG', 'She serves you by choice. She will not drink this.');
  return potion === 'berserker' ? countable(week + (NPC_CONDITION.potions['berserker-potion'].weeks - 1)) : null;
}
// The refusal of a command, or null. It never copies the game, so a screen can ask for every button.
export function giftAvailability(state: CharacterLifeSessionState, command: unknown): Refusal | null {
  const raw = plainFields(command);
  try {
    if (state.city.society!.crisis.stage === 'fallen') return refuse('CITY_FALLEN', 'The city has fallen. Start a New Game.');
    const type = raw?.type;
    if (!own(FIELDS, type) || !hasWeeklyKeys(raw, ['type', 'expectedRevision', ...FIELDS[type], ...(type === 'GIVE_ITEM' && Object.hasOwn(raw!, 'skill') ? ['skill'] : [])]))
      return refuse('INVALID_COMMAND', 'Choose the item and the shop or the person.');
    if (raw.expectedRevision !== state.city.revision) return refuse('STALE_COMMAND', 'The plan changed. Refresh the action before retrying.');
    if (state.city.phase !== 'planning') return refuse('FORBIDDEN', 'Read the report, then choose Plan next week.');
    return (type === 'GIVE_ITEM' ? giveRefusal(state, raw) : buyRefusal(state, raw)) ?? countable(state.city.revision + 1);
  } catch { return FAILED; }
}

function drink(npc: WorldNpc, kind: PotionKind, week: number): void {
  const rules = NPC_CONDITION.potions, { life, condition } = npc, relationship = npc.character.relationshipToPlayer;
  condition.doses[kind] = week;
  if (kind === 'lust') {
    life.arousal = clamp(life.arousal + rules['lust-potion'].arousal);
    life.lust = clamp(life.lust + rules['lust-potion'].lust);
  } else if (kind === 'love') {
    // Only what the dose really adds goes away again at End Week.
    condition.loveGain = Math.min(rules['love-potion'].affection, Math.floor(100 - relationship.affection));
    relationship.affection += condition.loveGain;
  } else if (kind === 'berserker') condition.berserkUntil = trialSafe(week + (rules['berserker-potion'].weeks - 1));
  else {
    const effect = rules['mindbreak-potion'];
    npc.household.obedience = clamp(npc.household.obedience + effect.obedience);
    life.mind = clamp(life.mind + effect.mind);
    relationship.trust = clamp(relationship.trust + effect.trust);
    relationship.resentment = clamp(relationship.resentment + effect.resentment);
    life.stress = clamp(life.stress + effect.stress);
  }
}
function read(npc: WorldNpc, defId: string, skill: keyof Skills, week: number): void {
  const rules = NPC_CONDITION.books, { life, character } = npc;
  npc.condition.bookWeek = week;
  if (defId === 'magic-book') character.skills[skill] = Math.min(100, character.skills[skill] + rules['magic-book'].skill);
  else {
    if (life.mind < NPC_BONDS.arcs.road.lightMax) life.stress = clamp(life.stress + rules.lightStress);
    if (defId === 'lust-book') life.lust = clamp(life.lust + rules['lust-book'].lust);
    else life.mind = clamp(life.mind + rules['perverse-book'].mind);
    const { part, sexExp } = rules[defId as 'lust-book' | 'perverse-book'];
    addSexExp(life, part, sexExp);
  }
  addRecent(life, week, `Read the ${ITEM_CATALOG[defId].name}`);
}

export function executeGiftCommand(state: CharacterLifeSessionState, input: unknown): CharacterLifeCommandResult {
  const raw = plainFields(input);
  const refusal = giftAvailability(state, raw);
  if (refusal) return { success: false, error: refusal };
  try {
    const command = raw as unknown as { type: GiftCommandType; defId: string; offerIndex: number; itemId: number; npcId: string; skill: keyof Skills };
    const next = structuredClone(state), { items } = next.city.society!, { week } = next.city.world;
    next.npcs = next.npcs.map(npc => structuredClone(npc));
    if (command.type === 'GIVE_ITEM') {
      const index = items.consumables.findIndex(item => item.id === command.itemId), { defId } = items.consumables[index];
      const npc = next.npcs.find(row => row.character.id === command.npcId)!;
      if (own(POTIONS, defId)) drink(npc, POTIONS[defId], week);
      else read(npc, defId, command.skill, week);
      items.consumables.splice(index, 1);
    } else {
      const shelf = command.type === 'BUY_SHELF', defId = shelf ? items.drugShelf[command.offerIndex].defId : command.defId, definition = ITEM_CATALOG[defId];
      next.player.purse.moneyMilli -= shelf ? items.drugShelf[command.offerIndex].priceMilli : definition.basePriceMilli;
      if (shelf) items.drugShelf.splice(command.offerIndex, 1);
      if (definition.category === 'material') items.materials[defId] = (items.materials[defId] ?? 0) + 1;
      else {
        (isWearable(definition) ? items.inventory : items.consumables).push({ id: items.nextItemId, defId });
        items.nextItemId = trialSafe(items.nextItemId + 1);
      }
    }
    next.city.revision = trialSafe(next.city.revision + 1);
    if (isLiveCharacterLifeSessionState(next)) return { success: true, next };
  } catch { /* validation or overflow preserves the original session */ }
  return { success: false, error: FAILED };
}
