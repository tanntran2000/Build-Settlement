import { createHash } from 'node:crypto';
import { NPC_POSTS, isNpcCondition, NPC_NTR, isLiveCharacterLifeSessionState, type CharacterLifeSessionState } from '@haven/core';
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
    npcs: new Set([...state.npcs,...state.camp.held.map(r=>r.npc)].map(npc => npc.character.id)).size };
}

// This oracle reads transaction/report evidence, never the observed headcount delta.
export function checkHeadcount(before: CharacterLifeSessionState, raw: unknown,
  result: Extract<CharacterLifeCommandResult, { success: true }>): GuardFailure | null {
  const command = raw !== null && typeof raw === 'object' ? raw as Record<string, unknown> : {};
  const type = typeof command.type === 'string' ? command.type : 'MALFORMED';
  let allowedCohorts = 0, allowedNpcs = 0;
  if (type === 'BUY_NPC') allowedNpcs = 1;
  else if (type === 'PERSUADE') {
    const entry = result.next.player.actions.entries[before.player.actions.entries.length];
    if (entry?.action === 'persuade' && entry.outcome === 'done') allowedNpcs = 1;
  }
  else if (type === 'SELL_NPC' || type === 'RELEASE_NPC' ||
    (type === 'ANSWER_NOTICE' && command.choice === 'release')) allowedNpcs = -1;
  else if (type === 'BID_NPC') {
    const opening = before.city.society!.acquisition.lots.find(lot => lot.source === command.source);
    const closing = result.next.city.society!.acquisition.lots.find(lot => lot.source === command.source);
    if (opening?.status === 'open' && closing?.status === 'won') allowedNpcs = 1;
  } else if (type === 'END_WEEK') {
    const report = result.report;
    // Bought/sold/released are summaries of commands already counted earlier this week.
    allowedCohorts = (report?.immigration?.arrivals ?? 0) - (report?.crimeEvent?.event?.soldiersKilled ?? 0) - (report?.camp?.deaths??0);
    allowedNpcs = -(report?.household?.left.length ?? 0) - (report?.crimeEvent?.wifeSaved ? 1 : 0) - (report?.camp?.sold?.length??0);
  }
  const opening = headcount(before), closing = headcount(result.next);
  const cohorts = closing.cohorts - opening.cohorts, npcs = closing.npcs - opening.npcs;
  const actual = cohorts + npcs, allowed = allowedCohorts + allowedNpcs;
  if (actual !== allowed) return failure('P1', `Headcount changed by ${actual}; ${type} allows ${allowed}.`);
  return cohorts === allowedCohorts && npcs === allowedNpcs ? null
    : failure('P1', `Headcount components disagree with ${type} budget.`);
}

// Independent oracle for what an NPC wears over End Week: one closed week for each piece, and no piece lost.
export function checkGear(before: CharacterLifeSessionState, next: CharacterLifeSessionState): GuardFailure | null {
  const slots = ['nipple', 'vagina', 'anus', 'mouth'] as const, items = next.city.society!.items;
  const free = new Set([...items.inventory, ...items.storage.map(row => row.item)].map(item => item.id));
  for (const npc of next.npcs) {
    const id = npc.character.id, old = before.npcs.find(row => row.character.id === id) ?? before.camp.held.find(row=>row.npc.character.id===id)?.npc;
    const worn = before.city.society!.items.equipped[id] ?? {}, kept = new Set(Object.values(items.equipped[id] ?? {}).map(item => item.id));
    if (!old) return failure('P1', 'An NPC arrived during End Week.');
    for (const slot of slots) {
      const item = worn[slot], record = old.condition.gear[slot], closed = npc.condition.gear[slot];
      if (item ? closed?.itemId !== item.id || closed.weeks !== (record?.itemId === item.id ? Math.min(Number.MAX_SAFE_INTEGER, record.weeks + 1) : 1) : closed !== null)
        return failure('P1', 'NPC gear weeks do not follow what she wore.');
    }
    if (Object.values(worn).some(item => !kept.has(item.id) && !free.has(item.id)) || [...kept].some(item => !Object.values(worn).some(row => row.id === item)))
      return failure('P1', 'An NPC lost or gained a worn piece at End Week.');
    if (npc.condition.lustOpen !== npc.life.lust) return failure('P1', 'NPC opening Lust was not recorded at End Week.');
  }
  return null;
}

