import { postPlaces } from '../posts/catalog.js';
import { isRaiders, NPC_CAMP } from '../camp/catalog.js';
import type { Raiders } from '../camp/types.js';
import type { NpcIntent, NpcArc, NpcSecret, NpcBond } from '../bonds/types.js';
import { isNpcIntent, isNpcArc, isNpcSecret, isNpcBondList } from '../bonds/invariants.js';
import { hasWeeklyKeys } from '../domain/canonical-state.js';
import { isNpcInteraction } from '../interaction/invariants.js';
import type { NpcInteraction } from '../interaction/types.js';
import { isMansionState } from '../mansion/invariants.js';
import type { NamedCharacter } from '../domain/character.js';
import { REQUIRED_EMOTIONS,REQUIRED_NEEDS,REQUIRED_RELATIONSHIP,REQUIRED_SKILLS } from '../domain/gamestate.js';
import type { TileTrialState, TrialBuilding } from '../trial/types.js';
import { npcBeds } from '../trial/catalog.js';
import { readDenseArray } from './arrays.js';
import { NPC_MANAGER_BUILDING_TYPES,WORLD_TRAITS } from './npc-content.js';
import { isNpcLife, npcAge, type NpcLife } from './npc-life.js';
import { isHistoricalNpcHousehold, isNpcHousehold, type NpcHousehold } from './npc-household.js';
import { P7B_TRIAL } from './npc-generator.js';
import { CHARACTER_LIMITS } from '../character/catalog.js';
import { createWorldSession,isWorldSessionState } from './session.js';
import type { WorldResult,WorldSessionState } from './types.js';

import type { DifficultyId } from '../trial/difficulty.js';
import { NPC_NTR } from '../ntr/catalog.js';
import { isNpcNtr, isNpcBody } from '../ntr/invariants.js';
import type { NpcNtr, NpcBody } from '../ntr/types.js';
import type { NpcCondition } from '../condition/types.js';
import { isNpcCondition } from '../condition/invariants.js';

export interface TraitDefinition { id: string; name: string; summary: string }
// `character.occupation` is background only; the current post is `postTileId`.
export interface WorldNpc { character: NamedCharacter; traits: string[]; postTileId: string | null; postLead: boolean; life: NpcLife; household: NpcHousehold; interaction: NpcInteraction; intent: NpcIntent | null; arc: NpcArc; secret: NpcSecret | null; ntr: NpcNtr; body: NpcBody; condition: NpcCondition; raiders: Raiders | null }
export interface NpcWorldSessionState extends WorldSessionState { npcs: WorldNpc[]; bonds: NpcBond[] }

const CHARACTER_KEYS = ['id', 'name', 'gender', 'age', 'occupation', 'socialClass', 'legalStatus', 'needs', 'emotions', 'relationshipToPlayer', 'memories', 'skills', 'health'];
const GENDERS = ['female', 'male', 'other'];
const OCCUPATIONS = ['unassigned', 'worker', 'technician', 'doctor', 'farmer', 'security', 'manager', 'trader', 'advisor', 'governor'];
const SOCIAL_CLASSES = ['lower', 'common', 'skilled', 'administrative', 'elite'];
const LEGAL_STATUSES = ['citizen', 'free_resident', 'contract_bound', 'enslaved', 'prisoner', 'outsider'];
const text = (v: unknown): v is string => typeof v === 'string' && v.length > 0 && v.length <= 64 && v.trim() === v;
const stat = (v: unknown) => typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= 100;
const stats = (v: unknown, keys: readonly string[]) => hasWeeklyKeys(v, keys) && keys.every(k => stat(v[k]));
const oneOf = (v: unknown, values: readonly string[]) => typeof v === 'string' && values.includes(v);

export function managerSlotTileIds(city: TileTrialState): string[] {
  return city.tiles.filter(t => t.building && NPC_MANAGER_BUILDING_TYPES.includes(t.building.typeId)).map(t => t.id);
}

export interface NpcValidationIndex {
  slots: ReadonlySet<string>;
  buildings: ReadonlyMap<string, TrialBuilding | null>;
  beds: ReadonlyMap<string, number>;
}

