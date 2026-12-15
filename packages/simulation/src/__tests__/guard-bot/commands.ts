import {
  TRIAL_BUILDINGS, SOCIETY_BUILDINGS, societyPlot, outsidePlot, buildingWorkerCap, managerSlotTileIds,
  ITEM_CATALOG, RECIPES, MANSION_CATALOG, MANSION_ROLES, LAW_IDS, RESEARCH_TOPICS, PURSE_TRIAL,
  crisisOptions, societyPopulation, type CharacterLifeSessionState,
} from '@haven/core';
import type { CharacterLifeActionType } from '../../character-life-command.js';

export const ALL_COMMAND_TYPES = [
  'BUILD', 'REPLACE', 'UPGRADE', 'NPC_ACTION', 'ANSWER_REFUSAL', 'ANSWER_SECRET',
  'SET_WORKERS', 'SET_ENABLED', 'END_WEEK', 'NEXT_WEEK', 'ENACT_LAW', 'REPEAL_LAW',
  'CHOOSE_CARD_OPTION', 'ASSIGN_NPC', 'UNASSIGN_NPC', 'MOVE_NPC_HOME', 'ANSWER_NOTICE',
  'EXTEND_WALL', 'SET_TRAINING', 'CLEAR', 'SET_RESEARCH', 'BUILD_DEEP_SHAFT',
  'BUY_ITEM', 'SELL_ITEM', 'SELL_MATERIAL', 'DESTROY_ITEM', 'EQUIP_ITEM', 'UNEQUIP_ITEM',
  'USE_CONSUMABLE', 'BUY_POTION', 'CLAIM_STORED_ITEM', 'PLACE_CRAFT_ORDER', 'CANCEL_CRAFT_ORDER',
  'BUY_NPC', 'BID_NPC', 'WITHDRAW_BID', 'SELL_NPC', 'RELEASE_NPC',
  'SET_LEVY', 'DONATE_MONEY', 'ANSWER_ROBBERY', 'BUILD_ROOM', 'UPGRADE_ROOM', 'MOVE_TO_ROOM',
  'SET_ROLE', 'BUY_FURNITURE', 'MOVE_FURNITURE', 'SELL_FURNITURE',
] as const satisfies readonly CharacterLifeActionType[];
type CommandType = typeof ALL_COMMAND_TYPES[number];
type S = CharacterLifeSessionState;
type Random = () => number;
const pick = <T>(values: readonly T[], random: Random, fallback: T): T =>
  values.length ? values[Math.floor(random() * values.length)] : fallback;
const skills = ['management', 'technical', 'medical', 'combat', 'negotiation'] as const;
const parts = ['hand', 'mouth', 'breast', 'vagina', 'ass'] as const;

function context(s: S) {
  const city = s.city, society = city.society!, items = society.items;
  const stock = city.world.settlements[city.world.activeSettlementId!].inventory;
  const available = city.tiles.filter(tile => {
    const plot = societyPlot(tile.id), outside = outsidePlot(tile.id);
    return plot?.tier !== 'estate' && (!plot || plot.ring <= society.wallRing) &&
      (!outside || (outside.ring <= society.wallRing && !society.outside[tile.id].wild));
  });
  const buildings = available.filter(tile => tile.building !== null);
  const homes = city.tiles.filter(tile => tile.building && ['mansion', 'retainers-hall'].includes(tile.building.typeId));
  const rooms = society.mansion.rooms;
  const slots = managerSlotTileIds(city).filter(id => !s.npcs.some(npc => npc.postTileId === id));
  const worn = Object.entries(items.equipped).flatMap(([characterId, equipment]) =>
    Object.keys(equipment).map(slot => ({ characterId, slot })));
  const workshops = Object.entries(items.workshops ?? {}).filter(([, row]) => row.orders.length > 0);
  return { city, society, items, stock, available, buildings, homes, rooms, slots, worn, workshops };
}
type Context = ReturnType<typeof context>;

