import type { CharacterLifeSessionState } from '../character/types.js';
import type { WorldNpc } from '../world/npc.js';
import { npcLifeRandom } from '../world/npc-life.js';
import { MANSION_TILE_ID } from '../mansion/rules.js';
import { NPC_BONDS } from '../bonds/catalog.js';
import { NPC_CONDITION } from '../condition/catalog.js';
import { npcOutfit } from '../condition/outfit.js';
import { underwear } from '../condition/gear.js';
import { npcScent } from '../condition/rules.js';
import { lordTraitTier } from '../bonds/rules.js';
import { NPC_INTERACTION } from './catalog.js';
import { tsundereNotice, wornLipstick } from '../lipstick/rules.js';
import { NPC_LIPSTICK } from '../lipstick/catalog.js';
import { NPC_NTR } from '../ntr/catalog.js';
import { NPC_CAMP } from '../camp/catalog.js';
import { npcLevel, onRoute } from '../ntr/rules.js';
import type { NpcInteraction, PlayerActionLog } from './types.js';

export function createNpcInteraction(tsundere = false): NpcInteraction {
  return { weeksNeglected: 0, consentLocked: false, forcedThisTerm: 0, orderedRest: false, lastActionWeek: {}, lastRefusedWeek: null, tsundere, noticed: null };
}

export function createPlayerActionLog(week: number, training = false): PlayerActionLog {
  return { week, entries: training ? [{ seq: 0, action: 'training', npcId: null, outcome: 'done' }] : [], pending: null };
}

export function actionPointsLeft(session: CharacterLifeSessionState): number {
  return NPC_INTERACTION.actionPointsPerWeek - session.player.actions.entries.length;
}

// Shipped multipliers have exact integer percentages. Keep their strength
// factors in basis points and truncate only the final combined delta.
export function interactionDelta(npc: WorldNpc, delta: number, effects: readonly (readonly [string, number])[]): number {
  return Math.trunc(scaledDelta(npc, delta, effects, 100));
}

function scaledDelta(npc: WorldNpc, delta: number, effects: readonly (readonly [string, number])[], percent: number): number {
  let numerator = delta, denominator = 1;
  for (const [id, multiplier] of effects) {
    for (const trait of [npc.household.will.preference, npc.household.will.flaw]) {
      if (trait.id !== id) continue;
      numerator *= 10000 + (multiplier * 100 - 100) * trait.strength;
      denominator *= 10000;
    }
  }
  return numerator * percent / (denominator * 100);
}

// Include the old value before rounding a lord-scaled write, including imports
// whose saved stat is fractional. Existing unscaled delta callers keep theirs.
export function interactionStat(npc: WorldNpc, old: number, delta: number, effects: readonly (readonly [string, number])[], percent: number): number {
  return Math.min(100, Math.max(0, Math.trunc(old + scaledDelta(npc, delta, effects, percent))));
}

export interface InteractionChance {
  percent: number; band: 'Likely' | 'Uncertain' | 'Unlikely'; factors: string[];
}
type ChanceTerm = readonly [label: string, value: number];
export function chance(terms: readonly ChanceTerm[], range: readonly [number, number]): InteractionChance {
  const percent = Math.min(range[1], Math.max(range[0], Math.trunc(terms.reduce((sum, [, value]) => sum + value, 0))));
  const { likely, uncertain } = NPC_INTERACTION.consent.bands;
  return { percent, band: percent >= likely ? 'Likely' : percent >= uncertain ? 'Uncertain' : 'Unlikely',
    factors: terms.map(([label, value], index) => ({ label, value, index })).filter(term => term.value !== 0)
      .sort((a, b) => Math.abs(b.value) - Math.abs(a.value) || a.index - b.index).slice(0, 3).map(term => term.label) };
}

export function consentChance(session: CharacterLifeSessionState, npc: WorldNpc, action: 'date' | 'intimacy'): InteractionChance {
  const rules = NPC_INTERACTION, relationship = npc.character.relationshipToPlayer, emotions = npc.character.emotions;
  let privacy = 0, novelty = 0;
  for (const trait of [npc.household.will.preference, npc.household.will.flaw]) {
    if (trait.id === 'privacy') {
      const term = action === 'date' ? rules.traits.privacy.tavernDate
        : npc.household.home === MANSION_TILE_ID ? rules.traits.privacy.mansionIntimacy : rules.traits.privacy.hallIntimacy;
      privacy += Math.trunc(term * trait.strength / 100);
    }
    if (trait.id === 'novelty' && npc.interaction.lastActionWeek[action] === session.player.actions.week - 1)
      novelty += Math.trunc(rules.traits.novelty.repeatPenalty * trait.strength / 100);
  }
  const tier = npcLevel(npc.ntr).tier;
  const outside = !npc.ntr.letGo && onRoute(session, npc) && tier !== 'pure' ? NPC_NTR.tierBehaviour[tier].consent : 0;
  const lewd = npcOutfit(session, npc).style === 'lewd', alluring = npcScent(npc, lewd) === 'alluring';
  const scent = alluring ? NPC_CONDITION.scent.alluring.consent * (lewd ? NPC_CONDITION.lewd.alluringConsentMultiplier : 1) : 0;
  return chance([
    ['base chance', rules.consent.base], ['affection', relationship.affection], ['attraction', relationship.attraction / 2],
    ['Lust', npc.life.lust / 2], ['obedience', npc.household.obedience / 4], ['Stress', -npc.life.stress / 2],
    ['resentment', -relationship.resentment], ['shame', -emotions.shame], ['jealousy', -emotions.jealousy / 2],
    ['service status', rules.consent.status[npc.household.status] + (npc.household.status === 'slave' ? NPC_BONDS.lordTraits.dark.slaveConsent * lordTraitTier(session, 'dark') : 0)], ['Intimacy', rules.consent.action[action]],
    ['privacy', privacy], ['repeat action', novelty], ['outside ties', outside],
    ['Love Potion', npc.condition.doses.love === session.city.world.week ? NPC_CONDITION.potions['love-potion'].consent : 0],
    ['scent', scent], ['outfit', lewd && action === 'intimacy' ? NPC_CONDITION.lewd.consent : 0],
    ['underwear', action === 'intimacy' ? NPC_CONDITION.gear.underwearConsent * underwear(session, npc).pieces : 0],
    ['Cherry lipstick', action === 'date' && wornLipstick(session, npc) === 'cherry' ? NPC_LIPSTICK.colours.cherry.dateConsent : 0],
    ["another woman's print", tsundereNotice(session, npc) === 'scolded' ? NPC_LIPSTICK.tsundere.consent : 0],
    ['Haunted', npc.raiders?.haunted ? NPC_CAMP.home.haunted.consent : 0],
  ], rules.consent.clamp);
}

export function forceChance(npc: WorldNpc): InteractionChance {
  const relationship = npc.character.relationshipToPlayer;
  return chance([
    ['base chance', NPC_INTERACTION.force.base], ['obedience', npc.household.obedience / 2],
    ['relationship', (relationship.affection + relationship.trust) / 4], ['shame', -npc.character.emotions.shame / 2],
    ['resentment', -relationship.resentment / 2], ['Stress', -npc.life.stress / 4],
  ], NPC_INTERACTION.force.clamp);
}

export function canForce(npc: WorldNpc): boolean {
  return npc.household.status === 'slave' || npc.household.status === 'servant';
}

export function actionRoll(seed: number, week: number, seq: number, kind: 'consent' | 'force'): number {
  return Math.floor(npcLifeRandom(seed, `act:${week}:${seq}:${kind}`)() * 100);
}
