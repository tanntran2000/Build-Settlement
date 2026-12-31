import { isLordRoad, isNpcBondList } from '../bonds/invariants.js';
import { hasCampActionProof, hasCampBondProof, isCamp } from '../camp/invariants.js';
import { hasCampHomeProof } from '../camp/home.js';
import { hasWanderLogProof, isWanderRecord, isWanderState } from '../wander/invariants.js';
import { NPC_LIPSTICK } from '../lipstick/catalog.js';
import { isClueScene, isClueSceneRecord, isLipPrints } from '../lipstick/invariants.js';
import { PURSE_TRIAL } from './purse.js';
import { validTrainingCount } from '../mansion/rules.js';
import { isPlayerNeeds } from '../mansion/invariants.js';
import { isPlayerActionLog } from '../interaction/invariants.js';
export { PURSE_TRIAL } from './purse.js';
import { hasWeeklyKeys } from '../domain/canonical-state.js';
import type { NamedCharacter } from '../domain/character.js';
import { createSocietyState } from '../trial/society.js';
import { isTileTrialState } from '../trial/state.js';
import { hasAcquisitionRosterProof } from '../trial/acquisition-replay.js';
import { readDenseArray } from '../world/arrays.js';
import { isNamedCharacterRecord,isNpcWorldSessionState,isWorldNpcList,type WorldNpc } from '../world/npc.js';
import { isWorldSessionState } from '../world/session.js';
import {
BUILDS,
EYE_COLORS,FACE_FEATURES,FACE_SHAPES,HAIR_COLORS,HAIR_LENGTHS,HAIR_STYLES,HAIR_TEXTURES,
CHARACTER_LIMITS as L,
OUTFITS,PLACES,PLAYER_CHARACTER_ID,PLAYER_PROFESSIONS,REGIONS,SKIN_TONES,UPBRINGINGS,
} from './catalog.js';
import type { CharacterLifeSessionState,CharacterProfile,PlayerCharacter } from './types.js';

const ids = (list: readonly { id: string }[]) => list.map(w => w.id);
const oneOf = (v: unknown, values: readonly string[]) => typeof v === 'string' && values.includes(v);
// Same trimmed-equal rule as NPC names (world/npc.ts); null means absent.
const optText = (v: unknown, max: number) => v === null || (typeof v === 'string' && v.length > 0 && v.length <= max && v.trim() === v);
const axis = (v: unknown) => typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= 100;
const int = (v: unknown, [min, max]: readonly [number, number]) => Number.isSafeInteger(v) && (v as number) >= min && (v as number) <= max;
// Required keys plus optional ones that may be present; nothing else.
const keysOf = (v: unknown, required: string[], optional: string[] = []): v is Record<string, unknown> =>
  hasWeeklyKeys(v, [...required, ...optional.filter(k => typeof v === 'object' && v !== null && Object.hasOwn(v, k))]);
const adult = (c: NamedCharacter) => c.age >= L.ageMin;
const inAgeRange = (c: NamedCharacter) => c.age >= L.ageMin && c.age <= L.ageMax;
const { levyMaxPercent } = PURSE_TRIAL;
const balanceRange = [0, Number.MAX_SAFE_INTEGER] as const;
const DISCLOSURES = ['known', 'unknown'];

