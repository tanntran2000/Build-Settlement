/// <reference types="vite/client" />
import { createHash } from 'node:crypto';
import { afterEach, expect, it, vi } from 'vitest';
import { createCharacterLifeSession, DEFAULT_PLAYER_DRAFT, isLiveCharacterLifeSessionState,
  type CharacterLifeSessionState, type DifficultyId } from '@haven/core';
import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '@haven/persistence';
import * as core from '@haven/core';
import * as execution from '../character-life-command.js';
import type { CharacterLifeCommandResult } from '../character-life-command.js';
import * as observation from '../character-life-observation.js';
import { crisisFixture, fixtureStep } from './crisis-fixture-helper.js';
import { mainFixture } from './fixtures/p7e-e2-path-diff.js';

type S = CharacterLifeSessionState;
type PropertyId = 'P1' | 'P2' | 'P3' | 'P4' | 'P5' | 'P6';
interface GuardRun { seed: number; difficulty: DifficultyId; weeks: number }
interface GuardFailure { property: PropertyId; step: number; message: string }
interface GuardResult {
  commands: unknown[]; hashes: string[];
  coverage: Record<string, { tried: number; accepted: number }>;
  weeksPlayed: number; fallen: boolean; failure: GuardFailure | null;
}
interface ReplayFile extends GuardRun {
  version: 1; commands: unknown[]; failingStep: number; property: PropertyId;
  message: string; saveHashBefore: string;
}
type Execute = (session: unknown, raw: unknown) => CharacterLifeCommandResult;
interface RunModule {
  startSession(run: GuardRun): S;
  runGuard(run: GuardRun, opts?: { execute?: Execute; commands?: unknown[]; reloadAt?: number }): GuardResult;
  compareRuns(a: GuardResult, b: GuardResult): GuardFailure | null;
  compareReload(a: GuardResult, b: GuardResult): GuardFailure | null;
  toReplay(run: GuardRun, result: GuardResult): ReplayFile;
  runReplay(file: ReplayFile): GuardResult;
}
interface PropertiesModule {
  saveText(session: S): string;
  saveHash(session: S): string;
  checkStep(before: S, beforeText: string, result: CharacterLifeCommandResult | { thrown: unknown }, observe: boolean): GuardFailure | null;
}
interface CommandsModule {
  ALL_COMMAND_TYPES: readonly string[];
  drawCommand(session: S, random: () => number): unknown;
}
const runModules = import.meta.glob<RunModule>('./guard-bot/run.ts', { eager: true });
const propertyModules = import.meta.glob<PropertiesModule>('./guard-bot/properties.ts', { eager: true });
const commandModules = import.meta.glob<CommandsModule>('./guard-bot/commands.ts', { eager: true });

function deepFreeze<T>(value: T): T {
  const freeze = Reflect.get(core, 'deepFreeze') as (<U>(input: U) => U) | undefined;
  expect(typeof freeze, 'deepFreeze export is required').toBe('function');
  return freeze!(value);
}
function createSeededRandom(seed: number): () => number {
  const create = Reflect.get(core, 'createSeededRandom') as ((input: number) => () => number) | undefined;
  expect(typeof create, 'createSeededRandom export is required').toBe('function');
  return create!(seed);
}

// Every RED body reaches this explicit assertion before touching absent exports.
function bot() {
  const run = runModules['./guard-bot/run.ts'];
  expect(typeof run?.runGuard, 'runGuard export is required').toBe('function');
  expect(run, 'guard-bot/run.ts module is required').toBeDefined();
  for (const key of ['startSession', 'compareRuns', 'compareReload', 'toReplay', 'runReplay'] as const)
    expect(typeof run[key], key + ' export is required').toBe('function');
  const properties = propertyModules['./guard-bot/properties.ts'];
  expect(properties, 'guard-bot/properties.ts module is required').toBeDefined();
  for (const key of ['saveText', 'saveHash', 'checkStep'] as const)
    expect(typeof properties?.[key], key + ' export is required').toBe('function');
  const commands = commandModules['./guard-bot/commands.ts'];
  expect(commands, 'guard-bot/commands.ts module is required').toBeDefined();
  expect(typeof commands?.drawCommand, 'drawCommand export is required').toBe('function');
  expect(Array.isArray(commands?.ALL_COMMAND_TYPES)).toBe(true);
  return { run, properties, commands };
}

const RUN: GuardRun = { seed: 1, difficulty: 'normal', weeks: 4 };
const TIMEOUT = 10_000;
const Q3 = [
  { type: 'SET_LEVY', expectedRevision: 0, percent: 0 },
  { type: 'SET_LEVY', expectedRevision: 1, percent: 0 },
  { type: 'SET_LEVY', expectedRevision: 2, percent: 0 },
];
const realExecute = execution.executeCharacterLifeCommand;
const p1: GuardFailure = { property: 'P1', step: 1, message: 'Successful command returned an invalid live session.' };
const fallenRefusal = { success: false, error: { code: 'CITY_FALLEN', message: 'The city has fallen. Start a New Game.' } };

