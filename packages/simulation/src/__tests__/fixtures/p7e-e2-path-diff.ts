import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { performance } from 'node:perf_hooks';
import * as core from '@haven/core';
import { v20Condition, withoutV20, withoutV21, withoutV23 } from '@haven/core/testing/npcs';
import * as persistence from '@haven/persistence';
import { executeCharacterLifeCommand } from '../../character-life-command.js';
import { populate, stock, town } from '../acquisition-fixture.js';

export const MAIN = 'e762c9d0ca3025347f17b38caba02ae9addec0d8';
export const TREE = '3a986f020969da8e5793260ae29d3a55758a3dbc';
export const ORACLE = fileURLToPath(new URL('./p7e-e2-main-baseline.json', import.meta.url));
export const BASELINE_KINDS = ['zero', 'mansion', 'hall-39', 'mixed'] as const;
type Kind = typeof BASELINE_KINDS[number];
type S = core.CharacterLifeSessionState;
type Command = Record<string, unknown> & { type: string };
interface Step { input: string; command: Command; result: string }
export interface Baseline { sourceCommit: string; sourceTree: string; capturedUtc: string; source: string;
  scenarios: { id: Kind; initial: string; steps: Step[] }[] }
const git = (...args: string[]) => execFileSync('git', args, { encoding: 'utf8', windowsHide: true }).trim();
export function assertPinnedMain(): void {
  assert.equal(git('rev-parse', 'HEAD'), MAIN);
  assert.equal(git('rev-parse', 'HEAD^{tree}'), TREE);
  const status = execFileSync('git', ['status', '--porcelain=v1', '-z', '--untracked-files=all'], { encoding: 'utf8', windowsHide: true });
  const paths = status.split('\0').filter(Boolean).map(row => row.slice(3));
  assert(paths.every(path => path.includes('/__tests__/')), 'Only approved test/fixture edits may precede baseline capture.');
}
export function mainFixture(kind: Kind, count = kind === 'zero' ? 0 : kind === 'mixed' ? 3 : 2): S {
  const state = town(42);
  const homes = Array.from({ length: count }, (_, i) => kind === 'mansion' || kind === 'mixed' && i === 0
    ? 'estate-1' : i < 50 ? 'estate-2' : 'house-5');
  if (homes.length) populate(state, homes);
  state.player.actions = core.createPlayerActionLog(state.city.world.week, false);
  state.player.purse.moneyMilli = 1_000_000_000;
  Object.assign(stock(state), { gold: 1_000_000_000, food: 1_000_000_000, wheat: 1_000_000_000, wood: 1_000_000_000, iron: 1_000_000_000 });
  state.city.goodsStock!.amountMilli = 1_000_000;
  Object.assign(state.city.society!, { corruption: 0, desperation: 0, tension: 0 });
  state.city.society!.stocksMilli = { stone: 1_000_000, wool: 1_000_000, cloth: 1_000_000, herbs: 1_000_000 };
  for (const npc of state.npcs) {
    Object.assign(npc.character.relationshipToPlayer, npc.household.home === 'estate-1'
      ? { affection: 80, attraction: 80 } : { affection: 39, attraction: 39 });
    npc.household.notice = null;
    if (npc.household.contract) npc.household.contract.weeksLeft = 1000;
    Object.assign(npc.life, { mind: 40, stress: 0, arousal: 0, working: true });
    npc.character.needs.intimacy = 100; npc.character.needs.recognition = 100;
    npc.life.history = { counters: { 'withPlayer.hand': 2, 'sex.mouth.outsider': 3 }, recent: [] };
    npc.body = core.bodyFromCounters(npc.life.history.counters); npc.ntr = core.emptyNtr();
  }
  assert.equal(core.isLiveCharacterLifeSessionState(state), true, 'The main fixture is a complete valid Planning session.');
  return state;
}
function command(state: S, value: Command): Command {
  return { ...value, expectedRevision: state.city.revision, ...(value.type === 'END_WEEK' ? { expectedWeek: state.city.world.week } : {}) };
}
function openCommands(state: S): Command[] {
  const society = state.city.society!, card = society.pendingCard;
  if (card) {
    const option = core.crisisOptions(card.kind, { population: core.societyPopulation(society), goldMilli: stock(state).gold,
      security: society.order.security, promisePending: society.crisis.promise !== null }).find(row => row.available);
    assert(option, 'A funded crisis answer exists.');
    return [{ type: 'CHOOSE_CARD_OPTION', cardId: card.id, option: option.option }];
  }
  if (state.player.purse.robbery) return [{ type: 'ANSWER_ROBBERY', option: 'let-go' }];
  if (state.player.actions.pending) return [{ type: 'ANSWER_REFUSAL', choice: 'accept' }];
  return [];
}
function apply(state: S, raw: Command) {
  const result = executeCharacterLifeCommand(state, raw);
  if (!result.success) throw Error(result.error.message);
  return result;
}
export function captureMainBaseline(): { path: string; sha256: string; scenarios: number; steps: number } {
  assertPinnedMain(); assert.equal(existsSync(ORACLE), false, 'The main oracle is a once-only write.');
  const baseline: Baseline = { sourceCommit: MAIN, sourceTree: TREE, capturedUtc: new Date().toISOString(),
    source: 'Full main dispatcher results captured before product edits; exact JSON bytes, with no fields removed.', scenarios: [] };
  for (const id of BASELINE_KINDS) {
    let state = mainFixture(id);
    const scenario: Baseline['scenarios'][number] = { id, initial: JSON.stringify(state), steps: [] };
    const record = (value: Command) => {
      const raw = command(state, value), input = JSON.stringify(state), result = apply(state, raw);
      scenario.steps.push({ input, command: raw, result: JSON.stringify(result) });
      assert.equal(JSON.stringify(state), input); state = result.next;
    };
    for (let week = 0; week < 3; week++) {
      while (openCommands(state).length) record(openCommands(state)[0]);
      record({ type: 'END_WEEK' }); record({ type: 'NEXT_WEEK' });
    }
    baseline.scenarios.push(scenario);
  }
  const text = JSON.stringify(baseline, null, 2) + '\n';
  writeFileSync(ORACLE, text, { encoding: 'utf8', flag: 'wx' });
  return { path: ORACLE, sha256: createHash('sha256').update(text).digest('hex'), scenarios: baseline.scenarios.length,
    steps: baseline.scenarios.reduce((n, row) => n + row.steps.length, 0) };
}
export function readBaseline(): Baseline { return JSON.parse(readFileSync(ORACLE, 'utf8')) as Baseline; }
function v18Projection<T>(input: T): T {
  const result = structuredClone(input), wrapper = result as { next?: S }, state = wrapper.next ?? result as S;
  assert(state.city?.society); withoutV23(state); withoutV21(state); Reflect.set(state.city.society, 'rulesetId', 'tile-society-18');
  for (const npc of state.npcs) {
    assert.equal(npc.ntr.strayed, false);
    assert.deepEqual(npc.condition, { parts: Object.fromEntries(['hand', 'mouth', 'breast', 'vagina', 'ass'].map(part => [part,
      { wear: 0, worn: 0, permanent: false, load: 0, careWeek: null }])), marks: [], perfume: null, surgeryWeek: null,
      basics: { rags: true, bra: true, panties: true }, ...v20Condition(npc.condition.lustOpen) });
    Reflect.deleteProperty(npc.ntr, 'strayed'); Reflect.deleteProperty(npc, 'condition');
  }
  withoutV20(state);
  return result;
}
export function compareMainScenario(id: Kind): number {
  const baseline = readBaseline(); assert.equal(baseline.sourceCommit, MAIN); assert.equal(baseline.sourceTree, TREE);
  const scenario = baseline.scenarios.find(row => row.id === id); assert(scenario);
  const initial = JSON.parse(scenario.initial), upgrade = Reflect.get(persistence, 'upgradeV18Session');
  assert.equal(typeof upgrade, 'function', 'Missing upgradeV18Session');
  let state = (upgrade as (raw: unknown, week: number) => S | null)(initial, initial.city.world.week);
  assert(state);
  for (const row of scenario.steps) {
    assert.equal(JSON.stringify(v18Projection(state)), row.input);
    const input: string = JSON.stringify(state), actual = apply(state, row.command);
    assert.equal(JSON.stringify(v18Projection(actual)), row.result, id + ': full main dispatcher result bytes');
    assert.equal(JSON.stringify(state), input); state = actual.next;
  }
  return scenario.steps.length;
}
function onRouteCount(state: S) { return state.npcs.filter(npc => npc.household.home !== 'estate-1' &&
  Math.floor((npc.character.relationshipToPlayer.affection + npc.character.relationshipToPlayer.attraction) / 2) >= 40).length; }
