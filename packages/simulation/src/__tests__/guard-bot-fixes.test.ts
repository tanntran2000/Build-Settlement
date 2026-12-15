import { afterEach, expect, it, vi } from 'vitest';
import { deepFreeze, isLiveCharacterLifeSessionState, type CharacterLifeSessionState } from '@haven/core';
import * as execution from '../character-life-command.js';
import type { CharacterLifeCommandResult } from '../character-life-command.js';
import { crisisFixture, fixtureStep } from './crisis-fixture-helper.js';
import { compareReload, compareRuns, runGuard, runReplay, startSession, toReplay } from './guard-bot/run.js';
import type { Execute, GuardResult, GuardRun, ReplayFile } from './guard-bot/types.js';

type S = CharacterLifeSessionState;
const RUN: GuardRun = { seed: 1, difficulty: 'normal', weeks: 2 };
const TIMEOUT = 10_000;
const realExecute = execution.executeCharacterLifeCommand;
const LEVIES = [0, 1, 2].map(expectedRevision => ({ type: 'SET_LEVY', expectedRevision, percent: 0 }));

function succeeded(result: CharacterLifeCommandResult) {
  expect(result.success).toBe(true);
  if (!result.success) throw Error(result.error.message);
  return result;
}

function returned(work: () => GuardResult): GuardResult {
  let result: GuardResult | undefined, thrown: unknown;
  try { result = work(); } catch (error) { thrown = error; }
  expect(thrown, 'The guard must return a failure record instead of throwing.').toBeUndefined();
  expect(result, 'The guard must return its recorded command tape.').toBeDefined();
  return result!;
}

function portable(file: ReplayFile): ReplayFile & { reloadAt?: number } {
  return JSON.parse(JSON.stringify(file)) as ReplayFile & { reloadAt?: number };
}

function counterFault(): Execute {
  let calls = 0;
  return (input, raw) => {
    const result = succeeded(realExecute(input, raw));
    if (++calls === 6) result.next.player.purse.moneyMilli += 1;
    return result;
  };
}

function aliasFault(): Execute {
  let calls = 0;
  return (value, raw) => {
    const input = value as S, result = succeeded(realExecute(input, raw));
    const step = calls++ % 3;
    if (step === 0) result.next.outside.tiles[11].knownBy = result.next.outside.tiles[10].knownBy;
    if (step === 2 && input.outside.tiles[10].knownBy !== input.outside.tiles[11].knownBy)
      result.next.player.purse.moneyMilli += 1;
    return result;
  };
}

function headcount(state: S) {
  const settlement = state.city.world.settlements[state.city.world.activeSettlementId!];
  return { cohorts: settlement.cohorts.reduce((sum, row) => sum + row.count, 0), npcs: state.npcs.length };
}

afterEach(() => vi.restoreAllMocks());

it('F1 a portable P4 replay still detects the process-local executor fault', () => {
  const execute = counterFault();
  const a = runGuard(RUN, { commands: LEVIES, execute });
  const b = runGuard(RUN, { commands: LEVIES, execute });
  const failure = { property: 'P4', step: 3, message: 'Runs differ at step 3.' } as const;
  expect(a.failure).toBeNull(); expect(b.failure).toBeNull();
  expect(compareRuns(a, b)).toEqual(failure);
  const file = portable(toReplay(RUN, { ...b, failure }));
  const before = JSON.stringify(file);
  vi.spyOn(execution, 'executeCharacterLifeCommand').mockImplementation(counterFault());
  // RED: old runReplay executes only once and returns failure: null.
  expect(returned(() => runReplay(file)).failure).toEqual(failure);
  expect(file.commands).toEqual(LEVIES);
  expect(JSON.stringify(file)).toBe(before);
  vi.restoreAllMocks();
  expect(runReplay(file).failure).toBeNull();
}, TIMEOUT);

