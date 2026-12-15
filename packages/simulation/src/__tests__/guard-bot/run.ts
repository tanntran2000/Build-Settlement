import { createCharacterLifeSession, DEFAULT_PLAYER_DRAFT, createSeededRandom, deepFreeze,
  crisisOptions, societyPopulation, RECIPES, type CharacterLifeSessionState } from '@haven/core';
import { deserializeCharacterLifeSave } from '@haven/persistence';
import * as game from '../../character-life-command.js';
import * as commands from './commands.js';
import * as properties from './properties.js';
import type { Execute, GuardFailure, GuardResult, GuardRun, ReplayFile } from './types.js';

export function startSession(run: GuardRun): CharacterLifeSessionState {
  if (!Number.isSafeInteger(run.seed) || run.seed < 0 || run.seed > 0xffffffff ||
      !Number.isSafeInteger(run.weeks) || run.weeks < 1 || !['normal', 'easy'].includes(run.difficulty))
    throw Error('Invalid guard run.');
  const result = createCharacterLifeSession(run.seed, { ...structuredClone(DEFAULT_PLAYER_DRAFT), currentName: 'Guard Keeper' }, run.difficulty);
  if (!result.success) throw Error('Guard start failed: ' + result.error.code + ': ' + result.error.message);
  return result.value;
}

function typeOf(raw: unknown): string {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) return 'MALFORMED';
  const type: unknown = Object.getOwnPropertyDescriptor(raw, 'type')?.value;
  return typeof type === 'string' && (commands.ALL_COMMAND_TYPES as readonly string[]).includes(type) ? type : 'MALFORMED';
}

function finishWeek(state: CharacterLifeSessionState): unknown {
  const society = state.city.society!, card = society.pendingCard;
  const base = { expectedRevision: state.city.revision };
  if (card) {
    const stock = state.city.world.settlements[state.city.world.activeSettlementId!].inventory;
    const option = crisisOptions(card.kind, { population: societyPopulation(society), goldMilli: stock.gold,
      security: society.order.security, promisePending: society.crisis.promise !== null }).find(row => row.available);
    if (!option) throw Error('Pending crisis has no enabled answer.');
    return { type: 'CHOOSE_CARD_OPTION', ...base, cardId: card.id, option: option.option };
  }
  if (state.player.purse.robbery) return { type: 'ANSWER_ROBBERY', ...base, option: 'let-go' };
  if (state.player.actions.pending) return { type: 'ANSWER_REFUSAL', ...base, choice: 'accept' };
  return { type: 'END_WEEK', ...base, expectedWeek: state.city.world.week };
}

function refusalProbe(before: CharacterLifeSessionState, raw: unknown, execute: Execute): GuardFailure | null {
  const probe = structuredClone(before), hash = properties.saveHash(probe);
  let thrown: { value: unknown } | undefined;
  try { execute(probe, structuredClone(raw)); } catch (error) { thrown = { value: error }; }
  if (properties.saveHash(probe) !== hash)
    return { property: 'P2', step: 0, message: 'refusal changed its unfrozen input' };
  return thrown ? { property: 'P6', step: 0, message: 'Command threw: ' + String(thrown.value) } : null;
}

function workshopReason(state: CharacterLifeSessionState, raw: unknown): string {
  if (raw === null || typeof raw !== 'object') return 'invalid-command';
  const id: unknown = Object.getOwnPropertyDescriptor(raw, 'tileId')?.value;
  const recipeId: unknown = Object.getOwnPropertyDescriptor(raw, 'recipeId')?.value;
  if (typeof id !== 'string') return 'invalid-tile-id';
  const tile = state.city.tiles.find(row => row.id === id);
  if (!tile) return 'unknown-tile';
  const b = tile.building;
  if (!b) return 'no-building';
  if (!b.enabled) return 'disabled:' + b.typeId;
  const recipe = typeof recipeId === 'string' && Object.hasOwn(RECIPES, recipeId) ? RECIPES[recipeId] : undefined;
  if (!recipe) return 'unknown-recipe';
  return (recipe.workshops as readonly string[]).includes(b.typeId) ? 'enabled-compatible' : 'wrong-kind:' + b.typeId;
}