function fresh(seed = 1, difficulty: DifficultyId = 'normal'): S {
  const result = createCharacterLifeSession(seed, { ...structuredClone(DEFAULT_PLAYER_DRAFT), currentName: 'Guard Keeper' }, difficulty);
  expect(result.success).toBe(true);
  if (!result.success) throw Error(result.error.message);
  return result.value;
}
function session(value: unknown): S {
  expect(isLiveCharacterLifeSessionState(value)).toBe(true);
  return value as S;
}
function success(result: CharacterLifeCommandResult) {
  expect(result.success).toBe(true);
  if (!result.success) throw Error(result.error.message);
  return result;
}
function snapshot(value: unknown): string {
  const text = JSON.stringify(value);
  if (text === undefined) throw Error('A session snapshot must be JSON.');
  return text;
}
function hash(value: unknown): string { return createHash('sha256').update(snapshot(value), 'utf8').digest('hex'); }
function crisis(name: 'life-demand-card' | 'life-rebellion-last-week') {
  const value = crisisFixture(name);
  // Retain the existing crisis setup, with the approved named player draft.
  value.player = fresh(20261028).player;
  return value;
}
function invalidNext(input: unknown, raw: unknown): CharacterLifeCommandResult {
  const result = success(realExecute(input, raw));
  return { ...result, next: { ...result.next, npcs: 'x' } as unknown as S };
}
afterEach(() => vi.restoreAllMocks());

it('S01 detects an invalid successful next session as P1 at step 1', () => {
  const { run } = bot(), observe = vi.spyOn(observation, 'observeCharacterLife');
  let calls = 0, input: S | undefined, before = '';
  const execute: Execute = (value, raw) => {
    calls++; input = session(value); before = snapshot(input);
    expect(Object.isFrozen(input.city)).toBe(true);
    return invalidNext(input, raw);
  };
  const out = run.runGuard(RUN, { commands: Q3, execute });
  expect(out.failure).toEqual(p1);
  expect(out.commands).toEqual([Q3[0]]);
  expect(out.fallen).toBe(false);
  expect(calls).toBe(1);
  expect(snapshot(input)).toBe(before);
  expect(observe).toHaveBeenCalledTimes(0);
}, TIMEOUT);

it('S02 reports an escaping frozen-input write as P2 at step 1', () => {
  const { run } = bot();
  let input: S | undefined, before = '', delegated = 0;
  const execute: Execute = (value, raw) => {
    input = session(value); before = snapshot(input);
    expect(Object.isFrozen(input.city)).toBe(true);
    input.city.revision = 0;
    delegated++;
    return realExecute(input, raw);
  };
  const out = run.runGuard(RUN, { commands: Q3, execute });
  expect(out.failure).toEqual({ property: 'P2', step: 1, message: 'Command attempted to write frozen input.' });
  expect(out.commands).toEqual([Q3[0]]);
  expect(out.fallen).toBe(false);
  expect(delegated).toBe(0);
  expect(snapshot(input)).toBe(before);
}, TIMEOUT);

it.each([
  ['code', { code: '', message: 'x' }],
  ['message', { code: 'X', message: '' }],
] as const)('S03 detects an empty refusal %s as P3 at step 1', (_field, error) => {
  const { run } = bot(), observe = vi.spyOn(observation, 'observeCharacterLife');
  const inputs: { value: S; before: string }[] = [];
  const execute: Execute = (value, raw) => {
    const state = session(value);
    inputs.push({ value: state, before: snapshot(state) });
    success(realExecute(state, raw));
    return { success: false, error: { ...error } };
  };
  const out = run.runGuard(RUN, { commands: Q3, execute });
  expect(out.failure).toEqual({ property: 'P3', step: 1, message: 'Refusal must contain a non-empty code and message.' });
  expect(out.commands).toEqual([Q3[0]]);
  expect(out.fallen).toBe(false);
  for (const input of inputs) expect(snapshot(input.value)).toBe(input.before);
  expect(observe).toHaveBeenCalledTimes(0);
}, TIMEOUT);

it('S04 reports an executor Error as P6 at step 1', () => {
  const { run } = bot(), observe = vi.spyOn(observation, 'observeCharacterLife');
  let input: S | undefined, before = '';
  const execute: Execute = (value, raw) => {
    input = session(value); before = snapshot(input);
    success(realExecute(input, raw));
    throw Error('boom');
  };
  const out = run.runGuard(RUN, { commands: Q3, execute });
  expect(out.failure).toEqual({ property: 'P6', step: 1, message: 'Command threw: Error: boom' });
  expect(out.commands).toEqual([Q3[0]]);
  expect(out.fallen).toBe(false);
  expect(snapshot(input)).toBe(before);
  expect(observe).toHaveBeenCalledTimes(0);
}, TIMEOUT);

it('S04 reports an observation Error as P6 at step 1', () => {
  const { run } = bot();
  let next: S | undefined, input: S | undefined, before = '';
  const observe = vi.spyOn(observation, 'observeCharacterLife').mockImplementation(() => { throw Error('observe boom'); });
  const execute: Execute = (value, raw) => {
    input = session(value); before = snapshot(input);
    const result = success(realExecute(input, raw));
    next = result.next;
    return result;
  };
  const out = run.runGuard(RUN, { commands: Q3, execute });
  expect(out.failure).toEqual({ property: 'P6', step: 1, message: 'Observation threw: Error: observe boom' });
  expect(out.commands).toEqual([Q3[0]]);
  expect(out.fallen).toBe(false);
  expect(snapshot(input)).toBe(before);
  expect(observe).toHaveBeenCalledExactlyOnceWith(next, null);
}, TIMEOUT);

it('S05 catches a process-local counter changing step 3 as P4', () => {
  const { run } = bot();
  let calls = 0;
  const execute: Execute = (value, raw) => {
    const result = success(realExecute(value, raw));
    calls++;
    if (calls === 6) result.next.player.purse.moneyMilli += 1;
    return result;
  };
  const a = run.runGuard(RUN, { commands: Q3, execute });
  const b = run.runGuard(RUN, { commands: Q3, execute });
  expect(a.failure).toBeNull(); expect(b.failure).toBeNull();
  expect(a.commands).toEqual(Q3); expect(b.commands).toEqual(Q3);
  expect(a.hashes).toHaveLength(3); expect(b.hashes).toHaveLength(3);
  expect(a.hashes.slice(0, 2)).toEqual(b.hashes.slice(0, 2));
  expect(a.hashes[2]).not.toBe(b.hashes[2]);
  expect(run.compareRuns(a, b)).toEqual({ property: 'P4', step: 3, message: 'Runs differ at step 3.' });
  expect(run.compareRuns(a, a)).toBeNull();
  expect(calls).toBe(6);
}, TIMEOUT);

