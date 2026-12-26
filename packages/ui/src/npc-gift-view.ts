import {
  isCondom, lipstickColour, ITEM_CATALOG, NPC_CONDITION, REQUIRED_SKILLS, type CharacterLifeSessionState, type ItemInstance, type Skill,
} from '@haven/core';
import { giftAvailability } from '@haven/simulation';
import { applyLipstickAvailability } from '../../simulation/src/npc-lipstick-command.js';
import { formatMilli } from './milli-format.js';
import { itemTitle, npcItemLine } from './items-view.js';

const consumables = (session: CharacterLifeSessionState) => session.city.society!.items.consumables;
const groups = (items: readonly ItemInstance[]) => [...new Set(items.map(item => item.defId))].map(defId => items.filter(item => item.defId === defId));

export interface GiveChoice { type: 'GIVE_ITEM' | 'APPLY_LIPSTICK'; defId: string; name: string; count: number; itemId: number; line: string; reason: string | null; skills: { id: Skill; label: string; reason: string | null }[] }
// A skill prompt must not hide a refusal that applies to every skill.
export function giveReason(choice: GiveChoice, skill: Skill | ''): string | null {
  if (!choice.skills.length) return choice.reason;
  const selected = choice.skills.find(row => row.id === skill);
  if (selected) return selected.reason;
  const common = choice.skills[0].reason;
  return common && choice.skills.every(row => row.reason === common) ? common : 'Choose a skill first.';
}
// Every potion and book in the inventory. The game itself answers whether this NPC takes it now.
export function giveChoices(session: CharacterLifeSessionState, npcId: string): GiveChoice[] {
  const given = consumables(session).filter(({ defId }) => lipstickColour(defId) !== null || Object.hasOwn(NPC_CONDITION.potions, defId) || defId !== 'lightStress' && Object.hasOwn(NPC_CONDITION.books, defId));
  return groups(given).map(([{ id: itemId, defId }, ...more]) => {
    const type = lipstickColour(defId) ? 'APPLY_LIPSTICK' : 'GIVE_ITEM';
    const ask = (fields: { skill?: Skill } = {}) => (type === 'APPLY_LIPSTICK' ? applyLipstickAvailability : giftAvailability)(session, { type, expectedRevision: session.city.revision, itemId, npcId, ...fields })?.message ?? null;
    const skills = defId === 'magic-book' ? REQUIRED_SKILLS.map(id => ({ id, label: itemTitle(id), reason: ask({ skill: id }) })) : [];
    return { type, defId, name: ITEM_CATALOG[defId].name, count: more.length + 1, itemId, line: npcItemLine(defId)! + (type === 'APPLY_LIPSTICK' ? ' · ' + formatMilli(ITEM_CATALOG[defId].basePriceMilli) + ' Money' : ''), reason: skills.length ? null : ask(), skills };
  });
}

export interface ShopGood { key: string; defId: string; priceMilli: number; line: string | null; reason: string | null; type: 'BUY_DRUG' | 'BUY_SHELF'; fields: Record<string, unknown> }
export interface DrugShelfRows { worldSeed: number; week: number; tileId: string; rows: { key: string; defId: string; priceMilli: number; sold: boolean }[] }
// Keep sold rows only while they belong to this world and still describe this week's actual shelf.
export function drugShelfRows(session: CharacterLifeSessionState, tileId: string, previous: DrugShelfRows | null = null, boughtKey?: string): DrugShelfRows {
  const { week, worldMetadata: { worldSeed } } = session.city.world, offers = session.city.society!.items.drugShelf;
  if (previous?.worldSeed === worldSeed && previous.week === week && previous.tileId === tileId) {
    const rows = previous.rows.map(row => row.key === boughtKey ? { ...row, sold: true } : row), unsold = rows.filter(row => !row.sold);
    if (unsold.length === offers.length && unsold.every((row, index) => row.defId === offers[index].defId && row.priceMilli === offers[index].priceMilli))
      return { worldSeed, week, tileId, rows };
  }
  return { worldSeed, week, tileId, rows: offers.map((offer, index) => ({ ...offer, key: `shelf-${index}`, sold: false })) };
}
// The fixed goods of a Drug Store or a Hospital, and the weekly shelf of a Drug Store.
export function drugGoods(session: CharacterLifeSessionState, tileId: string, previous: DrugShelfRows | null = null): { goods: ShopGood[]; lipsticks: ShopGood[]; shelf: ShopGood[] | null } {
  const typeId = session.city.tiles.find(tile => tile.id === tileId)?.building?.typeId, { always, hospital } = NPC_CONDITION.drugStore;
  const good = (type: ShopGood['type'], defId: string, priceMilli: number, fields: Record<string, unknown>, key: string): ShopGood => ({
    key, defId, priceMilli, line: npcItemLine(defId), type, fields,
    reason: giftAvailability(session, { type, expectedRevision: session.city.revision, ...fields })?.message ?? null,
  });
  let offerIndex = 0;
  return {
    goods: (typeId === 'drug-store' ? always : typeId === 'hospital' ? hospital : []).map(defId => good('BUY_DRUG', defId, ITEM_CATALOG[defId].basePriceMilli, { tileId, defId }, defId)),
    lipsticks: typeId === 'drug-store' ? NPC_CONDITION.drugStore.lipsticks.map(defId => good('BUY_DRUG', defId, ITEM_CATALOG[defId].basePriceMilli, { tileId, defId }, defId)) : [],
    shelf: typeId === 'drug-store' ? drugShelfRows(session, tileId, previous).rows.map(row => {
      const projected = good('BUY_SHELF', row.defId, row.priceMilli, { tileId, offerIndex: row.sold ? -1 : offerIndex++ }, row.key);
      return row.sold ? { ...projected, reason: 'Sold' } : projected;
    }) : null,
  };
}

// "No condom" comes first, so nothing is used unless the Player chooses it.
export function condomChoices(session: CharacterLifeSessionState): { value: string; label: string }[] {
  const owned = groups(consumables(session).filter(item => isCondom(item.defId)));
  return [{ value: '', label: 'No condom' }, ...owned.map(row => ({ value: String(row[0].id), label: `${ITEM_CATALOG[row[0].defId].name} (${row.length})` }))];
}

export interface GiftGroup { label: string; items: { id: string; label: string }[] }
export function giftGroups(session: CharacterLifeSessionState): GiftGroup[] {
  const { inventory, storage } = session.city.society!.items;
  const row = ({ id, defId }: ItemInstance, more = '') => ({ id: String(id), label: `${ITEM_CATALOG[defId].name} · ${itemTitle(ITEM_CATALOG[defId].rarity)}${more}` });
  return [{ label: 'Inventory', items: [...inventory, ...consumables(session)].map(item => row(item)) },
    { label: 'Storage', items: storage.map(({ item, expiresWeek }) => row(item, ` · Expires week ${expiresWeek}`)) }].filter(group => group.items.length > 0);
}
// The item that would expire is offered first.
export function firstGift(session: CharacterLifeSessionState): string {
  const { inventory, storage } = session.city.society!.items;
  return String((storage[0]?.item ?? inventory[0] ?? consumables(session)[0])?.id ?? '');
}
