import {
  clearInvalidCampCall, NPC_CAMP_TEXT, actionPointsLeft, clearNtrPlanOutsideRoute, interactionDelta, NPC_BONDS, NPC_INTERACTION, roleContractEnded, hasWeeklyKeys, isGagged, isLiveCharacterLifeSessionState, mansionResidentRole, P7B_TRIAL, returnEquippedToStorage,
  type CharacterLifeSessionState, type HouseholdReport, type WorldNpc,
  SCENE_OPEN, sceneOpen,
  npcLevel, WANDER_TEXT, type InteractionReport,
} from '@haven/core';
import type { CharacterLifeCommandResult } from './character-life-command.js';
import { ACQUISITION_MESSAGES, executeAcquisitionCommand } from './npc-acquisition.js';
import { trialSafe } from './tile-trial-week.js';
import { completeConsentAction, GAGGED, heldCondom, isInteractionPart, NO_CONDOM } from './npc-interaction-command.js';

const rules = P7B_TRIAL.household;
const [statMin, statMax] = P7B_TRIAL.statRange;
const clampStat = (value: number) => Math.min(statMax, Math.max(statMin, value));

export function payNpcWages(session: CharacterLifeSessionState): {
  session: CharacterLifeSessionState;
  report: Pick<HouseholdReport, 'wagesPaidMilli' | 'unpaid'>;
} {
  const report = { wagesPaidMilli: 0, unpaid: [] as string[] };
  if (!session.npcs.length) return { session, report };
  const { city } = session, { world } = city;
  const id = world.activeSettlementId!, settlement = world.settlements[id];
  const opening = settlement.inventory.gold;
  let gold = opening, npcs = session.npcs;
  for (const [index, npc] of session.npcs.entries()) {
    const { household, character } = npc;
    const contract = household.contract;
    if (household.status !== 'servant' || !contract) continue;
    if (gold >= contract.wageMilli) {
      gold -= contract.wageMilli;
      continue;
    }
    report.unpaid.push(character.name);
    if (npcs === session.npcs) npcs = session.npcs.slice();
    npcs[index] = {
      ...npc,
      household: { ...household, contract: { ...contract, unpaidWeeks: trialSafe(contract.unpaidWeeks + 1) },
        obedience: clampStat(household.obedience - rules.unpaidObedienceLoss) },
      character: { ...character, relationshipToPlayer: { ...character.relationshipToPlayer,
        affection: clampStat(character.relationshipToPlayer.affection - rules.unpaidAffectionLoss) } },
    };
  }
  report.wagesPaidMilli = opening - gold;
  if (gold === opening) return { session: npcs === session.npcs ? session : { ...session, npcs }, report };
  const settlements = { ...world.settlements, [id]: { ...settlement, inventory: { ...settlement.inventory, gold } } };
  return { session: { ...session, city: { ...city, world: { ...world, settlements } }, npcs }, report };
}

// The affection of a Love Potion goes away before anything in End Week reads it, wages and posts included. The session stays as it is.
export function settleLove(session: CharacterLifeSessionState): CharacterLifeSessionState {
  if (!session.npcs.some(npc => npc.condition.loveGain > 0)) return session;
  return { ...session, npcs: session.npcs.map(npc => {
    const { character, condition } = npc, relationship = character.relationshipToPlayer;
    return condition.loveGain > 0 ? { ...npc, condition: { ...condition, loveGain: 0 }, character: { ...character,
      relationshipToPlayer: { ...relationship, affection: Math.max(0, relationship.affection - condition.loveGain) } } } : npc;
  }) };
}