it('S06 catches alias-dependent continuation after reload at step 2 as P5', () => {
  const { run } = bot();
  function mutant() {
    const seen: S[] = [];
    const execute: Execute = (value, raw) => {
      const input = session(value), result = success(realExecute(input, raw));
      seen.push(structuredClone(input));
      if (seen.length === 1) {
        expect(result.next.outside.tiles[10].knownBy).toEqual([]);
        expect(result.next.outside.tiles[11].knownBy).toEqual([]);
        result.next.outside.tiles[11].knownBy = result.next.outside.tiles[10].knownBy;
        expect(result.next.outside.tiles[11].knownBy).toBe(result.next.outside.tiles[10].knownBy);
      }
      if (seen.length === 3 && input.outside.tiles[10].knownBy !== input.outside.tiles[11].knownBy)
        result.next.player.purse.moneyMilli += 1;
      return result;
    };
    return { execute, seen };
  }
  const plain = mutant(), loaded = mutant();
  const a = run.runGuard(RUN, { commands: Q3, execute: plain.execute });
  const b = run.runGuard(RUN, { commands: Q3, execute: loaded.execute, reloadAt: 2 });
  expect(a.failure).toBeNull(); expect(b.failure).toBeNull();
  expect(a.commands).toEqual(Q3); expect(b.commands).toEqual(Q3);
  expect(a.hashes).toHaveLength(3); expect(b.hashes).toHaveLength(3);
  expect(a.hashes.slice(0, 2)).toEqual(b.hashes.slice(0, 2));
  expect(a.hashes[2]).not.toBe(b.hashes[2]);
  expect(snapshot(plain.seen[2])).toBe(snapshot(loaded.seen[2]));
  expect(plain.seen).toHaveLength(3); expect(loaded.seen).toHaveLength(3);
  expect(plain.seen[2].outside.tiles[10].knownBy).toBe(plain.seen[2].outside.tiles[11].knownBy);
  expect(loaded.seen[2].outside.tiles[10].knownBy).not.toBe(loaded.seen[2].outside.tiles[11].knownBy);
  expect(run.compareReload(a, b)).toEqual({ property: 'P5', step: 3, message: 'Reload changed continuation at step 3.' });
  expect(run.compareReload(a, a)).toBeNull();
}, TIMEOUT);

it('S07 draws at least one non-NEXT_WEEK command in 256 Report draws', () => {
  const { properties, commands } = bot(), initial = fresh();
  const report = deepFreeze(success(realExecute(initial, { type: 'END_WEEK', expectedRevision: 0, expectedWeek: 1 })).next);
  expect(report.city.phase).toBe('report');
  const before = snapshot(report), random = createSeededRandom(1);
  const draws = Array.from({ length: 256 }, () => commands.drawCommand(report, random));
  expect(draws).toHaveLength(256);
  const other = draws.filter(value => value !== null && typeof value === 'object' && !Array.isArray(value) &&
    Object.hasOwn(value, 'type') && (value as { type: unknown }).type !== 'NEXT_WEEK');
  expect(other.length).toBeGreaterThan(0);
  for (const value of draws) expect(value).toEqual(JSON.parse(snapshot(value)));
  expect(snapshot(report)).toBe(before);
  expect(properties.saveHash(report)).toBe(hash(report));
}, TIMEOUT);

it('S07 checks each executed step through four weeks including Report refusals', () => {
  const { run, properties } = bot();
  const tape = [
    { type: 'END_WEEK', expectedRevision: 0, expectedWeek: 1 },
    { type: 'SET_LEVY', expectedRevision: 1, percent: 0 },
    { type: 'NEXT_WEEK', expectedRevision: 1 },
    { type: 'END_WEEK', expectedRevision: 2, expectedWeek: 2 },
    { type: 'SET_LEVY', expectedRevision: 3, percent: 0 },
    { type: 'NEXT_WEEK', expectedRevision: 3 },
    { type: 'END_WEEK', expectedRevision: 4, expectedWeek: 3 },
    { type: 'SET_LEVY', expectedRevision: 5, percent: 0 },
    { type: 'NEXT_WEEK', expectedRevision: 5 },
    { type: 'END_WEEK', expectedRevision: 6, expectedWeek: 4 },
  ];
  const checks = vi.spyOn(properties, 'checkStep'), observe = vi.spyOn(observation, 'observeCharacterLife');
  const refusals: CharacterLifeCommandResult[] = [];
  const execute: Execute = (value, raw) => {
    const result = realExecute(value, raw);
    if (Object.isFrozen(value) && !result.success) refusals.push(result);
    return result;
  };
  const out = run.runGuard(RUN, { commands: tape, execute });
  expect(out.failure).toBeNull(); expect(out.fallen).toBe(false);
  expect(out.commands).toEqual(tape); expect(out.weeksPlayed).toBe(4);
  expect(out.hashes).toHaveLength(10);
  expect(checks).toHaveBeenCalledTimes(10);
  expect(checks.mock.results.map(result => result.type)).toEqual(Array<string>(10).fill('return'));
  expect(checks.mock.results.map(result => result.value)).toEqual(Array<null>(10).fill(null));
  const refusal = { success: false, error: { code: 'FORBIDDEN', message: 'Plan next week before changing the purse.' } };
  expect(refusals).toEqual([refusal, refusal, refusal]);
  expect(out.hashes[1]).toBe(out.hashes[0]);
  expect(out.hashes[4]).toBe(out.hashes[3]);
  expect(out.hashes[7]).toBe(out.hashes[6]);
  expect(observe).toHaveBeenCalledTimes(7);
}, TIMEOUT);