interface TimingRow {
  label: string; npcs: number; onRoute: number; bonds: number; week: number;
  cold: number | null; warmups: number[]; samples: number[]; inputSha256: string;
  median: number | null; p95: number | null; max: number | null; resultSha256: string | null;
}
export function measurePinnedMain(output: string, expectedHead = E2B2_BASE, inputPrefix?: string) {
  assert.equal(existsSync(output), false, 'Do not overwrite a main measurement.');
  const oracleHash = () => createHash('sha256').update(readFileSync(ORACLE)).digest('hex');
  const oracleSha256 = '010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834';
  const report = { sourceCommit: git('rev-parse', 'HEAD'), sourceTree: git('rev-parse', 'HEAD^{tree}'), baseCommit: E2B2_BASE, baseTree: E2B2_TREE,
    mode: expectedHead === E2B2_BASE ? 'base' : 'candidate', node: process.version, utcStart: new Date().toISOString(), utcEnd: null as string | null,
    method: 'Full END_WEEK dispatch; pending prompts answered through real commands before each Planning checkpoint; clone, validation, logging and output hashing outside timer; 32 warm-ups and 200 measured samples per checkpoint; S1 cold precedes every advance.',
    fixture: 'Identical S1/S12 and bounded B inputs: 100 eligible NPCs, lanes/cards/high tiers/Peek/letGo and valid unique posts; candidate reuses base input bytes.',
    status: 'running', capMedianMs: 50, met: false, oracleSha256Before: null as string | null, oracleSha256After: null as string | null,
    rows: [] as TimingRow[], preparation: [] as { checkpoint: string; stage: string; week: number; command: Command; milliseconds: number }[],
    diagnostic: null as Record<string, unknown> | null };
  const persist = () => writeFileSync(output, JSON.stringify(report, null, 2) + '\n', { encoding: 'utf8' });
  writeFileSync(output, JSON.stringify(report, null, 2) + '\n', { encoding: 'utf8', flag: 'wx' });
  let context = { checkpoint: 'setup', stage: 'pinned-main', index: null as number | null, week: null as number | null };
  const dispatch = (state: S, value: Command, stage: string, index: number | null = null) => {
    const raw = command(state, value);
    context = { ...context, stage, index, week: state.city.world.week };
    const start = performance.now(); const result = executeCharacterLifeCommand(state, raw); const milliseconds = performance.now() - start;
    if (!result.success) {
      const failedInput = output + '.failed-input.json';
      writeFileSync(failedInput, JSON.stringify(state, null, 2) + '\n', { encoding: 'utf8', flag: 'wx' });
      report.diagnostic = { ...context, utc: new Date().toISOString(), command: raw, result, errorCode: result.error.code,
        milliseconds, failedInput, phase: state.city.phase, pendingCard: state.city.society!.pendingCard,
        robbery: state.player.purse.robbery, pendingRefusal: state.player.actions.pending };
      persist(); throw Error('E2A_MAIN_DISPATCH_FAILED ' + JSON.stringify(report.diagnostic));
    }
    return { result, milliseconds, raw };
  };
  const ready = (opening: S): S => {
    let state = opening; context = { ...context, stage: 'prepare-planning', index: null, week: state.city.world.week };
    assert.equal(state.city.phase, 'planning', JSON.stringify(context));
    while (openCommands(state).length) {
      const row = dispatch(state, openCommands(state)[0], 'answer-pending');
      report.preparation.push({ checkpoint: context.checkpoint, stage: context.stage, week: context.week!, command: row.raw, milliseconds: row.milliseconds });
      state = row.result.next;
    }
    assert.equal(core.isLiveCharacterLifeSessionState(state), true, JSON.stringify(context));
    assert.notEqual(state.city.society!.crisis.stage, 'fallen', JSON.stringify(context));
    assert.equal(state.city.society!.pendingCard, null, JSON.stringify(context));
    assert.equal(state.player.purse.robbery, null, JSON.stringify(context));
    assert.equal(state.player.actions.pending, null, JSON.stringify(context));
    assert.equal(state.npcs.length, 100, JSON.stringify(context)); assert.equal(onRouteCount(state), 100, JSON.stringify(context));
    return state;
  };
  try {
    assert.equal(git('rev-parse', 'HEAD'), expectedHead);
    if (expectedHead === E2B2_BASE) {
      assert.equal(git('rev-parse', 'HEAD^{tree}'), E2B2_TREE);
      const status = execFileSync('git', ['status', '--porcelain=v1', '-z', '--untracked-files=all'], { encoding: 'utf8', windowsHide: true });
      assert(status.split('\0').filter(Boolean).every(row => row.slice(3).includes('/__tests__/')),
        'Only approved test-support edits may precede base measurement.');
    } else {
      assert(inputPrefix, 'Candidate timing must reuse the pinned base input files.');
      assert.equal(git('rev-parse', 'HEAD'), expectedHead, 'Measure the exact committed candidate.');
      assert.equal(git('status', '--porcelain=v1', '--untracked-files=all'), '', 'Candidate measurement requires a clean worktree.');
    }
    report.oracleSha256Before = oracleHash(); assert.equal(report.oracleSha256Before, oracleSha256);
    let state = mainFixture('hall-39', 100);
    for (const npc of state.npcs) Object.assign(npc.character.relationshipToPlayer, { affection: 80, attraction: 80 });
    for (const label of ['S1', 'S12', 'B']) {
      context = { checkpoint: label, stage: 'checkpoint', index: null, week: state.city.world.week };
      if (!inputPrefix && label === 'S12') for (let index = 0; index < 12; index++) {
        state = ready(state);
        state = dispatch(state, { type: 'END_WEEK' }, 'advance-end-week', index).result.next;
        state = dispatch(state, { type: 'NEXT_WEEK' }, 'advance-next-week', index).result.next;
      }
      if (inputPrefix) state = JSON.parse(readFileSync(inputPrefix + '.' + label + '-input.json', 'utf8')) as S;
      else if (label === 'B') state = behaviourCheckpoint();
      state = ready(state);
      const snapshot = structuredClone(state), snapshotPath = output + '.' + label + '-input.json';
      const inputText = JSON.stringify(snapshot, null, 2) + '\n';
      if (inputPrefix) assert.equal(inputText, readFileSync(inputPrefix + '.' + label + '-input.json', 'utf8'), 'Identical checkpoint input bytes.');
      writeFileSync(snapshotPath, inputText, { encoding: 'utf8', flag: 'wx' });
      const row: TimingRow = { label, npcs: snapshot.npcs.length, onRoute: onRouteCount(snapshot), bonds: snapshot.bonds.length,
        week: snapshot.city.world.week, cold: null, warmups: [], samples: [], inputSha256: createHash('sha256').update(inputText).digest('hex'), median: null, p95: null, max: null, resultSha256: null };
      report.rows.push(row); persist();
      const sample = (stage: string, index: number | null) => {
        const source = structuredClone(snapshot), { result, milliseconds } = dispatch(source, { type: 'END_WEEK' }, stage, index);
        const hash = createHash('sha256').update(JSON.stringify(result)).digest('hex');
        if (row.resultSha256 === null) row.resultSha256 = hash; else assert.equal(hash, row.resultSha256, JSON.stringify(context));
        return milliseconds;
      };
      row.cold = sample('cold', null);
      for (let index = 0; index < 32; index++) row.warmups.push(sample('warmup', index));
      for (let index = 0; index < 200; index++) row.samples.push(sample('measured', index));
      const sorted = [...row.samples].sort((a, b) => a - b);
      row.median = (sorted[99] + sorted[100]) / 2; row.p95 = sorted[Math.floor(0.95 * sorted.length)]; row.max = sorted[199];
      persist(); process.stdout.write('E2A_MAIN_CHECKPOINT ' + JSON.stringify({ ...row, warmups: row.warmups.length, samples: row.samples.length }) + '\n');
    }
    report.oracleSha256After = oracleHash(); assert.equal(report.oracleSha256After, oracleSha256);
    report.met = report.rows.every(row => row.median !== null && row.median < 50);
    report.status = 'complete'; report.utcEnd = new Date().toISOString(); persist();
    process.stdout.write('E2A_MAIN_TICK ' + JSON.stringify(report) + '\n'); return report;
  } catch (error) {
    report.status = 'failed'; report.utcEnd = new Date().toISOString(); report.oracleSha256After = oracleHash();
    report.diagnostic ??= { ...context, utc: report.utcEnd, errorCode: null, error: error instanceof Error ? { name: error.name, message: error.message, stack: error.stack } : String(error) };
    persist(); process.stdout.write('E2A_MAIN_DIAGNOSTIC ' + JSON.stringify(report.diagnostic) + '\n'); throw error;
  }
}