// Character Life owns these detached NPCs after runNpcLifeWeek. Their order still matches the opening roster.
export function runHouseholdWeek(npcs: WorldNpc[], input: { week: number; opening: readonly WorldNpc[] }) {
  const report: Pick<HouseholdReport, 'notices' | 'left'> = { notices: [], left: [] };
  const leftIds = new Set<string>();
  const returned: NonNullable<InteractionReport['wander']> = [];
  for (const [index, npc] of npcs.entries()) {
    const { household, character, life } = npc, { contract } = household;
    if (household.notice === 'renewal') {
      leftIds.add(character.id);
      report.left.push(character.name);
      continue;
    }
    if (household.notice === 'lifelong') {
      household.notice = null;
      household.lifelongAskWeek = input.week;
    }
    const atStressLimit = life.stress === statMax;
    household.obedience = clampStat(household.obedience +
      (household.home === 'estate-1' ? rules.mansionObedienceGain : 0) -
      (atStressLimit ? rules.stressObedienceLoss : 0));
    if (household.status !== 'servant' || !contract) continue;
    if (atStressLimit && input.opening[index].life.stress < statMax) contract.stressHits = trialSafe(contract.stressHits + 1);
    contract.weeksLeft = Math.max(0, contract.weeksLeft - 1);
    if (contract.weeksLeft === 0) {
      household.role = mansionResidentRole(household);
      household.training = null;
      if (contract.unpaidWeeks >= rules.unpaidRefusalWeeks || contract.stressHits >= rules.stressRefusalHits ||
          npc.interaction.forcedThisTerm >= NPC_INTERACTION.force.renewalRefusedAt) {
        leftIds.add(character.id);
        report.left.push(character.name);
        continue;
      }
      const level = npcLevel(npc.ntr);
      if (household.source === 'city' && household.home !== 'estate-1' && level.laneId === 'r1' && (level.tier === 'willing' || level.tier === 'corrupted')) {
        leftIds.add(character.id); report.left.push(character.name);
        returned.push({line: 'returned', text: WANDER_TEXT.returned.replaceAll('{name}', character.name)
          .replaceAll('{husband}', npc.ntr.regulars.find(row => row.id === 'r1')!.name)}); continue;
      }
      household.notice = 'renewal';
    } else if (character.relationshipToPlayer.affection >= rules.lifelongAffectionMin &&
        household.obedience >= rules.lifelongObedienceMin &&
        (household.lifelongAskWeek === null || household.lifelongAskWeek <= input.week - rules.lifelongAskGapWeeks)) {
      household.notice = 'lifelong';
    }
    if (household.notice !== null && household.notice !== 'request') report.notices.push(character.name);
  }
  return { npcs: leftIds.size ? npcs.filter(npc => !leftIds.has(npc.character.id)) : npcs, report, leftIds, returned };
}

// Voluntary release retains the B3 storage refusal. Automatic departures must complete the week.
export function settleDepartingEquipment(session: CharacterLifeSessionState, ids: ReadonlySet<string>): void {
  const society = session.city.society!;
  const week = session.city.world.week;
  for (const id of ids) {
    if (!Object.hasOwn(society.items.equipped, id)) continue;
    const returned = returnEquippedToStorage(society.items, id, week);
    if (returned) society.items = returned;
    else delete society.items.equipped[id]; // She takes her equipped gear if it cannot all fit.
  }
}

const fail = (code: string, message: string): CharacterLifeCommandResult => ({ success: false, error: { code, message } });

const unavailable = (code: string, message: string) => ({ code, message });

export function requestAnswerAvailability(session: CharacterLifeSessionState, npcId: string, choice: string, part?: unknown, hasPart = part !== undefined, condom?: unknown): { code: string; message: string } | null {
  if (session.city.phase !== 'planning') return unavailable('FORBIDDEN', 'Read the report, then choose Plan next week.');
  const index = session.npcs.findIndex(npc => npc.character.id === npcId);
  const notice = session.npcs[index]?.household.notice;
  if (!notice) return unavailable('NOTICE_MISSING', 'That NPC has no pending notice.');
  if (session.player.actions.pending && (session.player.actions.pending.npcId === npcId || (notice === 'request' && choice === 'accept')))
    return unavailable('REFUSAL_OPEN', 'Answer the pending refusal first.');
  if (sceneOpen(session, npcId)) return SCENE_OPEN;
  if (notice !== 'request') return null;
    if (choice !== 'accept' && choice !== 'decline') return unavailable('WRONG_NOTICE', 'Choose Accept or Decline for this request.');
    if (choice === 'accept') {
      if (session.npcs[index].raiders?.patient) return unavailable('NPC_BUSY', NPC_CAMP_TEXT.patientBusy);
      if (session.npcs[index].raiders && session.player.actions.week !== session.city.world.week) return unavailable('STALE_COMMAND', 'The plan changed. Refresh the action before retrying.');
      if (session.npcs[index].ntr.letGo) return unavailable('LET_GO', 'She is no longer your partner.');
      if (session.npcs[index].interaction.consentLocked) return unavailable('NPC_LOCKED', 'She refuses you until the week ends');
      if (actionPointsLeft(session) === 0) return unavailable('NO_ACTION_POINTS', 'No action points remain this week.');
      if (!isInteractionPart(part)) return unavailable('BAD_PART', 'Choose a valid part only for Intimacy.');
      if (part === 'mouth' && isGagged(session, session.npcs[index])) return GAGGED;
      if (condom !== undefined && !heldCondom(session, condom)) return NO_CONDOM;
    } else if (hasPart) return unavailable('BAD_PART', 'Choose a valid part only for Intimacy.');
  return null;
}