function remainingFields(s: S, c: Context, type: CommandType, random: Random, npcId: string, roomId: string): Record<string, unknown> {
  switch (type) {
    case 'PLACE_CRAFT_ORDER': {
      const recipes = Object.keys(RECIPES).filter(id => c.buildings.some(t =>
        RECIPES[id].workshops.includes(t.building!.typeId as 'smithy' | 'hospital' | 'drug-store')));
      const recipeId = pick(recipes, random, Object.keys(RECIPES)[0]);
      const recipe = RECIPES[recipeId];
      const tile = pick(c.buildings.filter(t => recipe.workshops.includes(t.building!.typeId as 'smithy' | 'hospital' | 'drug-store')), random, c.city.tiles[0]);
      const input = recipe.inputs.find(row => ITEM_CATALOG[row.defId].category !== 'material');
      return { tileId: tile.id, recipeId, ...(input ? { itemId: c.items.inventory.find(item => item.defId === input.defId)?.id ?? 0 } : {}) };
    }
    case 'CANCEL_CRAFT_ORDER': {
      const entry = pick(c.workshops, random, c.workshops[0]);
      return { tileId: entry?.[0] ?? 'missing-workshop', index: entry ? Math.floor(random() * entry[1].orders.length) : 0 };
    }
    case 'BUY_NPC': {
      const offers = c.society.acquisition.stock.filter(row => row.status === 'open' && c.city.tiles.some(t => t.building?.typeId === row.source && t.building.enabled));
      const offer = pick(offers, random, offers[0]);
      return { source: offer?.source ?? 'guild', slot: offer?.slot ?? 0,
        homeTileId: pick(c.homes.filter(t => t.id !== 'estate-1'), random, c.homes[0])?.id ?? 'estate-2' };
    }
    case 'BID_NPC': case 'WITHDRAW_BID': {
      const lots = c.society.acquisition.lots.filter(row => row.status === 'open' && row.leader !== 'player');
      const lot = pick(lots, random, lots[0]);
      return { source: lot?.source ?? 'auction-house', ...(type === 'BID_NPC' ? {
        raise: pick([5000, 25000], random, 5000),
        homeTileId: pick(c.homes.filter(t => t.id !== 'estate-1'), random, c.homes[0])?.id ?? 'estate-2',
      } : {}) };
    }
    case 'SELL_NPC': return { npcId: pick(s.npcs.filter(n => n.household.status === 'slave'), random, s.npcs[0])?.character.id ?? npcId };
    case 'RELEASE_NPC': return { npcId };
    case 'SET_LEVY': return { percent: Math.floor(random() * (PURSE_TRIAL.levyMaxPercent + 1)) };
    case 'DONATE_MONEY': {
      const available = s.player.purse.moneyMilli - (s.player.purse.robbery?.excessMilli ?? 0);
      return { amountMilli: Math.max(1, Math.floor(random() * Math.floor(available / 1000)) + 1) * 1000 };
    }
    case 'ANSWER_ROBBERY': return { option: pick(['pay', 'chase', 'let-go'], random, 'let-go') };
    case 'BUILD_ROOM': {
      const level = c.city.tiles.find(t => t.id === 'estate-1')!.building!.level;
      const types = Object.keys(MANSION_CATALOG.roomTypes).filter(id => MANSION_CATALOG.roomTypes[id].unlockLevel <= level &&
        c.rooms.filter(room => room.typeId === id).length < MANSION_CATALOG.roomTypes[id].maxCount[level - 1]);
      return { typeId: pick(types, random, 'bedroom') };
    }
    case 'UPGRADE_ROOM': return { roomId: pick(c.rooms.filter(room => room.level < 3), random, c.rooms[0])?.id ?? roomId };
    case 'MOVE_TO_ROOM': return { npcId: pick(s.npcs.filter(n => n.household.home === 'estate-1'), random, s.npcs[0])?.character.id ?? npcId, roomId };
    case 'SET_ROLE': return { npcId: pick(s.npcs.filter(n => n.household.home === 'estate-1'), random, s.npcs[0])?.character.id ?? npcId,
      role: random() < 0.2 ? null : pick(MANSION_ROLES, random, 'maid') };
    case 'BUY_FURNITURE': return { roomId, furnitureId: pick(Object.keys(MANSION_CATALOG.furniture), random, 'missing-furniture') };
    case 'MOVE_FURNITURE': case 'SELL_FURNITURE': {
      const room = pick(c.rooms.filter(row => row.furniture.length > 0), random, c.rooms[0]);
      const furnitureId = pick(room?.furniture ?? [], random, 'missing-furniture');
      return type === 'MOVE_FURNITURE'
        ? { fromRoomId: room?.id ?? roomId, furnitureId, toRoomId: pick(c.rooms.filter(row => row.id !== room?.id), random, c.rooms[0])?.id ?? roomId }
        : { roomId: room?.id ?? roomId, furnitureId };
    }
    default: throw Error('Missing guard command shape: ' + type);
  }
}

