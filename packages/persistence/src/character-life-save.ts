import { upgradeV23Session, V23_RULESET } from './upgrade-v23.js';
import { upgradeV22Session, V22_RULESET } from './upgrade-v22.js';
import { hasWeeklyKeys,isCharacterLifeSessionState,isNtrEventPart,NPC_NTR,outsideProvenance,SOCIETY_RULESET,type CharacterLifeSessionState } from '@haven/core';
import { TILE_SAVE_MAX_BYTES } from './tile-trial-save.js';
import { captureSaveData,type WorldSaveFailure } from './world-session-save.js';
import { savedSessionWeek, upgradeV14Session, V14_RULESET } from './upgrade-v14.js';
import { upgradeV15Session, V15_RULESET } from './upgrade-v15.js';
import { upgradeV16Session, V16_RULESET } from './upgrade-v16.js';
import { upgradeV17Session, V17_RULESET } from './upgrade-v17.js';
import { upgradeV18Session, V18_RULESET } from './upgrade-v18.js';
import { upgradeV19Session, V19_RULESET } from './upgrade-v19.js';
import { upgradeV20Session, V20_RULESET } from './upgrade-v20.js';
import { upgradeV21Session, V21_RULESET } from './upgrade-v21.js';

// A separate format: NPC-world files never gain a Player and life files never load as NPC-world.
export const CHARACTER_LIFE_SAVE_FORMAT = 'haven.character-life-session.save';
const INCOMPATIBLE = 'Not a Character Life checkpoint of a supported version. No migration was performed.';
const OLD = 'This checkpoint is from an older version of Haven and can no longer be played. Start a New Game.';
const INVALID_STATE = 'Checkpoint must contain a valid complete Character Life session in Planning.';
const fail = (code: WorldSaveFailure['error']['code'], message: string): WorldSaveFailure => ({ success: false, error: { code, message } });
const tooLarge = (text: string) => text.length > TILE_SAVE_MAX_BYTES || new TextEncoder().encode(text).byteLength > TILE_SAVE_MAX_BYTES;

// The caller supplies a detached session or roster and its complete strict validator.
export function recoverV18NtrPlans<T>(snapshot: unknown, validate: (raw: unknown) => raw is T): snapshot is T {
  const recovered: Record<string, unknown>[] = [];
  const npcs: unknown = Array.isArray(snapshot) ? snapshot
    : snapshot && typeof snapshot === 'object' ? Object.getOwnPropertyDescriptor(snapshot, 'npcs')?.value : undefined;
  if (Array.isArray(npcs)) for (const npc of npcs) {
    const ntr: unknown = npc && typeof npc === 'object' ? Object.getOwnPropertyDescriptor(npc, 'ntr')?.value : undefined;
    if (!ntr || typeof ntr !== 'object' || Array.isArray(ntr)) continue;
    const planned: unknown = Object.getOwnPropertyDescriptor(ntr, 'planned')?.value;
    if (!hasWeeklyKeys(planned, ['week', 'kind', 'laneId', 'venue', 'part', 'absent']) ||
        typeof planned.part !== 'string' || !Object.hasOwn(NPC_NTR.body.parts, planned.part)) continue;
    const parts = planned.kind === 'harassment' ? NPC_NTR.body.harassmentParts : planned.kind === 'encounter' ? NPC_NTR.body.intimacyAct : null;
    if (parts && !isNtrEventPart(planned.kind, planned.part)) {
      planned.part = Object.keys(parts)[0]; recovered.push(ntr as Record<string, unknown>);
    }
  }
  if (!validate(snapshot)) return false;
  for (const ntr of recovered) { ntr.planned = null; ntr.choice = null; }
  return true;
}

