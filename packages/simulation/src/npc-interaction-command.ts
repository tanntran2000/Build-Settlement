import { clearInvalidCampCall, npcBeauty, NPC_CAMP, NPC_CAMP_TEXT, treatOwnTime } from '@haven/core';
import {
  actionPointsLeft, actionRoll, addBody, addRecent, addSexExp, buildingWorkerCap, canForce, clearNtrPlanOutsideRoute, consentChance, forceChance, hasWeeklyKeys,
  interactionDelta, interactionStat, INTERACTION_ACTIONS, isLiveCharacterLifeSessionState, isCondom, isGagged, ITEM_CATALOG, ITEM_TRIAL, lordTraitTier, NPC_BONDS, NPC_CONDITION, NPC_INTERACTION, NPC_NTR, npcLevel, npcLifeRandom, npcOutfit, npcScent, onRoute, underwear,
  type CharacterLifeSessionState, type InteractionAction, type ItemInstance, type SexPart, type WorldNpc,
  SCENE_OPEN, leavePrint, NPC_LIPSTICK, tsundereNotice, wornLipstick, sceneOpen,
} from '@haven/core';
import type { CharacterLifeCommandResult } from './character-life-command.js';
import { markForcedAction } from './npc-body-week.js';
import { addPartLoad } from './npc-ntr-week.js';
import { trialSafe } from './tile-trial-week.js';
import { maybeAwayScene, maybeDoorScene } from './npc-lipstick-command.js';

const fail = (code: string, message: string): CharacterLifeCommandResult => ({ success: false, error: { code, message } });
export type InteractionUnavailable = { code: string; message: string };
const unavailable = (code: string, message: string): InteractionUnavailable => ({ code, message });
export const GAGGED = unavailable('GAGGED', 'She cannot answer with the gag on.');
export const NO_CONDOM = unavailable('NO_CONDOM', 'Select a condom in the inventory.');
export function heldCondom(session: CharacterLifeSessionState, itemId: unknown): ItemInstance | undefined {
  return session.city.society!.items.consumables.find(item => item.id === itemId && isCondom(item.defId));
}
const clamp = (value: number) => Math.min(100, Math.max(0, Math.trunc(value)));

export function noticePrint(session: CharacterLifeSessionState, npc: WorldNpc, notice = tsundereNotice(session, npc)): void {
  if (notice === null) return;
  const relationship = npc.character.relationshipToPlayer, rules = NPC_LIPSTICK.tsundere;
  if (notice === 'scolded') {
    relationship.resentment = clamp(relationship.resentment + rules.resentment);
    relationship.attraction = clamp(relationship.attraction + rules.attraction);
  } else relationship.affection = clamp(relationship.affection + rules.affection);
  npc.interaction.noticed = notice;
}

function harshResentment(session: CharacterLifeSessionState, opening: CharacterLifeSessionState, targetId: string): void {
  const tier = lordTraitTier(opening, 'light');
  if (tier === 0) return;
  const rules = NPC_BONDS.lordTraits.light;
  const eligible = new Set(opening.npcs.filter(npc => npc.character.id !== targetId &&
    npc.character.relationshipToPlayer.affection >= rules.harshAffectionMin).map(npc => npc.character.id));
  for (const npc of session.npcs) {
    if (!eligible.has(npc.character.id)) continue;
    // The legacy session clone may retain aliases. Own each new recipient write.
    npc.character = { ...npc.character, relationshipToPlayer: { ...npc.character.relationshipToPlayer } };
    const relationship = npc.character.relationshipToPlayer;
    relationship.resentment = clamp(relationship.resentment + rules.harshResentment * tier);
  }
}