function fields(s: S, c: Context, type: CommandType, random: Random): Record<string, unknown> {
  const anyNpc = pick(s.npcs, random, s.npcs[0]);
  const npcId = anyNpc?.character.id ?? 'missing-npc';
  const room = pick(c.rooms, random, c.rooms[0]);
  const roomId = room?.id ?? 'missing-room';
  const held = [...c.items.inventory, ...c.items.consumables];
  const itemId = pick(held, random, held[0])?.id ?? 0;
  const posted = pick(s.npcs.filter(n => n.household.home !== 'estate-1'), random, anyNpc);
  const home = pick(c.homes.filter(t => t.id !== 'estate-1'), random, c.homes[0]);
  switch (type) {
    case 'BUILD': case 'REPLACE': {
      const options = c.available.filter(tile => type === 'BUILD' ? !tile.building : tile.building &&
        !s.npcs.some(n => n.household.home === tile.id) && !c.items.workshops?.[tile.id]);
      const tile = pick(options, random, c.available[0] ?? c.city.tiles[0]);
      const plot = societyPlot(tile.id);
      const types = Object.keys(TRIAL_BUILDINGS).filter(id => {
        const definition = TRIAL_BUILDINGS[id], info = SOCIETY_BUILDINGS[id];
        return id !== 'market' && definition.terrain.includes(tile.terrain) && !info?.reserved &&
          (plot ? !!info && (info.tier === plot.tier || info.alsoTier === plot.tier) : !info) &&
          (!['guild', 'auction-house', 'slave-market'].includes(id) || !c.city.tiles.some(t => t.id !== tile.id && t.building?.typeId === id));
      });
      return { tileId: tile.id, typeId: pick(types, random, 'farm') };
    }
    case 'UPGRADE': {
      const options = c.city.tiles.filter(t => t.building && t.building.level < TRIAL_BUILDINGS[t.building.typeId].maxLevel);
      return { tileId: pick(options, random, c.buildings[0] ?? c.city.tiles[0]).id };
    }
    case 'SET_WORKERS': {
      const tile = pick(c.buildings.filter(t => t.building!.enabled), random, c.buildings[0] ?? c.city.tiles[0]);
      const cap = tile.building ? buildingWorkerCap(tile.building.typeId, tile.building.level) : 0;
      return { tileId: tile.id, workers: Math.floor(random() * (cap + 1)) };
    }
    case 'SET_ENABLED': return { tileId: pick(c.buildings, random, c.city.tiles[0]).id, enabled: random() < 0.75 };
    case 'END_WEEK': return { expectedWeek: c.city.world.week };
    case 'NEXT_WEEK': case 'EXTEND_WALL': return {};
    case 'CHOOSE_CARD_OPTION': {
      const card = c.society.pendingCard;
      const options = card ? crisisOptions(card.kind, { population: societyPopulation(c.society), goldMilli: c.stock.gold,
        security: c.society.order.security, promisePending: c.society.crisis.promise !== null }).filter(option => option.available) : [];
      return { cardId: card?.id ?? 'missing-card', option: pick(options.map(row => row.option), random, 'refuse') };
    }
    case 'ENACT_LAW': return { lawId: pick(LAW_IDS.filter(id => !c.society.laws.active.includes(id)), random, LAW_IDS[0]), lobby: {} };
    case 'REPEAL_LAW': return { lawId: pick(c.society.laws.active, random, LAW_IDS[0]) };
    case 'ASSIGN_NPC': return { npcId: posted?.character.id ?? npcId, tileId: pick(c.slots, random, 'field-1') };
    case 'UNASSIGN_NPC': return { npcId };
    case 'MOVE_NPC_HOME': {
      const target = home?.id ?? 'estate-2';
      return { npcId, homeTileId: target, ...(target === 'estate-1' ? { roomId } : {}) };
    }
    case 'NPC_ACTION': {
      const actions = ['talk', 'praise', 'discipline', 'intimacy',
        ...(c.items.storage.length ? ['gift'] : []),
        ...(anyNpc?.postTileId !== null && anyNpc ? ['orderRest'] : []),
        ...(c.buildings.some(t => t.building?.typeId === 'tavern' && t.building.enabled) ? ['date'] : [])];
      const action = pick(actions, random, 'talk');
      return { npcId, action, ...(action === 'gift' ? { itemId: pick(c.items.storage, random, c.items.storage[0])?.item.id ?? 0 } : {}),
        ...(action === 'intimacy' ? { part: pick(parts, random, 'hand') } : {}) };
    }
    case 'ANSWER_REFUSAL': return { choice: random() < 0.8 ? 'accept' : 'force' };
    case 'ANSWER_SECRET': {
      const target = pick(s.npcs.filter(n => n.secret?.revealed && n.secret.answer === null), random, anyNpc);
      return { npcId: target?.character.id ?? npcId, answer: pick(['accept', 'punish', 'use'], random, 'accept') };
    }
    case 'ANSWER_NOTICE': {
      const target = pick(s.npcs.filter(n => n.household.notice !== null), random, anyNpc);
      const notice = target?.household.notice;
      const choice = notice === 'renewal' ? pick(['renew', 'release'], random, 'renew') : pick(['accept', 'decline'], random, 'accept');
      return { npcId: target?.character.id ?? npcId, choice,
        ...(notice === 'request' && choice === 'accept' ? { part: pick(parts, random, 'hand') } : {}) };
    }
    case 'SET_TRAINING': return random() < 0.5
      ? { target: pick(['makers', 'luminaries', 'merchants', null], random, null) }
      : { npcId: random() < 0.5 ? 'player' : npcId, skill: random() < 0.5 ? null : pick(skills, random, 'management') };
    case 'CLEAR': {
      const plots = Object.entries(c.society.outside).filter(([id, row]) => row.wild && outsidePlot(id)!.ring <= c.society.wallRing);
      return { tileId: pick(plots.map(([id]) => id), random, 'field-3'), workers: Math.floor(random() * 3) };
    }
    case 'SET_RESEARCH': return { topic: random() < 0.25 ? null : pick(RESEARCH_TOPICS.filter(id => !c.society.research.completed.includes(id)), random, RESEARCH_TOPICS[0]) };
    case 'BUILD_DEEP_SHAFT': return { tileId: pick(c.buildings.filter(t => ['mine', 'quarry'].includes(t.building!.typeId)), random, c.city.tiles[0]).id };
    case 'BUY_ITEM': return { offerIndex: c.items.market.length ? Math.floor(random() * c.items.market.length) : 0 };
    case 'SELL_ITEM': case 'DESTROY_ITEM': return { itemId };
    case 'SELL_MATERIAL': {
      const materialId = pick(Object.keys(c.items.materials), random, 'missing-material');
      return { materialId, count: Math.max(1, Math.floor(random() * (c.items.materials[materialId] ?? 1)) + 1) };
    }
    case 'EQUIP_ITEM': {
      const item = pick(c.items.inventory, random, c.items.inventory[0]);
      return { itemId: item?.id ?? 0, characterId: item && ITEM_CATALOG[item.defId].kind === 'npc' ? npcId : 'player' };
    }
    case 'UNEQUIP_ITEM': return pick(c.worn, random, { characterId: 'player', slot: 'weapon' });
    case 'USE_CONSUMABLE': return { itemId: pick(c.items.consumables, random, c.items.consumables[0])?.id ?? 0 };
    case 'BUY_POTION': return { tileId: pick(c.buildings.filter(t => ['hospital', 'drug-store'].includes(t.building!.typeId)), random, c.city.tiles[0]).id, potion: pick([1, 2, 3], random, 1) };
    case 'CLAIM_STORED_ITEM': return { itemId: pick(c.items.storage, random, c.items.storage[0])?.item.id ?? 0 };
    default: return remainingFields(s, c, type, random, npcId, roomId);
  }
}

