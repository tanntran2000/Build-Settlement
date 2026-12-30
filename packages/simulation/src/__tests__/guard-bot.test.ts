/// <reference types="vite/client" />
import { mkdirSync, writeFileSync } from 'node:fs';
import { isAbsolute, relative, resolve, sep, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { performance } from 'node:perf_hooks';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { NPC_CAMP, createSeededRandom, createCharacterLifeSession, DEFAULT_PLAYER_DRAFT, type CharacterLifeSessionState, type DifficultyId } from '@haven/core';
import { withNpcs, NPC_TEST_KEYS } from '@haven/core/testing/npcs';
import { executeCharacterLifeCommand } from '../character-life-command.js';
import { ALL_COMMAND_TYPES } from './guard-bot/commands.js';
import { runGuard, compareRuns, compareReload, runReplay, toReplay } from './guard-bot/run.js';
import type { GuardRun, GuardResult, ReplayFile } from './guard-bot/types.js';
vi.mock('../../../core/src/data/npc-camp.json',async load=>{
  const real=await load<{default:typeof NPC_CAMP}>();
  return {default:{...real.default,get enabled(){return process.env.GUARD_BOT_CAMP==='1'||real.default.enabled;}}};
});

it('enables the prepared camp switch without changing the shipped default',async()=>{
  const shipped=await vi.importActual<{default:typeof NPC_CAMP}>('../../../core/src/data/npc-camp.json');
  try {vi.stubEnv('GUARD_BOT_CAMP','1');expect(NPC_CAMP.enabled).toBe(true);
    vi.stubEnv('GUARD_BOT_CAMP','0');expect(NPC_CAMP.enabled).toBe(shipped.default.enabled);
  } finally {vi.unstubAllEnvs();}
});
describe('prepared posts',()=>{
  const run={seed:1,difficulty:'normal' as const,weeks:20};
  let played:GuardResult,team=false,recruit=false;
  beforeAll(()=>{
  vi.stubEnv('GUARD_BOT_POSTS','1');
    played=runGuard(run,{execute(state,command){const r=executeCharacterLifeCommand(state,command);if(r.success){
      team ||= r.next.npcs.some(n=>n.postTileId!==null&&r.next.npcs.filter(other=>other.postTileId===n.postTileId).length>1);
      recruit ||= Object.values(r.next.city.society!.garrison).some(g=>g.recruits.some(n=>n>0));
    }return r;}});
  },20_000);
  afterAll(()=>vi.unstubAllEnvs());
  it('forms a team and trains recruits in twenty weeks without a violation',()=>{
    expect(played.failure).toBeNull();expect(played.weeksPlayed).toBe(20);expect(team).toBe(true);expect(recruit).toBe(true);
  },20_000);
  it('replays the entire prepared game after removing the environment opt-in',()=>{
    const replay=toReplay(run,{...played,failure:{property:'P1',step:1,message:'Prepared-start replay fixture'}});
    expect(replay.preparedPosts).toBe(true);vi.stubEnv('GUARD_BOT_POSTS','0');const restored=runReplay(replay);
    expect(restored.failure).toBeNull();expect(restored.commands).toEqual(played.commands);expect(restored.hashes).toEqual(played.hashes);
  },20_000);
});

type Coverage = GuardResult['coverage'];
type OpenKind = 'card' | 'robbery' | 'refusal' | 'notice';
interface Trace { planning: number[]; open: Record<OpenKind, number[]> }
interface RunRecord {
  run: GuardRun; role: string; milliseconds: number; steps: number; weeksPlayed: number; fallen: boolean;
  reloadAt?: number; failure: GuardResult['failure']; replay: ReplayFile | null;
}
const records: RunRecord[] = [];
const testTimes: { name: string; milliseconds: number }[] = [];
const coverage: Coverage = Object.fromEntries([...ALL_COMMAND_TYPES, 'MALFORMED'].map(type => [type, { tried: 0, accepted: 0 }]));
const campCommands:Record<string,{tried:number;accepted:number}>={};
const reachTypes = ['ENACT_LAW', 'REPEAL_LAW', 'EXTEND_WALL', 'CLEAR', 'BUILD_DEEP_SHAFT',
  'PLACE_CRAFT_ORDER', 'CANCEL_CRAFT_ORDER', 'MOVE_TO_ROOM', 'SET_ROLE'];
type RefusalCount = { count: number; first: GuardRun & { step: number; message: string }; details?: Record<string, number> };
const refusals: Record<string, Record<string, RefusalCount>> =
  Object.fromEntries(reachTypes.map(type => [type, {}]));
const committed = import.meta.glob<ReplayFile>('./fixtures/guard-bot/*.json', { eager: true, import: 'default' });
// Four times each test's maximum in fixed-8/9/10, rounded up to ten seconds.
const FIXED_TIMEOUTS: Record<string, number> = {
  'fixed-1-normal': 20_000, 'fixed-1-easy': 20_000,
  'fixed-2-normal': 20_000, 'fixed-2-easy': 20_000,
  'fixed-3-normal': 20_000, 'fixed-3-easy': 20_000,
  'determinism-1': 10_000,
  coverage: 10_000, 'committed-replays': 10_000,
};
const DEEP_TIMEOUT = 3_600_000; // Provisional until this task's first deep measurement.

function emit(label: string, value: unknown) { process.stdout.write(label + ' ' + JSON.stringify(value) + '\n'); }
function printCoverage() {
  process.stdout.write('COMMAND\tTRIED\tACCEPTED\n' + Object.entries(coverage)
    .map(([type, count]) => `${type}\t${count.tried}\t${count.accepted}`).join('\n') + '\n');
  if(Object.keys(campCommands).length)process.stdout.write('CAMP_COMMAND\tTRIED\tACCEPTED\n'+Object.entries(campCommands)
    .map(([kind,count])=>`${kind}\t${count.tried}\t${count.accepted}`).join('\n')+'\n');
}
function addCoverage(result: GuardResult) {
  for (const type of Object.keys(coverage)) {
    coverage[type].tried += result.coverage[type].tried;
    coverage[type].accepted += result.coverage[type].accepted;
  }
}
function measure(name: string, work: () => void) {
  const start = performance.now();
  try { work(); } finally { testTimes.push({ name, milliseconds: performance.now() - start }); }
}
function record(run: GuardRun, result: GuardResult, role: string, milliseconds: number,
  reloadAt?: number, reference?: GuardResult) {
  const replay = result.failure ? toReplay(run, result, reference) : null;
  const row: RunRecord = { run, role, milliseconds, steps: result.commands.length,
    weeksPlayed: result.weeksPlayed, fallen: result.fallen, ...(reloadAt === undefined ? {} : { reloadAt }),
    failure: result.failure, replay };
  records.push(row);
  if (replay) emit('GUARD_BOT_FAILURE', row);
  return row;
}
function measuredRun(run: GuardRun, role: string, options: Parameters<typeof runGuard>[1] = {}) {
  const start = performance.now();
  const result = runGuard(run, { ...options, execute(state,raw){
    const result=(options.execute??executeCharacterLifeCommand)(state,raw);
    const type=raw&&typeof raw==='object'?Object.getOwnPropertyDescriptor(raw,'type')?.value:null;
    const answer=type==='CAMP_ANSWER'?Object.getOwnPropertyDescriptor(raw as object,'answer')?.value:null;
    const kind=type==='CAMP_GUARD'?'guard':answer&&typeof answer==='object'?Object.getOwnPropertyDescriptor(answer,'kind')?.value:null;
    if(typeof kind==='string'){const count=campCommands[kind]??={tried:0,accepted:0};count.tried++;count.accepted+=Number(result.success);}
    return result;
  }, onRefusal(type, code, message, step, detail) {
    if (Object.hasOwn(refusals, type)) {
      const row: RefusalCount = refusals[type][code] ??= { count: 0, first: { ...run, step, message } };
      row.count++;
      if (detail) {
        const details = row.details ??= {};
        details[detail] = (details[detail] ?? 0) + 1;
      }
    }
    options?.onRefusal?.(type, code, message, step, detail);
  } });
  const row = record(run, result, role, performance.now() - start, options.reloadAt);
  return { result, row };
}
function baseline(run: GuardRun) {
  const trace: Trace = { planning: [], open: { card: [], robbery: [], refusal: [], notice: [] } };
  let step = 0;
  const execute = (value: unknown, raw: unknown) => {
    const input = value as CharacterLifeSessionState;
    const result = executeCharacterLifeCommand(input, raw);
    if (Object.isFrozen(input)) {
      step++;
      const state = result.success ? result.next : input;
      if (state.city.phase === 'planning') {
        trace.planning.push(step);
        if (state.city.society!.pendingCard) trace.open.card.push(step);
        if (state.player.purse.robbery) trace.open.robbery.push(step);
        if (state.player.actions.pending) trace.open.refusal.push(step);
        if (Array.isArray(state.npcs) && state.npcs.some(npc => npc.household.notice !== null)) trace.open.notice.push(step);
      }
    }
    return result;
  };
  const measured = measuredRun(run, 'fixed-baseline', { execute });
  addCoverage(measured.result);
  return { ...measured, trace };
}
function positive(name: string, fallback?: number): number {
  const text = process.env[name];
  const value = text === undefined ? fallback : /^\d+$/.test(text) ? Number(text) : NaN;
  if (!Number.isSafeInteger(value) || value === undefined || value < 1) throw Error(name + ' must be a positive integer.');
  return value;
}
function outputFolder(): string | undefined {
  const output = process.env.GUARD_BOT_OUT;
  if (output === undefined) return undefined;
  const root = fileURLToPath(new URL('../../../../', import.meta.url));
  const destination = resolve(output), path = relative(root, destination);
  if (!isAbsolute(output) || path === '' || (path !== '..' && !path.startsWith('..' + sep) && !isAbsolute(path)))
    throw Error('GUARD_BOT_OUT must be an absolute folder outside the repository.');
  return destination;
}

if (process.env.GUARD_BOT_SEEDS !== undefined) {
  const count = positive('GUARD_BOT_SEEDS'), weeks = positive('GUARD_BOT_WEEKS', 104);
  const firstText = process.env.GUARD_BOT_FIRST_SEED ?? '1000';
  const first = /^\d+$/.test(firstText) ? Number(firstText) : NaN;
  if (!Number.isSafeInteger(first) || first < 0 || first + count - 1 > 0xffffffff)
    throw Error('Deep seed range must fit uint32.');
  const output = outputFolder();
  describe('guard bot deep mode', () => {
    it('plays both difficulties for every requested seed and reports every failure', () => {
      const start = performance.now(), replayFiles: string[] = [];
      if (output) mkdirSync(output, { recursive: true });
      for (let seed = first; seed < first + count; seed++) for (const difficulty of ['normal', 'easy'] as const) {
        const run: GuardRun = { seed, difficulty, weeks };
        const { result, row } = measuredRun(run, 'deep', { execute: executeCharacterLifeCommand });
        addCoverage(result);
        if (output && row.replay) {
          const path = join(output, `${row.replay.property}-seed-${seed}-${difficulty}-step-${row.replay.failingStep}.json`);
          writeFileSync(path, JSON.stringify(row.replay, null, 2) + '\n', 'utf8');
          replayFiles.push(path);
        }
      }
      const milliseconds = performance.now() - start;
      testTimes.push({ name: 'deep', milliseconds });
      const failures = records.filter(row => row.failure !== null);
      const failuresByProperty = Object.fromEntries(['P1', 'P2', 'P3', 'P4', 'P5', 'P6'].map(property =>
        [property, failures.filter(row => row.failure!.property === property).length]));
      const summary = { mode: 'deep', firstSeed: first, seedCount: count, weeks, runs: records.length,
        steps: records.reduce((sum, row) => sum + row.steps, 0), failuresByProperty, coverage, milliseconds,
        testTimes, replayFiles, records, refusals, ...(process.env.GUARD_BOT_CAMP==='1'?{campCommands}:{}) };
      if (output) writeFileSync(join(output, 'summary.json'), JSON.stringify(summary, null, 2) + '\n', 'utf8');
      emit('GUARD_DEEP_SUMMARY', summary);
      printCoverage();
      expect(records).toHaveLength(count * 2);
      expect(failures, 'See the complete GUARD_DEEP_SUMMARY above.').toEqual([]);
    }, DEEP_TIMEOUT);
  });
} else {
  const start = performance.now();
  const output = outputFolder();
  const runs: GuardRun[] = [1, 2, 3].flatMap(seed => (['normal', 'easy'] as DifficultyId[])
    .map(difficulty => ({ seed, difficulty, weeks: 12 })));
  const cache = new Map<string, ReturnType<typeof baseline>>();
  let extraReloadChosen = false;
  describe('guard bot fixed set', () => {
    afterAll(() => {
      const summary = { mode: 'fixed', milliseconds: performance.now() - start,
        baselineRuns: runs.length, testTimes, coverage, records, refusals };
      if (output) {
        mkdirSync(output, { recursive: true });
        writeFileSync(join(output, 'summary.json'), JSON.stringify(summary, null, 2) + '\n', 'utf8');
      }
      emit('GUARD_FIXED_SUMMARY', summary);
      printCoverage();
    });
    for (const run of runs) it(`seed ${run.seed} ${run.difficulty} completes without a guard failure and reloads in Planning`, () => {
      measure(`fixed-${run.seed}-${run.difficulty}`, () => {
        const plain = baseline(run);
        cache.set(run.seed + '-' + run.difficulty, plain);
        const last = plain.result.failure?.step ?? Infinity;
        const eligible = plain.trace.planning.filter(step => step < last);
        const random = createSeededRandom((run.seed ^ 0x5a5a5a5a) >>> 0);
        const targets = new Map<number, string[]>();
        const choose = (steps: number[], role: string) => {
          const choices = steps.filter(step => step < last);
          if (!choices.length) return;
          const step = choices[Math.floor(random() * choices.length)];
          targets.set(step, [...(targets.get(step) ?? []), role]);
        };
        choose(eligible, 'seeded');
        if (!extraReloadChosen) {
          let firstOpen: { step: number; kind: OpenKind } | undefined;
          for (const kind of ['card', 'robbery', 'refusal'] as const) {
            const step = plain.trace.open[kind].find(value => value < last);
            if (step !== undefined && (!firstOpen || step < firstOpen.step)) firstOpen = { step, kind };
          }
          if (firstOpen) {
            targets.set(firstOpen.step, [...(targets.get(firstOpen.step) ?? []), 'open-' + firstOpen.kind]);
            extraReloadChosen = true;
          }
        }
        const checks: { failure: GuardResult['failure']; difference: ReturnType<typeof compareReload> }[] = [];
        for (const [step, roles] of targets) {
          const { result } = measuredRun(run, 'reload-' + roles.join('+'), { commands: plain.result.commands, reloadAt: step });
          const difference = plain.result.failure || result.failure ? null : compareReload(plain.result, result);
          if (difference) record(run, { ...result, failure: difference }, 'reload-comparison', 0, step);
          checks.push({ failure: result.failure, difference });
        }
        expect(plain.result.failure, JSON.stringify(plain.row.replay)).toBeNull();
        expect(eligible.length, 'A nonfallen fixed run must offer a Planning checkpoint.').toBeGreaterThan(0);
        expect(checks.length).toBe(targets.size);
        for (const check of checks) {
          expect(check.failure).toBeNull();
          expect(check.difference).toBeNull();
        }
        expect(plain.result.fallen || plain.result.weeksPlayed === 12).toBe(true);
      });
    }, FIXED_TIMEOUTS[`fixed-${run.seed}-${run.difficulty}`]);
    for (const seed of [1]) it(`seed ${seed} normal has the same commands and step hashes in a second generated run`, () => {
      measure('determinism-' + seed, () => {
        const plain = cache.get(seed + '-normal');
        expect(plain, 'The baseline must run before the determinism check.').toBeDefined();
        if (!plain) throw Error('Missing fixed baseline.');
        const { result, row } = measuredRun({ seed, difficulty: 'normal', weeks: 12 }, 'determinism');
        const difference = plain.result.failure || result.failure ? null : compareRuns(plain.result, result);
        if (difference) record(row.run, { ...result, failure: difference }, 'determinism-comparison', 0, undefined, plain.result);
        expect(plain.result.failure, JSON.stringify(plain.row.replay)).toBeNull();
        expect(result.failure, JSON.stringify(row.replay)).toBeNull();
        expect(difference).toBeNull();
      });
    }, FIXED_TIMEOUTS[`determinism-${seed}`]);
    it('accepts a lead change from a prepared team', () => {
      const made = createCharacterLifeSession(42, { ...DEFAULT_PLAYER_DRAFT, currentName: 'Guard Keeper' });
      expect(made.success).toBe(true);
      if (!made.success) throw Error(made.error.message);
      let state = withNpcs(made.value, NPC_TEST_KEYS);
      for (const npc of state.npcs.slice(0, 2)) {
        const assigned = executeCharacterLifeCommand(state, { type: 'ASSIGN_NPC',
          npcId: npc.character.id, tileId: 'field-1', expectedRevision: state.city.revision });
        expect(assigned.success).toBe(true);
        if (!assigned.success) throw Error(assigned.error.message);
        state = assigned.next;
      }
      const result = executeCharacterLifeCommand(state, { type: 'SET_POST_LEAD',
        npcId: state.npcs[1].character.id, expectedRevision: state.city.revision });
      coverage.SET_POST_LEAD.tried++;
      expect(result.success).toBe(true);
      if (result.success) coverage.SET_POST_LEAD.accepted++;
    });
    it('tries all 68 command types across the six fixed baselines and the prepared team', () => {
      measure('coverage', () => {
        expect(ALL_COMMAND_TYPES).toHaveLength(68);
        expect(cache.size).toBe(6);
        expect(Object.keys(coverage).sort()).toEqual([...ALL_COMMAND_TYPES, 'MALFORMED'].sort());
        for (const type of ALL_COMMAND_TYPES) expect(coverage[type].tried, type).toBeGreaterThanOrEqual(1);
      });
    }, FIXED_TIMEOUTS.coverage);
    it('replays every committed regression and accepts an empty replay folder', () => {
      measure('committed-replays', () => {
        for (const [name, file] of Object.entries(committed)) {
          expect([1, 2].includes(file.version), name).toBe(true);
          expect(Array.isArray(file.commands), name).toBe(true);
          const result = runReplay(file);
          expect(result.failure, name + ': ' + JSON.stringify(file)).toBeNull();
        }
      });
    }, FIXED_TIMEOUTS['committed-replays']);
  });
}

it('E2B2_GUARD_REPORT carries partial week-40 tier diagnostics without changing fixed baselines or command selection', () => {
  const result = runGuard({ seed: 1, difficulty: 'normal', weeks: 40 }, {
    commands: [{ type: 'SET_LEVY', expectedRevision: 0, percent: 0 }],
  });
  const diagnostic: unknown = Reflect.get(result, 'ntrTiers');
  expect(diagnostic).toStrictEqual({ targetWeek: 40, observedThroughWeek: 0, reached: { curious: 0, willing: 0, corrupted: 0 } });
  expect({ weeks: result.weeksPlayed, failure: result.failure, commands: result.commands }).toStrictEqual({
    weeks: 0, failure: null, commands: [{ type: 'SET_LEVY', expectedRevision: 0, percent: 0 }],
  });
});