export const E2B2_BASE = '2fdff2207835a671d79148fab1f1e50530054825';
export const E2B2_TREE = '94f8968bf71bfd3d7ce5ca95e748078d98d964fa';
// Detached v18 input, identical at the comparison base and candidate. No E3 command is fabricated.
export function behaviourCheckpoint(): S {
  const s = mainFixture('hall-39', 100), week = s.city.world.week;
  const posts = [['field-1', 'farm'], ['plain-2', 'workshop'], ['service-1', 'town-hall'], ['slum-1', 'drug-store']] as const;
  for (const [tileId, typeId] of posts) s.city.tiles.find(t => t.id === tileId)!.building = { typeId, level: 1, workers: 0, enabled: true };
  for (const [i, n] of s.npcs.entries()) {
    Object.assign(n.character.relationshipToPlayer, { affection: 80, attraction: 80 });
    Object.assign(n.life, { mind: i % 2 ? 100 : 0, stress: 20, working: true });
    n.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
    n.interaction = core.createNpcInteraction();
    const letGo = i % 5 === 4, lead = letGo ? 75 : [25, 50, 75][i % 3];
    n.ntr = { ...core.emptyNtr(), regulars: [
      { id: 'r1', name: 'Aldric', socialClass: 'makers' }, { id: 'r2', name: 'Bram', socialClass: 'free' },
      { id: 'r3', name: 'Corwin', socialClass: 'merchants' }],
    lanes: [{ id: 'strangers', live: 25, core: 20 }, { id: 'r1', live: lead, core: lead },
      { id: 'r2', live: 10, core: 5 }, { id: 'r3', live: 0, core: 0 }],
    lastTier: lead === 75 ? 'corrupted' : lead === 50 ? 'willing' : 'curious', letGo,
    choice: letGo ? null : 'peek', discovered: [], confrontations: letGo ? [] : Array.from({ length: 5 }, (_, j) => ({
      id: 'prior-' + i + '-' + j, laneId: 'r1' as const, kind: 'encounter' as const, week: week - 5 + j })) };
    const encounter = i % 2 === 1;
    n.ntr.planned = { week, kind: encounter ? 'encounter' : 'harassment', laneId: 'r1',
      venue: encounter ? 'slum' : 'post', part: 'mouth', absent: encounter };
    n.postTileId = null;
  }
  for (const [i, npcIndex] of [0, 1, 4, 5].entries()) {
    s.npcs[npcIndex].postTileId = posts[i][0];
    s.npcs[npcIndex].postLead = true;
  }
  assert.equal(core.isLiveCharacterLifeSessionState(s), true, 'E2B2 bounded behaviour input is a complete valid checkpoint.');
  assert.equal(onRouteCount(s), 100);
  assert.equal(new Set(s.npcs.map(n => n.postTileId).filter(id => id !== null)).size, 4);
  return s;
}
