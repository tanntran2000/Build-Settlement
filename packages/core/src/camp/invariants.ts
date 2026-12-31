import { hasWeeklyKeys } from '../domain/canonical-state.js';
import { readDenseArray } from '../world/arrays.js';
import { isCharacterProfile } from '../character/validate.js';
import { CHARACTER_LIMITS, PLAYER_CHARACTER_ID } from '../character/catalog.js';
import { createNpcValidationIndex, isWorldNpcRecord, type WorldNpc } from '../world/npc.js';
import { isNpcBondList } from '../bonds/invariants.js';
import type { NpcBond } from '../bonds/types.js';
import { barracksCounts } from '../posts/rules.js';
import { homeBeds } from '../world/npc-household.js';
import { P7B_TRIAL } from '../world/npc-generator.js';
import { isMansionState } from '../mansion/invariants.js';
import { MANSION_TILE_ID } from '../mansion/rules.js';
import type { TileTrialState } from '../trial/types.js';
import type { Camp, CampAnswer } from './types.js';
import type { LogAction, PlayerActionLog } from '../interaction/types.js';
import { NPC_CAMP } from './catalog.js';
import { callEligible } from './calls.js';

const count = (v: unknown): v is number => Number.isSafeInteger(v) && (v as number) >= 0;
const text = (v: unknown): v is string => typeof v === 'string' && !!v && v.trim() === v && v.length <= 64;
const weekOrNull = (v: unknown): v is number | null => v === null || count(v) && v >= 1;
const person = (v: unknown) => hasWeeklyKeys(v, ['name']) && text(v.name);

export function isCampAnswer(raw: unknown): raw is CampAnswer {
  if (!raw || typeof raw !== 'object') return false;
  const kind = Object.getOwnPropertyDescriptor(raw, 'kind')?.value;
  if (['word', 'scout', 'ransom'].includes(kind)) return hasWeeklyKeys(raw, ['kind']);
  if (!hasWeeklyKeys(raw, ['kind', 'guards', 'soldiers', 'npcId', 'sell']) || kind !== 'attack' ||
      !count(raw.guards) || !count(raw.soldiers) || !Number.isSafeInteger(raw.guards + raw.soldiers) ||
      raw.guards + raw.soldiers < 1 || !(raw.npcId === null || text(raw.npcId))) return false;
  const sell = readDenseArray(raw.sell);
  return !!sell && sell.every(text) && new Set(sell).size === sell.length;
}

export function campLeaderContractBusy(npc: WorldNpc): boolean {
  return npc.household.notice === 'renewal' || npc.household.status === 'servant' && (npc.household.contract?.weeksLeft ?? 0) <= 1;
}
export function hasCampActionProof(camp: Camp, actions: PlayerActionLog, week: number): boolean {
  if (actions.week !== week && (camp.plan?.guarded || camp.answer?.kind === 'word' || camp.answer?.kind === 'scout' ||
      actions.entries.some(e => e.action === 'campGuard' || e.action === 'campWord' || e.action === 'campScout' || e.action === 'campInside' || e.action === 'campCallStop' || e.action === 'campCallFollow'))) return false;
  const paid = (action: LogAction, npcId: string | null) => actions.entries.some(e => e.action === action && e.npcId === npcId && e.outcome === 'done');
  return (!camp.plan?.guarded || paid('campGuard', camp.plan.npcId)) &&
    (camp.answer?.kind !== 'word' || paid('campWord', null)) && (camp.answer?.kind !== 'scout' || paid('campScout', null));
}

export function hasCampBondProof(camp: Camp, bonds: readonly NpcBond[], npcs: readonly WorldNpc[]): boolean {
  const carried = camp.held.flatMap(row => row.bonds);
  if (!carried.length) return true;
  const ids = [...npcs.map(n => n.character.id), ...camp.held.map(row => row.npc.character.id), ...carried.flatMap(b => [b.a, b.b])];
  const people = [...new Set(ids)].map(id => ({ character: { id } })) as WorldNpc[];
  return isNpcBondList([...bonds, ...carried], people);
}