function ready(s: S, c: Context, type: CommandType): boolean {
  if (s.city.phase === 'report') return type === 'NEXT_WEEK' || (type === 'CHOOSE_CARD_OPTION' && c.society.pendingCard !== null);
  const npc = s.npcs.length > 0, money = s.player.purse.moneyMilli;
  switch (type) {
    case 'NEXT_WEEK': return false;
    case 'BUILD': return c.available.some(tile => tile.building === null);
    case 'REPLACE': case 'UPGRADE': case 'SET_WORKERS': case 'SET_ENABLED': return c.buildings.length > 0;
    case 'END_WEEK': return !c.society.pendingCard && !s.player.purse.robbery;
    case 'CHOOSE_CARD_OPTION': return c.society.pendingCard !== null;
    case 'ANSWER_ROBBERY': return s.player.purse.robbery !== null && !c.society.pendingCard;
    case 'ANSWER_REFUSAL': return s.player.actions.pending !== null;
    case 'ANSWER_SECRET': return s.npcs.some(n => n.secret?.revealed && n.secret.answer === null);
    case 'ANSWER_NOTICE': return s.npcs.some(n => n.household.notice !== null);
    case 'ASSIGN_NPC': return c.slots.length > 0 && s.npcs.some(n => n.household.home !== 'estate-1' && n.postTileId === null);
    case 'NPC_ACTION': case 'UNASSIGN_NPC': case 'MOVE_NPC_HOME': case 'RELEASE_NPC': return npc;
    case 'SELL_NPC': return s.npcs.some(n => n.household.status === 'slave') && c.buildings.some(t => t.building?.typeId === 'slave-market' && t.building.enabled);
    case 'BUY_NPC': return c.society.acquisition.stock.some(row => row.status === 'open') && c.homes.length > 0 && c.stock.gold > 0;
    case 'BID_NPC': case 'WITHDRAW_BID': return c.society.acquisition.lots.some(row => row.status === 'open' && row.leader !== 'player');
    case 'BUY_ITEM': return c.items.market.some(offer => offer.priceMilli <= money);
    case 'SELL_ITEM': case 'DESTROY_ITEM': case 'EQUIP_ITEM': return c.items.inventory.length > 0;
    case 'SELL_MATERIAL': return Object.keys(c.items.materials).length > 0;
    case 'UNEQUIP_ITEM': return c.worn.length > 0;
    case 'USE_CONSUMABLE': return c.items.consumables.length > 0;
    case 'CLAIM_STORED_ITEM': return c.items.storage.length > 0;
    case 'CANCEL_CRAFT_ORDER': return c.workshops.length > 0;
    case 'BUY_POTION': return money >= 3000 && c.buildings.some(t => ['hospital', 'drug-store'].includes(t.building!.typeId));
    case 'PLACE_CRAFT_ORDER': return c.buildings.some(t => ['smithy', 'hospital', 'drug-store'].includes(t.building!.typeId));
    case 'DONATE_MONEY': return money - (s.player.purse.robbery?.excessMilli ?? 0) >= 1000;
    case 'MOVE_TO_ROOM': case 'SET_ROLE': return s.npcs.some(n => n.household.home === 'estate-1');
    case 'UPGRADE_ROOM': return c.rooms.some(room => room.level < 3);
    case 'BUY_FURNITURE': return money > 0 && c.rooms.length > 0;
    case 'MOVE_FURNITURE': case 'SELL_FURNITURE': return c.rooms.some(room => room.furniture.length > 0);
    case 'CLEAR': return Object.entries(c.society.outside).some(([id, row]) => row.wild && outsidePlot(id)!.ring <= c.society.wallRing);
    case 'BUILD_DEEP_SHAFT': return c.society.research.completed.includes('deep-mining');
    case 'ENACT_LAW': return c.buildings.some(t => t.building?.typeId === 'town-hall' && t.building.enabled && t.building.workers > 0);
    case 'REPEAL_LAW': return c.society.laws.active.length > 0;
    case 'EXTEND_WALL': return c.society.wallRing < 4 && c.buildings.some(t => t.building?.typeId === 'builders-yard');
    default: return true;
  }
}

