import { emptyCamp } from '../../camp/catalog.js';
import { drawTsundere } from '../../lipstick/catalog.js';
import { drawDrugShelf } from '../../trial/items.js';
import { isCharacterLifeSessionState } from '../../character/validate.js';
import type { CharacterLifeSessionState } from '../../character/types.js';
import { acquisitionNpc } from '../../trial/acquisition.js';
import { generateNpc, marketNpcName, P7B_TRIAL, type AcquisitionSource } from '../../world/npc-generator.js';
import { isNpcWorldSessionState, type NpcWorldSessionState } from '../../world/npc.js';
export { limitCases, limitSession } from '../../wander/__tests__/limits.js';

export interface NpcTestKey {
  week: number;
  source: AcquisitionSource;
  slot: number | 'lot';
  nameSalt?: number;
  homeTileId?: string;
}

export const NPC_TEST_KEYS = [
  { week: 1, source: 'guild', slot: 0 },
  { week: 1, source: 'guild', slot: 1 },
  { week: 1, source: 'guild', slot: 2 },
] as const satisfies readonly NpcTestKey[];

export function seedFixtureMansionBeds(city: NpcWorldSessionState['city'], residents = 1): string[] {
  const mansion = city.society!.mansion;
  const level = city.tiles.find(row => row.id === 'estate-1')!.building!.level;
  const rooms = mansion.rooms.filter(room => room.typeId === 'master-suite' || room.typeId === 'throne-room');
  mansion.rooms = rooms;
  mansion.nextRoomSeq = 3;
  const residences: string[] = [];
  const append = (typeId: 'maids-quarters' | 'guard-quarters' | 'bedroom', beds: number) => {
    const seq = mansion.nextRoomSeq++;
    const id = 'room-' + seq;
    const furniture = typeId === 'bedroom' ? Array<string>(beds - 1).fill('single-bed') : [];
    rooms.push({ id, typeId, level: 1, furniture });
    for (let bed = 0; bed < beds; bed++) residences.push(id);
  };
  append('maids-quarters', 10);
  if (residents >= 20 && level >= 2) append('guard-quarters', 10);
  while (residences.length < residents) append('bedroom', Math.min(3, residents - residences.length));
  return residences;
}

export function withNpcs(session: CharacterLifeSessionState, keys: readonly NpcTestKey[]): CharacterLifeSessionState;
export function withNpcs(session: NpcWorldSessionState, keys: readonly NpcTestKey[]): NpcWorldSessionState;
export function withNpcs(
  session: NpcWorldSessionState | CharacterLifeSessionState, keys: readonly NpcTestKey[],
): NpcWorldSessionState | CharacterLifeSessionState {
  const next = structuredClone(session);
  const life = 'profiles' in next ? next : undefined;
  const names = new Set(next.npcs.map(npc => npc.character.name));
  // Reserve earlier residents before drawing stock, then add recruits in caller order.
  const recruits = keys.map(({ week, source, slot, nameSalt, homeTileId = 'estate-2' }) => {
    if (life && week === life.city.world.week && source === 'guild' && slot !== 'lot') {
      return { homeTileId, recruit: () => buyGuildFixtureNpc(life, slot, names) };
    }
    const draw = (salt: number) => generateNpc(next.outside.seed, week, source, slot, salt);
    let salt = nameSalt ?? 0;
    let generated = draw(salt);
    if (nameSalt === undefined) {
      while (names.has(generated.npc.character.name)) {
        generated = draw(++salt);
      }
    }
    names.add(generated.npc.character.name);
    return { homeTileId, recruit: () => generated };
  });
  for (const { homeTileId, recruit } of recruits) {
    const generated = recruit();
    generated.npc.household.home = homeTileId;
    next.npcs.push(generated.npc);
    life?.profiles.push(generated.profile);
  }
  const valid = life ? isCharacterLifeSessionState(life) : isNpcWorldSessionState(next);
  if (!valid) throw new Error('Generated NPC fixture is invalid.');
  return next;
}

// A synthetic purchase can retain its offers even when no Guild building remains.
function buyGuildFixtureNpc(session: CharacterLifeSessionState, slot: number, names: ReadonlySet<string>) {
  const { city } = session;
  const { week, worldMetadata: { worldSeed } } = city.world;
  const acquisition = city.society!.acquisition;
  if (!acquisition.stock.some(offer => offer.source === 'guild')) {
    acquisition.week = week;
    const used = new Set(names);
    for (const { name } of acquisition.departures) used.add(name);
    for (const { source, slot, nameSalt } of acquisition.stock) used.add(marketNpcName(worldSeed, week, source, slot, nameSalt).name);
    for (const { source, nameSalt } of acquisition.lots) used.add(marketNpcName(worldSeed, week, source, 'lot', nameSalt).name);
    for (let index = 0; index < P7B_TRIAL.stockSize; index += 1) {
      let nameSalt = 0;
      let { name } = marketNpcName(worldSeed, week, 'guild', index, nameSalt);
      while (used.has(name)) ({ name } = marketNpcName(worldSeed, week, 'guild', index, ++nameSalt));
      used.add(name);
      acquisition.stock.push({ source: 'guild', slot: index, nameSalt, status: 'open' });
    }
  }
  const offer = acquisition.stock.find(row => row.source === 'guild' && row.slot === slot);
  if (!offer || offer.status !== 'open') throw new Error('No open Guild offer for fixture slot.');
  offer.status = 'bought';
  return acquisitionNpc(worldSeed, week, offer.source, offer.slot, offer.nameSalt);
}

