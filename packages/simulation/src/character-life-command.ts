import {isWornOut, NPC_CAMP, NPC_CAMP_TEXT} from '@haven/core';
import { reconcilePatients } from './camp-home.js';
import { awayCount, campAway, allCampNpcs, hasWeeklyKeys, isLiveCharacterLifeSessionState, buildItemWeekContext, rescueFacts, settlePostLeads, emptyHouseholdReport, hasAcquisitionRosterProof, levySatisfactionCost, donationGoldMilli, mansionTerms, MANSION_CATALOG, P7A_TRIAL, stressPenalty, type CharacterLifeSessionState, type HomeRobberyResolution, type TileTrialReport,
  societyPopulation, SCENE_OPEN, sceneOpen,
} from '@haven/core';
import { applyWorldNpcCityCommand } from './world-npc-apply.js';
import { executeWorldNpcCommand } from './world-npc.js';
import { executeMansionCommand, MANSION_COMMAND_TYPES, type MansionCommandType } from './mansion-command.js';
import { executeItemCommand, ITEM_COMMAND_TYPES, type ItemCommandType } from './item-command.js';
import { recordNpcLifeEvent, runNpcLifeWeek } from './npc-life-week.js';
import { acquisitionWeekReport, drawAcquisition, executeAcquisitionCommand, isAcquisitionCommand, type AcquisitionCommandType } from './npc-acquisition.js';

import { executePurseCommand, PURSE_COMMAND_TYPES, type PurseCommandType } from './purse-command.js';
import { runHomeRobberyCheck, runLevyWeek } from './purse-week.js';
import { answerNotice, payNpcWages, runHouseholdWeek, settleDepartingEquipment, settleLove } from './household-week.js';
import { runMansionWeek, type MansionWeekCharge } from './mansion-week.js';
import { answerRefusal, executeNpcInteractionCommand } from './npc-interaction-command.js';
import { answerSecret } from './npc-secret-command.js';
import { setBasic } from './npc-basics-command.js';
import { executeCareCommand, CARE_COMMAND_TYPES, plainFields, type CareCommandType } from './npc-care-command.js';
import { executeGiftCommand, GIFT_COMMAND_TYPES, type GiftCommandType } from './npc-gift-command.js';
import { executeNtrCommand, NTR_COMMAND_TYPES, type NtrCommandType } from './npc-ntr-command.js';
import { runInteractionWeek } from './npc-interaction-week.js';
import { dropNpcBonds } from './npc-bonds-week.js';
import { closeOpenScene, executeLipstickCommand, LIPSTICK_COMMAND_TYPES, type LipstickCommandType } from './npc-lipstick-command.js';
import { executeWanderCommand, WANDER_COMMAND_TYPES, type WanderCommandType } from './npc-wander-command.js';
import { CAMP_COMMAND_TYPES, executeCampCommand, type CampCommandType } from './camp-command.js';
import { runCampWeek } from './camp-week.js';

export type CharacterLifeActionType = 'BUILD' | 'REPLACE' | 'UPGRADE' | 'NPC_ACTION' | 'ANSWER_REFUSAL' | 'ANSWER_SECRET' | 'SET_BASIC'
  | CampCommandType | WanderCommandType | LipstickCommandType | CareCommandType | GiftCommandType | NtrCommandType | 'SET_WORKERS' | 'SET_ENABLED' | 'END_WEEK' | 'NEXT_WEEK'
  | 'ENACT_LAW' | 'REPEAL_LAW' | 'CHOOSE_CARD_OPTION' | 'ASSIGN_NPC' | 'UNASSIGN_NPC' | 'SET_POST_LEAD' | 'MOVE_NPC_HOME' | 'ANSWER_NOTICE' | 'EXTEND_WALL' | 'SET_TRAINING' | 'CLEAR' | 'SET_RESEARCH' | 'BUILD_DEEP_SHAFT' | ItemCommandType | AcquisitionCommandType | PurseCommandType | MansionCommandType;
export type CharacterLifeCommandResult =
  | { success: true; next: CharacterLifeSessionState; report?: Readonly<TileTrialReport>; robberyResolution?: Readonly<HomeRobberyResolution> }
  | { success: false; error: { code: string; message: string } };

const fail = (code: string, message: string): CharacterLifeCommandResult => ({ success: false, error: { code, message } });

export function openWeek(session: CharacterLifeSessionState) {
  const closed = closeOpenScene(session);
  return { ...payNpcWages(settleLove(closed.session)), lines: closed.lines };
}