// A load owns one city snapshot; its row and roster checks share these lookups.
export function createNpcValidationIndex(city: TileTrialState): NpcValidationIndex {
  const slots = new Set<string>(), buildings = new Map<string, TrialBuilding | null>();
  const beds = new Map<string, number>();
  for (const tile of city.tiles) {
    const building = tile.building;
    buildings.set(tile.id, building);
    beds.set(tile.id, building ? npcBeds(building.typeId, building.level) : 0);
    if (building && NPC_MANAGER_BUILDING_TYPES.includes(building.typeId)) slots.add(tile.id);
  }
  return { slots, buildings, beds };
}

// Validates one untrusted character record; list rules (unique ids, traits, posts) stay with the caller.
export function isNamedCharacterRecord(c: unknown): c is NamedCharacter {
  try {
    if (!hasWeeklyKeys(c, CHARACTER_KEYS) || !text(c.id) || !text(c.name) || !oneOf(c.gender, GENDERS) ||
        !Number.isSafeInteger(c.age) || (c.age as number) < 0 || !oneOf(c.occupation, OCCUPATIONS) ||
        !oneOf(c.socialClass, SOCIAL_CLASSES) || !oneOf(c.legalStatus, LEGAL_STATUSES) || !stat(c.health) ||
        !stats(c.needs, REQUIRED_NEEDS) || !stats(c.emotions, REQUIRED_EMOTIONS) || !stats(c.skills, REQUIRED_SKILLS) ||
        !stats(c.relationshipToPlayer, REQUIRED_RELATIONSHIP)) return false;
    // shortcut: memories must be empty until a WP writes them; then validate Memory keys.
    return readDenseArray(c.memories)?.length === 0;
  } catch { return false; }
}

// Validates untrusted data; `city` must already be a valid tile state.
export function isWorldNpcList(raw: unknown, city: TileTrialState, index?: NpcValidationIndex): raw is WorldNpc[] {
  return validNpcList(raw, city, false, true, index);
}

export function isHistoricalHouseholdNpcList(raw: unknown, city: TileTrialState): boolean {
  return validNpcList(raw, city, true);
}

export function isWorldNpcRecord(raw: unknown, city: TileTrialState, index?: NpcValidationIndex, heldSince?: number): raw is WorldNpc {
  return validNpcList([raw], city, false, false, index, true, heldSince);
}

// Called only after a refused complete roster. Prefixes omit the lead requirement:
// a helper may be stored before her lead, while capacities and rooms still apply.
export function firstInvalidWorldNpcId(npcs: readonly WorldNpc[], city: TileTrialState,
  index: NpcValidationIndex, requireLeads = true): string | undefined {
  const prefix: WorldNpc[] = [];
  for (const npc of npcs) {
    prefix.push(npc);
    if (!validNpcList(prefix, city, false, true, index, false)) return npc.character.id;
  }
  if (!requireLeads) return undefined;
  const teams = new Map<string, { first: string; leads: number }>();
  for (const npc of npcs) {
    if (npc.postTileId === null) continue;
    const team = teams.get(npc.postTileId) ?? { first: npc.character.id, leads: 0 };
    team.leads += Number(npc.postLead);
    teams.set(npc.postTileId, team);
  }
  return [...teams.values()].find(team => team.leads !== 1)?.first ?? npcs[0]?.character.id;
}

