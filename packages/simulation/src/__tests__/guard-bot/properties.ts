import { createHash } from 'node:crypto';
import { isLiveCharacterLifeSessionState, type CharacterLifeSessionState } from '@haven/core';
import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '@haven/persistence';
import type { CharacterLifeCommandResult } from '../../character-life-command.js';
import * as observation from '../../character-life-observation.js';
import type { GuardFailure } from './types.js';

export function saveText(session: CharacterLifeSessionState): string {
  const result = serializeCharacterLifeSave(session);
  if (!result.success) throw Error(result.error.code + ': ' + result.error.message);
  return result.text;
}

export function saveHash(session: CharacterLifeSessionState): string {
  return createHash('sha256').update(JSON.stringify(session), 'utf8').digest('hex');
}

function failure(property: GuardFailure['property'], message: string): GuardFailure {
  return { property, step: 0, message };
}

function headcount(state: CharacterLifeSessionState): { cohorts: number; npcs: number } {
  const settlement = state.city.world.settlements[state.city.world.activeSettlementId!];
  return { cohorts: settlement.cohorts.reduce((sum, cohort) => sum + cohort.count, 0),
    npcs: new Set(state.npcs.map(npc => npc.character.id)).size };
}

// This oracle reads transaction/report evidence, never the observed headcount delta.
export function checkHeadcount(before: CharacterLifeSessionState, raw: unknown,
  result: Extract<CharacterLifeCommandResult, { success: true }>): GuardFailure | null {
  const command = raw !== null && typeof raw === 'object' ? raw as Record<string, unknown> : {};
  const type = typeof command.type === 'string' ? command.type : 'MALFORMED';
  let allowedCohorts = 0, allowedNpcs = 0;
  if (type === 'BUY_NPC') allowedNpcs = 1;
  else if (type === 'SELL_NPC' || type === 'RELEASE_NPC' ||
    (type === 'ANSWER_NOTICE' && command.choice === 'release')) allowedNpcs = -1;
  else if (type === 'BID_NPC') {
    const opening = before.city.society!.acquisition.lots.find(lot => lot.source === command.source);
    const closing = result.next.city.society!.acquisition.lots.find(lot => lot.source === command.source);
    if (opening?.status === 'open' && closing?.status === 'won') allowedNpcs = 1;
  } else if (type === 'END_WEEK') {
    const report = result.report;
    // Bought/sold/released are summaries of commands already counted earlier this week.
    allowedCohorts = (report?.immigration?.arrivals ?? 0) - (report?.crimeEvent?.event?.soldiersKilled ?? 0);
    allowedNpcs = -(report?.household?.left.length ?? 0) - (report?.crimeEvent?.wifeSaved ? 1 : 0);
  }
  const opening = headcount(before), closing = headcount(result.next);
  const cohorts = closing.cohorts - opening.cohorts, npcs = closing.npcs - opening.npcs;
  const actual = cohorts + npcs, allowed = allowedCohorts + allowedNpcs;
  if (actual !== allowed) return failure('P1', `Headcount changed by ${actual}; ${type} allows ${allowed}.`);
  return cohorts === allowedCohorts && npcs === allowedNpcs ? null
    : failure('P1', `Headcount components disagree with ${type} budget.`);
}

// This checker has no run position; the loop attaches its one-based step.
export function checkStep(before: CharacterLifeSessionState, beforeText: string,
  result: CharacterLifeCommandResult | { thrown: unknown }, observe: boolean): GuardFailure | null {
  if (!('thrown' in result) && result.success) {
    if (!isLiveCharacterLifeSessionState(result.next))
      return failure('P1', 'Successful command returned an invalid live session.');
    if (result.next.city.phase === 'planning') {
      try {
        const decoded = deserializeCharacterLifeSave(saveText(result.next));
        if (!decoded.success || !isLiveCharacterLifeSessionState(decoded.state))
          return failure('P1', 'Successful command returned a checkpoint that could not be loaded.');
      } catch (error) { return failure('P1', 'Successful command could not be saved: ' + String(error)); }
    }
  }
  if (JSON.stringify(before) !== beforeText) return failure('P2', 'Command changed its input.');
  if ('thrown' in result) {
    if (result.thrown instanceof TypeError && /read.?only|frozen|not extensible/i.test(result.thrown.message))
      return failure('P2', 'Command attempted to write frozen input.');
    return failure('P6', 'Command threw: ' + String(result.thrown));
  }
  if (!result.success) {
    if (typeof result.error?.code !== 'string' || !result.error.code.trim() ||
        typeof result.error?.message !== 'string' || !result.error.message.trim())
      return failure('P3', 'Refusal must contain a non-empty code and message.');
    return null;
  }
  if (observe) {
    try { observation.observeCharacterLife(result.next, result.report ?? null); }
    catch (error) { return failure('P6', 'Observation threw: ' + String(error)); }
  }
  return null;
}