it('S08 probes CITY_FALLEN once and stops without changing the fallen state', () => {
  const { run, properties } = bot();
  const fallen = deepFreeze(fixtureStep(crisis('life-rebellion-last-week'), 'END_WEEK'));
  expect(fallen.city.society!.crisis.stage).toBe('fallen');
  expect(fallen.city.society!.crisis.fallCause).toBe('rebellion');
  expect(fallen.city.society!.pendingCard).toBeNull();
  expect(fallen.city.phase).toBe('report');
  expect(isLiveCharacterLifeSessionState(fallen)).toBe(true);
  const before = snapshot(fallen), beforeHash = hash(fallen);
  expect(realExecute(fallen, { type: 'NEXT_WEEK', expectedRevision: fallen.city.revision })).toEqual(fallenRefusal);
  expect(snapshot(fallen)).toBe(before);
  expect(properties.saveHash(fallen)).toBe(beforeHash);
  const checks = vi.spyOn(properties, 'checkStep');
  const played: { raw: unknown; result: CharacterLifeCommandResult }[] = [];
  const execute: Execute = (value, raw) => {
    const input = session(value);
    // Unfrozen refusal probes are diagnostics, not additional played commands.
    if (!Object.isFrozen(input)) return realExecute(input, raw);
    const result = played.length === 0 ? { ...success(realExecute(input, raw)), next: fallen } : realExecute(input, raw);
    played.push({ raw: structuredClone(raw), result });
    return result;
  };
  const out = run.runGuard(RUN, { commands: Q3, execute });
  expect(out.failure).toBeNull(); expect(out.fallen).toBe(true);
  expect(out.commands).toEqual(Q3.slice(0, 2));
  expect(played).toHaveLength(2);
  expect(played.map(step => step.raw)).toEqual(out.commands);
  expect(played[1].result).toEqual(fallenRefusal);
  expect(checks).toHaveBeenCalledTimes(2);
  expect(checks.mock.results.map(result => result.value)).toEqual([null, null]);
  expect(out.hashes).toEqual([beforeHash, beforeHash]);
  expect(snapshot(fallen)).toBe(before);
}, TIMEOUT);

it('S09 preserves an open crisis card across a real Planning reload', () => {
  const { run, properties } = bot();
  const info: GuardRun = { seed: 20261028, difficulty: 'normal', weeks: 1 };
  const tape = [
    { type: 'SET_LEVY', expectedRevision: 0, percent: 0 },
    { type: 'CHOOSE_CARD_OPTION', expectedRevision: 0, cardId: 'crisis-demand-w1', option: 'refuse' },
    { type: 'END_WEEK', expectedRevision: 1, expectedWeek: 1 },
  ];
  function executor() {
    const inputs: S[] = [];
    const execute: Execute = (value, raw) => {
      const input = session(value), result = success(realExecute(input, raw));
      inputs.push(structuredClone(input));
      return inputs.length === 1 ? { ...result, next: crisis('life-demand-card') } : result;
    };
    return { inputs, execute };
  }
  const plain = executor(), loaded = executor();
  const a = run.runGuard(info, { commands: tape, execute: plain.execute });
  const b = run.runGuard(info, { commands: tape, execute: loaded.execute, reloadAt: 1 });
  const card = { id: 'crisis-demand-w1', source: 'crisis', kind: 'demand', week: 1 };
  expect(plain.inputs[1].city.society!.pendingCard).toEqual(card);
  expect(loaded.inputs[1].city.society!.pendingCard).toEqual(card);
  expect(loaded.inputs[1].city.phase).toBe('planning');
  expect(snapshot(plain.inputs[1])).toBe(snapshot(loaded.inputs[1]));
  const text = properties.saveText(loaded.inputs[1]);
  expect(serializeCharacterLifeSave(loaded.inputs[1])).toEqual({ success: true, text });
  expect(deserializeCharacterLifeSave(text)).toEqual({ success: true, state: loaded.inputs[1] });
  expect(a.failure).toBeNull(); expect(b.failure).toBeNull();
  expect(a.commands).toEqual(tape); expect(b.commands).toEqual(tape);
  expect(a.weeksPlayed).toBe(1); expect(b.weeksPlayed).toBe(1);
  expect(a.hashes[a.hashes.length - 1]).toBe(b.hashes[b.hashes.length - 1]);
  expect(run.compareReload(a, b)).toBeNull();
}, TIMEOUT);

it('S10 replays recorded commands without consulting the current generator', () => {
  const { run, commands } = bot();
  const baseline = run.runGuard(RUN, { commands: Q3 });
  expect(baseline.failure).toBeNull();
  expect(() => run.toReplay(RUN, baseline)).toThrow(Error);
  const draw = vi.spyOn(commands, 'drawCommand').mockImplementation(() => { throw Error('Generator must not be used by replay'); });
  const tape = structuredClone(baseline.commands), beforeTape = snapshot(tape);
  const repeated = run.runGuard(RUN, { commands: tape });
  expect(repeated.failure).toBeNull();
  expect(repeated.commands).toEqual(Q3);
  expect(repeated.hashes).toEqual(baseline.hashes);
  expect(snapshot(tape)).toBe(beforeTape);
  const failed = run.runGuard(RUN, { commands: Q3, execute: invalidNext });
  expect(failed.failure).toEqual(p1);
  const file = run.toReplay(RUN, failed), beforeFile = snapshot(file);
  expect(file).toEqual({ version: 1, seed: 1, difficulty: 'normal', weeks: 4,
    commands: [Q3[0]], failingStep: 1, property: 'P1', message: p1.message, saveHashBefore: hash(fresh()) });
  // Reintroduce the S01 fault at the real entry; a replay stores commands, not an executor.
  vi.spyOn(execution, 'executeCharacterLifeCommand').mockImplementation(invalidNext);
  const replayed = run.runReplay(file);
  expect(replayed.failure).toEqual(p1);
  expect(replayed.commands).toEqual(file.commands);
  expect(replayed.hashes).toEqual(failed.hashes);
  expect(snapshot(file)).toBe(beforeFile);
  expect(draw).toHaveBeenCalledTimes(0);
}, TIMEOUT);