export function answerNotice(session: CharacterLifeSessionState, raw: unknown): CharacterLifeCommandResult {
  if (!raw || typeof raw !== 'object' || !hasWeeklyKeys(raw, ['type', 'npcId', 'choice', 'expectedRevision', ...(Object.hasOwn(raw, 'part') ? ['part'] : []), ...(Object.hasOwn(raw, 'condom') ? ['condom'] : [])]))
    return fail('INVALID_COMMAND', 'Select an NPC and a notice response.');
  const npcId = raw.npcId, choice = typeof npcId === 'string' ? raw.choice : undefined;
  if (typeof npcId !== 'string' || typeof choice !== 'string') return fail('INVALID_COMMAND', 'Select an NPC and a notice response.');
  if (raw.expectedRevision !== session.city.revision) return fail('STALE_COMMAND', ACQUISITION_MESSAGES.STALE_COMMAND);
  // A condom field without an id is a missing condom, never an act without one.
  const part = raw.part, condom = Object.hasOwn(raw, 'condom') ? raw.condom ?? null : undefined;
  const refusal = requestAnswerAvailability(session, npcId, choice, part, Object.hasOwn(raw, 'part'), condom);
  if (!refusal && condom !== undefined && (choice !== 'accept' || session.npcs.find(npc => npc.character.id === npcId)!.household.notice !== 'request'))
    return fail('INVALID_COMMAND', 'A condom is only for Intimacy.');
  if (refusal) return { success: false, error: refusal };
  const index = session.npcs.findIndex(npc => npc.character.id === npcId);
  const notice = session.npcs[index].household.notice;
  if (notice === 'request') {
    try {
      const next = structuredClone(session);
      next.npcs = next.npcs.map(npc => structuredClone(npc));
      const npc = next.npcs[index];
      if (choice === 'accept') {
        const seq = next.player.actions.entries.length;
        completeConsentAction(next, npc, 'intimacy', part as Parameters<typeof completeConsentAction>[3], seq, false, 'tavern', condom as number | undefined);
        next.player.actions.entries.push({ seq, action: 'request', npcId: npc.character.id, outcome: 'done' });
      } else if (!npc.ntr.letGo) {
        const delta = interactionDelta(npc, NPC_INTERACTION.requests.refuseAffection, [['impatient', NPC_INTERACTION.traits.impatient.requestMultiplier]]);
        npc.character.relationshipToPlayer.affection = clampStat(Math.trunc(npc.character.relationshipToPlayer.affection + delta));
        npc.interaction.lastRefusedWeek = next.city.world.week;
        npc.character.emotions.sadness = clampStat(Math.trunc(npc.character.emotions.sadness + NPC_BONDS.drives.sadnessOnRefusal));
      }
      if (!npc.ntr.letGo) clearNtrPlanOutsideRoute(next, npc);
      npc.household.notice = null;
      clearInvalidCampCall(next);
      next.city.revision = trialSafe(next.city.revision + 1);
      if (isLiveCharacterLifeSessionState(next)) return { success: true, next };
    } catch { /* keep the original session */ }
    return fail('EXECUTION_ERROR', 'The action failed validation; the original session was preserved.');
  }
  if (Object.hasOwn(raw, 'part')) return fail('BAD_PART', 'Choose a valid part only for Intimacy.');
  const allowed = notice === 'renewal' ? ['renew', 'release'] : ['accept', 'decline'];
  if (!allowed.includes(choice)) return fail('NOTICE_CHOICE', 'Choose a response for this notice.');
  if (choice === 'release') return executeAcquisitionCommand(session, 'RELEASE_NPC',
    { type: 'RELEASE_NPC', npcId: npcId, expectedRevision: raw.expectedRevision });
  try {
    const next = structuredClone(session);
    next.npcs = next.npcs.map(npc => structuredClone(npc));
    const household = next.npcs[index].household;
    household.role = mansionResidentRole(household);
    if (roleContractEnded(household)) household.training = null;
    household.notice = null;
    if (choice === 'renew') {
      const step = rules.renewalWageStepMilli;
      const wageMilli = trialSafe(Math.ceil(household.contract!.wageMilli * rules.renewalWageMultiplier / step) * step);
      household.contract = { weeksLeft: P7B_TRIAL.contractWeeks, wageMilli, unpaidWeeks: 0, stressHits: 0 };
      next.npcs[index].interaction.forcedThisTerm = 0;
    } else if (choice === 'accept') {
      household.status = 'lifelong';
      household.contract = null;
    } else {
      household.lifelongAskWeek = next.city.world.week;
    }
    next.city.revision = trialSafe(next.city.revision + 1);
    if (isLiveCharacterLifeSessionState(next)) return { success: true, next };
  } catch { /* keep the original session */ }
  return fail('EXECUTION_ERROR', 'The action failed validation; the original session was preserved.');
}