export function executeCharacterLifeCommand(session: unknown, command: unknown): CharacterLifeCommandResult {
  const live = isLiveCharacterLifeSessionState(session);
  if (live && session.city.society?.crisis.stage === 'fallen') return fail('CITY_FALLEN','The city has fallen. Start a New Game.');
  // A command is read once, here. Every step after this line sees the same plain copy, never the caller's own object.
  const raw = plainFields(command), type = raw?.type;
  if (!raw || typeof type !== 'string') return fail('INVALID_COMMAND', 'Command must contain plain data fields.');
  if (type === 'ENACT_LAW' && Object.hasOwn(raw, 'lobby')) raw.lobby = plainFields(raw.lobby);
  if (type === 'LOAD_TRIAL') return fail('INVALID_COMMAND', 'Load an NPC world checkpoint through Continue or Import.');
  if (CAMP_COMMAND_TYPES.includes(type as CampCommandType)) {
    if (!live) return fail('INVALID_STATE', 'World session is invalid; nothing was changed.');
    return executeCampCommand(session, raw);
  }
  if(live && session.city.phase==='planning' && raw.expectedRevision===session.city.revision &&
    session.camp.answer?.kind==='attack' && session.camp.answer.npcId!==null && raw.npcId===session.camp.answer.npcId)
    return fail('NPC_BUSY','She is leading the attack this week.');
  if (WANDER_COMMAND_TYPES.includes(type as WanderCommandType)) {
    if (!live) return fail('INVALID_STATE', 'World session is invalid; nothing was changed.');
    return executeWanderCommand(session, raw);
  }
  if (LIPSTICK_COMMAND_TYPES.includes(type as LipstickCommandType)) {
    if (!live) return fail('INVALID_STATE', 'World session is invalid; nothing was changed.');
    return executeLipstickCommand(session, raw);
  }
  if (type === 'ANSWER_SECRET' || type === 'SET_BASIC') {
    if (!live) return fail('INVALID_STATE', 'World session is invalid; nothing was changed.');
    return type === 'SET_BASIC' ? setBasic(session, raw) : answerSecret(session, raw);
  }
  if (type === 'NPC_ACTION' || type === 'ANSWER_REFUSAL') {
    if (!live) return fail('INVALID_STATE', 'World session is invalid; nothing was changed.');
    return type === 'ANSWER_REFUSAL' ? answerRefusal(session, raw as Record<string, unknown>)
      : executeNpcInteractionCommand(session, raw as Record<string, unknown>);
  }
  if (CARE_COMMAND_TYPES.includes(type as CareCommandType)) {
    if (!live) return fail('INVALID_STATE', 'World session is invalid; nothing was changed.');
    return executeCareCommand(session, type as CareCommandType, raw);
  }
  if (GIFT_COMMAND_TYPES.includes(type as GiftCommandType)) {
    if (!live) return fail('INVALID_STATE', 'World session is invalid; nothing was changed.');
    return executeGiftCommand(session, raw);
  }
  if (NTR_COMMAND_TYPES.includes(type as NtrCommandType)) {
    if (!live) return fail('INVALID_STATE', 'World session is invalid; nothing was changed.');
    return executeNtrCommand(session, raw as Record<string, unknown>);
  }
  if (ITEM_COMMAND_TYPES.includes(type as ItemCommandType)) {
    if (!live) return fail('INVALID_STATE', 'World session is invalid; nothing was changed.');
    return executeItemCommand(session,raw);
  }
  if (PURSE_COMMAND_TYPES.includes(type as PurseCommandType)) {
    if (!live) return fail('INVALID_STATE', 'World session is invalid; nothing was changed.');
    return executePurseCommand(session, type as PurseCommandType, raw);
  }
  if (MANSION_COMMAND_TYPES.includes(type as MansionCommandType) &&
      !(type === 'SET_TRAINING' && hasWeeklyKeys(raw, ['type', 'expectedRevision', 'target']))) {
    if (!live) return fail('INVALID_STATE', 'World session is invalid; nothing was changed.');
    return executeMansionCommand(session, type as MansionCommandType, raw);
  }
  if (isAcquisitionCommand(type)) {
    if (!live) return fail('INVALID_STATE', 'World session is invalid; nothing was changed.');
    return executeAcquisitionCommand(session, type, raw);
  }
  const societyAction = ['ENACT_LAW', 'REPEAL_LAW', 'CHOOSE_CARD_OPTION', 'EXTEND_WALL', 'SET_TRAINING', 'CLEAR', 'SET_RESEARCH', 'BUILD_DEEP_SHAFT'].includes(type) &&
    live && !!session.city.society;
  if (!['BUILD', 'REPLACE', 'UPGRADE', 'SET_WORKERS', 'SET_ENABLED', 'END_WEEK', 'NEXT_WEEK', 'ASSIGN_NPC', 'UNASSIGN_NPC', 'SET_POST_LEAD', 'MOVE_NPC_HOME', 'ANSWER_NOTICE'].includes(type) && !societyAction) {
    return fail('UNSUPPORTED_ACTION', 'This action is not supported in Character Life.');
  }
  if (!live) return fail('INVALID_STATE', 'World session is invalid; nothing was changed.');

  if (type === 'ANSWER_NOTICE') return answerNotice(session, raw);
  if (session.city.phase === 'planning' && raw.expectedRevision === session.city.revision &&
      ['ASSIGN_NPC', 'SET_POST_LEAD'].includes(type) && session.npcs.some(n => n.character.id === raw.npcId && n.raiders?.patient))
    return fail('NPC_BUSY', NPC_CAMP_TEXT.patientBusy);
  if(session.city.phase==='planning' && raw.expectedRevision===session.city.revision && session.camp.answer?.kind==='attack') {
    const away=campAway(session).find(r=>r.tileId===raw.tileId);
    if(away && (type==='REPLACE' || type==='SET_ENABLED' && raw.enabled===false || type==='SET_WORKERS' && typeof raw.workers==='number' && raw.workers<awayCount(away)))
      return fail('SOLDIERS_OUT','Those soldiers are out this week.');
    if(raw.npcId===session.camp.answer.npcId && ['ASSIGN_NPC','UNASSIGN_NPC','SET_POST_LEAD','MOVE_NPC_HOME'].includes(type))return fail('NPC_BUSY','She is leading the attack this week.');
  }
  if (session.city.phase === 'planning' && raw.expectedRevision === session.city.revision) {
    if(type==='REPLACE' && hasWeeklyKeys(raw,['type','expectedRevision','tileId','typeId']) &&
      session.camp.held.some(row=>!row.joined && row.npc.household.home===raw.tileId))
      return fail('HOME_OCCUPIED','Move all residents out before replacing this home.');
    const postFields = type === 'ASSIGN_NPC' ? ['npcId', 'tileId'] : (type === 'UNASSIGN_NPC' || type === 'SET_POST_LEAD') ? ['npcId']
      : type === 'MOVE_NPC_HOME' ? ['npcId', 'homeTileId', ...(raw.homeTileId === 'estate-1' ? ['roomId'] : [])] : null;
    if (postFields && hasWeeklyKeys(raw, ['type', 'expectedRevision', ...postFields]) && typeof raw.npcId === 'string' && sceneOpen(session, raw.npcId))
      return { success: false, error: SCENE_OPEN };
    if (type === 'REPLACE' && hasWeeklyKeys(raw, ['type', 'expectedRevision', 'tileId', 'typeId']) &&
        session.npcs.some(npc => sceneOpen(session, npc.character.id) && npc.postTileId !== null && npc.postTileId === raw.tileId)) return { success: false, error: SCENE_OPEN };
  }
  if (type === 'REPLACE' && session.player.actions.pending &&
      hasWeeklyKeys(raw, ['type', 'expectedRevision', 'tileId', 'typeId']) && raw.expectedRevision === session.city.revision && session.city.phase === 'planning' &&
      session.npcs.some(npc => npc.character.id === session.player.actions.pending!.npcId && npc.postTileId !== null && npc.postTileId === raw.tileId))
    return fail('REFUSAL_OPEN', 'Answer the pending refusal first.');
  if (type === 'END_WEEK' && session.player.purse.robbery && Object.getOwnPropertyDescriptor(raw as object, 'expectedRevision')?.value === session.city.revision) {
    return fail('CARD_PENDING', session.city.society?.pendingCard ? 'Answer the crisis first.' : 'Answer the robbery first.');
  }
  if (type === 'END_WEEK' && session.city.phase === 'planning' && raw.expectedRevision === session.city.revision &&
      !session.city.society?.pendingCard && session.camp.caught) return fail('CARD_PENDING', NPC_CAMP_TEXT.leaderPending);

  try {
    const prepared = type === 'END_WEEK' && session.city.phase === 'planning' && !session.city.society?.pendingCard && !session.player.purse.robbery
      ? openWeek(session) : undefined;
    const opening = prepared?.session ?? session;
    const campFacts=type==='END_WEEK'&&opening.camp.answer?.kind==='attack'?rescueFacts(opening,opening.camp.answer):undefined;
    const leader=opening.camp.answer?.kind==='attack'?opening.camp.answer.npcId:null;
    const absentNpcIds=leader?new Set([leader]):undefined;
    const world = { city: opening.city, outside: opening.outside, npcs: opening.npcs, bonds: opening.bonds };
    const terms = type === 'END_WEEK' ? mansionTerms(world,absentNpcIds) : undefined;
    const mansion: MansionWeekCharge | undefined = terms
      ? { terms, ...(absentNpcIds?{absentNpcIds}:{}), stressPenalty: stressPenalty(opening.player.needs, opening.player.character.emotions.stress, opening.city.world.week) }
      : undefined;
    const context = type === 'END_WEEK' ? buildItemWeekContext(opening) : undefined;
    // Who worked is an opening fact: this End Week can exhaust, rest or unpost her later.
    const workedAt = context?.workedAt;
    const worked = workedAt && new Set(workedAt.keys());
    const result = type === 'ASSIGN_NPC' || type === 'UNASSIGN_NPC' || type === 'SET_POST_LEAD' || type === 'MOVE_NPC_HOME'
      ? (session.camp.held.length ? executeWorldNpcCommand(world, raw, session.player.actions.pending?.npcId, session.camp.held) : session.player.actions.pending
        ? executeWorldNpcCommand(world, raw, session.player.actions.pending.npcId)
        : executeWorldNpcCommand(world, raw))
      : type === 'END_WEEK' ? applyWorldNpcCityCommand(world, raw, context,
        levySatisfactionCost(opening.player.purse.levyPercent,
          donationGoldMilli(opening.player.purse.donatedThisWeekMilli, opening.city.society!.difficulty)), mansion)
      : applyWorldNpcCityCommand(world, raw, undefined, 0, undefined);
    if (!result.success) return result;

    const owned = structuredClone({ profiles: session.profiles, camp: opening.camp });
    const next = { city: result.next.city, outside: result.next.outside, npcs: result.next.npcs, bonds: result.next.bonds,
      player: structuredClone(opening.player), profiles: owned.profiles, camp: owned.camp };
    const posts = new Map(session.npcs.map(npc => [npc.character.id, npc.postTileId]));
    for (const npc of next.npcs) {
      const previous = posts.get(npc.character.id);
      if (previous !== undefined && previous !== npc.postTileId) {
        if (previous !== null) recordNpcLifeEvent(npc.life, next.city.world.week, 'post-cleared', type === 'END_WEEK');
        if (npc.postTileId !== null) recordNpcLifeEvent(npc.life, next.city.world.week, 'post-assigned', type === 'END_WEEK');
      }
    }
    let report=(result as {report?:Readonly<TileTrialReport>}).report;
    const lordHealthLoss=report?.crimeEvent?.lordHealthLoss??0;
    if(type==='END_WEEK'){
      if(!report)throw Error('End Week did not produce a report.');
      const betrayed = next.npcs.find(n => n.character.id === report?.crimeEvent?.betrayer);
      if (betrayed?.raiders) betrayed.raiders.hold = Math.min(100, betrayed.raiders.hold + NPC_CAMP.betrayal.holdAfter);
      const wifeSaved = report.crimeEvent?.wifeSaved;
      const health=next.player.character.health-lordHealthLoss;
      const householdOpening = wifeSaved ? session.npcs.filter(npc => npc.character.id !== wifeSaved.id) : session.npcs;
      if(wifeSaved){
        next.player.character.health = Math.min(100, health + MANSION_CATALOG.wifeSaveHealth);
        report.items.regen = 0;
        const index = next.npcs.findIndex(npc => npc.character.id === wifeSaved.id);
        if (index < 0) throw Error('The Wife was absent from the roster.');
        next.npcs.splice(index, 1);
        dropNpcBonds(next, wifeSaved.id);
        next.profiles.splice(index, 1);
        settleDepartingEquipment(next, new Set([wifeSaved.id]));
      }else if(health<=0){
        next.player.character.health=0;
        next.city.society!.crisis.stage='fallen';next.city.society!.crisis.fallCause='wounds';next.city.society!.pendingCard=null;
        report.items.regen=0;
      }else{
        if (report.crimeEvent?.event?.outcome !== 'killed') report.items.regen += (mansion?.paid ? mansion.terms.paid : mansion?.terms.plain)?.playerRegen ?? 0;
        next.player.character.health=Math.min(100,health+report.items.regen);
      }
      const lifeWeek = runNpcLifeWeek(next.npcs, { week: next.city.world.week, authority: next.city.society!.order.authority, leaderId: leader, bonds: next.bonds, workedAt, neighbours: context?.neighbours });
      next.npcs = lifeWeek.npcs;
      if (lifeWeek.report.exhausted.length || lifeWeek.report.recovered.length || lifeWeek.report.birthdays.length) {
        Object.freeze(lifeWeek.report.exhausted); Object.freeze(lifeWeek.report.recovered); Object.freeze(lifeWeek.report.birthdays);
        report = Object.freeze({ ...report, npcLife: Object.freeze(lifeWeek.report) });
      }
      const { week, worldMetadata: { worldSeed } } = next.city.world;
      const householdWeek = runHouseholdWeek(next.npcs, { week, opening: householdOpening });
      next.npcs = householdWeek.npcs;
      if (householdWeek.leftIds.size) {
        for (const id of householdWeek.leftIds) dropNpcBonds(next, id);
        next.profiles = next.profiles.filter(profile => !householdWeek.leftIds.has(profile.id));
        settleDepartingEquipment(next, householdWeek.leftIds);
      }
      const promoted = settlePostLeads(next.npcs, next.city);
      if (promoted.length) report = Object.freeze({...report, newLeads: [...(report.newLeads ?? []), ...promoted.map(npcId => ({npcId,tileId:next.npcs.find(npc=>npc.character.id===npcId)!.postTileId!}))]});
      const interactionWeek = runInteractionWeek(next, { week, seed: worldSeed, worked, workedAt });
      if (interactionWeek.recovered.length) {
        const npcLife = { ...(report.npcLife ?? { exhausted: [], recovered: [], birthdays: [] }),
          recovered: [...new Set([...(report.npcLife?.recovered ?? []), ...interactionWeek.recovered])].sort() };
        Object.freeze(npcLife.exhausted); Object.freeze(npcLife.recovered); Object.freeze(npcLife.birthdays);
        report = Object.freeze({ ...report, npcLife: Object.freeze(npcLife) });
      }
      if (interactionWeek.report) report = Object.freeze({ ...report, interactions: interactionWeek.report });
      if (householdWeek.returned.length) {
        const base = report.interactions ?? {actions: [], requests: [], expired: []};
        const wander = [...(base.wander ?? []), ...householdWeek.returned];
        for (const row of wander) Object.freeze(row);
        Object.freeze(wander); Object.freeze(base.actions); Object.freeze(base.requests); Object.freeze(base.expired);
        report = Object.freeze({...report, interactions: Object.freeze({...base, wander})});
      }
      if (prepared?.lines.length) {
        const body = [...prepared.lines, ...(report.interactions?.body ?? [])];
        for (const row of body) Object.freeze(row);
        Object.freeze(body);
        report = Object.freeze({ ...report, interactions: Object.freeze({ ...(report.interactions ?? { actions: [], requests: [], expired: [] }), body }) });
      }
      const market = acquisitionWeekReport(worldSeed, session.city.society!.acquisition, report.week);
      const { left, notices } = householdWeek.report;
      const { wagesPaidMilli, unpaid } = prepared!.report;
      if (wagesPaidMilli || unpaid.length || notices.length || left.length) {
        Object.freeze(left); Object.freeze(notices); Object.freeze(unpaid);
        const before = wagesPaidMilli
          ? Object.freeze({ ...report.before, gold: report.before.gold + wagesPaidMilli }) : report.before;
        report = Object.freeze({ ...report, before, household: Object.freeze({
          ...(market ?? emptyHouseholdReport()), left, wagesPaidMilli, unpaid, notices,
        }) });
        Object.freeze(report.household!.bought); Object.freeze(report.household!.sold);
        Object.freeze(report.household!.released); Object.freeze(report.household!.lotsToRivals);
      } else if (market) report = Object.freeze({ ...report, household: market });
      const rosterChanged = wifeSaved || householdWeek.leftIds.size > 0 ||
        next.npcs.some((npc, index) => npc.household.role !== opening.npcs[index].household.role);
      const closingTerms = rosterChanged ? mansionTerms(next,absentNpcIds) : mansion?.terms;
      if (mansion) report = Object.freeze({ ...report, mansion: runMansionWeek(next.npcs, next.player, report.week, mansion, closingTerms) });
      const mansionRecovered = next.npcs.filter(npc => !npc.life.working && npc.life.stress <= P7A_TRIAL.stressResume && !isWornOut(npc,week))
        .sort((a, b) => a.character.id < b.character.id ? -1 : a.character.id > b.character.id ? 1 : 0);
      for (const npc of mansionRecovered) {
        npc.life.working = true;
        recordNpcLifeEvent(npc.life, week, 'recovered');
      }
      if (mansionRecovered.length) {
        const npcLife = { ...(report.npcLife ?? { exhausted: [], recovered: [], birthdays: [] }),
          recovered: [...new Set([...(report.npcLife?.recovered ?? []), ...mansionRecovered.map(npc => npc.character.id)])].sort() };
        Object.freeze(npcLife.exhausted); Object.freeze(npcLife.recovered); Object.freeze(npcLife.birthdays);
        report = Object.freeze({ ...report, npcLife: Object.freeze(npcLife) });
      }
      const purse = runLevyWeek(next, report.taxMilli + report.goods.revenueMilli + (report.laws?.incomeMilli ?? 0));
      const robbery = runHomeRobberyCheck(next, report.week, mansion?.paid ? closingTerms?.paid : closingTerms?.plain);
      next.player.purse.donatedThisWeekMilli = 0;
      const after = purse.levyPaidMilli > 0
        ? Object.freeze({ ...report.after, gold: report.after.gold - purse.levyPaidMilli }) : report.after;
      report = Object.freeze({ ...report, after, purse: robbery ? Object.freeze({ ...purse, robbery }) : purse });
      const camp = runCampWeek(next, { week, seed: worldSeed, away: context?.campAway ?? [], facts: campFacts,
        ...(report.crimeEvent?.betrayer ? { betrayal: NPC_CAMP_TEXT.betrayal.replaceAll('{name}', opening.npcs.find(n => n.character.id === report!.crimeEvent!.betrayer)!.character.name) } : {}),
        hospitals: context?.campHospitals, medical: new Map(Object.entries(context?.posts ?? {}).flatMap(([id, team]) => {
          const lead = team.members.find(n => n.lead); return lead ? [[id, lead.skills.medical] as const] : [];
        })) });
      if (camp) report = Object.freeze({ ...report, camp, after:Object.freeze({...report.after,gold:next.city.world.settlements[next.city.world.activeSettlementId!].inventory.gold}) });
      if (report.purse && report.purse.moneyAfterMilli !== next.player.purse.moneyMilli)
        report = Object.freeze({ ...report, purse: Object.freeze({ ...report.purse, moneyAfterMilli: next.player.purse.moneyMilli }) });
      if(camp?.deaths!==undefined && report.immigration)report=Object.freeze({...report,immigration:Object.freeze({...report.immigration,populationAfter:societyPopulation(next.city.society!)})});
      next.city.society!.acquisition = drawAcquisition(worldSeed, week, next.city, allCampNpcs(next),
        wifeSaved ? { kind: 'died', id: wifeSaved.id, name: wifeSaved.name } : undefined);
      if (wifeSaved && !hasAcquisitionRosterProof(next.city, allCampNpcs(next))) throw Error('The Wife departure could not be recorded.');
    } else if (type === 'BUILD' || type === 'REPLACE' || type === 'SET_ENABLED') {
      const { week, worldMetadata: { worldSeed } } = next.city.world;
      next.city.society!.acquisition = drawAcquisition(worldSeed, week, next.city, allCampNpcs(next));
    }
    reconcilePatients(next);
    if(next.camp.call && !next.npcs.some(n=>n.character.id===next.camp.call!.npcId && next.city.tiles.find(t=>t.id===n.household.home)?.building?.typeId==='retainers-hall'))next.camp.call=null;
    if (isLiveCharacterLifeSessionState(next)) return { ...result, next, ...(report ? { report } : {}) };
  } catch { return fail('EXECUTION_ERROR', 'The action failed validation; the original session was preserved.'); }
  return fail('EXECUTION_ERROR', 'The action failed validation; the original session was preserved.');
}