export function isInteractionPart(part: unknown): part is SexPart {
  return typeof part === 'string' && Object.hasOwn(NPC_INTERACTION.actions.intimacy.mindByPart, part);
}
// She keeps nothing of it: the used one goes to the inventory, or away when that is full.
function useCondom(session: CharacterLifeSessionState, npc: WorldNpc, condom: ItemInstance): void {
  const { items } = session.city.society!, effects = NPC_CONDITION.condoms;
  items.consumables = items.consumables.filter(item => item !== condom);
  if (Object.hasOwn(effects, condom.defId)) {
    const effect = effects[condom.defId as keyof typeof effects];
    npc.life.lust = clamp(npc.life.lust + effect.lust);
    npc.life.arousal = effect.arousal;
  }
  if (items.inventory.length >= ITEM_TRIAL.inventoryCap) return;
  items.inventory.push({ id: items.nextItemId, defId: 'used-condom' });
  items.nextItemId = trialSafe(items.nextItemId + 1);
}
function incrementHistory(npc: WorldNpc, key: string): void {
  const counters = npc.life.history.counters;
  const previous = Object.hasOwn(counters, key) ? counters[key] : 0;
  npc.life.history.counters = { ...counters, [key]: trialSafe(previous + 1) };
}
function history(npc: WorldNpc, action: InteractionAction, week: number, venue: 'tavern' | 'brothel' = 'tavern'): void {
  incrementHistory(npc, 'player.' + action);
  addRecent(npc.life, week, NPC_INTERACTION.history[action].replaceAll('{venue}', venue === 'brothel' ? 'Brothel' : 'Tavern'));
}

// The caller owns a detached session. Requests and successful force use these
// same action effects and the same experience stream as voluntary completion.
export function completeConsentAction(session: CharacterLifeSessionState, npc: WorldNpc,
  action: 'date' | 'intimacy', part: SexPart | null, seq: number, forced = false, venue: 'tavern' | 'brothel' = 'tavern', condomId?: number): void {
  const rules = NPC_INTERACTION, { week } = session.player.actions, relationship = npc.character.relationshipToPlayer;
  const notice = forced ? null : tsundereNotice(session, npc);
  const before = { tier: npcLevel(npc.ntr).tier, affection: relationship.affection };
  const outfit = npcOutfit(session, npc);
  if (action === 'date') {
    const date = rules.actions.date;
    const match = venue === 'tavern' && npc.life.hobbies.includes(date.hobbyMatch.tavern);
    const delta = interactionDelta(npc, date.affection * (match ? date.hobbyMultiplier : 1), [['roleplay', rules.traits.roleplay.dateMultiplier]]);
    const lipstick = wornLipstick(session, npc);
    if (lipstick === 'blackberry') relationship.affection = clamp(relationship.affection + Math.max(0, delta +
      Math.floor((outfit.beauty + underwear(session, npc).beauty + npcBeauty(npc) - npc.life.beauty) / NPC_CONDITION.dateBeautyDivisor) + NPC_LIPSTICK.colours.blackberry.affection));
    else relationship.affection = clamp(relationship.affection + delta + Math.floor((outfit.beauty + underwear(session, npc).beauty + npcBeauty(npc) - npc.life.beauty) / NPC_CONDITION.dateBeautyDivisor));
    npc.life.stress = clamp(npc.life.stress + date.stress);
    npc.life.mind = clamp(npc.life.mind + date.mind);
  } else {
    if (part === null) throw Error('Intimacy completion requires a part.');
    // Her scent before the act counts, and only when she agreed.
    if (!forced && npcScent(npc, outfit.style === 'lewd') === 'alluring')
      relationship.affection = clamp(relationship.affection + NPC_CONDITION.scent.alluring.intimacyAffection);
    const intimacy = rules.actions.intimacy, [min, max] = intimacy.sexExp;
    const gain = min + Math.floor(npcLifeRandom(session.city.world.worldMetadata.worldSeed, `act:${week}:${seq}:sexExp`)() * (max - min + 1));
    addSexExp(npc.life, part, gain);
    npc.life.arousal = 0;
    npc.life.lust = clamp(npc.life.lust + intimacy.lust);
    npc.life.mind = clamp(npc.life.mind + intimacy.mindByPart[part]);
    session.player.needs.arousal = clamp(session.player.needs.arousal + intimacy.playerArousal);
    incrementHistory(npc, 'withPlayer.' + part);
    addBody(npc.body, part, NPC_NTR.body.intimacyAct[part], 'player', 'together');
    const extra = NPC_NTR.body.extras[part], wear = NPC_CONDITION.wear;
    let load = wear.actLoad;
    if (extra) {
      const random = npcLifeRandom(session.city.world.worldMetadata.worldSeed, 'ntr-extra:' + week + ':' + npc.character.id);
      random(); // Position 1 stays reserved; Player extras use the established position 2.
      if (random() < extra[1] / 100) {
        addBody(npc.body, part, extra[0], 'player', 'together');
        load += wear.extraLoad;
      }
    }
    // A condom that is gone by now changes nothing: the act goes on without it.
    const condom = condomId === undefined ? undefined : heldCondom(session, condomId);
    if (condom) useCondom(session, npc, condom);
    else addPartLoad(npc, part, load);
  }
  npc.character.needs.intimacy = 100;
  npc.interaction.lastActionWeek[action] = week;
  if (forced) {
    incrementHistory(npc, 'forcedByPlayer');
    markForcedAction(npc, week, seq, session.city.world.worldMetadata.worldSeed);
  }
  history(npc, action, week, venue);
  if (!forced) treatOwnTime(npc, action);
  noticePrint(session, npc, notice);
  const colour = forced ? null : wornLipstick(session, npc);
  if (colour !== null) {
    const regions = NPC_LIPSTICK.regions[action], draw = npcLifeRandom(session.city.world.worldMetadata.worldSeed, `print:${week}:${seq}`)();
    session.player.prints = leavePrint(session.player.prints, { from: npc.character.id, name: npc.character.name, colour,
      region: regions[Math.floor(draw * regions.length)], untilWeek: trialSafe(week + (colour === 'peach' ? NPC_LIPSTICK.colours.peach.printWeeks : NPC_LIPSTICK.printWeeks) - 1) });
  }
  if (action === 'date' && !forced) maybeAwayScene(session, npc, seq, before);
}