// `character` must already be a valid NamedCharacter; `raw` is untrusted.
export function isCharacterProfile(raw: unknown, character: NamedCharacter): raw is CharacterProfile {
  try {
    if (!keysOf(raw, ['id', 'identity', 'traits', 'appearance'], ['private']) || raw.id !== character.id) return false;
    const { identity: i, traits: t, appearance: a } = raw;
    if (!keysOf(i, ['birthName', 'label', 'pronouns', 'birthplaceId', 'origin', 'currentLocationId', 'biography']) ||
        !optText(i.birthName, L.nameMax) || !optText(i.label, L.labelMax) || !optText(i.biography, L.biographyMax) ||
        !oneOf(i.pronouns, ['she', 'he', 'they']) || !PLACES.some(p => p.id === i.birthplaceId && p.regionId !== null) ||
        !oneOf(i.currentLocationId, ids(PLACES)) || !keysOf(i.origin, ['regionId', 'upbringing']) ||
        !oneOf(i.origin.regionId, ids(REGIONS)) || !oneOf(i.origin.upbringing, ids(UPBRINGINGS))) return false;
    if (!keysOf(t, ['attractiveness', 'learningAptitude', 'warmth'], ['intimacyKnowledge']) ||
        ![t.attractiveness, t.learningAptitude, t.warmth].every(axis) || (Object.hasOwn(t, 'intimacyKnowledge') && !axis(t.intimacyKnowledge))) return false;
    if (!keysOf(a, ['presentation', 'skinTone', 'eyeColor', 'hair', 'face', 'build', 'heightCm', 'weightKg', 'outfit'], ['measurements']) ||
        !oneOf(a.presentation, ['feminine', 'masculine', 'androgynous']) || !oneOf(a.skinTone, ids(SKIN_TONES)) || !oneOf(a.eyeColor, ids(EYE_COLORS)) ||
        !oneOf(a.build, ids(BUILDS)) || !int(a.heightCm, L.heightCm) || !int(a.weightKg, L.weightKg) ||
        !(a.outfit === 'role_default' || oneOf(a.outfit, ids(OUTFITS)))) return false;
    const h = a.hair, f = a.face;
    if (!keysOf(h, ['color', 'length', 'texture', 'style']) || !oneOf(h.color, ids(HAIR_COLORS)) || !oneOf(h.length, ids(HAIR_LENGTHS)) ||
        !oneOf(h.texture, ids(HAIR_TEXTURES)) || !oneOf(h.style, ids(HAIR_STYLES))) return false;
    if (!keysOf(f, ['shape', 'features']) || !oneOf(f.shape, ids(FACE_SHAPES))) return false;
    const features = readDenseArray(f.features);
    if (!features || features.length > L.faceFeaturesMax ||
        !features.every(x => oneOf(x, ids(FACE_FEATURES))) || new Set(features).size !== features.length) return false;
    if (Object.hasOwn(a, 'measurements')) {
      const m = a.measurements;
      if (!keysOf(m, ['chestCm', 'waistCm', 'hipsCm', 'disclosure']) || !int(m.chestCm, L.chestCm) || !int(m.waistCm, L.waistCm) ||
          !int(m.hipsCm, L.hipsCm) || !oneOf(m.disclosure, DISCLOSURES)) return false;
    }
    if (Object.hasOwn(raw, 'private')) {
      const p = raw.private;
      if (!keysOf(p, ['intimateHistory']) || !keysOf(p.intimateHistory, ['value', 'disclosure']) ||
          !oneOf(p.intimateHistory.value, ['none', 'some']) || !oneOf(p.intimateHistory.disclosure, DISCLOSURES)) return false;
    }
    // Adult policy: absence is required under 18, not zero.
    return adult(character) || !(Object.hasOwn(t, 'intimacyKnowledge') || Object.hasOwn(raw, 'private'));
  } catch { return false; }
}

function hasPlayerIdentity(raw: Record<string, unknown>): boolean {
  const c = raw.character;
  if (!isNamedCharacterRecord(c) || c.id !== PLAYER_CHARACTER_ID || !PLAYER_PROFESSIONS.includes(c.occupation) || !inAgeRange(c) ||
      !isCharacterProfile(raw.profile, c)) return false;
  const p = raw.profile;
  return p.appearance.measurements?.disclosure !== 'unknown' && p.private?.intimateHistory.disclosure !== 'unknown';
}

// Used by the storage reader only to validate records before old-ruleset refusal.
export function isHistoricalPlayerCharacter(raw: unknown, withPurse = false): boolean {
  try {
    return keysOf(raw, withPurse ? ['character', 'profile', 'purse'] : ['character', 'profile']) &&
      hasPlayerIdentity(raw) && (!withPurse || hasValidPurse(raw.purse));
  } catch { return false; }
}

export function isPlayerCharacter(raw: unknown): raw is PlayerCharacter {
  try {
    return keysOf(raw, ['character', 'profile', 'purse', 'needs', 'actions', 'road', 'prints', 'scene', 'wander']) && hasPlayerIdentity(raw) &&
      isPlayerNeeds(raw.needs) && hasValidPurse(raw.purse) && isPlayerActionLog(raw.actions) && isLordRoad(raw.road) &&
      isWanderRecord(raw.wander, raw.actions.week) &&
      isLipPrints(raw.prints, raw.actions.week, [...new Set([...NPC_LIPSTICK.regions.date, ...NPC_LIPSTICK.regions.intimacy])]) &&
      isClueSceneRecord(raw.scene, raw.actions.week);
  } catch { return false; }
}