it('S11 refuses odd JSON commands without throwing or changing state', () => {
  const { run, properties } = bot();
  const polluted = JSON.parse('{"type":"SET_LEVY","expectedRevision":0,"percent":0,"__proto__":{"polluted":true}}') as object;
  const tape: unknown[] = [polluted, [], null, { type: 'SET_LEVY', expectedRevision: 0, percent: '0' }];
  expect(Object.getPrototypeOf(polluted)).toBe(Object.prototype);
  expect(Object.hasOwn(polluted, '__proto__')).toBe(true);
  expect(Object.getOwnPropertyDescriptor(Object.prototype, 'polluted')).toBeUndefined();
  const invalid = { success: false, error: { code: 'INVALID_COMMAND', message: 'Command must contain plain data fields.' } };
  const amount = { success: false, error: { code: 'INVALID_AMOUNT', message: 'Enter a whole levy percent from 0 to 20.' } };
  const expected = [invalid, invalid, invalid, amount];
  for (const [index, raw] of tape.entries()) {
    const state = deepFreeze(fresh()), before = snapshot(state);
    const result = realExecute(state, raw);
    expect(result).toEqual(expected[index]);
    expect(snapshot(state)).toBe(before);
    expect(properties.checkStep(state, before, result, true)).toBeNull();
  }
  const out = run.runGuard(RUN, { commands: tape });
  expect(out.failure).toBeNull(); expect(out.fallen).toBe(false);
  expect(out.commands).toEqual(tape);
  expect(out.hashes).toEqual(Array<string>(4).fill(hash(fresh())));
  expect(out.coverage.SET_LEVY).toEqual({ tried: 2, accepted: 0 });
  expect(out.coverage.MALFORMED).toEqual({ tried: 2, accepted: 0 });
  expect(out.weeksPlayed).toBe(0);
  expect(Object.getOwnPropertyDescriptor(Object.prototype, 'polluted')).toBeUndefined();
}, TIMEOUT);

it('S12 reports a refusal that changed its unfrozen input as P2', () => {
  const { run } = bot(), inputs: S[] = [];
  const execute: Execute = (value, raw) => {
    const input = session(value);
    expect(raw).toEqual(Q3[0]);
    inputs.push(input);
    // The same attempted write must recur when this refusal is probed on a new unfrozen copy.
    try { input.player.purse.moneyMilli += 1; } catch { /* model a product handler swallowing a frozen write */ }
    return { success: false, error: { code: 'EXECUTION_ERROR', message: 'x' } };
  };
  const out = run.runGuard(RUN, { commands: Q3, execute });
  expect(out.failure).toEqual({ property: 'P2', step: 1, message: 'refusal changed its unfrozen input' });
  expect(out.commands).toEqual([Q3[0]]);
  expect(out.fallen).toBe(false);
  expect(inputs).toHaveLength(2);
  expect(inputs.map(input => Object.isFrozen(input))).toEqual([true, false]);
  expect(inputs.map(input => input.player.purse.moneyMilli)).toEqual([0, 1]);
  expect(snapshot(inputs[0])).toBe(snapshot(fresh()));
}, TIMEOUT);

it('S12 control treats the real executor stale-revision refusal as an ordinary refusal', () => {
  const { run } = bot(), state = deepFreeze(fresh()), before = snapshot(state);
  const stale = { type: 'SET_LEVY', expectedRevision: -1, percent: 0 };
  expect(realExecute(state, stale)).toEqual({ success: false, error: { code: 'STALE_COMMAND', message: 'The purse changed. Try again.' } });
  expect(snapshot(state)).toBe(before);
  const out = run.runGuard(RUN, { commands: [stale] });
  expect(out.failure).toBeNull(); expect(out.fallen).toBe(false);
  expect(out.commands).toEqual([stale]);
  expect(out.hashes).toEqual([hash(state)]);
  expect(out.coverage.SET_LEVY).toEqual({ tried: 1, accepted: 0 });
  expect(out.weeksPlayed).toBe(0);
}, TIMEOUT);