// Imported pending targets can be absent, locked or carry an irrelevant part.
// Accept always settles the paid entry and never recreates a departed target.
export function acceptPendingRefusal(session: CharacterLifeSessionState): void {
  const pending = session.player.actions.pending;
  if (!pending) return;
  const npc = session.npcs.find(row => row.character.id === pending.npcId);
  if (npc) npc.character.relationshipToPlayer.trust = clamp(npc.character.relationshipToPlayer.trust + NPC_INTERACTION.consent.acceptRefusalTrust);
  session.player.actions.entries[pending.seq].outcome = 'refusalAccepted';
  session.player.actions.pending = null;
}

export function refusalAnswerAvailability(state: CharacterLifeSessionState, choice: 'accept' | 'force'): InteractionUnavailable | null {
  if (state.city.phase !== 'planning') return unavailable('FORBIDDEN', 'Read the report, then choose Plan next week.');
  const pending = state.player.actions.pending;
  if (!pending) return unavailable('NO_REFUSAL', 'There is no pending refusal.');
  const source = state.npcs.find(npc => npc.character.id === pending.npcId);
  if (choice === 'force') {
    if (!source) return unavailable('UNKNOWN_NPC', 'Select a known NPC.');
    if (source.raiders && source.raiders.hold > 0) return unavailable('NOT_OFFERED', NPC_CAMP_TEXT.forceUnavailable);
    if (source.ntr.letGo) return unavailable('LET_GO', 'She is no longer your partner.');
    if (source.interaction.consentLocked) return unavailable('NPC_LOCKED', 'She refuses you until the week ends');
    if (pending.action === 'intimacy' && !isInteractionPart(pending.part)) return unavailable('BAD_PART', 'Choose a valid part only for Intimacy.');
    if (pending.part === 'mouth' && isGagged(state, source)) return GAGGED;
    if (!canForce(source)) return unavailable('CANNOT_FORCE', 'Only a Slave or Servant can be forced.');
  }
  return null;
}

// A gift comes from the inventory or from the temporary storage.
function giftItem(session: CharacterLifeSessionState, itemId: unknown): ItemInstance | undefined {
  const { inventory, consumables, storage } = session.city.society!.items;
  return [...inventory, ...consumables, ...storage.map(row => row.item)].find(item => item.id === itemId);
}

