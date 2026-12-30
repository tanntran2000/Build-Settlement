import { upgradeV23NpcWorldSession, V23_RULESET } from '@haven/persistence';
import { upgradeV22NpcWorldSession, V22_RULESET } from '@haven/persistence';
import { isNpcWorldSessionState, isWorldNpcList, type NpcWorldSessionState } from '@haven/core';
import { captureSaveData, savedCityRuleset, upgradeV14NpcWorldSession, upgradeV15NpcWorldSession, upgradeV16NpcWorldSession, upgradeV17NpcWorldSession, upgradeV18NpcWorldSession, upgradeV19NpcWorldSession, upgradeV20NpcWorldSession, upgradeV21NpcWorldSession, V14_RULESET, V15_RULESET, V16_RULESET, V17_RULESET, V18_RULESET, V19_RULESET, V20_RULESET, V21_RULESET } from '@haven/persistence';
import { prepareWorldSessionLoad } from './world-session.js';

type Failure = { success: false; message: string };
const fail = (message: string): Failure => ({ success: false, message });

// One detached capture feeds city, outside and npcs, so all three come from the same validated data.
export function prepareNpcWorldSessionLoad(live: NpcWorldSessionState, loaded: unknown, expectedRevision: number): { success: true; next: NpcWorldSessionState } | Failure {
  try {
    const snapshot = captureSaveData(loaded);
    const version = savedCityRuleset(snapshot);
    const captured = version === V14_RULESET ? upgradeV14NpcWorldSession(snapshot) : version === V15_RULESET ? upgradeV15NpcWorldSession(snapshot) : version === V16_RULESET ? upgradeV16NpcWorldSession(snapshot) : version === V17_RULESET ? upgradeV17NpcWorldSession(snapshot) : version === V18_RULESET ? upgradeV18NpcWorldSession(snapshot) : version === V19_RULESET ? upgradeV19NpcWorldSession(snapshot) : version === V20_RULESET ? upgradeV20NpcWorldSession(snapshot) : version === V21_RULESET ? upgradeV21NpcWorldSession(snapshot) : version === V22_RULESET ? upgradeV22NpcWorldSession(snapshot) : version === V23_RULESET ? upgradeV23NpcWorldSession(snapshot) : snapshot;
    if (!isNpcWorldSessionState(captured)) return fail('Checkpoint must contain a valid complete NPC world session in Planning.');
    const prepared = prepareWorldSessionLoad({ city: live.city, outside: live.outside }, { city: captured.city, outside: captured.outside }, expectedRevision);
    if (!prepared.success) return prepared;
    const npcs = structuredClone(captured.npcs);
    return isWorldNpcList(npcs, prepared.next.city) ? { success: true, next: { ...prepared.next, npcs, bonds: structuredClone(captured.bonds) } } : fail('Checkpoint NPC posts do not match its city.');
  } catch { return fail('Could not prepare the NPC world checkpoint. Your game was preserved.'); }
}