it('real executor seed 1 normal survives four weeks and replays exactly', () => {
  const { run, properties, commands } = bot(), initial = fresh();
  expect(run.startSession(RUN)).toEqual(initial);
  expect(initial.player.character.name).toBe('Guard Keeper');
  expect(properties.saveHash(initial)).toBe(hash(initial));
  const text = properties.saveText(initial);
  expect(serializeCharacterLifeSave(initial)).toEqual({ success: true, text });
  expect(deserializeCharacterLifeSave(text)).toEqual({ success: true, state: initial });
  const out = run.runGuard(RUN);
  expect(out.failure).toBeNull(); expect(out.fallen).toBe(false);
  expect(out.weeksPlayed).toBe(4);
  expect(out.commands.length).toBeGreaterThan(0);
  for (const command of out.commands) expect(command).toEqual(JSON.parse(snapshot(command)));
  expect(out.hashes).toHaveLength(out.commands.length);
  const all = ['BUILD', 'REPLACE', 'UPGRADE', 'NPC_ACTION', 'ANSWER_REFUSAL', 'ANSWER_SECRET', 'SET_BASIC', 'APPLY_LIPSTICK', 'BATHE', 'ANSWER_SCENE', 'GO_OUT', 'ANSWER_MEETING', 'VISIT', 'ANSWER_HUSBAND', 'PERSUADE',
    'NTR_CHOOSE', 'NTR_CONFRONT', 'NTR_BOUNDARY', 'NTR_LET_GO',
    'SET_WORKERS', 'SET_ENABLED', 'END_WEEK', 'NEXT_WEEK', 'ENACT_LAW', 'REPEAL_LAW',
    'CHOOSE_CARD_OPTION', 'ASSIGN_NPC', 'UNASSIGN_NPC', 'SET_POST_LEAD', 'MOVE_NPC_HOME', 'ANSWER_NOTICE',
    'EXTEND_WALL', 'SET_TRAINING', 'CLEAR', 'SET_RESEARCH', 'BUILD_DEEP_SHAFT',
    'BUY_ITEM', 'SELL_ITEM', 'SELL_MATERIAL', 'DESTROY_ITEM', 'EQUIP_ITEM', 'UNEQUIP_ITEM',
    'USE_CONSUMABLE', 'BUY_POTION', 'BUY_CARE', 'APPLY_CARE', 'SURGERY', 'BUY_DRUG', 'BUY_SHELF', 'GIVE_ITEM', 'CLAIM_STORED_ITEM', 'PLACE_CRAFT_ORDER', 'CANCEL_CRAFT_ORDER',
    'BUY_NPC', 'BID_NPC', 'WITHDRAW_BID', 'SELL_NPC', 'RELEASE_NPC',
    'SET_LEVY', 'DONATE_MONEY', 'ANSWER_ROBBERY', 'BUILD_ROOM', 'UPGRADE_ROOM', 'MOVE_TO_ROOM',
    'SET_ROLE', 'BUY_FURNITURE', 'MOVE_FURNITURE', 'SELL_FURNITURE'];
  expect(commands.ALL_COMMAND_TYPES).toEqual(all);
  expect(new Set(commands.ALL_COMMAND_TYPES).size).toBe(68);
  expect(Object.keys(out.coverage).sort()).toEqual([...all, 'MALFORMED'].sort());
  for (const count of Object.values(out.coverage)) {
    expect(Number.isSafeInteger(count.tried)).toBe(true);
    expect(Number.isSafeInteger(count.accepted)).toBe(true);
    expect(count.tried).toBeGreaterThanOrEqual(0);
    expect(count.accepted).toBeGreaterThanOrEqual(0);
    expect(count.accepted).toBeLessThanOrEqual(count.tried);
  }
  const replayed = run.runGuard(RUN, { commands: out.commands });
  expect(replayed.failure).toBeNull();
  expect(replayed.commands).toEqual(out.commands);
  expect(replayed.hashes).toEqual(out.hashes);
  expect(replayed.weeksPlayed).toBe(4);
}, TIMEOUT);

type NtrCheck = (state: S) => GuardFailure | null;
function ntrChecker(): NtrCheck {
  const { properties } = bot(), value: unknown = Reflect.get(properties, 'checkNtrInvariants');
  expect(typeof value, 'E2B2 target: independent checkNtrInvariants').toBe('function');
  return value as NtrCheck;
}
it.each([
  ['negative Live', (s: S) => { s.npcs[0].ntr.lanes[0].live = -1; }],
  ['Live below Core', (s: S) => { s.npcs[0].ntr.lanes[0].core = 1; }],
  ['Sharing above range', (s: S) => { s.npcs[0].ntr.sharing.live = 101; }],
  ['regular without lane', (s: S) => { s.npcs[0].ntr.regulars.push({ id: 'r1', name: 'Aldric', socialClass: 'makers' }); }],
  ['lane without regular', (s: S) => { s.npcs[0].ntr.lanes.push({ id: 'r1', live: 0, core: 0 }); }],
  ['duplicate discovery', (s: S) => { s.npcs[0].ntr.discovered = ['strangers', 'strangers']; }],
  ['choice without event', (s: S) => { s.npcs[0].ntr.choice = 'peek'; }],
  ['caught cap', (s: S) => { s.npcs[0].ntr.caught = 4; }],
  ['unknown view', (s: S) => { s.npcs[0].ntr.lastView = 'missing'; }],
  ['future event week', (s: S) => { s.npcs[0].ntr.planned = { week: s.city.world.week + 2,
    kind: 'harassment', laneId: 'strangers', venue: 'post', part: 'mouth', absent: false }; }],
  ['six cards', (s: S) => { s.npcs[0].ntr.confrontations = Array.from({ length: 6 }, (_, i) => ({
    id: 'card-' + i, laneId: 'strangers', kind: 'harassment', week: 1 })); }],
  ['duplicate card id', (s: S) => { s.npcs[0].ntr.confrontations = [0, 1].map(() => ({
    id: 'same', laneId: 'strangers', kind: 'harassment', week: 1 })); }],
  ['unknown card lane', (s: S) => { s.npcs[0].ntr.confrontations = [{ id: 'one', laneId: 'r1', kind: 'harassment', week: 1 }]; }],
  ['letGo card', (s: S) => { s.npcs[0].ntr.letGo = true;
    s.npcs[0].ntr.confrontations = [{ id: 'one', laneId: 'strangers', kind: 'harassment', week: 1 }]; }],
] as const)('E2B2_GUARD_INVARIANT independently rejects %s', async (_name, change) => {
  const { mainFixture } = await import('./fixtures/p7e-e2-path-diff.js');
  const state = mainFixture('hall-39', 1), before = snapshot(state); change(state);
  const invalid = snapshot(state);
  expect(ntrChecker()(state)).toStrictEqual({ property: 'P1', step: 0, message: 'NTR invariant failed.' });
  expect(snapshot(state)).toBe(invalid); expect(snapshot(mainFixture('hall-39', 1))).toBe(before);
});