export function runGuard(run: GuardRun,
  opts: { execute?: Execute; commands?: unknown[]; reloadAt?: number;
    onRefusal?: (type: string, code: string, message: string, step: number, detail?: string) => void } = {}): GuardResult {
  let state = startSession(run), actions = 0, reportDrawn = false, mustProbeFall = false;
  const random = createSeededRandom(run.seed), execute = opts.execute ?? game.executeCharacterLifeCommand;
  const result: GuardResult = { commands: [], hashes: [], coverage: Object.fromEntries(
    [...commands.ALL_COMMAND_TYPES, 'MALFORMED'].map(type => [type, { tried: 0, accepted: 0 }])),
  weeksPlayed: 0, fallen: false, failure: null };
  if (opts.reloadAt !== undefined && (!Number.isSafeInteger(opts.reloadAt) || opts.reloadAt < 1))
    throw Error('reloadAt must be a positive step.');
  while (mustProbeFall || result.weeksPlayed < run.weeks) {
    // A supplied tape is finite and never falls back to the generator.
    if (opts.commands && result.commands.length >= opts.commands.length) break;
    let raw: unknown;
    if (opts.commands) raw = structuredClone(opts.commands[result.commands.length]);
    else if (mustProbeFall) raw = commands.drawCommand(state, random);
    else if (state.city.phase === 'report') {
      if (!reportDrawn && random() < 0.25) raw = commands.drawMalformed(state, random);
      else raw = { type: 'NEXT_WEEK', expectedRevision: state.city.revision };
      reportDrawn = true;
    } else raw = actions >= 12 ? finishWeek(state) : commands.drawCommand(state, random);

    const before = deepFreeze(structuredClone(state)), beforeText = JSON.stringify(before);
    result.commands.push(structuredClone(raw));
    const step = result.commands.length, type = typeOf(raw);
    result.coverage[type].tried++;
    let outcome: game.CharacterLifeCommandResult | { thrown: unknown };
    try { outcome = execute(before, raw); } catch (error) { outcome = { thrown: error }; }
    let failure = properties.checkStep(before, beforeText, outcome, true);
    if (!('thrown' in outcome) && !outcome.success) {
      // Diagnostics count the played command once, never its unfrozen mutation probe.
      const detail = opts.onRefusal && type === 'PLACE_CRAFT_ORDER' && outcome.error.code === 'NO_WORKSHOP'
        ? workshopReason(before, raw) : undefined;
      opts.onRefusal?.(type, outcome.error.code, outcome.error.message, step, detail);
      const probe = refusalProbe(before, raw, execute);
      if (probe && (probe.property === 'P2' || !failure)) failure = probe;
    }
    if (!('thrown' in outcome) && outcome.success) result.coverage[type].accepted++;
    if (!failure && !('thrown' in outcome) && outcome.success) state = outcome.next;
    result.hashes.push(properties.saveHash(state));
    if (failure) { result.failure = { ...failure, step }; break; }
    if (!('thrown' in outcome) && !outcome.success && outcome.error.code === 'CITY_FALLEN') {
      result.fallen = true;
      break;
    }
    if (mustProbeFall) throw Error('A fallen city did not refuse its probe.');
    if (!('thrown' in outcome) && outcome.success && type === 'END_WEEK') {
      result.weeksPlayed++;
      actions = 0;
      reportDrawn = false;
    } else if (before.city.phase === 'planning') actions++;
    if (!('thrown' in outcome) && outcome.success && type === 'NEXT_WEEK') reportDrawn = false;
    mustProbeFall = state.city.society!.crisis.stage === 'fallen';
    if (mustProbeFall) result.fallen = true;
    if (step === opts.reloadAt) {
      if (state.city.phase !== 'planning') throw Error('reloadAt must end in Planning.');
      const decoded = deserializeCharacterLifeSave(properties.saveText(state));
      if (!decoded.success) throw Error('Guard reload failed: ' + decoded.error.code);
      state = decoded.state;
    }
  }
  if (result.failure && !opts.commands && !opts.execute)
    console.error('GUARD_BOT_REPLAY ' + JSON.stringify(toReplay(run, result)));
  return result;
}

function firstDifference(a: readonly unknown[], b: readonly unknown[]): number {
  const count = Math.max(a.length, b.length);
  for (let i = 0; i < count; i++) if (JSON.stringify(a[i]) !== JSON.stringify(b[i])) return i + 1;
  return 0;
}

export function compareRuns(a: GuardResult, b: GuardResult): GuardFailure | null {
  const command = firstDifference(a.commands, b.commands), hash = firstDifference(a.hashes, b.hashes);
  const step = command && hash ? Math.min(command, hash) : command || hash;
  return step ? { property: 'P4', step, message: `Runs differ at step ${step}.` } : null;
}

export function compareReload(a: GuardResult, b: GuardResult): GuardFailure | null {
  const command = firstDifference(a.commands, b.commands);
  const hash = a.hashes.at(-1) !== b.hashes.at(-1) ? firstDifference(a.hashes, b.hashes) : 0;
  const step = command && hash ? Math.min(command, hash) : command || hash;
  return step ? { property: 'P5', step, message: `Reload changed continuation at step ${step}.` } : null;
}

export function toReplay(run: GuardRun, result: GuardResult): ReplayFile {
  if (!result.failure) throw Error('Only a failed result can become a failure replay.');
  const { step, property, message } = result.failure;
  return { version: 1, ...run, commands: structuredClone(result.commands), failingStep: step, property, message,
    saveHashBefore: step === 1 ? properties.saveHash(startSession(run)) : result.hashes[step - 2] };
}

export function runReplay(file: ReplayFile): GuardResult {
  if (file.version !== 1) throw Error('Unsupported guard replay version.');
  return runGuard({ seed: file.seed, difficulty: file.difficulty, weeks: file.weeks }, { commands: file.commands });
}
