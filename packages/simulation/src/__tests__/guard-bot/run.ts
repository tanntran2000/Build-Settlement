import { createCharacterLifeSession, DEFAULT_PLAYER_DRAFT, createSeededRandom, deepFreeze,
  crisisOptions, societyPopulation, RECIPES, NPC_NTR, NPC_POSTS, type WorldNpc, type CharacterLifeSessionState } from '@haven/core';
import { deserializeCharacterLifeSave } from '@haven/persistence';
import * as game from '../../character-life-command.js';
import { takeNpc, returnNpc } from '../../camp-move.js';
import * as commands from './commands.js';
import * as properties from './properties.js';
import type { Execute, GuardFailure, GuardResult, GuardRun, NtrTierDiagnostic, ReplayFile } from './types.js';
import { withNpcs, NPC_TEST_KEYS } from '@haven/core/testing/npcs';
const campStart=(run:GuardRun)=>run.preparedCamp??process.env.GUARD_BOT_CAMP==='1';
const postsStart=(run:GuardRun)=>run.preparedPosts??process.env.GUARD_BOT_POSTS==='1';

export function startSession(run: GuardRun): CharacterLifeSessionState {
  if (!Number.isSafeInteger(run.seed) || run.seed < 0 || run.seed > 0xffffffff ||
      !Number.isSafeInteger(run.weeks) || run.weeks < 1 || !['normal', 'easy'].includes(run.difficulty))
    throw Error('Invalid guard run.');
  const result = createCharacterLifeSession(run.seed, { ...structuredClone(DEFAULT_PLAYER_DRAFT), currentName: 'Guard Keeper' }, run.difficulty);
  if (!result.success) throw Error('Guard start failed: ' + result.error.code + ': ' + result.error.message);
  const preparedCamp=campStart(run);
  if(!postsStart(run)&&!preparedCamp)return result.value;
  const s=withNpcs(result.value,NPC_TEST_KEYS);
  s.city.society!.classes.free=120;
  s.city.world.settlements[s.city.world.activeSettlementId!].cohorts[0].count=societyPopulation(s.city.society!);
  Object.assign(s.city.world.settlements[s.city.world.activeSettlementId!].inventory,{gold:1000000,food:1000000,wood:1000000,iron:1000000});
  s.city.tiles.find(t=>t.id==='service-1')!.building={typeId:'military-barracks',level:1,workers:0,enabled:true};
  s.npcs.forEach((n,i)=>{n.character.skills.combat=[100,80,60][i];});
  if(preparedCamp){
    const [captive, lead, other] = s.npcs.map(n => n.character.id);
    for (const [id, hold] of [[lead, 80], [other, 60]] as const) { takeNpc(s, id); s.camp.held.at(-1)!.npc.raiders!.hold = hold; returnNpc(s, id, null); }
    s.city.tiles.find(t=>t.id==='service-1')!.building={typeId:'military-barracks',level:2,workers:8,enabled:true};
    s.city.society!.garrison['service-1']={soldiers:4,recruits:Array(NPC_POSTS.training.weeks).fill(0)};
    s.city.tiles.find(t=>t.id==='service-2')!.building={typeId:'hospital',level:2,workers:4,enabled:true};
    s.city.society!.classes.luminaries.common=40;s.city.society!.stocksMilli.herbs=100000;
    s.city.world.settlements[s.city.world.activeSettlementId!].cohorts[0].count=societyPopulation(s.city.society!);
    s.player.purse.moneyMilli=200000;
    const npc=s.npcs.find(n=>n.character.id===lead)!;npc.postTileId='service-1';npc.postLead=true;
    takeNpc(s,captive);
  }
  return s;
}

function typeOf(raw: unknown): string {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) return 'MALFORMED';
  const type: unknown = Object.getOwnPropertyDescriptor(raw, 'type')?.value;
  return typeof type === 'string' && ([...commands.ALL_COMMAND_TYPES,...commands.CAMP_BOT_COMMAND_TYPES] as readonly string[]).includes(type) ? type : 'MALFORMED';
}