// Exactly what ruleset 20 adds to a ruleset 19 state (docs P6-C plan, Decision 4).
export const v20Condition = (lust = 0) => ({ lustOpen: lust, pheromoneUntil: null,
  gear: { nipple: null, vagina: null, anus: null, mouth: null },
  doses: { lust: null, love: null, berserker: null, mindbreak: null }, loveGain: 0, berserkUntil: null, bookWeek: null });
type City = { world: { week: number; worldMetadata: { worldSeed: number } }; society?: unknown };
type Stated = { city: City; npcs?: unknown[] };
type LooseNpc = { life: { lust: number }; condition?: object };
// Both edit the given state in place and return it.
export function withV20City<T extends City>(city: T): T {
  const society = city.society as { items: Record<string, unknown> }, { workshops, ...rest } = society.items;
  society.items = { ...rest, drugShelf: drawDrugShelf(city.world.worldMetadata.worldSeed, city.world.week), ...(workshops ? { workshops } : {}) };
  return city;
}
export function withV20<T extends Stated>(state: T): T {
  withV20City(state.city);
  for (const npc of (state.npcs ?? []) as LooseNpc[]) if (npc.condition) npc.condition = { ...npc.condition, ...v20Condition(npc.life.lust) };
  return state;
}
export function withoutV20<T extends Stated>(state: T): T {
  Reflect.deleteProperty((state.city.society as { items: object }).items, 'drugShelf');
  for (const npc of (state.npcs ?? []) as LooseNpc[]) if (npc.condition) for (const key of Object.keys(v20Condition())) Reflect.deleteProperty(npc.condition, key);
  return state;
}


// L1 fields only. Both adapters own the supplied test copy; historical archives stay frozen.
type LipstickState = { city: City; npcs?: unknown[]; player?: object };
type LipstickNpc = { character: { id: string }; condition?: object; interaction?: object; ntr?: object };
export function withV21<T extends LipstickState>(state: T): T {
  for (const npc of (state.npcs ?? []) as LipstickNpc[]) {
    if (npc.condition) Object.assign(npc.condition, { lipstick: null, prints: [], smearWeek: null });
    if (npc.interaction) Object.assign(npc.interaction, { tsundere: drawTsundere(state.city.world.worldMetadata.worldSeed, npc.character.id), noticed: null });
    if (npc.ntr) Object.assign(npc.ntr, { lastSceneWeek: null, doorstep: null });
  }
  if (state.player) Object.assign(state.player, { prints: [], scene: null,
    ...(['tile-society-22', 'tile-society-23', 'tile-society-24'].includes((state.city.society as {rulesetId?: string})?.rulesetId ?? '') ? {wander: {bonus: 0, meeting: null, known: []}} : {}) });
  return state;
}
export function withoutV21<T extends { npcs?: unknown[]; player?: object }>(state: T): T {
  for (const npc of (state.npcs ?? []) as LipstickNpc[]) {
    if (npc.condition) for (const key of ['lipstick', 'prints', 'smearWeek']) Reflect.deleteProperty(npc.condition, key);
    if (npc.interaction) for (const key of ['tsundere', 'noticed']) Reflect.deleteProperty(npc.interaction, key);
    if (npc.ntr) for (const key of ['lastSceneWeek', 'doorstep']) Reflect.deleteProperty(npc.ntr, key);
  }
  if (state.player) for (const key of ['prints', 'scene', 'wander']) Reflect.deleteProperty(state.player, key);
  return state;
}

// Explicit ruleset-23 adapters for detached test copies; historical archives stay frozen.
export function withV23City<T extends { society?: unknown }>(city: T): T { Reflect.set(city.society as object, 'garrison', {}); return city; }
export function withV23<T extends { city: { society?: unknown }; npcs?: unknown[] }>(state: T): T { withV23City(state.city); for (const npc of state.npcs ?? []) Reflect.set(npc as object, 'postLead', Reflect.get(npc as object, 'postTileId') !== null); return withV24(state); }
type V23Projection = { city?: { society?: unknown }; society?: unknown; npcs?: unknown[] };
export function withoutV23<T extends object>(state: T): T {
  withoutV24(state);
  const owned = state as V23Projection;
  const society = owned.city?.society ?? owned.society;
  if (society) Reflect.deleteProperty(society as object, 'garrison');
  for (const npc of owned.npcs ?? []) Reflect.deleteProperty(npc as object, 'postLead');
  return state;
}
export function singlePost(tileId: string, skills: import('../../trial/items.js').Skills, leadTraits: string[] = []) { return { members: [{ id: 'post:' + tileId, lead: true, skills }], rivals: [] as [string,string][], leadTraits }; }

// Current additions projected explicitly; frozen older checkpoints are never rewritten.
export function withV24<T extends object>(state: T): T {
  const owned = state as { npcs?: object[]; player?: object };
  for (const npc of owned.npcs ?? []) if (!Object.hasOwn(npc, 'raiders')) Reflect.set(npc, 'raiders', null);
  if (owned.player && !Object.hasOwn(state, 'camp')) Reflect.set(state, 'camp', emptyCamp());
  return state;
}
export function withoutV24<T extends object>(state: T): T {
  Reflect.deleteProperty(state, 'camp');
  const owned = state as { npcs?: object[]; npc?: object };
  for (const npc of owned.npcs ?? (owned.npc ? [owned.npc] : [])) Reflect.deleteProperty(npc, 'raiders');
  return state;
}
