import {
  ACQUISITION_NAME_SALT_MAX, auctionOpeningMilli, auctionRivals, auctionRound, bestRival, isAcquisitionSource, isAuctionSource, playerRaise,
  type AcquisitionState, type AuctionLot,
} from './acquisition.js';
import { cityKey, cityNpcName, generateNpc, marketNpcName, P7B_TRIAL, type AcquisitionSource } from '../world/npc-generator.js';
import { npcValueMilli } from '../world/npc-price.js';
import type { WorldNpc } from '../world/npc.js';
import type { TileTrialState } from './types.js';

function replaysLot(seed: number, week: number, lot: AuctionLot): boolean {
  const { source } = lot;
  const value = npcValueMilli(generateNpc(seed, week, source, 'lot').npc, source, true);
  const rivals = auctionRivals(seed, week, source, value);
  let price = auctionOpeningMilli(value);
  let leader: AuctionLot['leader'] = null;
  let out = rivals.map(() => false);
  let withdrawn = false;
  for (const action of lot.raises) {
    if (withdrawn || leader === 'player') return false;
    if (action === 'withdraw') {
      leader ??= bestRival(rivals, out);
      if (leader === null) return false;
      withdrawn = true;
      continue;
    }
    if (!playerRaise(action)) return false;
    const round = auctionRound(price, action, out, rivals);
    price = round.priceMilli;
    leader = round.leader;
    out = round.out;
  }
  // End Week closes sold lots before replacing the week. Only player actions survive in Planning.
  const status = withdrawn ? 'lost' : leader === 'player' ? 'won' : 'open';
  return lot.priceMilli === price && lot.leader === leader && lot.status === status &&
    lot.out.length === out.length && lot.out.every((flag, index) => flag === out[index]);
}

// Call after structural validation. Stock comes in complete source groups in
// its original append order. Pausing or replacing a building retains its group.
export function isAcquisitionReplay(city: TileTrialState): boolean {
  const state = city.society!.acquisition;
  const { week, worldMetadata: { worldSeed } } = city.world;
  if (state.week !== 0 && state.week !== week) return false;
  const sources: AcquisitionSource[] = [];
  for (let i = 0; i < state.stock.length; i += P7B_TRIAL.stockSize) {
    const current = state.stock[i].source;
    if (sources.includes(current)) return false;
    sources.push(current);
    for (let slot = 0; slot < P7B_TRIAL.stockSize; slot += 1) {
      const offer = state.stock[i + slot];
      if (!offer || offer.source !== current || offer.slot !== slot) return false;
    }
  }
  const auctions = sources.filter(isAuctionSource);
  return state.lots.length === auctions.length && state.lots.every((lot, index) =>
    lot.source === auctions[index] && replaysLot(worldSeed, week, lot));
}

type Departure = AcquisitionState['departures'][number];

function acquisitionKey(id: string): { boughtWeek: number; source: AcquisitionSource; slot: number | 'lot' } | undefined {
  const match = /^npc_w([1-9][0-9]*)_([a-z-]+)_(lot|0|[1-9][0-9]*)$/.exec(id);
  if (!match) return;
  const [, weekText, source, slotText] = match;
  const boughtWeek = Number(weekText);
  const slot = slotText === 'lot' ? 'lot' : Number(slotText);
  if (!Number.isSafeInteger(boughtWeek) || !isAcquisitionSource(source) ||
      (slot === 'lot' ? !isAuctionSource(source) : slot >= P7B_TRIAL.stockSize)) return;
  return { boughtWeek, source, slot };
}

function matchesEarlierDeparture({ id, name, kind }: Departure, seed: number, week: number): boolean {
  const key = acquisitionKey(id);
  if (!key || key.boughtWeek >= week || (kind === 'sold' && key.source === 'guild')) return false;
  const { boughtWeek, source, slot } = key;
  for (let salt = 0; salt <= ACQUISITION_NAME_SALT_MAX; salt += 1) {
    if (marketNpcName(seed, boughtWeek, source, slot, salt).name === name) return true;
  }
  return false;
}

function isImportedDeath({ kind, id, name }: Departure, week: number): boolean {
  if (kind !== 'died' || week <= 1 || id === 'player' || !id || id.length > 64 || id.trim() !== id || name.length > 64) return false;
  // The portable reader also accepts custom identities and earlier acquisitions
  // whose display names cannot be reproduced from the current offer seed.
  if (!id.startsWith('npc_w')) return true;
  const boughtWeek = acquisitionKey(id)?.boughtWeek;
  return boughtWeek !== undefined && boughtWeek < week;
}