export function npcActionAvailability(state: CharacterLifeSessionState, npcId: unknown, action: InteractionAction, itemId?: unknown, venue: 'tavern' | 'brothel' = 'tavern', part?: unknown, condom?: unknown): InteractionUnavailable | null {
  if (state.city.phase !== 'planning') return unavailable('FORBIDDEN', 'Read the report, then choose Plan next week.');
  if (state.player.actions.pending) return unavailable('REFUSAL_OPEN', 'Answer the pending refusal first.');
  const index = state.npcs.findIndex(npc => npc.character.id === npcId);
  if (index < 0) return unavailable('UNKNOWN_NPC', 'Select a known NPC.');
  const source = state.npcs[index];
  if (source.raiders && state.player.actions.week !== state.city.world.week) return unavailable('STALE_COMMAND', 'The plan changed. Refresh the action before retrying.');
  if (source.raiders?.patient && (action === 'date' || action === 'intimacy')) return unavailable('NPC_BUSY', NPC_CAMP_TEXT.patientBusy);
  if (sceneOpen(state, source.character.id)) return SCENE_OPEN;
  if ((action === 'date' || action === 'intimacy') && source.ntr.letGo)
    return unavailable('LET_GO', 'She is no longer your partner.');
  if ((action === 'date' || action === 'intimacy') && source.interaction.consentLocked)
    return unavailable('NPC_LOCKED', 'She refuses you until the week ends');
  if ((action === 'talk' || action === 'intimacy' && part === 'mouth') && isGagged(state, source)) return GAGGED;
  if (actionPointsLeft(state) === 0) return unavailable('NO_ACTION_POINTS', 'No action points remain this week.');
  if (action === 'date' && venue === 'brothel' && !state.city.tiles.some(tile => tile.building?.typeId === 'brothel'))
    return unavailable('NO_VENUE', 'A built Brothel is required for a Date.');
  if (action === 'date' && venue === 'tavern' && !state.city.tiles.some(tile => tile.building?.typeId === 'tavern' && tile.building.enabled &&
      tile.building.workers === buildingWorkerCap('tavern', tile.building.level)))
    return unavailable('NO_TAVERN', 'An operating Tavern is required for a Date.');
  if (action === 'orderRest') {
    if (source.interaction.orderedRest) return unavailable('REST_USED', 'This NPC is already resting this week.');
    if (source.postTileId === null) return unavailable('NO_CITY_POST', 'This NPC has no city post.');
  }
  if (condom !== undefined && !heldCondom(state, condom)) return NO_CONDOM;
  if (action === 'gift' && !giftItem(state, itemId)) return unavailable('NO_ITEM', 'Select an item in storage.');
  return null;
}

export function answerRefusal(state: CharacterLifeSessionState, raw: Record<string, unknown>): CharacterLifeCommandResult {
  if (!hasWeeklyKeys(raw, ['type', 'expectedRevision', 'choice']) || !['accept', 'force'].includes(raw.choice as string))
    return fail('INVALID_COMMAND', 'Choose Accept or Force for the pending refusal.');
  if (raw.expectedRevision !== state.city.revision) return fail('STALE_COMMAND', 'The plan changed. Refresh the action before retrying.');
  const refusal = refusalAnswerAvailability(state, raw.choice as 'accept' | 'force');
  if (refusal) return { success: false, error: refusal };
  const pending = state.player.actions.pending!;
  try {
    const next = structuredClone(state);
    next.npcs = next.npcs.map(npc => structuredClone(npc));
    if (raw.choice === 'accept') acceptPendingRefusal(next);
    else {
      const npc = next.npcs.find(row => row.character.id === pending.npcId)!, relationship = npc.character.relationshipToPlayer;
      const success = actionRoll(next.city.world.worldMetadata.worldSeed, next.player.actions.week, pending.seq, 'force') < forceChance(npc).percent;
      const force = NPC_INTERACTION.force;
      const effects = [['tenderness', NPC_INTERACTION.traits.tenderness.resentmentMultiplier]] as const;
      if (success) {
        completeConsentAction(next, npc, pending.action, pending.part, pending.seq, true, pending.venue ?? 'tavern', pending.condom);
        relationship.fear = clamp(relationship.fear + force.success.fear);
        relationship.resentment = clamp(relationship.resentment + interactionDelta(npc, force.success.resentment, effects));
        relationship.trust = clamp(relationship.trust + force.success.trust);
        npc.life.mind = clamp(npc.life.mind + force.success.mind);
        if (npc.household.status === 'servant') {
          relationship.affection = clamp(relationship.affection + force.success.servantAffection);
          npc.interaction.forcedThisTerm = trialSafe(npc.interaction.forcedThisTerm + 1);
        }
        harshResentment(next, state, npc.character.id);
      } else {
        relationship.resentment = clamp(relationship.resentment + interactionDelta(npc, force.failure.resentment, effects));
        relationship.trust = clamp(relationship.trust + force.failure.trust);
        npc.household.obedience = clamp(npc.household.obedience + force.failure.obedience);
        npc.interaction.consentLocked = true;
      }
      next.player.actions.entries[pending.seq].outcome = success ? 'forced' : 'forceFailed';
      next.player.actions.pending = null;
    }
    const target = next.npcs.find(npc => npc.character.id === pending.npcId);
    if (target) clearNtrPlanOutsideRoute(next, target);
    next.city.revision = trialSafe(next.city.revision + 1);
    if (isLiveCharacterLifeSessionState(next)) return { success: true, next };
  } catch { /* validation or overflow preserves the original session */ }
  return fail('EXECUTION_ERROR', 'The action failed validation; the original session was preserved.');
}