it('E2B2_GUARD_BODY rejects a broken sum independently and accepts an unidentified historical card', async () => {
  const { mainFixture } = await import('./fixtures/p7e-e2-path-diff.js');
  const valid = mainFixture('hall-39', 1), n = valid.npcs[0]; n.ntr.confrontations = [
    { id: 'unidentified', laneId: 'strangers', kind: 'harassment', week: 1 }];
  const broken = structuredClone(valid); broken.npcs = broken.npcs.map(npc => structuredClone(npc));
  broken.npcs[0].body.mouth!.how.cheating++;
  const check = ntrChecker();
  expect([check(valid), check(broken)]).toStrictEqual([null, { property: 'P1', step: 0, message: 'NTR body invariant failed.' }]);
});

it('E2B2_GUARD_WIRING catches a valid-shaped body partner with no NTR lane through checkStep', async () => {
  const { mainFixture } = await import('./fixtures/p7e-e2-path-diff.js');
  const before = mainFixture('hall-39', 1), next = structuredClone(before);
  next.npcs = next.npcs.map(npc => structuredClone(npc));
  next.npcs[0].body = { mouth: { acts: { oral: { r1: 1 } }, how: { together: 0, cheating: 1, shared: 0 } } };
  expect(isLiveCharacterLifeSessionState(next), 'Existing validator permits a known partner key without its lane').toBe(true);
  const { properties } = bot();
  expect(properties.checkStep(before, snapshot(before), { success: true, next }, false)).toStrictEqual({
    property: 'P1', step: 0, message: 'NTR body partner has no lane.',
  });
});

it.each<[string, string | null, (next: S) => void]>([
  ['the real result', null, () => {}],
  ['a week too many', 'NPC gear weeks do not follow what she wore.', next => { next.npcs[0].condition.gear.anus!.weeks++; }],
  ['a missing record', 'NPC gear weeks do not follow what she wore.', next => { next.npcs[0].condition.gear.anus = null; }],
  ['a record without a piece', 'NPC gear weeks do not follow what she wore.', next => { next.npcs[0].condition.gear.mouth = { itemId: 1, weeks: 1 }; }],
  ['a lost piece', 'An NPC lost or gained a worn piece at End Week.', next => { next.city.society!.items.equipped = {}; }],
  ['an old opening Lust', 'NPC opening Lust was not recorded at End Week.', next => { next.npcs[0].condition.lustOpen = (next.npcs[0].life.lust + 1) % 101; }],
])('C2_GUARD_GEAR checks End Week through checkStep: %s', (_name, message, change) => {
  const before = mainFixture('hall-39', 1), npc = before.npcs[0], items = before.city.society!.items, id = items.nextItemId++;
  npc.life.mind = 50; items.equipped = { [npc.character.id]: { anus: { id, defId: 'buttplug' } } }; npc.condition.gear.anus = { itemId: id, weeks: 4 };
  const result = execution.executeCharacterLifeCommand(before, { type: 'END_WEEK', expectedRevision: before.city.revision, expectedWeek: before.city.world.week });
  if (!result.success) throw Error(result.error.message); expect(result.next.npcs[0].condition.gear.anus).toStrictEqual({ itemId: id, weeks: 5 });
  const next = structuredClone(result.next); next.npcs = next.npcs.map(row => structuredClone(row)); change(next); expect(isLiveCharacterLifeSessionState(next)).toBe(true);
  expect(bot().properties.checkStep(before, snapshot(before), { ...result, next }, false)).toStrictEqual(message && { property: 'P1', step: 0, message });
});
it('C2_GUARD_GEAR a loaded week count at its limit stays there and End Week goes on', () => {
  const s = mainFixture('hall-39', 1), npc = s.npcs[0], items = s.city.society!.items, id = items.nextItemId++;
  npc.life.mind = 50; items.equipped = { [npc.character.id]: { anus: { id, defId: 'buttplug' } } };
  for (const weeks of [Number.MAX_SAFE_INTEGER - 1, Number.MAX_SAFE_INTEGER]) {
    npc.condition.gear.anus = { itemId: id, weeks }; const saved = serializeCharacterLifeSave(s); if (!saved.success) throw Error(saved.error.message);
    const loaded = deserializeCharacterLifeSave(saved.text); if (!loaded.success) throw Error(loaded.error.message);
    const before = loaded.state, result = execution.executeCharacterLifeCommand(before, { type: 'END_WEEK', expectedRevision: before.city.revision, expectedWeek: before.city.world.week });
    if (!result.success) throw Error(result.error.message); expect(result.next.npcs[0].condition.gear.anus).toStrictEqual({ itemId: id, weeks: Number.MAX_SAFE_INTEGER });
    expect(bot().properties.checkStep(before, snapshot(before), result, false)).toBeNull();
  }
});