function validNpcList(raw: unknown, city: TileTrialState, historical: boolean, complete = true,
  index?: NpcValidationIndex, requireLeads = true, heldSince?: number): boolean {
  try {
    const list = readDenseArray(raw);
    if (!list || list.length > P7B_TRIAL.npcCap) return false;
    const context = index ?? createNpcValidationIndex(city);
    const { slots, buildings, beds } = context;
    const traitIds = WORLD_TRAITS.map(t => t.id), ids = new Set<string>(), posts = new Set<string>();
    const names = new Set<string>(), residents = new Map<string, number>(), counts = new Map<string, number>(), leads = new Map<string, number>();
    for (const npc of list) {
      const keys = ['character', 'traits', 'postTileId', 'life', 'household'];
      if (!hasWeeklyKeys(npc, historical ? keys : [...keys, 'interaction', 'intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead', 'raiders']) || !isNpcLife(npc.life)) return false;
      if (!historical && (!isRaiders(npc.raiders) || npc.raiders !== null &&
          (npc.raiders.homeWeek !== null && npc.raiders.homeWeek > city.world.week ||
           npc.raiders.wornOutUntil !== null && npc.raiders.wornOutUntil > city.world.week + NPC_CAMP.events.men.wornOutWeeks))) return false;
      if (!historical && (!isNpcInteraction(npc.interaction) ||
          !(npc.interaction.lastRefusedWeek === null || npc.interaction.lastRefusedWeek <= city.world.week) ||
          !(npc.intent === null || isNpcIntent(npc.intent) && npc.intent.week <= city.world.week) ||
          !isNpcArc(npc.arc) || npc.arc.stageWeek > city.world.week ||
          !(npc.secret === null || isNpcSecret(npc.secret) && npc.secret.sinceWeek <= city.world.week) ||
          !isNpcNtr(npc.ntr, city.world.week) || npc.raiders === null && npc.ntr.lanes.some(l => l.id === 'leader') ||
          !isNpcBody(npc.body) || !isNpcCondition(npc.condition, city.world.week, heldSince) ||
          !Object.values(npc.condition.gear).every(worn => worn === null || worn.itemId < (city.society?.items.nextItemId ?? 1)))) return false;
      const household = npc.household;
      const validateHousehold = historical ? isHistoricalNpcHousehold : isNpcHousehold;
      if (!validateHousehold(household)) return false;
      const c = npc.character, traits = readDenseArray(npc.traits);
      if (!isNamedCharacterRecord(c) || c.gender !== 'female' || c.age < CHARACTER_LIMITS.ageMin ||
          npcAge(npc.life, city.world.week) < CHARACTER_LIMITS.ageMin || !Number.isInteger(c.relationshipToPlayer.affection) ||
          ids.has(c.id) || names.has(c.name)) return false;
      const ntr = npc.ntr as NpcNtr;
      if (!historical && ntr.planned !== null && (household.home === 'estate-1' ||
          !ntr.strayed && Math.floor((c.relationshipToPlayer.affection + c.relationshipToPlayer.attraction) / 2) < NPC_NTR.gate.bondMin)) return false;
      if (c.legalStatus !== (household.status === 'slave' ? 'enslaved' : 'contract_bound') || household.boughtWeek > city.world.week) return false;
      if (!traits || !traits.every(t => oneOf(t, traitIds)) || new Set(traits).size !== traits.length) return false;
      const capacity = beds.get(household.home) ?? 0;
      const used = (residents.get(household.home) ?? 0) + 1;
      if (used > capacity) return false;
      residents.set(household.home, used);
      const post = npc.postTileId;
      if (!historical && (typeof npc.postLead !== 'boolean' || post === null && npc.postLead)) return false;
      if (post !== null && (household.home === 'estate-1' || typeof post !== 'string' || !slots.has(post) || historical && posts.has(post))) return false;
      ids.add(c.id); names.add(c.name); if (post !== null) {
        posts.add(post); const used = (counts.get(post) ?? 0) + 1; counts.set(post, used); leads.set(post, (leads.get(post) ?? 0) + Number(npc.postLead));
        const b = buildings.get(post); if (!historical && complete && (!b || used > postPlaces(b.typeId, b.level))) return false;
      }
    }
    if (!historical && complete && requireLeads && [...posts].some(id => leads.get(id) !== 1)) return false;
    return historical || !complete || isMansionState(city.society?.mansion, city, list as WorldNpc[]);
  } catch { return false; }
}

export function isNpcWorldSessionState(raw: unknown): raw is NpcWorldSessionState {
  try {
    return hasWeeklyKeys(raw, ['city', 'outside', 'npcs', 'bonds']) && isWorldSessionState({ city: raw.city, outside: raw.outside }) &&
      isWorldNpcList(raw.npcs, raw.city as TileTrialState) && isNpcBondList(raw.bonds, raw.npcs) &&
      raw.bonds.every(bond => bond.since <= (raw.city as TileTrialState).world.week);
  } catch { return false; }
}

// New Game owns no NPCs.
export function createNpcWorldSession(seed: unknown, difficulty: DifficultyId = 'normal'): WorldResult<NpcWorldSessionState> {
  const base = createWorldSession(seed, difficulty);
  if (!base.success) return base;
  return { success: true, value: { ...base.value, npcs: [], bonds: [] } };
}
