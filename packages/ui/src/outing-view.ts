import { describeShort, meetPercent, wanderNpc, type Acquaintance, type CharacterLifeSessionState, type WanderPlace } from '@haven/core';
import { goOutAvailability, meetingAvailability } from '../../simulation/src/npc-wander-command.js';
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
  return { name: npc.character.name, age: npc.character.age, looks: describeShort({ character: npc.character, profile, role: 'npc' }),
    husband: row.husband.name, socialClass: row.husband.socialClass, likes: copy.likes[row.likes] };
}
export function meetingView(session: CharacterLifeSessionState) {
  const row = session.player.wander.meeting;
  return row ? { ...womanView(session, row), opening: copy.meeting[row.place],
    reason: meetingAvailability(session)?.message ?? null } : null;
}
export type OutingPlace = WanderPlace;