// Missing/replaced homes retain a reservation, but cannot host a new resident.
export function hasCampBedReservations(camp: Camp, city: TileTrialState, npcs: readonly WorldNpc[]): boolean {
  const reserved = new Map<string, number>();
  for (const row of camp.held) if (!row.joined) reserved.set(row.npc.household.home, (reserved.get(row.npc.household.home) ?? 0) + 1);
  for (const [home, beds] of reserved) {
    if (npcs.filter(n => n.household.home === home).length + beds > homeBeds(city, home)) return false;
  }
  return !camp.held.some(row=>!row.joined) || isMansionState(city.society!.mansion,city,[...npcs,...camp.held.filter(row=>!row.joined).map(row=>row.npc)]);
}
export function isCamp(raw: unknown, city: TileTrialState, npcs: readonly WorldNpc[]): raw is Camp {
  try {
    if (!hasWeeklyKeys(raw, ['leader', 'scouting', 'ransoms', 'ransomWeek', 'quietUntil', 'executed', 'jailed', 'caught', 'nextPlanWeek', 'plan', 'event', 'answer', 'held', 'call']) ||
        !(raw.leader === null || hasWeeklyKeys(raw.leader, ['name', 'week']) && text(raw.leader.name) && count(raw.leader.week) && raw.leader.week >= 1 && raw.leader.week <= city.world.week) ||
        !count(raw.scouting) || raw.scouting > NPC_CAMP.answers.scoutMax || !count(raw.ransoms) ||
        !weekOrNull(raw.ransomWeek) || raw.ransomWeek !== null && (raw.ransomWeek as number) > city.world.week ||
        (raw.ransoms === 0) !== (raw.ransomWeek === null) || !weekOrNull(raw.quietUntil) || raw.quietUntil !== null && raw.quietUntil > city.world.week + NPC_CAMP.leader.execute.quietWeeks ||
        typeof raw.executed !== 'boolean' || !(raw.jailed === null || person(raw.jailed)) || !(raw.caught === null || person(raw.caught)) ||
        !count(raw.nextPlanWeek) || raw.nextPlanWeek > city.world.week + 1 + NPC_CAMP.kidnap.waitWeeks || !(raw.answer === null || isCampAnswer(raw.answer))) return false;
    const held = readDenseArray(raw.held);
    if (!held || held.length + npcs.length > P7B_TRIAL.npcCap || held.length > NPC_CAMP.kidnap.joinedMax + NPC_CAMP.kidnap.heldMax) return false;
    const ids = new Set([PLAYER_CHARACTER_ID,...npcs.map(n => n.character.id)]), names = new Set(npcs.map(n => n.character.name));
    const index = held.length ? createNpcValidationIndex(city) : null;
    // A held NPC's saved home can be rebuilt while she is away. Validate her row independently of its current capacity.
    for (const row of held) {
      if (!hasWeeklyKeys(row, ['npc', 'profile', 'bonds', 'week', 'mistreated', 'joined']) ||
          !count(row.week) || row.week < 1 || row.week > city.world.week || !count(row.mistreated) || row.mistreated > city.world.week - row.week || typeof row.joined !== 'boolean') return false;
      const home = row.npc && typeof row.npc === 'object' ? Object.getOwnPropertyDescriptor(row.npc, 'household')?.value?.home : undefined;
      const beds = new Map(index!.beds); if (text(home)) beds.set(home, 1);
      if (!isWorldNpcRecord(row.npc, city, { ...index!, beds }, row.week) || !isCharacterProfile(row.profile, row.npc.character) ||
          row.npc.character.age > CHARACTER_LIMITS.ageMax || row.npc.household.training !== null ||
          (row.npc.household.home === MANSION_TILE_ID) !== (row.npc.household.room !== null) ||
          row.npc.household.home !== MANSION_TILE_ID && row.npc.household.role !== null ||
          !row.npc.raiders || row.npc.raiders.homeWeek !== null || row.npc.raiders.inside || row.npc.raiders.patient !== null || row.npc.raiders.healed !== 0 ||
          !row.npc.ntr.lanes.some(l => l.id === 'leader') || row.npc.postTileId !== null ||
          row.npc.ntr.planned !== null || row.npc.ntr.doorstep !== null || row.npc.ntr.confrontations.length > 0 || row.npc.household.notice !== null ||
          ids.has(row.npc.character.id) || names.has(row.npc.character.name) || row.joined !== (row.npc.raiders.hold === NPC_CAMP.joined.at)) return false;
      ids.add(row.npc.character.id); names.add(row.npc.character.name);
      const npcId = row.npc.character.id;
      const bonds = readDenseArray(row.bonds);
      if (!bonds) return false;
      const endpoints = bonds.flatMap(b => hasWeeklyKeys(b, ['a', 'b', 'closeness', 'rivalry', 'lovers', 'since']) ? [b.a, b.b] : []).filter(text);
      const people = [...new Set([...ids, ...endpoints])].map(id => ({ character: { id } })) as WorldNpc[];
      if (!isNpcBondList(bonds, people) || !bonds.every(b => b.since <= city.world.week && (b.a === npcId || b.b === npcId))) return false;
    }
    const camp = raw as unknown as Camp;
    const captives = camp.held.filter(row => !row.joined);
    const quietWeeks = camp.executed ? NPC_CAMP.leader.execute.quietWeeks : camp.jailed ? NPC_CAMP.leader.jail.quietWeeks : NPC_CAMP.leader.ransom.quietWeeks;
    if (camp.caught && (!camp.leader || camp.caught.name !== camp.leader.name || camp.jailed || camp.executed || camp.quietUntil !== null) ||
        camp.jailed && (!camp.leader || camp.jailed.name !== camp.leader.name || camp.caught || camp.executed || camp.quietUntil === null) ||
        camp.executed && (!camp.leader || camp.caught || camp.jailed || camp.quietUntil === null) ||
        camp.quietUntil !== null && (!camp.leader || camp.quietUntil <= city.world.week || camp.quietUntil > city.world.week + quietWeeks) ||
        (camp.caught || camp.quietUntil !== null) && (held.length > 0 || camp.call !== null || camp.plan !== null || camp.event !== null)) return false;
    if (captives.length > NPC_CAMP.kidnap.heldMax || camp.held.filter(row => row.joined).length > NPC_CAMP.kidnap.joinedMax ||
        held.length > 0 && camp.leader === null || !hasCampBedReservations(camp, city, npcs)) return false;
    if (camp.plan !== null && (captives.length > 0 || camp.held.filter(row => row.joined).length >= NPC_CAMP.kidnap.joinedMax ||
        !hasWeeklyKeys(camp.plan, ['npcId', 'week', 'guarded']) || !text(camp.plan.npcId) ||
        !npcs.some(n => n.character.id === camp.plan!.npcId) || !count(camp.plan.week) ||
        camp.plan.week !== city.world.week || typeof camp.plan.guarded !== 'boolean')) return false;
    if (camp.event !== null && (!hasWeeklyKeys(camp.event, ['week', 'kind', 'npcId']) ||
        !captives.some(row => row.npc.character.id === camp.event!.npcId) ||
        !['quiet', 'court', 'men', 'slip'].includes(camp.event.kind) ||
        !count(camp.event.week) || camp.event.week !== city.world.week)) return false;
    if(camp.call!==null && (!hasWeeklyKeys(camp.call,['npcId','week']) || !count(camp.call.week) || camp.call.week<city.world.week || camp.call.week>city.world.week+1 ||
      !npcs.some(n=>n.character.id===camp.call!.npcId && callEligible({city,camp},n,camp.call!.week))))return false;
    if (camp.answer && (city.phase !== 'planning' || !held.length ||
        (camp.answer.kind === 'word' || camp.answer.kind === 'ransom') && !captives.length ||
        camp.answer.kind === 'scout' && camp.scouting >= NPC_CAMP.answers.scoutMax)) return false;
    if (camp.answer?.kind === 'attack') {
      const answer = camp.answer;
      const counts = city.tiles.filter(t => t.building?.enabled && t.building.typeId === 'military-barracks').map(t => barracksCounts(city, t.id));
      if (answer.guards > counts.reduce((n, c) => n + c.guards + c.recruits.reduce((a, b) => a + b, 0), 0) ||
          answer.soldiers > counts.reduce((n, c) => n + c.soldiers, 0) ||
          answer.npcId !== null && !npcs.some(n => n.character.id === answer.npcId && !campLeaderContractBusy(n)) ||
          !answer.sell.every(id => camp.held.some(row => row.joined && row.npc.character.id === id))) return false;
    }
    return true;
  } catch { return false; }
}