export function hasAcquisitionRosterProof(city: TileTrialState, npcs: readonly WorldNpc[]): boolean {
  const state = city.society!.acquisition;
  const { week, worldMetadata: { worldSeed: seed } } = city.world;
  // Only Character Life draws stock for enabled buildings and tracks who took each offer.
  if (city.tiles.some(({ building }) => building?.enabled && isAcquisitionSource(building.typeId) &&
    !state.stock.some(offer => offer.source === building.typeId))) return false;
  const offers = state.stock.flatMap(offer => {
    const entry = { source: offer.source, slot: offer.slot as number | 'lot', nameSalt: offer.nameSalt, taken: offer.status === 'bought' };
    if (offer.slot !== P7B_TRIAL.stockSize - 1) return [entry];
    const lot = state.lots.find(lot => lot.source === offer.source);
    return lot ? [entry, { source: lot.source, slot: 'lot' as const, nameSalt: lot.nameSalt, taken: lot.status === 'won' }] : [entry];
  }).map(offer => ({
    ...offer,
    id: `npc_w${state.week}_${offer.source}_${offer.slot}`,
    name: marketNpcName(seed, state.week, offer.source, offer.slot, offer.nameSalt).name,
  }));
  const byId = new Map(offers.map(offer => [offer.id, offer]));
  if (new Set(offers.map(offer => offer.name)).size !== offers.length) return false;
  const reserved = new Set<string>();
  const occupiedIds = new Set<string>();
  const taken = new Set<string>();
  let cityJoined = 0, cityDeparted = 0;
  const cityName = (id: string, name: string): boolean => {
    const key = cityKey(id);
    if (!key || key.week > week) return false;
    for (let salt = 0; salt <= ACQUISITION_NAME_SALT_MAX; salt++) if (cityNpcName(seed, key.week, key.slot, salt) === name) return true;
    return false;
  };
  for (const npc of npcs) {
    const { id, name } = npc.character;
    occupiedIds.add(id);
    const offer = byId.get(id);
    if (npc.household.source === 'city') {
      const key = cityKey(id);
      if (!key || key.week > npc.household.boughtWeek || !cityName(id, name)) return false;
      if (npc.household.boughtWeek === week) cityJoined++;
      reserved.add(name); continue;
    }
    if (id.startsWith('npc_w')) {
      const key = acquisitionKey(id);
      if (!key || npc.household.source !== key.source || npc.household.boughtWeek !== key.boughtWeek ||
          (key.boughtWeek === week && !offer)) return false;
    }
    if (offer) {
      if (!offer.taken || offer.name !== name) return false;
      taken.add(id);
    } else reserved.add(name);
  }
  const hasSlaveMarket = state.stock.some(offer => offer.source === 'slave-market');
  let wifeDeath = false;
  for (const departure of state.departures) {
    const { id, name, kind } = departure;
    if (kind === 'died') {
      if (wifeDeath) return false;
      wifeDeath = true;
    }
    if (occupiedIds.has(id) || reserved.has(name) || (kind === 'sold' && !hasSlaveMarket)) return false;
    occupiedIds.add(id);
    if (cityKey(id)) {
      if (kind === 'sold' || !cityName(id, name)) return false;
      reserved.add(name); cityDeparted++; continue;
    }
    const offer = byId.get(id);
    if (offer) {
      if (!offer.taken || offer.name !== name || (kind === 'sold' && offer.source === 'guild')) return false;
      taken.add(id);
    } else {
      if (!matchesEarlierDeparture(departure, seed, state.week) && !isImportedDeath(departure, state.week)) return false;
      reserved.add(name);
    }
  }
  for (const offer of offers) {
    if (offer.taken !== taken.has(offer.id)) return false;
    // A newly bought recruit was reserved by its own earlier offer. Other
    // residents and departures were already reserved when each group was drawn.
    for (let salt = 0; salt < offer.nameSalt; salt += 1) {
      if (!reserved.has(marketNpcName(seed, state.week, offer.source, offer.slot, salt).name)) return false;
    }
    if (reserved.has(offer.name)) return false;
    reserved.add(offer.name);
  }
  const openingCount = npcs.length + state.departures.length - taken.size - cityJoined - cityDeparted;
  return openingCount >= 0 && openingCount <= P7B_TRIAL.npcCap;
}