it('F1 a portable P5 replay retains the checkpoint and reproduces the reload-only fault', () => {
  const a = runGuard(RUN, { commands: LEVIES, execute: aliasFault() });
  const b = runGuard(RUN, { commands: LEVIES, execute: aliasFault(), reloadAt: 2 });
  const failure = { property: 'P5', step: 3, message: 'Reload changed continuation at step 3.' } as const;
  expect(a.failure).toBeNull(); expect(b.failure).toBeNull();
  expect(compareReload(a, b)).toEqual(failure);
  const compared = { ...b, failure, reloadAt: 2 };
  const file = portable(toReplay(RUN, compared)), before = JSON.stringify(file);
  vi.spyOn(execution, 'executeCharacterLifeCommand').mockImplementation(aliasFault());
  // RED: old portable files lose reloadAt and playback never compares a reloaded run.
  expect(returned(() => runReplay(file)).failure).toEqual(failure);
  expect(file.reloadAt).toBe(2);
  expect(JSON.stringify(file)).toBe(before);
  vi.restoreAllMocks();
  expect(runReplay(file).failure).toBeNull();
}, TIMEOUT);

it.each(['END_WEEK', 'NEXT_WEEK'] as const)('F2 an always-refused %s is bounded on run and playback', type => {
  const planning = Array.from({ length: 12 }, (_, expectedRevision) => ({ type: 'SET_LEVY', expectedRevision, percent: 0 }));
  const end = { type: 'END_WEEK', expectedRevision: 12, expectedWeek: 1 };
  const forced = type === 'END_WEEK' ? end : { type: 'NEXT_WEEK', expectedRevision: 13 };
  // A finite tape makes RED safe even before the generated-run watchdog exists.
  const tape = [...planning, ...(type === 'NEXT_WEEK' ? [end] : []), ...Array.from({ length: 4 }, () => forced)];
  const execute: Execute = (input, raw) => (raw as { type?: unknown } | null)?.type === type
    ? { success: false, error: { code: 'STUCK', message: 'Forced transition refused.' } }
    : realExecute(input, raw);
  const failure = { property: 'P6', step: type === 'END_WEEK' ? 15 : 16,
    message: `Forced ${type} did not advance after 3 attempts.` } as const;
  const out = returned(() => runGuard(RUN, { commands: tape, execute }));
  // RED: the old finite-tape run returns failure: null after all four refusals.
  expect(out.failure).toEqual(failure);
  expect(out.commands).toEqual(tape.slice(0, failure.step));
  expect(out.coverage[type].accepted).toBe(0);
  vi.spyOn(execution, 'executeCharacterLifeCommand').mockImplementation(execute);
  const replayed = returned(() => runReplay(portable(toReplay(RUN, out))));
  expect(replayed.failure).toEqual(failure);
  expect(replayed.commands).toEqual(out.commands);

  // This fuse belongs only to the self-check. Reaching it fails the exact message assertion;
  // it prevents an accidental regression from hanging a synchronous Vitest callback.
  let played = 0;
  const bounded: Execute = (input, raw) => {
    if (Object.isFrozen(input) && ++played > 128) throw Error('self-check progress fuse');
    return execute(input, raw);
  };
  const generated = returned(() => runGuard(RUN, { execute: bounded }));
  expect(generated.failure?.property).toBe('P6');
  expect(generated.failure?.message).toBe(failure.message);
  expect(generated.commands.length).toBeLessThan(129);
  expect(returned(() => runReplay(portable(toReplay(RUN, generated)))).failure).toEqual(generated.failure);
}, TIMEOUT);

it('F4 CITY_FALLEN in a live city is a recorded failure and cannot silently end the run', () => {
  const execute: Execute = () => ({ success: false,
    error: { code: 'CITY_FALLEN', message: 'The city has fallen. Start a New Game.' } });
  const out = returned(() => runGuard(RUN, { commands: LEVIES, execute }));
  const failure = { property: 'P6', step: 1, message: 'CITY_FALLEN refusal from a live city.' } as const;
  // RED: old runGuard accepts the false fall as normal termination.
  expect(out.failure).toEqual(failure);
  expect(out.fallen).toBe(false);
  expect(out.commands).toEqual([LEVIES[0]]);
  vi.spyOn(execution, 'executeCharacterLifeCommand').mockImplementation(execute);
  expect(returned(() => runReplay(portable(toReplay(RUN, out)))).failure).toEqual(failure);
}, TIMEOUT);

