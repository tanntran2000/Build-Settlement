import { upgradeV23WorldSession, V23_RULESET } from '@haven/persistence';
import { upgradeV22WorldSession, V22_RULESET } from '@haven/persistence';
import { isWorldSessionState, type WorldSessionState } from '@haven/core';
import { captureSaveData, savedCityRuleset, upgradeV14WorldSession, upgradeV15WorldSession, upgradeV16WorldSession, upgradeV17WorldSession, upgradeV18WorldSession, upgradeV19WorldSession, upgradeV20WorldSession, upgradeV21WorldSession, V14_RULESET, V15_RULESET, V16_RULESET, V17_RULESET, V18_RULESET, V19_RULESET, V20_RULESET, V21_RULESET } from '@haven/persistence';
import { executeTileTrialCommand } from '@haven/simulation';

type Failure = { success: false; message: string };
const fail = (message: string): Failure => ({ success: false, message });

export function prepareWorldSessionLoad(live: WorldSessionState, loaded: unknown, expectedRevision: number): { success: true; next: WorldSessionState } | Failure {
  try {
    const snapshot = captureSaveData(loaded);
    const version = savedCityRuleset(snapshot);
    const captured = version === V14_RULESET ? upgradeV14WorldSession(snapshot) : version === V15_RULESET ? upgradeV15WorldSession(snapshot) : version === V16_RULESET ? upgradeV16WorldSession(snapshot) : version === V17_RULESET ? upgradeV17WorldSession(snapshot) : version === V18_RULESET ? upgradeV18WorldSession(snapshot) : version === V19_RULESET ? upgradeV19WorldSession(snapshot) : version === V20_RULESET ? upgradeV20WorldSession(snapshot) : version === V21_RULESET ? upgradeV21WorldSession(snapshot) : version === V22_RULESET ? upgradeV22WorldSession(snapshot) : version === V23_RULESET ? upgradeV23WorldSession(snapshot) : snapshot;
    if (!isWorldSessionState(captured)) return fail('Checkpoint must contain a valid complete world session in Planning.');
    const result = executeTileTrialCommand(live.city, { type: 'LOAD_TRIAL', expectedRevision, snapshot: captured.city });
    return result.success ? { success: true, next: { city: result.nextState, outside: captured.outside } } : fail(result.error.message);
  } catch { return fail('Could not prepare the world checkpoint. Your game was preserved.'); }
}