// This checker has no run position; the loop attaches its one-based step.
export function checkStep(before: CharacterLifeSessionState, beforeText: string,
  result: CharacterLifeCommandResult | { thrown: unknown }, observe: boolean): GuardFailure | null {
  if (!('thrown' in result) && result.success) {
    if (!isLiveCharacterLifeSessionState(result.next))
      return failure('P1', 'Successful command returned an invalid live session.');
    const postFailure = checkPostTeams(result.next);
    if (postFailure) return postFailure;
    const ntrFailure = checkNtrInvariants(result.next);
    if (ntrFailure) return ntrFailure;
    const wanderFailure = checkWander(result.next);
    if (wanderFailure) return wanderFailure;
    const lipstickFailure = checkLipstick(before, result.next);
    if (lipstickFailure) return lipstickFailure;
    const gearFailure = result.next.city.world.week === before.city.world.week + 1 ? checkGear(before, result.next) : null;
    if (gearFailure) return gearFailure;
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

export function checkWander(s: CharacterLifeSessionState): GuardFailure | null {
  const rows = s.player.wander.known, ids = new Set(s.npcs.map(n => n.character.id)), visits = new Map<string, number>();
  if (rows.length > 3 || rows.some(row => ids.has(row.id) || [row.affection, row.trust, row.suspicion].some(n => !Number.isInteger(n) || n < 0 || n > 100)) ||
      !Number.isSafeInteger(s.player.purse.moneyMilli) || s.player.purse.moneyMilli < 0) return failure('P1', 'Wander meters, roster or Purse invariant failed.');
  for (const entry of s.player.actions.entries) if (entry.npcId && (entry.action === 'visit' || entry.action === 'persuade')) {
    const count = (visits.get(entry.npcId) ?? 0) + 1; visits.set(entry.npcId, count);
    if (count > 2) return failure('P1', 'A city woman received more than two weekly visits.');
  }
  return null;
}

// Independent oracle for bounds and opening eligibility; no production lipstick rules.
export function checkLipstick(before: CharacterLifeSessionState, next: CharacterLifeSessionState): GuardFailure | null {
  const week = next.city.world.week, invalid = () => failure('P1', 'Lipstick invariant failed.');
  for (const prints of [next.player.prints, ...next.npcs.map(npc => npc.condition.prints)]) {
    if (prints.length > 6 || prints.some(print => !Number.isSafeInteger(print.untilWeek) || print.untilWeek < week ||
        print.untilWeek > week + (print.colour === 'peach' ? 1 : 0))) return invalid();
  }
  const scene = next.player.scene;
  if (scene && scene.answer === null && before.player.scene === null) {
    const npc = next.npcs.find(npc => npc.character.id === scene.npcId);
    const home = npc && next.city.tiles.find(tile => tile.id === npc.household.home)?.building?.typeId;
    if (!npc || npc.ntr.letGo || home !== 'retainers-hall' || Math.max(...npc.ntr.lanes.map(lane => lane.live)) < 25) return invalid();
  }
  return null;
}

// Independent condition oracle: deliberately does not call isNpcCondition.
function validCondition(raw: unknown, week: number): boolean {
  const keys = (v: unknown, names: string[]): v is Record<string, unknown> => {
    if (!v || typeof v !== 'object' || Array.isArray(v) || ![Object.prototype, null].includes(Object.getPrototypeOf(v))) return false;
    const fields = Object.getOwnPropertyDescriptors(v);
    return Reflect.ownKeys(fields).length === names.length && names.every(k => Object.hasOwn(fields, k) && fields[k].enumerable && 'value' in fields[k]);
  };
  const integer = (v: unknown, min: number, max = Number.MAX_SAFE_INTEGER): v is number => Number.isSafeInteger(v) && (v as number) >= min && (v as number) <= max;
  const previous = (v: unknown) => v === null || integer(v, 1, week);
  try {
    if (!integer(week, 1) || !keys(raw, ['parts', 'marks', 'perfume', 'surgeryWeek', 'basics',
      'lustOpen', 'pheromoneUntil', 'gear', 'doses', 'loveGain', 'berserkUntil', 'bookWeek', 'lipstick', 'prints', 'smearWeek']) ||
        !keys(raw.parts, ['hand', 'mouth', 'breast', 'vagina', 'ass']) || !previous(raw.surgeryWeek) ||
        !keys(raw.basics, ['rags', 'bra', 'panties']) || !Object.values(raw.basics).every(v => typeof v === 'boolean')) return false;
    const colours = ['lychee', 'cherry', 'strawberry', 'peach', 'grape', 'blackberry'];
    if (!(raw.smearWeek === null || raw.smearWeek === week) ||
        !(raw.lipstick === null || keys(raw.lipstick, ['colour', 'untilWeek']) && colours.includes(raw.lipstick.colour as string) && integer(raw.lipstick.untilWeek, week, week + (raw.lipstick.colour === 'strawberry' ? 2 : 4) - 1))) return false;
    const prints = raw.prints;
    if (!Array.isArray(prints) || Object.getPrototypeOf(prints) !== Array.prototype || prints.length > 6 || Reflect.ownKeys(prints).length !== prints.length + 1) return false;
    for (let i = 0; i < prints.length; i++) {
      const entry = Object.getOwnPropertyDescriptor(prints, String(i));
      if (!entry?.enumerable || !('value' in entry) || !keys(entry.value, ['from', 'name', 'colour', 'region', 'untilWeek'])) return false;
      const print = entry.value;
      if (![print.from, print.name].every(value => typeof value === 'string' && value.length > 0 && value.length <= 64 && value.trim() === value) ||
          !colours.includes(print.colour as string) || !['hand', 'mouth', 'breast', 'ass', 'armpit', 'belly', 'leg'].includes(print.region as string) || !integer(print.untilWeek, week, week + (print.colour === 'peach' ? 2 : 1) - 1)) return false;
    }
    if (!keys(raw.gear, ['nipple', 'vagina', 'anus', 'mouth']) || !keys(raw.doses, ['lust', 'love', 'berserker', 'mindbreak']) ||
        !integer(raw.lustOpen, 0, 100) || !integer(raw.loveGain, 0, 10) || raw.loveGain > 0 && raw.doses.love !== week ||
        !Object.values(raw.doses).every(previous) || !previous(raw.bookWeek) ||
        ![raw.pheromoneUntil, raw.berserkUntil].every(v => v === null || integer(v, week)) ||
        !Object.values(raw.gear).every(v => v === null || keys(v, ['itemId', 'weeks']) && integer(v.itemId, 1) && integer(v.weeks, 1))) return false;
    for (const part of Object.values(raw.parts)) if (!keys(part, ['wear', 'worn', 'permanent', 'load', 'careWeek']) ||
        !integer(part.wear, 0, 100) || !integer(part.worn, 0, 3) || typeof part.permanent !== 'boolean' ||
        part.permanent && part.wear < 75 || !integer(part.load, 0) || !previous(part.careWeek)) return false;
    const marks = raw.marks;
    if (!Array.isArray(marks) || Object.getPrototypeOf(marks) !== Array.prototype || marks.length > 5 ||
        Reflect.ownKeys(marks).length !== marks.length + 1) return false;
    for (let i = 0; i < marks.length; i++) {
      const field = Object.getOwnPropertyDescriptor(marks, String(i)); if (!field?.enumerable || !('value' in field)) return false;
      const mark: unknown = field.value;
      if (!keys(mark, ['region', 'kind', 'untilWeek']) || !['hand', 'mouth', 'breast', 'ass', 'armpit', 'belly', 'leg'].includes(mark.region as string) ||
          !['bruise', 'scratch'].includes(mark.kind as string) || !integer(mark.untilWeek, week)) return false;
    }
    return raw.perfume === null || keys(raw.perfume, ['kind', 'untilWeek']) &&
      ['fresh', 'rose'].includes(raw.perfume.kind as string) && integer(raw.perfume.untilWeek, week);
  } catch { return false; }
}

// Independent oracle: no call to the production NTR/body validators or tier helper.
export function checkNtrInvariants(state: CharacterLifeSessionState): GuardFailure | null {
  const count = (value: unknown): value is number => Number.isSafeInteger(value) && (value as number) >= 0;
  const stat = (value: unknown): value is number => count(value) && value <= 100;
  const meter = (value: { live: number; core: number }) => stat(value.live) && stat(value.core) && value.live >= value.core;
  const invalid = () => failure('P1', 'NTR invariant failed.');
  try {
    for (const npc of state.npcs) {
      const ntr = npc.ntr, week = state.city.world.week;
      const regularIds = ntr.regulars.map(man => man.id), laneIds = ntr.lanes.map(lane => lane.id);
      const expected = ['strangers', 'r1', 'r2', 'r3'].filter(id => id === 'strangers' || regularIds.includes(id as typeof regularIds[number]));
      if(laneIds.includes('leader')) {
        if(!npc.raiders)return invalid();
        expected.push('leader');
      }
      if (ntr.regulars.length > NPC_NTR.regulars.max || new Set(regularIds).size !== regularIds.length ||
          new Set(ntr.regulars.map(man => man.name)).size !== ntr.regulars.length ||
          ntr.regulars.some(man => !['r1', 'r2', 'r3'].includes(man.id) || !man.name.trim() || man.name.length > 64 ||
            !['free', 'makers', 'luminaries', 'merchants', 'bound'].includes(man.socialClass)) ||
          laneIds.join(',') !== expected.join(',') || ntr.lanes.some(lane => !meter(lane)) || !meter(ntr.sharing) ||
          !count(ntr.pleas) || !count(ntr.caught) || ntr.caught > NPC_NTR.peek.caughtMax ||
          ntr.lastView !== null && !Object.hasOwn(NPC_NTR.peek.views, ntr.lastView) ||
          !['pure', 'curious', 'willing', 'corrupted'].includes(ntr.lastTier) || typeof ntr.letGo !== 'boolean' || typeof ntr.strayed !== 'boolean') return invalid();
      if (!(ntr.lastSceneWeek === null || count(ntr.lastSceneWeek) && ntr.lastSceneWeek >= 1 && ntr.lastSceneWeek <= week) ||
          ntr.doorstep !== null && (ntr.doorstep.week !== week - 1 || week < 2 || !laneIds.includes(ntr.doorstep.laneId) ||
            !(ntr.doorstep.colour === null || ['lychee', 'cherry', 'strawberry', 'peach', 'grape', 'blackberry'].includes(ntr.doorstep.colour)))) return invalid();
      const planned = ntr.planned;
      if (planned) {
        const home = state.city.tiles.find(tile => tile.id === npc.household.home)?.building?.typeId;
        const relation = npc.character.relationshipToPlayer;
        const parts = planned.kind === 'harassment' ? NPC_NTR.body.harassmentParts : NPC_NTR.body.intimacyAct;
        if (home !== 'retainers-hall' || !ntr.strayed && Math.floor((relation.affection + relation.attraction) / 2) < NPC_NTR.gate.bondMin ||
            planned.week !== week && planned.week !== week + 1 || !['harassment', 'encounter'].includes(planned.kind) ||
            !laneIds.includes(planned.laneId) || !['post', ...NPC_NTR.venues].includes(planned.venue) ||
            !Object.hasOwn(parts, planned.part) || typeof planned.absent !== 'boolean') return invalid();
      }
      if (ntr.choice !== null && (!planned || !['intervene', 'peek'].includes(ntr.choice)) ||
          new Set(ntr.discovered).size !== ntr.discovered.length || ntr.discovered.some(id => !laneIds.includes(id)) ||
          ntr.confrontations.length > NPC_NTR.confrontationsMax || ntr.letGo && (ntr.choice !== null || ntr.confrontations.length > 0) ||
          new Set(ntr.confrontations.map(card => card.id)).size !== ntr.confrontations.length ||
          ntr.confrontations.some(card => !card.id.trim() || card.id.length > 64 || !laneIds.includes(card.laneId) ||
            !['harassment', 'encounter'].includes(card.kind) || !count(card.week) || card.week < 1 || card.week > week) ||
          Object.entries(ntr.boundaries).some(([id, value]) => !laneIds.includes(id as typeof laneIds[number]) ||
            !value || typeof value.harassment !== 'boolean' || typeof value.encounter !== 'boolean')) return invalid();
      if (!validCondition(npc.condition, week) || !isNpcCondition(npc.condition, week)) return failure('P1', 'NPC condition invariant failed.');
      for (const [part, record] of Object.entries(npc.body)) {
        const bodyFailure = () => failure('P1', 'NTR body invariant failed.');
        if (!Object.hasOwn(NPC_NTR.body.parts, part) || !record || !record.acts || !record.how ||
            !['together', 'cheating', 'shared'].every(key => count(record.how[key as keyof typeof record.how]))) return bodyFailure();
        let sum = 0n;
        for (const [act, partners] of Object.entries(record.acts)) {
          if (act !== 'earlier' && !NPC_NTR.body.parts[part].includes(act) || !partners || !Object.keys(partners).length) return bodyFailure();
          for (const [partner, value] of Object.entries(partners)) {
            if (!count(value) || value === 0) return bodyFailure();
            if (partner !== 'player' && !laneIds.includes(partner as typeof laneIds[number])) return failure('P1', 'NTR body partner has no lane.');
            sum += BigInt(value);
          }
        }
        if (sum === 0n || sum !== BigInt(record.how.together) + BigInt(record.how.cheating) + BigInt(record.how.shared)) return bodyFailure();
      }
    }
    return null;
  } catch { return invalid(); }
}

// Count independently of roster validation and lead repair.
export function checkPostTeams(state: CharacterLifeSessionState): GuardFailure | null {
  const buildings = new Map(state.city.tiles.map(tile => [tile.id, tile.building]));
  const teams = new Map<string, { count: number; leads: number }>();
  for (const npc of state.npcs) {
    if (npc.postTileId === null) {
      if (npc.postLead) return failure('P1', 'A postless NPC leads a team.');
      continue;
    }
    const team = teams.get(npc.postTileId) ?? { count: 0, leads: 0 };
    team.count++;
    team.leads += Number(npc.postLead);
    teams.set(npc.postTileId, team);
  }
  for (const [id, team] of teams) {
    const building = buildings.get(id);
    const places = building && Object.hasOwn(NPC_POSTS.skills, building.typeId)
      ? building.typeId === 'watch-house' ? NPC_POSTS.places['watch-house'] : NPC_POSTS.places.byLevel[building.level - 1]
      : 0;
    if (!places || team.count > places || team.leads !== 1)
      return failure('P1', 'Post places or the single-lead rule failed.');
  }
  for (const [id, row] of Object.entries(state.city.society!.garrison)) {
    const building = buildings.get(id);
    const count = row.soldiers + row.recruits.reduce((sum, n) => sum + n, 0);
    if (!building?.enabled || building.typeId !== 'military-barracks' || count <= 0 || count > building.workers)
      return failure('P1', 'Garrison labels exceed the workers of an enabled Barracks.');
  }
  return null;
}