it.each(['success', 'wrong refusal'] as const)('F4 a fallen-city %s is recorded instead of thrown', kind => {
  const initial = crisisFixture('life-rebellion-last-week');
  initial.player = startSession({ ...RUN, seed: 20261028 }).player;
  const fallen = deepFreeze(fixtureStep(initial, 'END_WEEK'));
  expect(fallen.city.society!.crisis.stage).toBe('fallen');
  expect(headcount(fallen)).toEqual({ cohorts: 100, npcs: 0 });
  const execute: Execute = (value, raw) => {
    if ((value as S).city.society!.crisis.stage !== 'fallen')
      return { ...succeeded(realExecute(value, raw)), next: fallen };
    return kind === 'success' ? { success: true, next: structuredClone(value as S) }
      : { success: false, error: { code: 'OTHER', message: 'Wrong fallen-city refusal.' } };
  };
  // RED: returned() sees the old bare "A fallen city did not refuse its probe" throw.
  const out = returned(() => runGuard(RUN, { commands: LEVIES, execute }));
  const failure = { property: 'P6', step: 2, message: 'Fallen input must refuse with CITY_FALLEN.' } as const;
  expect(out.failure).toEqual(failure);
  expect(out.fallen).toBe(true);
  expect(out.commands).toEqual(LEVIES.slice(0, 2));
  vi.spyOn(execution, 'executeCharacterLifeCommand').mockImplementation(execute);
  expect(returned(() => runReplay(portable(toReplay(RUN, out)))).failure).toEqual(failure);
}, TIMEOUT);

it.each([
  ['missing error', { success: false }],
  ['missing code', { success: false, error: { message: 'Missing code.' } }],
  ['missing message', { success: false, error: { code: 'MALFORMED' } }],
] as const)('F5 a refusal with %s retains P3 without emitting malformed diagnostics', (_name, malformed) => {
  const notices: unknown[][] = [];
  const execute: Execute = () => malformed as unknown as CharacterLifeCommandResult;
  // RED: missing error throws; missing fields reach onRefusal with undefined fields.
  const out = returned(() => runGuard(RUN, { commands: LEVIES, execute,
    onRefusal: (...args) => { notices.push(args); } }));
  const failure = { property: 'P3', step: 1,
    message: 'Refusal must contain a non-empty code and message.' } as const;
  expect(out.failure).toEqual(failure);
  expect(notices).toEqual([]);
  expect(out.commands).toEqual([LEVIES[0]]);
  vi.spyOn(execution, 'executeCharacterLifeCommand').mockImplementation(execute);
  expect(returned(() => runReplay(portable(toReplay(RUN, out)))).failure).toEqual(failure);
}, TIMEOUT);

it('F6 a normal market purchase passes and a person credited to both cohorts and NPCs fails', () => {
  const run = { ...RUN, seed: 42 };
  const tape = [
    { type: 'BUILD', expectedRevision: 0, tileId: 'service-1', typeId: 'guild' },
    { type: 'BUY_NPC', expectedRevision: 1, source: 'guild', slot: 0, homeTileId: 'estate-2' },
  ];
  let bought: S | undefined;
  const normal: Execute = (input, raw) => {
    const result = realExecute(input, raw);
    if ((raw as { type: string }).type === 'BUY_NPC') bought = succeeded(result).next;
    return result;
  };
  const control = returned(() => runGuard(run, { commands: tape, execute: normal }));
  expect(control.failure).toBeNull();
  expect(bought).toBeDefined();
  expect(headcount(bought!)).toEqual({ cohorts: 100, npcs: 1 });
  expect(control.coverage.BUY_NPC).toEqual({ tried: 1, accepted: 1 });
  const execute: Execute = (input, raw) => {
    const result = realExecute(input, raw);
    if ((raw as { type: string }).type === 'BUY_NPC') {
      const next = succeeded(result).next;
      const settlement = next.city.world.settlements[next.city.world.activeSettlementId!];
      const cohort = settlement.cohorts.find(row => row.id === 'weekly_middle')!;
      cohort.count += 1;
      next.city.society!.classes.free += 1;
      expect(isLiveCharacterLifeSessionState(next)).toBe(true);
    }
    return result;
  };
  const out = returned(() => runGuard(run, { commands: tape, execute }));
  const failure = { property: 'P1', step: 2,
    message: 'Headcount changed by 2; BUY_NPC allows 1.' } as const;
  // RED: live-session validation alone accepts the duplicated person.
  expect(out.failure).toEqual(failure);
  expect(out.commands).toEqual(tape);
  vi.spyOn(execution, 'executeCharacterLifeCommand').mockImplementation(execute);
  const file = portable(toReplay(run, out));
  expect(returned(() => runReplay(file)).failure).toEqual(failure);
  vi.restoreAllMocks();
  expect(runReplay(file).failure).toBeNull();
}, TIMEOUT);