function plausible(s: S, random: Random): Record<string, unknown> {
  const c = context(s), weights = ALL_COMMAND_TYPES.map(type => ready(s, c, type) ? 3 : 1);
  let ticket = random() * weights.reduce((sum, weight) => sum + weight, 0), index = 0;
  while (index < weights.length - 1 && ticket >= weights[index]) { ticket -= weights[index]; index++; }
  const type = ALL_COMMAND_TYPES[index];
  return { type, expectedRevision: s.city.revision, ...fields(s, c, type, random) };
}

// Fifteen equally likely malformed classes; every returned value survives JSON unchanged.
export function drawMalformed(s: S, random: Random): unknown {
  const command = plausible(s, random), kind = Math.floor(random() * 15);
  const numberKey = Object.keys(command).find(key => key !== 'expectedRevision' && typeof command[key] === 'number') ?? 'expectedRevision';
  switch (kind) {
    case 0: return { ...command, expectedRevision: s.city.revision - 1 };
    case 1: return { ...command, expectedRevision: s.city.revision + 1 };
    case 2: return { type: 'BUILD', expectedRevision: s.city.revision, tileId: 'missing-tile', typeId: 'farm' };
    case 3: return { type: 'BUILD', expectedRevision: s.city.revision, tileId: s.npcs[0]?.character.id ?? 'player', typeId: 'farm' };
    case 4: return { ...command, [numberKey]: -1 };
    case 5: return { ...command, [numberKey]: 0.5 };
    case 6: return { ...command, [numberKey]: 1e9 };
    case 7: return { ...command, [numberKey]: null };
    case 8: return { ...command, [numberKey]: '1' };
    case 9: {
      const copy = { ...command };
      delete copy[pick(Object.keys(copy), random, 'type')];
      return copy;
    }
    case 10: return { ...command, extra: true };
    case 11: return { ...command, type: 'GUARD_BOT_UNKNOWN' };
    case 12: return null;
    case 13: return [];
    default: return JSON.parse(JSON.stringify(command).slice(0, -1) + ',"__proto__":{"guard":true}}') as unknown;
  }
}

export function drawCommand(s: S, random: Random): unknown {
  return random() < 0.8 ? plausible(s, random) : drawMalformed(s, random);
}
