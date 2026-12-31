import {
  NPC_CAMP, campDangerous, callEligible, campLeaderContractBusy, isWornOut, barracksCounts, freePostPlaces, sceneOpen, TRIAL_BUILDINGS, SOCIETY_BUILDINGS, societyPlot, outsidePlot, buildingWorkerCap, managerSlotTileIds,
  ITEM_CATALOG, RECIPES, MANSION_CATALOG, MANSION_ROLES, LAW_IDS, RESEARCH_TOPICS, PURSE_TRIAL,
  crisisOptions, societyPopulation, societyStaff, npcBeds, RETAINERS_HALL_TRIAL, OUTSIDE_TRIAL, RING4_TRIAL,
  actionPointsLeft, npcLevel, previewLawVote, canMoveToMansionRoom, mansionRoleRefusal, canSpendMoney, CRAFT_TRIAL, NPC_CONDITION,
  type CharacterLifeSessionState, type MansionRole,
} from '@haven/core';
import type { CharacterLifeActionType } from '../../character-life-command.js';
import { goOutAvailability, visitAvailability, husbandAvailability, persuadeAvailability } from '../../npc-wander-command.js';

export const CAMP_BOT_COMMAND_TYPES=['CAMP_GUARD','CAMP_ANSWER','KEEP_INSIDE','ADMIT_NPC','ANSWER_CALL','ANSWER_LEADER'] as const;
export const ALL_COMMAND_TYPES = [
  'BUILD', 'REPLACE', 'UPGRADE', 'NPC_ACTION', 'ANSWER_REFUSAL', 'ANSWER_SECRET', 'SET_BASIC', 'APPLY_LIPSTICK', 'BATHE', 'ANSWER_SCENE',
  'GO_OUT', 'ANSWER_MEETING', 'VISIT', 'ANSWER_HUSBAND', 'PERSUADE',
  'NTR_CHOOSE', 'NTR_CONFRONT', 'NTR_BOUNDARY', 'NTR_LET_GO',
  'SET_WORKERS', 'SET_ENABLED', 'END_WEEK', 'NEXT_WEEK', 'ENACT_LAW', 'REPEAL_LAW',
  'CHOOSE_CARD_OPTION', 'ASSIGN_NPC', 'UNASSIGN_NPC', 'SET_POST_LEAD', 'MOVE_NPC_HOME', 'ANSWER_NOTICE',
  'EXTEND_WALL', 'SET_TRAINING', 'CLEAR', 'SET_RESEARCH', 'BUILD_DEEP_SHAFT',
  'BUY_ITEM', 'SELL_ITEM', 'SELL_MATERIAL', 'DESTROY_ITEM', 'EQUIP_ITEM', 'UNEQUIP_ITEM',
  'USE_CONSUMABLE', 'BUY_POTION', 'BUY_CARE', 'APPLY_CARE', 'SURGERY', 'BUY_DRUG', 'BUY_SHELF', 'GIVE_ITEM', 'CLAIM_STORED_ITEM', 'PLACE_CRAFT_ORDER', 'CANCEL_CRAFT_ORDER',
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
const careItems = ['ointment-1', 'ointment-2', 'ointment-3', 'fresh-perfume', 'rose-perfume'];
const gifts = [...Object.keys(NPC_CONDITION.potions), 'lust-book', 'perverse-book', 'magic-book'];

function context(s: S,preparedPosts=false) {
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
  const slots = managerSlotTileIds(city).filter(id => freePostPlaces(s, id) > 0);
  const worn = Object.entries(items.equipped).flatMap(([characterId, equipment]) =>
    Object.keys(equipment).map(slot => ({ characterId, slot })));
  const workshops = Object.entries(items.workshops ?? {}).filter(([, row]) => row.orders.length > 0);
  return { city, society, items, stock, available, buildings, homes, rooms, slots, worn, workshops,preparedPosts };
}
type Context = ReturnType<typeof context>;
const condoms = (c: Context) => c.items.consumables.filter(row => row.defId.endsWith('condom'));
type Tile = S['city']['tiles'][number];

// Match tile-trial-apply's read-only cost and class-workforce checks; never simulate a state.
function discount(c: Context): number {
  return c.buildings.reduce((best, tile) => {
    const b = tile.building!;
    return b.typeId === 'builders-yard' && b.enabled && b.workers === buildingWorkerCap(b.typeId, b.level)
      ? Math.max(best, b.level * 10) : best;
  }, 0);
}
const discounted = (cost: number, percent: number) => Number(BigInt(cost) * BigInt(100 - percent) / 100n);
function workerRoom(c: Context, tile?: Tile): number {
  const group = tile?.building ? societyStaff(tile.building.typeId) : 'basic';
  if (!group) return 0;
  const classes = c.society.classes;
  const limit = group === 'basic' ? Math.floor(classes.free / 10) + Math.floor(Object.values(classes.bound).reduce((a, b) => a + b, 0) / 10)
    : Math.floor(classes[group].common / 10);
  const used = c.city.tiles.reduce((sum, row) => sum + (row.building && societyStaff(row.building.typeId) === group ? row.building.workers : 0), 0)
    + (group === 'basic' ? Object.values(c.society.outside).reduce((sum, row) => sum + row.clearWorkers, 0) : 0);
  return Math.max(0, limit - used + (tile?.building?.workers ?? 0));
}
function wallPlan(c: Context) {
  const ring = c.society.wallRing;
  const prerequisite = ring === 1 ? 'builders-yard' : ring === 2 ? 'town-hall' : 'counting-house';
  const cost = ring === 1 ? { gold: 30000, wood: 20000, iron: 10000 }
    : ring === 2 ? { gold: 60000, wood: 40000, iron: 20000 }
      : { gold: RING4_TRIAL.goldMilli, wood: RING4_TRIAL.woodMilli, iron: RING4_TRIAL.ironMilli };
  const stone = ring === 1 ? 0 : OUTSIDE_TRIAL.wallRing3StoneMilli * (ring === 3 ? RING4_TRIAL.stoneFactor : 1);
  const operating = c.buildings.some(({ building: b }) => b!.typeId === prerequisite && b!.enabled &&
    b!.workers === buildingWorkerCap(b!.typeId, b!.level));
  return { prerequisite, cost, ready: ring < 4 && operating && c.society.stocksMilli.stone >= stone &&
    (['gold', 'wood', 'iron'] as const).every(key => c.stock[key] >= cost[key]) };
}
function goals(c: Context): string[] {
  const wall = wallPlan(c);
  return [...new Set([
    ...(c.preparedPosts?['military-barracks']:[]),
    ...workshopFocus(c),
    ...(c.society.wallRing < 4 ? [wall.prerequisite] : []),
    ...(c.stock.wood < wall.cost.wood + OUTSIDE_TRIAL.deepShaft.woodMilli ? ['logging'] : []),
    ...(c.stock.iron < wall.cost.iron ? ['mine'] : []),
    'town-hall', 'guild',
    ...(!c.society.research.completed.includes('deep-mining') ? ['library'] : []),
    ...(c.society.stocksMilli.stone < OUTSIDE_TRIAL.deepShaft.stoneMilli ? ['quarry'] : []),
    'smithy', 'drug-store',
  ])];
}
function buildChoices(s: S, c: Context, replace: boolean) {
  return c.available.flatMap(tile => {
    if (replace ? !tile.building || s.npcs.some(n => n.household.home === tile.id) || c.items.workshops?.[tile.id] : tile.building !== null) return [];
    const plot = societyPlot(tile.id);
    return Object.keys(TRIAL_BUILDINGS).filter(typeId => {
      const definition = TRIAL_BUILDINGS[typeId], info = SOCIETY_BUILDINGS[typeId];
      if (typeId === 'market' || !definition.terrain.includes(tile.terrain) || info?.reserved ||
          (plot ? !info || (info.tier !== plot.tier && info.alsoTier !== plot.tier) : !!info)) return false;
      if (['guild', 'auction-house', 'slave-market'].includes(typeId) && c.city.tiles.some(t => t.id !== tile.id && t.building?.typeId === typeId)) return false;
      if (typeId === 'retainers-hall' && tile.building?.typeId !== typeId && c.homes.filter(t => t.building?.typeId === typeId).length >= RETAINERS_HALL_TRIAL.maxPerCity) return false;
      const percent = npcBeds(typeId, 1) ? 0 : discount(c);
      return (['gold', 'wood', 'iron'] as const).every(key => c.stock[key] >= discounted(definition.cost[key], percent));
    }).map(typeId => ({ tileId: tile.id, typeId }));
  });
}
function preferredBuild(s: S, c: Context, replace: boolean, random: Random) {
  const choices = buildChoices(s, c, replace), priorities = goals(c);
  for (const typeId of priorities) {
    if (c.buildings.some(tile => tile.building!.typeId === typeId)) continue;
    const matches = choices.filter(row => row.typeId === typeId && (!replace ||
      !['farm', 'processor', ...priorities].includes(c.city.tiles.find(tile => tile.id === row.tileId)!.building!.typeId)));
    if (matches.length) return pick(matches, random, matches[0]);
  }
  return choices.length ? pick(choices, random, choices[0]) : null;
}
function preferredWorkers(c: Context) {
  const priorities = goals(c);
  for (const typeId of priorities) for (const tile of c.buildings) {
    const b = tile.building!;
    if (b.typeId !== typeId || !b.enabled) continue;
    const cap = buildingWorkerCap(typeId, b.level), room = workerRoom(c, tile);
    if (b.workers >= cap) continue;
    if (room >= cap) return { tileId: tile.id, workers: cap };
    const keep = (other: Tile) => ['farm', 'processor'].includes(other.building!.typeId) ? 1 : 0;
    const donor = c.buildings.find(other => other.id !== tile.id && other.building!.workers > keep(other) &&
      societyStaff(other.building!.typeId) === societyStaff(typeId) &&
      (priorities.indexOf(other.building!.typeId) < 0 || priorities.indexOf(other.building!.typeId) > priorities.indexOf(typeId)));
    if (donor) return { tileId: donor.id, workers: Math.max(keep(donor), donor.building!.workers - (cap - room)) };
    if (room > b.workers) return { tileId: tile.id, workers: Math.min(cap, room) };
  }
  return null;
}
function canPayShaft(c: Context): boolean {
  const cost = OUTSIDE_TRIAL.deepShaft, percent = discount(c);
  return c.stock.gold >= discounted(cost.goldMilli, percent) && c.stock.wood >= discounted(cost.woodMilli, percent) &&
    c.society.stocksMilli.stone >= discounted(cost.stoneMilli, percent);
}
function shaftChoices(c: Context) {
  if (!c.society.research.completed.includes('deep-mining') || !canPayShaft(c)) return [];
  return c.buildings.filter(tile => {
    const plot = outsidePlot(tile.id), land = c.society.outside[tile.id];
    return plot && ['ore', 'rock'].includes(plot.terrain) && ['mine', 'quarry'].includes(tile.building!.typeId) &&
      !land.wild && land.depositMilli !== null && land.depositMilli > 0 && !land.deepShaft;
  });
}

function lawChoices(c: Context) {
  const choices: { lawId: typeof LAW_IDS[number]; lobby: Record<string, string> }[] = [];
  for (const lawId of LAW_IDS) {
    const natural = previewLawVote(c.city, lawId, {});
    if (!natural.refusal) { choices.push({ lawId, lobby: {} }); continue; }
    if (natural.refusal.code !== 'VOTE_SHORT') continue;
    const groups = natural.groups.filter(group => group.weight > 0 && group.stance !== 'for').map(group => group.group);
    const candidates: Record<string, string>[] = groups.flatMap(group =>
      ['pay', 'promise', 'force'].map(option => ({ [group]: option })));
    for (const option of ['pay', 'force']) candidates.push(Object.fromEntries(groups.map(group => [group, option])));
    for (const promised of groups) candidates.push(Object.fromEntries(groups.map(group => [group, group === promised ? 'promise' : 'pay'])));
    for (const lobby of candidates) if (!previewLawVote(c.city, lawId, lobby).refusal) choices.push({ lawId, lobby });
  }
  return choices;
}

function heldRecipeChoices(c: Context) {
  const held = [...c.items.inventory, ...c.items.consumables];
  return Object.entries(RECIPES).flatMap(([recipeId, recipe]) => {
    if (!recipe.inputs.every(input => ITEM_CATALOG[input.defId].category === 'material'
      ? (c.items.materials[input.defId] ?? 0) >= input.count
      : input.count === 1 && held.some(item => item.defId === input.defId))) return [];
    const input = recipe.inputs.find(row => ITEM_CATALOG[row.defId].category !== 'material');
    const item = input && held.find(row => row.defId === input.defId);
    return [{ recipeId, ...(item ? { itemId: item.id } : {}) }];
  });
}
function workshopFocus(c: Context): string[] {
  const held = heldRecipeChoices(c);
  const types = [...new Set(held.length ? held.flatMap(row => RECIPES[row.recipeId].workshops)
    : ['smithy', 'drug-store', 'hospital'])];
  const enabled = c.buildings.filter(tile => tile.building!.enabled && types.includes(tile.building!.typeId));
  if (enabled.length) {
    if (enabled.some(tile => tile.building!.workers === buildingWorkerCap(tile.building!.typeId, tile.building!.level))) return [];
    return [enabled[0].building!.typeId];
  }
  const disabled = c.buildings.find(tile => types.includes(tile.building!.typeId));
  return disabled ? [disabled.building!.typeId] : types;
}
function craftChoices(s: S, c: Context) {
  const choices: { tileId: string; recipeId: string; itemId?: number }[] = [];
  const held = heldRecipeChoices(c);
  for (const tile of c.buildings) {
    const b = tile.building!;
    if (!b.enabled || !['smithy', 'hospital', 'drug-store'].includes(b.typeId) ||
        (c.items.workshops?.[tile.id]?.orders.length ?? 0) >= CRAFT_TRIAL.queueCap) continue;
    for (const candidate of held) {
      const { recipeId } = candidate, recipe = RECIPES[recipeId];
      if (!recipe.workshops.includes(b.typeId as 'smithy' | 'hospital' | 'drug-store') || !canSpendMoney(s.player.purse, recipe.feeMilli)) continue;
      choices.push({ tileId: tile.id, ...candidate });
    }
  }
  return choices;
}

function mansionMoves(s: S, c: Context, resident: boolean) {
  return s.npcs.filter(npc => (npc.household.home === 'estate-1') === resident && s.player.actions.pending?.npcId !== npc.character.id)
    .flatMap(npc => c.rooms.filter(room => !canMoveToMansionRoom(c.city, s.npcs, npc, room))
      .map(room => ({ npcId: npc.character.id, homeTileId: 'estate-1', roomId: room.id })));
}
function roleChoices(s: S, c: Context) {
  const roles: (MansionRole | null)[] = [...MANSION_ROLES, null];
  return s.npcs.filter(npc => npc.household.home === 'estate-1' && s.player.actions.pending?.npcId !== npc.character.id)
    .flatMap(npc => roles.filter(role => !mansionRoleRefusal(c.city, s.npcs, npc, role))
      .map(role => ({ npcId: npc.character.id, role })));
}

function remainingFields(s: S, c: Context, type: CommandType, random: Random, npcId: string, roomId: string): Record<string, unknown> {
  switch (type) {
    case 'GO_OUT': return {place: pick(['market', 'tavern', 'streets'], random, 'streets')};
    case 'ANSWER_MEETING': return {choice: random() < 0.8 ? 'introduce' : 'walk'};
    case 'VISIT': {
      const row = pick(s.player.wander.known, random, s.player.wander.known[0]);
      const action = pick(['talk', 'gift', 'date', 'intimacy'], random, 'talk');
      const items = [...c.items.inventory, ...c.items.consumables, ...c.items.storage.map(r => r.item)];
      return {id: row?.id ?? 'missing-woman', action, ...(action === 'gift' ? {itemId: pick(items, random, items[0])?.id ?? 0} : {}),
        ...(action === 'intimacy' ? {part: pick(parts, random, 'hand')} : {})};
    }
    case 'ANSWER_HUSBAND': return {id: pick(s.player.wander.known.filter(r => r.card), random, s.player.wander.known[0])?.id ?? 'missing-woman',
      choice: pick(['pay', 'threaten', 'backOff'], random, 'backOff')};
    case 'PERSUADE': return {id: pick(s.player.wander.known.filter(r => r.affection > 80), random, s.player.wander.known[0])?.id ?? 'missing-woman',
      homeTileId: pick(c.homes, random, c.homes[0])?.id ?? 'estate-2'};
    case 'PLACE_CRAFT_ORDER': {
      const legal = craftChoices(s, c);
      if (legal.length) return pick(legal, random, legal[0]);
      const held = heldRecipeChoices(c), candidate = pick(held, random, held[0]);
      if (!candidate) return { tileId: 'missing-workshop', recipeId: 'missing-recipe' };
      const recipe = RECIPES[candidate.recipeId];
      const compatible = c.buildings.filter(tile => recipe.workshops.includes(tile.building!.typeId as 'smithy' | 'hospital' | 'drug-store'));
      const enabled = compatible.filter(tile => tile.building!.enabled);
      const tile = pick(enabled.length ? enabled : compatible, random, compatible[0]);
      return { tileId: tile?.id ?? 'missing-workshop', ...candidate };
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
    case 'MOVE_TO_ROOM': {
      const legal = mansionMoves(s, c, true), move = pick(legal, random, legal[0]);
      return { npcId: move?.npcId ?? npcId, roomId: move?.roomId ?? roomId };
    }
    case 'SET_ROLE': {
      const legal = roleChoices(s, c);
      return legal.length ? pick(legal, random, legal[0]) : { npcId, role: null };
    }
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
  const emptyPosts = c.slots.filter(id => !s.npcs.some(npc => npc.postTileId === id));
  const teamPosts=c.slots.filter(id=>s.npcs.some(n=>n.postTileId===id));
  const barracks=c.slots.filter(id=>c.city.tiles.find(t=>t.id===id)?.building?.typeId==='military-barracks');
  const preferredPosts=barracks.length?barracks:teamPosts.length?teamPosts:c.slots;
  const residents = s.npcs.filter(n => n.household.home !== 'estate-1' &&
    (c.preparedPosts?n.postTileId===null:emptyPosts.length > 0 || n.postTileId === null));
  const posted = pick(residents, random, anyNpc);
  const home = pick(c.homes.filter(t => t.id !== 'estate-1'), random, c.homes[0]);
  switch (type) {
    case 'BUILD': case 'REPLACE': {
      const preferred = preferredBuild(s, c, type === 'REPLACE', random);
      if (preferred) return preferred;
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
      const preferred = preferredWorkers(c);
      if (preferred) return preferred;
      const tile = pick(c.buildings.filter(t => t.building!.enabled), random, c.buildings[0] ?? c.city.tiles[0]);
      const cap = tile.building ? Math.min(buildingWorkerCap(tile.building.typeId, tile.building.level), workerRoom(c, tile)) : 0;
      return { tileId: tile.id, workers: Math.floor(random() * (cap + 1)) };
    }
    case 'SET_ENABLED': {
      const disabled = c.buildings.filter(tile => !tile.building!.enabled && goals(c).includes(tile.building!.typeId));
      if (disabled.length) return { tileId: pick(disabled, random, disabled[0]).id, enabled: true };
      return { tileId: pick(c.buildings, random, c.city.tiles[0]).id, enabled: random() < 0.75 };
    }
    case 'END_WEEK': return { expectedWeek: c.city.world.week };
    case 'NEXT_WEEK': case 'EXTEND_WALL': return {};
    case 'BATHE': return {};
    case 'ANSWER_SCENE': return { answer: pick(actionPointsLeft(s) > 0 ? ['ask', 'silent', 'follow'] : ['ask', 'silent'], random, 'silent') };
    case 'APPLY_LIPSTICK': {
      const lipstick = pick(c.items.consumables.filter(row => NPC_CONDITION.drugStore.lipsticks.includes(row.defId)), random, c.items.consumables[0]);
      return { npcId, itemId: lipstick?.id ?? 0 };
    }
    case 'CHOOSE_CARD_OPTION': {
      const card = c.society.pendingCard;
      const options = card ? crisisOptions(card.kind, { population: societyPopulation(c.society), goldMilli: c.stock.gold,
        security: c.society.order.security, promisePending: c.society.crisis.promise !== null }).filter(option => option.available) : [];
      return { cardId: card?.id ?? 'missing-card', option: pick(options.map(row => row.option), random, 'refuse') };
    }
    case 'ENACT_LAW': {
      const legal = lawChoices(c);
      return legal.length ? pick(legal, random, legal[0])
        : { lawId: pick(LAW_IDS.filter(id => !c.society.laws.active.includes(id)), random, LAW_IDS[0]), lobby: {} };
    }
    case 'REPEAL_LAW': return { lawId: pick(c.society.laws.active, random, LAW_IDS[0]) };
    case 'ASSIGN_NPC': return { npcId: posted?.character.id ?? npcId,
      tileId: pick(c.preparedPosts?preferredPosts:emptyPosts.length ? emptyPosts : c.slots, random, 'field-1') };
    case 'UNASSIGN_NPC': return { npcId };
    case 'SET_POST_LEAD': {
      const helpers = s.npcs.filter(n => n.postTileId !== null && !n.postLead &&
        s.player.actions.pending?.npcId !== n.character.id && !sceneOpen(s, n.character.id));
      return { npcId: pick(helpers, random, anyNpc)?.character.id ?? npcId };
    }
    case 'MOVE_NPC_HOME': {
      const legal = mansionMoves(s, c, false);
      if (legal.length) return pick(legal, random, legal[0]);
      const target = home?.id ?? 'estate-2';
      return { npcId, homeTileId: target, ...(target === 'estate-1' ? { roomId } : {}) };
    }
    case 'NPC_ACTION': {
      const venues = [
        ...(c.buildings.some(t => t.building?.typeId === 'tavern' && t.building.enabled && t.building.workers === buildingWorkerCap('tavern', t.building.level)) ? ['tavern'] : []),
        ...(c.buildings.some(t => t.building?.typeId === 'brothel') ? ['brothel'] : []),
      ];
      const actions = ['talk', 'praise', 'discipline', 'intimacy',
        ...(c.items.storage.length || c.items.inventory.length || c.items.consumables.length ? ['gift'] : []),
        ...(anyNpc?.postTileId !== null && anyNpc ? ['orderRest'] : []),
        ...(venues.length ? ['date'] : [])];
      const action = pick(actions, random, 'talk'), present = [...c.items.storage.map(row => row.item), ...c.items.inventory, ...c.items.consumables], held = condoms(c);
      return { npcId, action, ...(action === 'gift' ? { itemId: pick(present, random, present[0])?.id ?? 0 } : {}),
        ...(action === 'intimacy' ? { part: pick(parts, random, 'hand'), ...(held.length ? { condom: pick(held, random, held[0]).id } : {}) } : {}),
        ...(action === 'date' ? { venue: pick(venues, random, 'tavern') } : {}) };
    }
    case 'ANSWER_REFUSAL': return { choice: random() < 0.8 ? 'accept' : 'force' };
    case 'ANSWER_SECRET': {
      const target = pick(s.npcs.filter(n => n.secret?.revealed && n.secret.answer === null), random, anyNpc);
      return { npcId: target?.character.id ?? npcId, answer: pick(['accept', 'punish', 'use'], random, 'accept') };
    }
    case 'NTR_CHOOSE': {
      const target = pick(s.npcs.filter(n => !n.ntr.letGo && n.ntr.planned && n.ntr.choice === null), random, anyNpc);
      return { npcId: target?.character.id ?? npcId, choice: pick(['intervene', 'peek'], random, 'intervene') };
    }
    case 'NTR_CONFRONT': {
      const target = pick(s.npcs.filter(n => !n.ntr.letGo && n.ntr.confrontations.length), random, anyNpc);
      const card = pick(target?.ntr.confrontations ?? [], random, target?.ntr.confrontations[0]);
      return { npcId: target?.character.id ?? npcId, confrontationId: card?.id ?? 'missing-card', answer: pick(['plead', 'allow'], random, 'plead') };
    }
    case 'NTR_BOUNDARY': {
      const target = pick(s.npcs.filter(n => !n.ntr.letGo && n.household.notice === null), random, anyNpc);
      const lane = pick(target?.ntr.lanes ?? [], random, target?.ntr.lanes[0]);
      return { npcId: target?.character.id ?? npcId, laneId: lane?.id ?? 'strangers', kind: pick(['harassment', 'encounter'], random, 'harassment'), allowed: random() < 0.5 };
    }
    case 'NTR_LET_GO': {
      const target = pick(s.npcs.filter(n => !n.ntr.letGo && npcLevel(n.ntr).tier === 'corrupted' && s.player.actions.pending?.npcId !== n.character.id), random, anyNpc);
      return { npcId: target?.character.id ?? npcId };
    }
    case 'ANSWER_NOTICE': {
      const target = pick(s.npcs.filter(n => n.household.notice !== null), random, anyNpc);
      const notice = target?.household.notice;
      const choice = notice === 'renewal' ? pick(['renew', 'release'], random, 'renew') : pick(['accept', 'decline'], random, 'accept');
      const held = condoms(c);
      return { npcId: target?.character.id ?? npcId, choice,
        ...(notice === 'request' && choice === 'accept' ? { part: pick(parts, random, 'hand'), ...(held.length ? { condom: pick(held, random, held[0]).id } : {}) } : {}) };
    }
    case 'SET_TRAINING': return random() < 0.5
      ? { target: pick(['makers', 'luminaries', 'merchants', null], random, null) }
      : { npcId: random() < 0.5 ? 'player' : npcId, skill: random() < 0.5 ? null : pick(skills, random, 'management') };
    case 'CLEAR': {
      const plots = Object.entries(c.society.outside).filter(([id, row]) => row.wild && outsidePlot(id)!.ring <= c.society.wallRing);
      const stone = plots.filter(([id]) => outsidePlot(id)!.terrain === 'rock');
      const preferred = c.society.stocksMilli.stone < OUTSIDE_TRIAL.deepShaft.stoneMilli && stone.length ? stone : plots;
      return { tileId: pick(preferred.map(([id]) => id), random, 'field-3'), workers: Math.min(2, workerRoom(c)) };
    }
    case 'SET_RESEARCH': {
      const topic = 'deep-mining';
      if (!c.society.research.completed.includes(topic)) return { topic };
      return { topic: random() < 0.25 ? null : pick(RESEARCH_TOPICS.filter(id => !c.society.research.completed.includes(id)), random, RESEARCH_TOPICS[0]) };
    }
    case 'BUILD_DEEP_SHAFT': {
      const legal = shaftChoices(c);
      return { tileId: pick(legal.length ? legal : c.buildings.filter(t => ['mine', 'quarry'].includes(t.building!.typeId)), random, c.city.tiles[0]).id };
    }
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
    case 'SET_BASIC': {
      const piece = pick(['rags', 'bra', 'panties'] as const, random, 'rags');
      return { npcId, piece, on: !(s.npcs.find(npc => npc.character.id === npcId)?.condition.basics[piece] ?? false) };
    }
    case 'UNEQUIP_ITEM': return pick(c.worn, random, { characterId: 'player', slot: 'weapon' });
    case 'USE_CONSUMABLE': return { itemId: pick(c.items.consumables, random, c.items.consumables[0])?.id ?? 0 };
    case 'BUY_POTION': return { tileId: pick(c.buildings.filter(t => ['hospital', 'drug-store'].includes(t.building!.typeId)), random, c.city.tiles[0]).id, potion: pick([1, 2, 3], random, 1) };
    case 'BUY_CARE': return { tileId: pick(c.buildings.filter(t => ['hospital', 'drug-store'].includes(t.building!.typeId)), random, c.city.tiles[0]).id, defId: pick(careItems, random, careItems[0]) };
    case 'APPLY_CARE': {
      const item = pick(c.items.consumables.filter(row => careItems.includes(row.defId)), random, c.items.consumables[0]);
      return { itemId: item?.id ?? 0, npcId, part: item?.defId.endsWith('perfume') ? null : pick(parts, random, 'hand') };
    }
    case 'SURGERY': return { tileId: pick(c.buildings.filter(t => t.building!.typeId === 'hospital'), random, c.city.tiles[0]).id, npcId, part: pick(parts, random, 'hand') };
    case 'BUY_DRUG': return { tileId: pick(c.buildings.filter(t => ['hospital', 'drug-store'].includes(t.building!.typeId)), random, c.city.tiles[0]).id, defId: pick([...NPC_CONDITION.drugStore.always, ...NPC_CONDITION.drugStore.lipsticks], random, 'condom') };
    case 'BUY_SHELF': return { tileId: pick(c.buildings.filter(t => t.building!.typeId === 'drug-store'), random, c.city.tiles[0]).id, offerIndex: c.items.drugShelf.length ? Math.floor(random() * c.items.drugShelf.length) : 0 };
    case 'GIVE_ITEM': {
      const item = pick(c.items.consumables.filter(row => gifts.includes(row.defId)), random, c.items.consumables[0]);
      return { itemId: item?.id ?? 0, npcId, ...(item?.defId === 'magic-book' ? { skill: pick(skills, random, 'combat') } : {}) };
    }
    case 'CLAIM_STORED_ITEM': return { itemId: pick(c.items.storage, random, c.items.storage[0])?.item.id ?? 0 };
    default: return remainingFields(s, c, type, random, npcId, roomId);
  }
}

function ready(s: S, c: Context, type: CommandType): boolean {
  if (s.city.phase === 'report') return type === 'NEXT_WEEK' || (type === 'CHOOSE_CARD_OPTION' && c.society.pendingCard !== null);
  const npc = s.npcs.length > 0, money = s.player.purse.moneyMilli;
  switch (type) {
    case 'GO_OUT': return !goOutAvailability(s, 'streets');
    case 'ANSWER_MEETING': return s.player.wander.meeting !== null;
    case 'VISIT': return s.player.wander.known.some(row => !visitAvailability(s, row.id, 'talk'));
    case 'ANSWER_HUSBAND': return s.player.wander.known.some(row => !husbandAvailability(s, row.id, 'backOff'));
    case 'PERSUADE': return s.player.wander.known.some(row => c.homes.some(home => !persuadeAvailability(s, row.id, home.id)));
    case 'NEXT_WEEK': return false;
    case 'BUILD': return c.available.some(tile => tile.building === null);
    case 'REPLACE': case 'UPGRADE': case 'SET_WORKERS': case 'SET_ENABLED': return c.buildings.length > 0;
    case 'END_WEEK': return !c.society.pendingCard && !s.player.purse.robbery;
    case 'CHOOSE_CARD_OPTION': return c.society.pendingCard !== null;
    case 'ANSWER_ROBBERY': return s.player.purse.robbery !== null && !c.society.pendingCard;
    case 'ANSWER_REFUSAL': return s.player.actions.pending !== null;
    case 'APPLY_LIPSTICK': return npc && c.items.consumables.some(row => NPC_CONDITION.drugStore.lipsticks.includes(row.defId));
    case 'BATHE': return s.player.prints.length > 0 && actionPointsLeft(s) > 0;
    case 'ANSWER_SCENE': return s.player.scene !== null && s.player.scene.answer === null;
    case 'ANSWER_SECRET': return s.npcs.some(n => n.secret?.revealed && n.secret.answer === null);
    case 'NTR_CHOOSE': return !s.player.actions.pending && actionPointsLeft(s) > 0 && s.npcs.some(n => !n.ntr.letGo && n.ntr.planned && n.ntr.choice === null);
    case 'NTR_CONFRONT': return s.npcs.some(n => !n.ntr.letGo && n.ntr.confrontations.length > 0);
    case 'NTR_BOUNDARY': return !s.player.actions.pending && s.npcs.some(n => !n.ntr.letGo && n.household.notice === null);
    case 'NTR_LET_GO': return s.npcs.some(n => !n.ntr.letGo && npcLevel(n.ntr).tier === 'corrupted' && s.player.actions.pending?.npcId !== n.character.id);
    case 'ANSWER_NOTICE': return s.npcs.some(n => n.household.notice !== null);
    case 'SET_POST_LEAD': return s.npcs.some(n => n.postTileId !== null && !n.postLead &&
      s.player.actions.pending?.npcId !== n.character.id && !sceneOpen(s, n.character.id));
    case 'ASSIGN_NPC': return c.slots.length > 0 && s.npcs.some(n => n.household.home !== 'estate-1' && n.postTileId === null);
    case 'NPC_ACTION': case 'SET_BASIC': case 'UNASSIGN_NPC': case 'RELEASE_NPC': return npc;
    case 'MOVE_NPC_HOME': return mansionMoves(s, c, false).length > 0;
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
    case 'BUY_POTION': case 'BUY_CARE': return money >= 3000 && c.buildings.some(t => ['hospital', 'drug-store'].includes(t.building!.typeId));
    case 'BUY_DRUG': return money >= 1000 && c.buildings.some(t => ['hospital', 'drug-store'].includes(t.building!.typeId));
    case 'BUY_SHELF': return c.items.drugShelf.some(offer => offer.priceMilli <= money) && c.buildings.some(t => t.building!.typeId === 'drug-store');
    case 'GIVE_ITEM': return npc && c.items.consumables.some(row => gifts.includes(row.defId));
    case 'APPLY_CARE': return npc && c.items.consumables.some(row => careItems.includes(row.defId));
    case 'SURGERY': return npc && money >= 20000 && c.buildings.some(t => t.building!.typeId === 'hospital' && t.building!.enabled);
    case 'PLACE_CRAFT_ORDER': return craftChoices(s, c).length > 0;
    case 'DONATE_MONEY': return money - (s.player.purse.robbery?.excessMilli ?? 0) >= 1000;
    case 'MOVE_TO_ROOM': return mansionMoves(s, c, true).length > 0;
    case 'SET_ROLE': return roleChoices(s, c).length > 0;
    case 'UPGRADE_ROOM': return c.rooms.some(room => room.level < 3);
    case 'BUY_FURNITURE': return money > 0 && c.rooms.length > 0;
    case 'MOVE_FURNITURE': case 'SELL_FURNITURE': return c.rooms.some(room => room.furniture.length > 0);
    case 'CLEAR': return Object.entries(c.society.outside).some(([id, row]) => row.wild && outsidePlot(id)!.ring <= c.society.wallRing);
    case 'BUILD_DEEP_SHAFT': return shaftChoices(c).length > 0;
    case 'ENACT_LAW': return lawChoices(c).length > 0;
    case 'REPEAL_LAW': return c.society.laws.active.length > 0;
    case 'EXTEND_WALL': return wallPlan(c).ready;
    default: return true;
  }
}

function plausible(s: S, random: Random,preparedPosts=false): Record<string, unknown> {
  const c = context(s,preparedPosts);
  // A lead can only change once a helper exists. Keep earlier command draws
  // unchanged until the new action can actually be used.
  const types = ALL_COMMAND_TYPES.filter(type => type !== 'SET_POST_LEAD' || ready(s, c, type));
  const weights = types.map(type => ready(s, c, type) ? c.preparedPosts&&['SET_WORKERS','ASSIGN_NPC','SET_POST_LEAD'].includes(type)?12:3 : 1);
  let ticket = random() * weights.reduce((sum, weight) => sum + weight, 0), index = 0;
  while (index < weights.length - 1 && ticket >= weights[index]) { ticket -= weights[index]; index++; }
  const type = types[index];
  return { type, expectedRevision: s.city.revision, ...fields(s, c, type, random) };
}

// Fifteen equally likely malformed classes; every returned value survives JSON unchanged.
export function drawMalformed(s: S, random: Random,preparedPosts=false): unknown {
  const command = plausible(s, random,preparedPosts), kind = Math.floor(random() * 15);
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

export function drawCommand(s: S, random: Random,preparedPosts=false,preparedCamp=false): unknown {
  if(preparedCamp && random()<0.35)return drawCampCommand(s,random);
  return random() < 0.8 ? plausible(s, random,preparedPosts) : drawMalformed(s, random,preparedPosts);
}

export function drawCampCommand(s:S,random:Random):Record<string,unknown>{
  const base={expectedRevision:s.city.revision};
  if(s.camp.caught)return {type:'ANSWER_LEADER',...base,choice:pick(['execute','jail','ransom'],random,'jail')};
  if(s.camp.call?.week===s.city.world.week&&actionPointsLeft(s)>0)return {type:'ANSWER_CALL',...base,npcId:s.camp.call.npcId,answer:random()<0.5?'stop':'follow'};
  if(s.camp.plan&&!s.camp.plan.guarded&&actionPointsLeft(s)>0)return {type:'CAMP_GUARD',...base,npcId:s.camp.plan.npcId};
  const dangerous=new Set(campDangerous(s).map(n=>n.id));
  const inside=s.npcs.filter(n=>!n.raiders?.inside&&(dangerous.has(n.character.id)||callEligible(s,n,s.city.world.week)));
  const recovering=s.npcs.filter(n=>n.raiders&&n.raiders.hold>0);
  const hospitals=s.city.tiles.filter(t=>t.building?.typeId==='hospital'&&t.building.enabled&&t.building.workers===buildingWorkerCap('hospital',t.building.level));
  const groups=['camp',...(inside.length&&actionPointsLeft(s)>0?['inside']:[]),...(recovering.length&&hospitals.length?['admit']:[])];
  const group=pick(groups,random,'camp');
  if(group==='inside')return {type:'KEEP_INSIDE',...base,npcId:pick(inside,random,inside[0]).character.id};
  if(group==='admit'){
    const n=pick(recovering,random,recovering[0]);return {type:'ADMIT_NPC',...base,npcId:n.character.id,tileId:n.raiders!.patient&&random()<0.25?null:pick(hospitals,random,hospitals[0]).id};
  }
  const choices:string[]=['word'];if(s.camp.scouting<NPC_CAMP.answers.scoutMax)choices.push('scout');
  if(s.camp.held.some(r=>!r.joined)&&canSpendMoney(s.player.purse,NPC_CAMP.answers.ransom.moneyMilli+NPC_CAMP.answers.ransom.stepMilli*s.camp.ransoms))choices.push('ransom');
  const counts=s.city.tiles.filter(t=>t.building?.enabled&&t.building.typeId==='military-barracks').map(t=>barracksCounts(s.city,t.id));
  const guards=counts.reduce((n,c)=>n+c.guards+c.recruits.reduce((a,b)=>a+b,0),0),soldiers=counts.reduce((n,c)=>n+c.soldiers,0);
  if(guards+soldiers>0)choices.push('attack');
  const kind=pick(choices,random,'word');
  if(kind!=='attack')return {type:'CAMP_ANSWER',...base,answer:{kind}};
  const leads=s.npcs.filter(n=>!campLeaderContractBusy(n)&&n.life.working&&!n.raiders?.patient&&!isWornOut(n,s.city.world.week)&&!n.household.training&&!sceneOpen(s,n.character.id)&&
    s.player.actions.pending?.npcId!==n.character.id&&!s.player.actions.entries.some(e=>e.npcId===n.character.id));
  let sentGuards=random()<0.5?guards:Math.floor(random()*(guards+1)),sentSoldiers=random()<0.5?soldiers:Math.floor(random()*(soldiers+1));
  if(sentGuards+sentSoldiers===0){if(guards)sentGuards=1;else sentSoldiers=1;}
  return {type:'CAMP_ANSWER',...base,answer:{kind,guards:sentGuards,soldiers:sentSoldiers,npcId:leads.length&&random()<0.5?pick(leads,random,leads[0]).character.id:null,
    sell:s.camp.held.filter(r=>r.joined&&random()<0.5).map(r=>r.npc.character.id)}};
}
