import {
  actionPointsLeft, hasWeeklyKeys, isLiveCharacterLifeSessionState, npcLevel, NPC_NTR,
  type CharacterLifeSessionState, type LaneId, type NtrEventKind,
  SCENE_OPEN, sceneOpen,
} from '@haven/core';
import type { CharacterLifeCommandResult } from './character-life-command.js';
import { trialSafe } from './tile-trial-week.js';

export const NTR_COMMAND_TYPES = ['NTR_CHOOSE', 'NTR_CONFRONT', 'NTR_BOUNDARY', 'NTR_LET_GO'] as const;
export type NtrCommandType = typeof NTR_COMMAND_TYPES[number];
const fail = (code: string, message: string): CharacterLifeCommandResult => ({ success: false, error: { code, message } });
const pending = () => fail('PENDING', 'Answer the pending refusal or notice first.');

export function executeNtrCommand(state: CharacterLifeSessionState, raw: Record<string, unknown>): CharacterLifeCommandResult {
  const type = raw.type as NtrCommandType;
  const fields = type === 'NTR_CHOOSE' ? ['choice'] : type === 'NTR_CONFRONT' ? ['confrontationId', 'answer']
    : type === 'NTR_BOUNDARY' ? ['laneId', 'kind', 'allowed'] : [];
  if (!hasWeeklyKeys(raw, ['type', 'expectedRevision', 'npcId', ...fields]) || typeof raw.npcId !== 'string' ||
      (type === 'NTR_CHOOSE' && raw.choice !== 'intervene' && raw.choice !== 'peek') ||
      (type === 'NTR_CONFRONT' && (typeof raw.confrontationId !== 'string' || (raw.answer !== 'plead' && raw.answer !== 'allow'))) ||
      (type === 'NTR_BOUNDARY' && (typeof raw.laneId !== 'string' || (raw.kind !== 'harassment' && raw.kind !== 'encounter') || typeof raw.allowed !== 'boolean')))
    return fail('INVALID_COMMAND', 'Choose a supported NTR command and its fields.');
  if (raw.expectedRevision !== state.city.revision) return fail('STALE_COMMAND', 'The plan changed. Refresh the action before retrying.');
  if (state.city.phase !== 'planning') return fail('FORBIDDEN', 'Read the report, then choose Plan next week.');
  const index = state.npcs.findIndex(npc => npc.character.id === raw.npcId);
  if (index < 0) return fail('UNKNOWN_NPC', 'Select a known NPC.');
  const source = state.npcs[index], ntr = source.ntr;
  const leaderCard = type === 'NTR_CONFRONT' && ntr.confrontations.some(card => card.id === raw.confrontationId && card.laneId === 'leader');
  if (leaderCard && raw.answer === 'allow') return fail('UNKNOWN_LANE', 'Select a known lane.');
  if (sceneOpen(state, source.character.id)) return { success: false, error: SCENE_OPEN };
  if (type === 'NTR_LET_GO') {
    if (ntr.letGo) return fail('ALREADY_LET_GO', 'She has already been let go.');
    if (state.player.actions.pending?.npcId === raw.npcId) return pending();
    if (npcLevel(ntr).tier !== 'corrupted') return fail('NOT_CORRUPTED', 'Let her go is available only at Corrupted.');
  } else {
    if (ntr.letGo && !leaderCard) return fail('LET_GO', 'She is no longer your partner.');
    if (type === 'NTR_CHOOSE') {
      if (state.player.actions.pending) return fail('REFUSAL_OPEN', 'Answer the pending refusal first.');
      if (!ntr.planned || ntr.planned.week !== state.player.actions.week) return fail('NO_EVENT', 'There is no warned event.');
      if (ntr.choice !== null) return fail('ALREADY_CHOSEN', 'This event already has a choice.');
      if (actionPointsLeft(state) === 0) return fail('NO_ACTION_POINTS', 'No action points remain this week.');
    }
    if ((type === 'NTR_BOUNDARY' || (type === 'NTR_CONFRONT' && raw.answer === 'allow')) &&
        (state.player.actions.pending || source.household.notice !== null)) return pending();
    if (type === 'NTR_CONFRONT' && !ntr.confrontations.some(card => card.id === raw.confrontationId))
      return fail('NO_CONFRONTATION', 'Select an unanswered confrontation.');
    if (type === 'NTR_BOUNDARY' && (raw.laneId === 'leader' || !ntr.lanes.some(lane => lane.id === raw.laneId)))
      return fail('UNKNOWN_LANE', 'Select a known lane.');
  }
  try {
    const next = structuredClone(state);
    next.npcs = next.npcs.map(npc => structuredClone(npc));
    const npc = next.npcs[index], owned = npc.ntr;
    const allow = (laneId: LaneId, kind: NtrEventKind, allowed: boolean) => {
      owned.boundaries[laneId] = { ...(owned.boundaries[laneId] ?? { harassment: false, encounter: false }), [kind]: allowed };
    };
    if (type === 'NTR_CHOOSE') {
      owned.choice = raw.choice as 'intervene' | 'peek';
      next.player.actions.entries.push({ seq: next.player.actions.entries.length, action: 'ntrChoose', npcId: npc.character.id, outcome: 'done' });
    } else if (type === 'NTR_CONFRONT') {
      const card = owned.confrontations.find(row => row.id === raw.confrontationId)!;
      if (raw.answer === 'allow') allow(card.laneId, card.kind, true);
      else {
        const lane = owned.lanes.find(row => row.id === card.laneId)!;
        lane.live = Math.max(lane.core, lane.live - NPC_NTR.pleas[Math.min(owned.pleas, NPC_NTR.pleas.length - 1)]);
        owned.pleas = trialSafe(owned.pleas + 1);
      }
      owned.confrontations = owned.confrontations.filter(row => row.id !== card.id);
    } else if (type === 'NTR_BOUNDARY') allow(raw.laneId as LaneId, raw.kind as NtrEventKind, raw.allowed as boolean);
    else {
      owned.letGo = true;
      owned.choice = null;
      owned.confrontations = [];
      if (npc.household.notice === 'request') npc.household.notice = null;
    }
    next.city.revision = trialSafe(next.city.revision + 1);
    if (isLiveCharacterLifeSessionState(next)) return { success: true, next };
  } catch { /* validation or overflow preserves the original session */ }
  return fail('EXECUTION_ERROR', 'The action failed validation; the original session was preserved.');
}