export function executeNpcInteractionCommand(state: CharacterLifeSessionState, raw: Record<string, unknown>): CharacterLifeCommandResult {
  const { action } = raw;
  const keys = ['type', 'expectedRevision', 'npcId', 'action', ...(action === 'gift' ? ['itemId'] : []), ...(Object.hasOwn(raw, 'part') ? ['part'] : []), ...(Object.hasOwn(raw, 'venue') ? ['venue'] : []), ...(action === 'intimacy' && Object.hasOwn(raw, 'condom') ? ['condom'] : [])];
  if (typeof action !== 'string' || !(INTERACTION_ACTIONS as readonly string[]).includes(action) || !hasWeeklyKeys(raw, keys))
    return fail('INVALID_COMMAND', 'Choose a supported NPC action and its fields.');
  if (Object.hasOwn(raw, 'venue') && (action !== 'date' || (raw.venue !== 'tavern' && raw.venue !== 'brothel')))
    return fail('INVALID_COMMAND', 'Choose a supported NPC action and its fields.');
  const venue = raw.venue === 'brothel' ? 'brothel' : 'tavern';
  const selectedPart = action === 'intimacy' ? raw.part : undefined;
  if (action === 'intimacy' ? !isInteractionPart(selectedPart) : Object.hasOwn(raw, 'part'))
    return fail('BAD_PART', 'Choose a valid part only for Intimacy.');
  if (raw.expectedRevision !== state.city.revision) return fail('STALE_COMMAND', 'The plan changed. Refresh the action before retrying.');
  // A condom field without an id is a missing condom, never an act without one.
  const { npcId, itemId } = raw, condom = Object.hasOwn(raw, 'condom') ? raw.condom ?? null : undefined;
  const refusal = npcActionAvailability(state, npcId, action as InteractionAction, itemId, venue, selectedPart, condom);
  if (refusal) return { success: false, error: refusal };
  const index = state.npcs.findIndex(npc => npc.character.id === npcId);
  try {
    const next = structuredClone(state);
    next.npcs = next.npcs.map(npc => structuredClone(npc));
    const npc = next.npcs[index], relationship = npc.character.relationshipToPlayer;
    const rules = NPC_INTERACTION, kind = rules.traits.tenderness.kindMultiplier;
    const darkTier = lordTraitTier(next, 'dark'), kindPercent = 100 + NPC_BONDS.lordTraits.dark.kindPerTierPercent * darkTier;
    const scale = (delta: number, effects: readonly (readonly [string, number])[]) => interactionDelta(npc, delta, effects);
    const seq = next.player.actions.entries.length, week = next.player.actions.week;
    const notice = action === 'talk' || action === 'date' || action === 'intimacy' ? tsundereNotice(next, npc) : null;
    if (action === 'date' || action === 'intimacy') {
      const part = action === 'intimacy' ? selectedPart as SexPart : null;
      const outright = action === 'intimacy' && !npc.ntr.letGo && onRoute(next, npc) && npcLevel(npc.ntr).tier === 'corrupted' &&
        npcLifeRandom(next.city.world.worldMetadata.worldSeed, 'ntr-refuse:' + week + ':' + npc.character.id + ':' + seq)() < NPC_NTR.tierBehaviour.corrupted.refusePercent / 100;
      const success = !outright && actionRoll(next.city.world.worldMetadata.worldSeed, week, seq, 'consent') < consentChance(next, npc, action).percent;
      next.player.actions.entries.push({ seq, action, npcId: npc.character.id, outcome: success ? 'done' : 'refused' });
      if (success) completeConsentAction(next, npc, action, part, seq, false, venue, condom as number | undefined);
      else next.player.actions.pending = { seq, npcId: npc.character.id, action, part, ...(action === 'date' && venue === 'brothel' ? { venue } : {}), ...(condom === undefined ? {} : { condom: condom as number }) };
    } else {
      if (action === 'talk') {
        const effects = [['tenderness', kind], ['greedy', rules.traits.greedy.talkMultiplier]] as const;
        relationship.familiarity = clamp(relationship.familiarity + scale(rules.actions.talk.familiarity, effects));
        relationship.trust = clamp(relationship.trust + scale(rules.actions.talk.trust, effects));
        if (wornLipstick(next, npc) === 'strawberry') relationship.affection = clamp(relationship.affection + NPC_LIPSTICK.colours.strawberry.affection);
      } else if (action === 'gift') {
        const items = next.city.society!.items, { defId } = giftItem(next, itemId)!, { rarity } = ITEM_CATALOG[defId], { stones } = NPC_CONDITION;
        const affection = rules.actions.gift.affectionByRarity[rarity];
        const effects = [['greedy', rules.traits.greedy.giftMultiplier]] as const;
        relationship.affection = darkTier > 0 ? interactionStat(npc, relationship.affection, affection, effects, kindPercent)
          : clamp(relationship.affection + scale(affection, effects));
        if (wornLipstick(next, npc) === 'strawberry') relationship.affection = clamp(relationship.affection + NPC_LIPSTICK.colours.strawberry.affection);
        if (Object.hasOwn(stones, defId)) npc.life.mind = clamp(npc.life.mind + stones[defId as keyof typeof stones]);
        items.inventory = items.inventory.filter(item => item.id !== itemId);
        items.consumables = items.consumables.filter(item => item.id !== itemId);
        items.storage = items.storage.filter(row => row.item.id !== itemId);
      } else if (action === 'praise') {
        const effects = [['tenderness', kind], ['proud', rules.traits.proud.praiseMultiplier]] as const;
        relationship.respect = darkTier > 0 ? interactionStat(npc, relationship.respect, rules.actions.praise.respect, effects, kindPercent)
          : clamp(relationship.respect + scale(rules.actions.praise.respect, effects));
        npc.life.mind = clamp(npc.life.mind + scale(rules.actions.praise.mind, effects));
        npc.character.needs.recognition = 100;
      } else if (action === 'discipline') {
        const effects = [['tenderness', rules.traits.tenderness.resentmentMultiplier], ['proud', rules.traits.proud.disciplineResentmentMultiplier]] as const;
        relationship.fear = clamp(relationship.fear + rules.actions.discipline.fear);
        relationship.resentment = clamp(relationship.resentment + scale(rules.actions.discipline.resentment, effects));
        npc.household.obedience = clamp(npc.household.obedience + rules.actions.discipline.obedience);
        npc.life.mind = clamp(npc.life.mind + rules.actions.discipline.mind);
        harshResentment(next, state, npc.character.id);
      } else npc.interaction.orderedRest = true;
      const completed = action as InteractionAction;
      npc.interaction.lastActionWeek[completed] = week;
      history(npc, completed, week);
      next.player.actions.entries.push({ seq, action: completed, npcId: npc.character.id, outcome: 'done' });
      treatOwnTime(npc, action);
      if (action === 'discipline' && npc.raiders && npc.raiders.hold > 0) npc.raiders.hold = clamp(npc.raiders.hold + NPC_CAMP.home.discipline);
      if (action === 'talk' || action === 'gift' || action === 'orderRest') maybeDoorScene(next, npc, seq);
    }
    if (npc.interaction.noticed === null) noticePrint(next, npc, notice);
    clearInvalidCampCall(next);
    next.city.revision = trialSafe(next.city.revision + 1);
    if (isLiveCharacterLifeSessionState(next)) return { success: true, next };
  } catch { /* validation or overflow preserves the original session */ }
  return fail('EXECUTION_ERROR', 'The action failed validation; the original session was preserved.');
}
