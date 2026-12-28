import { describeShort, homeBeds, husbandPriceMilli, ITEM_CATALOG, meetPercent, NPC_INTERACTION, NPC_WANDER, TRIAL_BUILDINGS, visitChance, visitsLeft, wanderNpc, WANDER_TEXT,
  type Acquaintance, type CharacterLifeSessionState, type SexPart, type WanderPlace } from '@haven/core';
import { goOutAvailability, husbandAvailability, meetingAvailability, persuadeAvailability, visitAvailability } from '../../simulation/src/npc-wander-command.js';
import { recruitmentSpace } from '../../simulation/src/npc-acquisition.js';
import { formatMilli } from './milli-format.js';
import copy from './outing-text.json';

export const outingCopy = copy;
export function outingText(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => String(values[key] ?? match));
}
export function outingPlaces(session: CharacterLifeSessionState) {
  return (['market', 'tavern', 'streets'] as const).map(place => ({ place, label: copy.ui.places[place],
    percent: meetPercent(session, place), cost: 1, reason: goOutAvailability(session, place)?.message ?? null }));
}
export function womanView(session: CharacterLifeSessionState, row: Acquaintance) {
  const { npc, profile } = wanderNpc(session.city.world.worldMetadata.worldSeed, row);
  return { name: npc.character.name, age: npc.character.age, looks: describeShort({ character: npc.character, profile, role: 'npc', postBuildingName: null }),
    husband: row.husband.name, socialClass: copy.ui.classes[row.husband.socialClass], likes: copy.likes[row.likes] };
}
export function meetingView(session: CharacterLifeSessionState) {
  const row = session.player.wander.meeting;
  if (!row) return null;
  const woman = womanView(session, row);
  return { ...woman, looks: woman.looks.split(' · ').slice(2).join(' · '), place: row.place, opening: copy.meeting[row.place],
    reason: meetingAvailability(session)?.message ?? null };
}
export type OutingPlace = WanderPlace;

export interface VisitDraft { itemId?: number; part?: SexPart; home?: string }
export interface OutingMemory {
  expanded: Record<string, boolean | undefined>; seen: string[];
  choices: Record<string, { home: string; part: SexPart }>;
}
export function acquaintanceView(session: CharacterLifeSessionState, row: Acquaintance, draft: VisitDraft) {
  const identity = womanView(session, row), items = session.city.society!.items;
  const gifts = [...items.inventory, ...items.consumables, ...items.storage.map(value => value.item)]
    .map(item => ({ id: item.id, label: ITEM_CATALOG[item.defId].name }));
  const homes = session.city.tiles.filter(tile => homeBeds(session.city, tile.id) > 0).map(tile => ({
    id: tile.id, label: TRIAL_BUILDINGS[tile.building!.typeId].name + ' (' + tile.id + ')', free: recruitmentSpace(session, tile.id).free,
  }));
  const home = homes.some(option => option.id === draft.home) ? draft.home! : (homes.find(option => option.free > 0) ?? homes[0])?.id ?? '';
  return { ...identity, gifts, homes, home,
    meters: (['affection', 'trust', 'suspicion'] as const).map(key => ({ key, label: copy.ui.meters[key], value: row[key] })),
    visits: visitsLeft(session, row.id), weeksSince: session.city.world.week - row.lastMetWeek,
    lipstick: row.lipstick ? outingText(copy.ui.lipstick, { colour: row.lipstick.colour[0].toUpperCase() + row.lipstick.colour.slice(1), week: row.lipstick.untilWeek }) : copy.ui.noLipstick,
    actions: (['talk', 'gift', 'date', 'intimacy'] as const).map(action => {
      const chance = action === 'date' || action === 'intimacy' ? visitChance(session, row, action) : null;
      return { action, label: copy.ui.actions[action], percent: chance?.percent ?? null, band: chance?.band ?? '',
        terms: chance?.factors ?? [], suspicion: NPC_WANDER.suspicion[action],
        reason: visitAvailability(session, row.id, action, draft.itemId, draft.part ?? 'hand')?.message ?? null };
    }),
    persuade: { percent: NPC_WANDER.persuade.percent, reason: persuadeAvailability(session, row.id, home)?.message ?? null,
      failure: outingText(copy.ui.persuadeFailure, NPC_WANDER.persuade) },
    parts: Object.keys(NPC_INTERACTION.actions.intimacy.mindByPart) as SexPart[],
  };
}
export function husbandView(session: CharacterLifeSessionState, row: Acquaintance) {
  const { name } = womanView(session, row), rules = NPC_WANDER.husband, price = husbandPriceMilli(row);
  const labels = {
    pay: outingText(copy.ui.pay, { price: formatMilli(price), suspicion: rules.pay.suspicion }),
    threaten: outingText(copy.ui.threaten, rules.threaten), backOff: outingText(copy.ui.backOff, rules.backOff),
  };
  return { price, opening: outingText(WANDER_TEXT.husband, { name, husband: row.husband.name }),
    purse: outingText(copy.ui.purse, { money: formatMilli(session.player.purse.moneyMilli) }),
    buttons: (['pay', 'threaten', 'backOff'] as const).map(choice => ({ choice, label: labels[choice],
      reason: husbandAvailability(session, row.id, choice)?.message ?? null })),
  };
}
