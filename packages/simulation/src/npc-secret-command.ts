import {
  canSpendMoney, hasWeeklyKeys, isLiveCharacterLifeSessionState, NPC_BONDS, P7B_TRIAL,
  type CharacterLifeSessionState, type SecretAnswer,
  SCENE_OPEN, sceneOpen,
} from '@haven/core';
import type { CharacterLifeCommandResult } from './character-life-command.js';
import { trialSafe } from './tile-trial-week.js';

const fail = (code: string, message: string): CharacterLifeCommandResult => ({ success: false, error: { code, message } });
const clamp = (value: number) => Math.min(100, Math.max(0, Math.trunc(value)));

export function answerSecret(state: CharacterLifeSessionState, raw: unknown): CharacterLifeCommandResult {
  try {
    if (!hasWeeklyKeys(raw, ['type', 'expectedRevision', 'npcId', 'answer']))
      return fail('INVALID_COMMAND', 'Choose Accept, Punish or Use for a revealed secret.');
    const { npcId, answer, expectedRevision } = raw;
    if (typeof npcId !== 'string' || (answer !== 'accept' && answer !== 'punish' && answer !== 'use'))
      return fail('INVALID_COMMAND', 'Choose Accept, Punish or Use for a revealed secret.');
    if (expectedRevision !== state.city.revision) return fail('STALE_COMMAND', 'The plan changed. Refresh the action before retrying.');
    if (state.city.phase !== 'planning') return fail('FORBIDDEN', 'Read the report, then choose Plan next week.');
    const index = state.npcs.findIndex(npc => npc.character.id === npcId);
    if (index < 0) return fail('UNKNOWN_NPC', 'Select a known NPC.');
    if (state.player.actions.pending?.npcId === npcId) return fail('REFUSAL_OPEN', 'Answer the pending refusal first.');
    if (sceneOpen(state, npcId)) return { success: false, error: SCENE_OPEN };
    const secret = state.npcs[index].secret;
    if (!secret || !secret.revealed) return fail('NO_SECRET', 'This NPC has no revealed secret.');
    if (secret.answer !== null) return fail('ALREADY_ANSWERED', 'This secret has already been answered.');
    const effects = NPC_BONDS.secrets.answers[secret.id][answer as SecretAnswer];
    const money = (effects.wages ?? 0) * P7B_TRIAL.wageMilli[0];
    if (money < 0 && !canSpendMoney(state.player.purse, -money)) return fail('NO_MONEY', 'Not enough Money.');

    const next = structuredClone(state);
    next.npcs = next.npcs.map(npc => structuredClone(npc));
    const npc = next.npcs[index], relationship = npc.character.relationshipToPlayer;
    npc.life.history.counters = { ...npc.life.history.counters };
    for (const [key, delta] of Object.entries(effects)) {
      if (key === 'wages') next.player.purse.moneyMilli = trialSafe(next.player.purse.moneyMilli + money);
      else if (key === 'mind') npc.life.mind = clamp(npc.life.mind + delta);
      else if (key === 'obedience') npc.household.obedience = clamp(npc.household.obedience + delta);
      else {
        const stat = key as keyof typeof relationship;
        relationship[stat] = clamp(relationship[stat] + delta);
      }
    }
    npc.secret!.answer = answer;
    const counter = 'secret.' + answer, counters = npc.life.history.counters;
    npc.life.history.counters = { ...counters, [counter]: trialSafe((counters[counter] ?? 0) + 1) };
    next.city.revision = trialSafe(next.city.revision + 1);
    if (isLiveCharacterLifeSessionState(next)) return { success: true, next };
  } catch { /* a rejected answer never publishes its detached records */ }
  return fail('EXECUTION_ERROR', 'The action failed validation; the original session was preserved.');
}