it('E2B2_GUARD_TIERS counts unique threshold crossings through week 40 without mutating or counting week 41', async () => {
  const { mainFixture } = await import('./fixtures/p7e-e2-path-diff.js'), { run } = bot();
  const value: unknown = Reflect.get(run, 'createNtrTierTracker');
  expect(typeof value, 'E2B2 target: createNtrTierTracker').toBe('function');
  type Tracker = { observe(npcs: readonly core.WorldNpc[], workWeek: number): void; snapshot(): unknown };
  const tracker = (value as () => Tracker)(), s = mainFixture('hall-39', 5);
  for (const [i, n] of s.npcs.entries()) n.ntr.lanes[0] = { id: 'strangers', live: [25, 50, 75, 50, 100][i], core: 0 };
  const source = snapshot(s); tracker.observe(s.npcs.slice(0, 3), 1);
  expect(tracker.snapshot()).toStrictEqual({ targetWeek: 40, observedThroughWeek: 1, reached: { curious: 3, willing: 2, corrupted: 1 } });
  const later = structuredClone(s.npcs.slice(0, 4)); later[1].ntr.lanes[0].live = 75;
  tracker.observe(later, 40); tracker.observe(s.npcs, 41); tracker.observe(later, 40);
  expect(tracker.snapshot()).toStrictEqual({ targetWeek: 40, observedThroughWeek: 40, reached: { curious: 4, willing: 3, corrupted: 2 } });
  expect(snapshot(s)).toBe(source);
});

it('E3A_GUARD generates all four valid NTR commands and checks each successful state independently', () => {
  const { commands, properties } = bot(), state = mainFixture('hall-39', 1), n = state.npcs[0];
  Object.assign(n.character.relationshipToPlayer, { affection: 80, attraction: 80 });
  n.ntr.lanes = [{ id: 'strangers', live: 75, core: 0 }]; n.ntr.lastTier = 'corrupted';
  n.ntr.planned = { week: state.city.world.week, kind: 'harassment', laneId: 'strangers', venue: 'post', part: 'mouth', absent: false };
  n.ntr.confrontations = [{ id: 'guard-card', laneId: 'strangers', kind: 'harassment', week: state.city.world.week }];
  expect(isLiveCharacterLifeSessionState(state), 'E3A guard setup').toBe(true);
  const before = snapshot(state), found = new Map<string, unknown>();
  const types = ['NTR_CHOOSE', 'NTR_CONFRONT', 'NTR_BOUNDARY', 'NTR_LET_GO'];
  for (let ticket = 0; ticket < 512; ticket++) {
    let calls = 0;
    const raw: unknown = commands.drawCommand(state, () => calls++ === 0 ? 0 : calls === 2 ? (ticket + 0.5) / 512 : 0);
    if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
      const type: unknown = Reflect.get(raw, 'type');
      if (typeof type === 'string' && types.includes(type) && !found.has(type)) found.set(type, raw);
    }
  }
  const expectedRevision = state.city.revision, npcId = n.character.id;
  expect(types.map(type => found.get(type))).toStrictEqual([
    { type: 'NTR_CHOOSE', expectedRevision, npcId, choice: 'intervene' },
    { type: 'NTR_CONFRONT', expectedRevision, npcId, confrontationId: 'guard-card', answer: 'plead' },
    { type: 'NTR_BOUNDARY', expectedRevision, npcId, laneId: 'strangers', kind: 'harassment', allowed: true },
    { type: 'NTR_LET_GO', expectedRevision, npcId },
  ]);
  for (const type of types) {
    const result = realExecute(deepFreeze(structuredClone(state)), found.get(type));
    expect(result.success, type + ' generated command is applicable').toBe(true);
    expect(properties.checkStep(state, before, result, true)).toBe(null);
    if (result.success) expect(ntrChecker()(result.next)).toBe(null);
  }
  expect(snapshot(state)).toBe(before);
});

it('E3B_GUARD generates an applicable Brothel Date without a Tavern', () => {
  const state = mainFixture('hall-39', 1), { commands, properties } = bot();
  const built = realExecute(state, { type: 'BUILD', expectedRevision: state.city.revision, tileId: 'slum-1', typeId: 'brothel' });
  expect(built.success, 'E3B guard building setup').toBe(true); if (!built.success) throw Error(built.error.message);
  const s = built.next, before = snapshot(s); let found: unknown;
  for (const tail of [0, 0.999999]) for (let ticket = 0; ticket < 512; ticket++) {
    let calls = 0; const raw: unknown = commands.drawCommand(s, () => calls++ === 0 ? 0 : calls === 2 ? (ticket + 0.5) / 512 : tail);
    if (raw && typeof raw === 'object' && Reflect.get(raw, 'type') === 'NPC_ACTION' &&
        Reflect.get(raw, 'action') === 'date' && Reflect.get(raw, 'venue') === 'brothel') found = raw;
  }
  expect(found, 'E3B target: guard generates the Brothel field').toStrictEqual({ type: 'NPC_ACTION', expectedRevision: s.city.revision, npcId: s.npcs[0].character.id, action: 'date', venue: 'brothel' });
  const result = realExecute(deepFreeze(s), found); expect(result.success).toBe(true);
  expect(properties.checkStep(s, before, result, true)).toBe(null); expect(snapshot(s)).toBe(before);
});

it('D208 independent guard rejects condition wear101 and nonboolean strayed', () => {
  const create: unknown = Reflect.get(core, 'freshCondition'); expect(create, 'Missing freshCondition').toBeTypeOf('function');
  const state = mainFixture('hall-39', 1), check = ntrChecker(); expect(check(state)).toBeNull();
  state.npcs[0].condition.parts.hand.wear = 101;
  expect(check(state)).toStrictEqual({ property: 'P1', step: 0, message: 'NPC condition invariant failed.' });
  state.npcs[0].condition = (create as () => core.NpcCondition)(); Reflect.set(state.npcs[0].ntr, 'strayed', 0);
  expect(check(state)).toStrictEqual({ property: 'P1', step: 0, message: 'NTR invariant failed.' });
});