export function serializeCharacterLifeSave(session: unknown): { success: true; text: string } | WorldSaveFailure {
  try {
    const snapshot = captureSaveData(session);
    const city = snapshot && typeof snapshot === 'object' ? Object.getOwnPropertyDescriptor(snapshot, 'city')?.value : undefined;
    if (city && typeof city === 'object' && (!Object.hasOwn(city, 'society') || Object.getOwnPropertyDescriptor(city, 'society')?.value?.rulesetId !== SOCIETY_RULESET)) return fail('INCOMPATIBLE_SAVE', OLD);
    if (!isCharacterLifeSessionState(snapshot)) return fail('INVALID_SAVE_STATE', INVALID_STATE);
    const text = JSON.stringify({ format: CHARACTER_LIFE_SAVE_FORMAT, schemaVersion: 1, cityRulesetId: SOCIETY_RULESET, state: snapshot });
    if (tooLarge(text)) return fail('SAVE_TOO_LARGE', 'Checkpoint exceeds the 1 MiB limit.');
    return { success: true, text };
  } catch { return fail('SAVE_FAILED', 'Could not export this checkpoint. Your game was preserved.'); }
}

export function deserializeCharacterLifeSave(text: unknown): { success: true; state: CharacterLifeSessionState } | WorldSaveFailure {
  try {
    if (typeof text !== 'string') return fail('INVALID_SAVE', 'Choose a Character Life checkpoint JSON file.');
    if (tooLarge(text)) return fail('SAVE_TOO_LARGE', 'Checkpoint exceeds the 1 MiB limit.');
    const value = JSON.parse(text) as Record<string, unknown> | null;
    if (!value || value.format !== CHARACTER_LIFE_SAVE_FORMAT || value.schemaVersion !== 1) {
      return fail('INCOMPATIBLE_SAVE', INCOMPATIBLE);
    }
    const version = value.cityRulesetId;
    if (!hasWeeklyKeys(value, ['format', 'schemaVersion', 'cityRulesetId', 'state'])) {
      return version === SOCIETY_RULESET ? fail('INVALID_SAVE_STATE', INVALID_STATE)
        : fail('INCOMPATIBLE_SAVE', version === V14_RULESET || version === V15_RULESET || version === V16_RULESET || version === V17_RULESET || version === V18_RULESET || version === V19_RULESET || version === V20_RULESET || version === V21_RULESET || version === V22_RULESET || version === V23_RULESET ? OLD : INCOMPATIBLE);
    }
    const state = value.state;
    if (version === V14_RULESET || version === V15_RULESET || version === V16_RULESET || version === V17_RULESET || version === V18_RULESET || version === V19_RULESET || version === V20_RULESET || version === V21_RULESET || version === V22_RULESET || version === V23_RULESET) {
      const upgraded = version === V14_RULESET ? upgradeV14Session(state, savedSessionWeek(state))
        : version === V15_RULESET ? upgradeV15Session(state, savedSessionWeek(state))
        : version === V16_RULESET ? upgradeV16Session(state, savedSessionWeek(state))
        : version === V17_RULESET ? upgradeV17Session(state, savedSessionWeek(state))
        : version === V18_RULESET ? upgradeV18Session(state, savedSessionWeek(state))
        : version === V19_RULESET ? upgradeV19Session(state, savedSessionWeek(state))
        : version === V20_RULESET ? upgradeV20Session(state, savedSessionWeek(state))
        : version === V21_RULESET ? upgradeV21Session(state, savedSessionWeek(state))
        : version === V22_RULESET ? upgradeV22Session(state, savedSessionWeek(state), true)
        : upgradeV23Session(state, savedSessionWeek(state), true);
      return upgraded ? { success: true, state: upgraded } : fail('INCOMPATIBLE_SAVE', OLD);
    }
    if (value.cityRulesetId !== SOCIETY_RULESET) return fail('INCOMPATIBLE_SAVE', OLD);
    const provenance = state && typeof state === 'object' ? outsideProvenance(Object.getOwnPropertyDescriptor(state, 'outside')?.value) : 'malformed';
    if (provenance === 'malformed') return fail('INVALID_SAVE_STATE', 'Checkpoint has malformed outside world provenance.');
    if (provenance === 'unsupported') return fail('INCOMPATIBLE_SAVE', 'Unsupported outside world generator or scenario. No migration was performed.');
    // JSON.parse owns this copy; every other malformed field still fails validation.
    if (!recoverV18NtrPlans(state, isCharacterLifeSessionState)) return fail('INVALID_SAVE_STATE', INVALID_STATE);
    return { success: true, state };
  } catch { return fail('INVALID_SAVE', 'Could not read a valid checkpoint JSON. Your game was preserved.'); }
}