function hasValidPurse(purse: unknown): boolean {
    if (!keysOf(purse, ['moneyMilli', 'levyPercent', 'donatedThisWeekMilli', 'robbery']) ||
        !int(purse.moneyMilli, balanceRange) || !int(purse.levyPercent, [0, levyMaxPercent]) ||
        !int(purse.donatedThisWeekMilli, balanceRange)) return false;
    const robbery = purse.robbery;
    return robbery === null || (keysOf(robbery, ['id', 'week', 'excessMilli']) &&
      typeof robbery.id === 'string' && robbery.id !== '' && robbery.id.trim() === robbery.id &&
      int(robbery.week, balanceRange) && int(robbery.excessMilli, balanceRange) &&
      (robbery.excessMilli as number) <= (purse.moneyMilli as number));
}

export function isCharacterLifeSessionState(raw: unknown): raw is CharacterLifeSessionState {
  try {
    if (!keysOf(raw, ['city', 'outside', 'npcs', 'bonds', 'player', 'profiles', 'camp']) ||
        !isNpcWorldSessionState({ city: raw.city, outside: raw.outside, npcs: raw.npcs, bonds: raw.bonds })) return false;
    const npcs = raw.npcs as WorldNpc[];
    const city = raw.city as CharacterLifeSessionState['city'];
    const camp = raw.camp;
    if (!isCamp(camp, city, npcs) || !hasCampBondProof(camp, raw.bonds as CharacterLifeSessionState['bonds'], npcs) || !hasCharacterLifeProfiles(raw, npcs, camp) || !hasCampActionProof(camp, (raw.player as PlayerCharacter).actions, city.world.week)) return false;
    if (!hasCampHomeProof(raw as unknown as CharacterLifeSessionState)) return false;
    if (city.society && !hasAcquisitionRosterProof(city, [...npcs, ...camp.held.map(row => row.npc)])) return false;
    return !city.society || Object.keys(city.society.items.equipped).every(owner =>
      owner === PLAYER_CHARACTER_ID || npcs.some(npc => npc.character.id === owner) || camp.held.some(row => row.npc.character.id === owner));
  } catch { return false; }
}

export function isLiveCharacterLifeSessionState(raw: unknown): raw is CharacterLifeSessionState {
  try {
    if (!keysOf(raw, ['city', 'outside', 'npcs', 'bonds', 'player', 'profiles', 'camp'])) return false;
    const city = raw.city;
    // Preflight descriptors before the legacy tile guard iterates potentially hostile indices.
    if (!keysOf(city, ['world', 'revision', 'phase', 'tiles', 'happiness'], ['goodsStock', 'society']) || readDenseArray(city.tiles) === null ||
        !isTileTrialState(city) || !isWorldSessionState({ city: createSocietyState(), outside: raw.outside }) ||
        !isWorldNpcList(raw.npcs, city) || !isNpcBondList(raw.bonds, raw.npcs) ||
        !raw.bonds.every(bond => bond.since <= city.world.week)) return false;
    const camp = raw.camp;
    return isCamp(camp, city, raw.npcs) && hasCampBondProof(camp, raw.bonds, raw.npcs) && hasCharacterLifeProfiles(raw, raw.npcs, camp) && hasCampActionProof(camp, (raw.player as PlayerCharacter).actions, city.world.week) && hasCampHomeProof(raw as unknown as CharacterLifeSessionState);
  } catch { return false; }
}

// NPC structure and density must be validated before checking aligned character profiles.
function hasCharacterLifeProfiles(raw: Record<string, unknown>, npcs: WorldNpc[], camp: CharacterLifeSessionState['camp']): boolean {
  if (!isPlayerCharacter(raw.player) || !validTrainingCount(raw.city as CharacterLifeSessionState['city'], npcs, raw.player.needs.trainingSkill)) return false;
  const city = raw.city as CharacterLifeSessionState['city'];
  const wanderNpcs = [...npcs, ...camp.held.map(row => row.npc)];
  if (!isWanderState(raw.player.wander, { city, npcs: wanderNpcs }) ||
      !hasWanderLogProof(raw.player.wander, { city, npcs: wanderNpcs, actions: raw.player.actions })) return false;
  if (!isClueScene(raw.player.scene, { city, npcs }) ||
      !isLipPrints(raw.player.prints, city.world.week, [...new Set([...NPC_LIPSTICK.regions.date, ...NPC_LIPSTICK.regions.intimacy])])) return false;
  // The condom of an open refusal may be gone by now, but it cannot be an item that does not exist yet.
  const condom = raw.player.actions.pending?.condom;
  if (condom !== undefined && condom >= ((raw.city as CharacterLifeSessionState['city']).society?.items.nextItemId ?? 1)) return false;
  const profiles = readDenseArray(raw.profiles);
  return !!profiles && profiles.length === npcs.length &&
    npcs.every((n, i) => inAgeRange(n.character) && n.character.id !== PLAYER_CHARACTER_ID && isCharacterProfile(profiles[i], n.character));
}