function finishWeek(state: CharacterLifeSessionState): Record<string, unknown> {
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
  if (state.camp.caught) return { type: 'ANSWER_LEADER', ...base, choice: (['jail', 'ransom', 'execute'] as const)[state.city.world.week % 3] };
  if (state.player.actions.pending) return { type: 'ANSWER_REFUSAL', ...base, choice: 'accept' };
  return { type: 'END_WEEK', ...base, expectedWeek: state.city.world.week };
}

function forcedCommand(state: CharacterLifeSessionState, actions: number): Record<string, unknown> | null {
  if (state.city.phase === 'report') return { type: 'NEXT_WEEK', expectedRevision: state.city.revision };
  return actions >= 12 ? finishWeek(state) : null;
}

function matchesForced(raw: unknown, expected: Record<string, unknown> | null): boolean {
  if (!expected || raw === null || typeof raw !== 'object' || Array.isArray(raw)) return false;
  const keys = Object.keys(expected);
  return Object.keys(raw).length === keys.length && keys.every(key =>
    Object.hasOwn(raw, key) && Object.getOwnPropertyDescriptor(raw, key)?.value === expected[key]);
}

function advanced(before: CharacterLifeSessionState, next: CharacterLifeSessionState, type: string): boolean {
  if (type === 'END_WEEK') return next.city.phase === 'report' && next.city.world.week === before.city.world.week + 1;
  if (type === 'NEXT_WEEK') return next.city.phase === 'planning' && next.city.world.week === before.city.world.week;
  if (type === 'CHOOSE_CARD_OPTION') return next.city.society!.pendingCard === null;
  if (type === 'ANSWER_ROBBERY') return next.player.purse.robbery === null;
  if (type === 'ANSWER_LEADER') return next.camp.caught === null;
  if (type === 'ANSWER_REFUSAL') return next.player.actions.pending === null;
  return false;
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

export function createNtrTierTracker() {
  const reached = { curious: new Set<string>(), willing: new Set<string>(), corrupted: new Set<string>() };
  let observedThroughWeek = 0;
  return {
    observe(npcs: readonly WorldNpc[], workWeek: number): void {
      if (!Number.isSafeInteger(workWeek) || workWeek < 0 || workWeek > 40) return;
      observedThroughWeek = Math.max(observedThroughWeek, workWeek);
      for (const npc of npcs) {
        const live = Math.max(...npc.ntr.lanes.map(lane => lane.live));
        for (const tier of ['curious', 'willing', 'corrupted'] as const)
          if (live >= NPC_NTR.tiers[tier]) reached[tier].add(npc.character.id);
      }
    },
    snapshot(): NtrTierDiagnostic {
      return { targetWeek: 40, observedThroughWeek,
        reached: { curious: reached.curious.size, willing: reached.willing.size, corrupted: reached.corrupted.size } };
    },
  };
}

export function runGuard(run: GuardRun,
  opts: { execute?: Execute; commands?: unknown[]; reloadAt?: number;
    onRefusal?: (type: string, code: string, message: string, step: number, detail?: string) => void } = {}): GuardResult {
  const preparedPosts=postsStart(run),preparedCamp=campStart(run);
  let state = startSession({...run,preparedPosts,preparedCamp}), actions = 0, reportDrawn = false, mustProbeFall = false;
  const stalledAttempts = new Map<string, number>();
  const ntrTiers = run.weeks >= 40 ? createNtrTierTracker() : undefined;
  const random = createSeededRandom(run.seed), execute = opts.execute ?? game.executeCharacterLifeCommand;
  const result: GuardResult = { commands: [], hashes: [], coverage: Object.fromEntries(
    [...commands.ALL_COMMAND_TYPES,...(preparedCamp?commands.CAMP_BOT_COMMAND_TYPES:[]), 'MALFORMED'].map(type => [type, { tried: 0, accepted: 0 }])),
  weeksPlayed: 0, fallen: false, failure: null, ...(preparedPosts?{preparedPosts:true}:{}),...(preparedCamp?{preparedCamp:true}:{}) };
  if (opts.reloadAt !== undefined && (!Number.isSafeInteger(opts.reloadAt) || opts.reloadAt < 1))
    throw Error('reloadAt must be a positive step.');
  while (mustProbeFall || result.weeksPlayed < run.weeks) {
    // A supplied tape is finite and never falls back to the generator.
    if (opts.commands && result.commands.length >= opts.commands.length) break;
    let raw: unknown;
    if (opts.commands) raw = structuredClone(opts.commands[result.commands.length]);
    else if (mustProbeFall) raw = commands.drawCommand(state, random,preparedPosts,preparedCamp);
    else if (state.city.phase === 'report') {
      if (!reportDrawn && random() < 0.25) raw = commands.drawMalformed(state, random,preparedPosts);
      else raw = { type: 'NEXT_WEEK', expectedRevision: state.city.revision };
      reportDrawn = true;
    } else raw = actions >= 12 ? finishWeek(state) : commands.drawCommand(state, random,preparedPosts,preparedCamp);

    const before = deepFreeze(structuredClone(state)), beforeText = JSON.stringify(before);
    const wasFallen = before.city.society!.crisis.stage === 'fallen';
    const forced = wasFallen ? null : forcedCommand(before, actions);
    result.commands.push(structuredClone(raw));
    const step = result.commands.length, type = typeOf(raw);
    result.coverage[type]??={tried:0,accepted:0};
    result.coverage[type].tried++;
    const forcedAttempt = matchesForced(result.commands[step - 1], forced);
    let outcome: game.CharacterLifeCommandResult | { thrown: unknown };
    try { outcome = execute(before, raw); } catch (error) { outcome = { thrown: error }; }
    let failure = properties.checkStep(before, beforeText, outcome, true);
    if (!('thrown' in outcome) && !outcome.success) {
      // Diagnostics count the played command once, never its unfrozen mutation probe.
      const error = outcome.error;
      if (!failure && error?.code === 'EXECUTION_ERROR') failure = { property: 'P6', step: 0, message: 'Command returned EXECUTION_ERROR.' };
      if (typeof error?.code === 'string' && error.code.trim() &&
          typeof error?.message === 'string' && error.message.trim()) {
        const detail = opts.onRefusal && type === 'PLACE_CRAFT_ORDER' && error.code === 'NO_WORKSHOP'
          ? workshopReason(before, raw) : undefined;
        opts.onRefusal?.(type, error.code, error.message, step, detail);
      }
      const probe = refusalProbe(before, raw, execute);
      if (probe && (probe.property === 'P2' || !failure)) failure = probe;
    }
    const fallenRefusal = !('thrown' in outcome) && !outcome.success && outcome.error?.code === 'CITY_FALLEN';
    if (!failure && wasFallen !== fallenRefusal) failure = { property: 'P6', step,
      message: wasFallen ? 'Fallen input must refuse with CITY_FALLEN.' : 'CITY_FALLEN refusal from a live city.' };
    if (!failure && !('thrown' in outcome) && outcome.success)
      failure = properties.checkHeadcount(before, raw, outcome);
    const progressed = !failure && !('thrown' in outcome) && outcome.success && advanced(before, outcome.next, type);
    // A phase change without a week change must not erase a stalled END_WEEK.
    if (progressed) stalledAttempts.delete(type);
    else if (forcedAttempt) {
      const attempts = (stalledAttempts.get(type) ?? 0) + 1;
      stalledAttempts.set(type, attempts);
      if (!failure && attempts >= 3) failure = { property: 'P6', step,
        message: `Forced ${type} did not advance after 3 attempts.` };
    }
    if (!('thrown' in outcome) && outcome.success) result.coverage[type].accepted++;
    if (!failure && !('thrown' in outcome) && outcome.success) state = outcome.next;
    result.hashes.push(properties.saveHash(state));
    if (failure) { result.failure = { ...failure, step }; break; }
    if (wasFallen && fallenRefusal) {
      result.fallen = true;
      break;
    }
    if (type === 'END_WEEK' && progressed) {
      result.weeksPlayed++;
      ntrTiers?.observe(state.npcs, before.city.world.week);
      actions = 0;
      reportDrawn = false;
    } else if (before.city.phase === 'planning') actions++;
    if (type === 'NEXT_WEEK' && progressed) reportDrawn = false;
    mustProbeFall = state.city.society!.crisis.stage === 'fallen';
    if (mustProbeFall) result.fallen = true;
    if (step === opts.reloadAt) {
      if (state.city.phase !== 'planning') throw Error('reloadAt must end in Planning.');
      const decoded = deserializeCharacterLifeSave(properties.saveText(state));
      if (!decoded.success) throw Error('Guard reload failed: ' + decoded.error.code);
      state = decoded.state;
      result.reloadAt = step;
    }
  }
  if (ntrTiers) {
    result.ntrTiers = ntrTiers.snapshot();
    if (!opts.commands && !opts.execute) console.log('GUARD_NTR_TIERS ' + JSON.stringify({ run, ...result.ntrTiers }));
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

export function toReplay(run: GuardRun, result: GuardResult, reference?: GuardResult): ReplayFile {
  if (!result.failure) throw Error('Only a failed result can become a failure replay.');
  const { step, property, message } = result.failure;
  const preparedPosts=result.preparedPosts??run.preparedPosts??false,preparedCamp=result.preparedCamp??run.preparedCamp??false;
  if (property === 'P5' && result.reloadAt === undefined) throw Error('P5 replay requires a Planning reload step.');
  const paired = property === 'P4' && reference !== undefined;
  return { version: paired ? 2 : 1, ...run, ...(preparedPosts?{preparedPosts:true}:{}), ...(preparedCamp?{preparedCamp:true}:{}), commands: structuredClone(result.commands), failingStep: step, property, message,
    saveHashBefore: step === 1 ? properties.saveHash(startSession({...run,preparedPosts,preparedCamp})) : result.hashes[step - 2],
    ...(result.reloadAt === undefined ? {} : { reloadAt: result.reloadAt }),
    ...(paired ? { hashes: structuredClone(result.hashes), reference: {
      commands: structuredClone(reference.commands), hashes: structuredClone(reference.hashes),
      ...(reference.reloadAt === undefined ? {} : { reloadAt: reference.reloadAt }) } } : {}) };
}

export function runReplay(file: ReplayFile): GuardResult {
  if (file.version !== 1 && file.version !== 2) throw Error('Unsupported guard replay version.');
  const run: GuardRun = { seed: file.seed, difficulty: file.difficulty, weeks: file.weeks,preparedPosts:file.preparedPosts??false,preparedCamp:file.preparedCamp??false };
  const play = (tape: unknown[] | undefined, reloadAt?: number): GuardResult => {
    if (tape !== undefined && reloadAt !== undefined && reloadAt > tape.length)
      throw Error('Replay checkpoint was not reached.');
    const played = runGuard(run, { ...(tape === undefined ? {} : { commands: tape }),
      ...(reloadAt === undefined ? {} : { reloadAt }) });
    if (reloadAt !== undefined && played.reloadAt !== reloadAt) throw Error('Replay checkpoint was not reached.');
    return played;
  };
  if (file.version === 2) {
    const reference = file.reference;
    if (file.property !== 'P4' || !Array.isArray(file.commands) || !Array.isArray(file.hashes) ||
        file.hashes.length !== file.commands.length || !file.hashes.every(hash => typeof hash === 'string') ||
        !reference || !Array.isArray(reference.commands) || !Array.isArray(reference.hashes) ||
        reference.hashes.length !== reference.commands.length || !reference.hashes.every(hash => typeof hash === 'string'))
      throw Error('Invalid generated P4 replay.');
    // Saved traces are historical evidence; the current generator decides whether P4 persists.
    const plain = play(undefined, reference.reloadAt), repeated = play(undefined, file.reloadAt);
    if (plain.failure) return plain;
    if (!repeated.failure) repeated.failure = compareRuns(plain, repeated);
    return repeated;
  }
  if (file.property === 'P5') {
    if (file.reloadAt === undefined) throw Error('P5 replay requires a Planning reload step.');
    const plain = play(file.commands), reloaded = play(file.commands, file.reloadAt);
    if (plain.failure) return plain;
    if (!reloaded.failure) reloaded.failure = compareReload(plain, reloaded);
    return reloaded;
  }
  const plain = play(file.commands, file.reloadAt);
  if (plain.failure || file.property !== 'P4') return plain;
  const repeated = play(file.commands, file.reloadAt);
  if (!repeated.failure) repeated.failure = compareRuns(plain, repeated);
  return repeated;
}
