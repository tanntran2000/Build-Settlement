import {
  actionPointsLeft, hasWeeklyKeys, interactionDelta, isLiveCharacterLifeSessionState, ITEM_CATALOG, NPC_INTERACTION, P7A_TRIAL,
  type CharacterLifeSessionState, type InteractionAction, type WorldNpc,
} from '@haven/core';
import type { CharacterLifeCommandResult } from './character-life-command.js';
import { trialSafe } from './tile-trial-week.js';

const simpleActions = ['talk', 'gift', 'praise', 'discipline', 'orderRest'] as const;
type SimpleAction = typeof simpleActions[number];
const fail = (code: string, message: string): CharacterLifeCommandResult => ({ success: false, error: { code, message } });
const clamp = (value: number) => Math.min(100, Math.max(0, value));

function history(npc: WorldNpc, action: InteractionAction, week: number): void {
  const key = 'player.' + action, counters = npc.life.history.counters;
  const previous = Object.hasOwn(counters, key) ? counters[key] : 0;
  npc.life.history.counters = { ...counters, [key]: trialSafe(previous + 1) };
  npc.life.history.recent = [...npc.life.history.recent, { week, kind: NPC_INTERACTION.history[action] }].slice(-P7A_TRIAL.recentCap);
}

export function executeNpcInteractionCommand(state: CharacterLifeSessionState, raw: Record<string, unknown>): CharacterLifeCommandResult {
  const { action } = raw;
  const keys = ['type', 'expectedRevision', 'npcId', 'action', ...(action === 'gift' ? ['itemId'] : []), ...(Object.hasOwn(raw, 'part') ? ['part'] : [])];
  if (typeof action !== 'string' || !(simpleActions as readonly string[]).includes(action) || !hasWeeklyKeys(raw, keys))
    return fail('INVALID_COMMAND', 'Choose a supported NPC action and its fields.');
  if (Object.hasOwn(raw, 'part')) return fail('BAD_PART', 'Choose a valid part only for Intimacy.');
  if (raw.expectedRevision !== state.city.revision) return fail('STALE_COMMAND', 'The plan changed. Refresh the action before retrying.');
  if (state.city.phase !== 'planning') return fail('FORBIDDEN', 'Read the report, then choose Plan next week.');
  if (state.player.actions.pending) return fail('REFUSAL_OPEN', 'Answer the pending refusal first.');
  const index = state.npcs.findIndex(npc => npc.character.id === raw.npcId);
  if (index < 0) return fail('UNKNOWN_NPC', 'Select a known NPC.');
  if (actionPointsLeft(state) === 0) return fail('NO_ACTION_POINTS', 'No action points remain this week.');
  const source = state.npcs[index];
  if (action === 'orderRest') {
    if (source.interaction.orderedRest) return fail('REST_USED', 'This NPC is already resting this week.');
    if (source.postTileId === null) return fail('NO_CITY_POST', 'This NPC has no city post.');
  }
  const storageIndex = action === 'gift' ? state.city.society!.items.storage.findIndex(row => row.item.id === raw.itemId) : -1;
  if (action === 'gift' && storageIndex < 0) return fail('NO_ITEM', 'Select an item in storage.');
  try {
    const next = structuredClone(state), npc = next.npcs[index], relationship = npc.character.relationshipToPlayer;
    const rules = NPC_INTERACTION, kind = rules.traits.tenderness.kindMultiplier;
    const scale = (delta: number, effects: readonly (readonly [string, number])[]) => interactionDelta(npc, delta, effects);
    if (action === 'talk') {
      const effects = [['tenderness', kind], ['greedy', rules.traits.greedy.talkMultiplier]] as const;
      relationship.familiarity = clamp(Math.trunc(relationship.familiarity + scale(rules.actions.talk.familiarity, effects)));
      relationship.trust = clamp(Math.trunc(relationship.trust + scale(rules.actions.talk.trust, effects)));
    } else if (action === 'gift') {
      const items = next.city.society!.items, rarity = ITEM_CATALOG[items.storage[storageIndex].item.defId].rarity;
      const affection = rules.actions.gift.affectionByRarity[rarity];
      relationship.affection = clamp(Math.trunc(relationship.affection + scale(affection, [['greedy', rules.traits.greedy.giftMultiplier]])));
      items.storage.splice(storageIndex, 1);
    } else if (action === 'praise') {
      const effects = [['tenderness', kind], ['proud', rules.traits.proud.praiseMultiplier]] as const;
      relationship.respect = clamp(Math.trunc(relationship.respect + scale(rules.actions.praise.respect, effects)));
      npc.life.mind = clamp(Math.trunc(npc.life.mind + scale(rules.actions.praise.mind, effects)));
      npc.character.needs.recognition = 100;
    } else if (action === 'discipline') {
      const effects = [['tenderness', rules.traits.tenderness.resentmentMultiplier], ['proud', rules.traits.proud.disciplineResentmentMultiplier]] as const;
      relationship.fear = clamp(Math.trunc(relationship.fear + rules.actions.discipline.fear));
      relationship.resentment = clamp(Math.trunc(relationship.resentment + scale(rules.actions.discipline.resentment, effects)));
      npc.household.obedience = clamp(Math.trunc(npc.household.obedience + rules.actions.discipline.obedience));
      npc.life.mind = clamp(Math.trunc(npc.life.mind + rules.actions.discipline.mind));
    } else npc.interaction.orderedRest = true;
    const completed = action as SimpleAction;
    npc.interaction.lastActionWeek[completed] = next.city.world.week;
    history(npc, completed, next.city.world.week);
    next.player.actions.entries.push({ seq: next.player.actions.entries.length, action: completed, npcId: npc.character.id, outcome: 'done' });
    next.city.revision = trialSafe(next.city.revision + 1);
    if (isLiveCharacterLifeSessionState(next)) return { success: true, next };
  } catch { /* validation or overflow preserves the original session */ }
  return fail('EXECUTION_ERROR', 'The action failed validation; the original session was preserved.');
}
