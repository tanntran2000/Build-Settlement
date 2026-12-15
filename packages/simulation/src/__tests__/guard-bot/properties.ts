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
