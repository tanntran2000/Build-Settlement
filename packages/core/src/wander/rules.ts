import type { CharacterLifeSessionState } from '../character/types.js';
import type { TileTrialState } from '../trial/types.js';
import { buildingWorkerCap } from '../trial/catalog.js';
import { addRecent, addSexExp, npcLifeRandom, type SexPart } from '../world/npc-life.js';
import { cityKey, generateNpc, P7B_TRIAL } from '../world/npc-generator.js';
import { chance, type InteractionChance } from '../interaction/rules.js';
import { NPC_INTERACTION } from '../interaction/catalog.js';
import { addBody } from '../ntr/body.js';
import { NPC_NTR } from '../ntr/catalog.js';
import { NPC_WANDER, WANDER_TEXT } from './catalog.js';
import type { Acquaintance, WanderPlace } from './types.js';

export function placeOpen(city: TileTrialState, place: WanderPlace): boolean {
  const type = NPC_WANDER.places[place].building;
  return type === null || city.tiles.some(({building: b}) => b?.typeId === type && b.enabled && b.workers === buildingWorkerCap(type, b.level));
}
export function meetPercent(session: CharacterLifeSessionState, place: WanderPlace): number {
  return session.player.wander.known.length >= NPC_WANDER.knownMax ? 0 : Math.min(NPC_WANDER.meetCap, NPC_WANDER.places[place].percent + session.player.wander.bonus);
}
export function wanderNpc(seed: number, row: Acquaintance): ReturnType<typeof generateNpc> {
  const key = cityKey(row.id);
  if (!key) throw new RangeError('Invalid city NPC key.');
  const result = generateNpc(seed, key.week, 'city', key.slot, row.nameSalt), relationship = result.npc.character.relationshipToPlayer;
  relationship.affection = row.affection; relationship.trust = row.trust;
  result.npc.condition.lipstick = row.lipstick && {...row.lipstick};
  return result;
}
export function visitsLeft(session: CharacterLifeSessionState, id: string): number {
  return Math.max(0, NPC_WANDER.actionsPerWeek - session.player.actions.entries.filter(entry => entry.npcId === id && (entry.action === 'visit' || entry.action === 'persuade')).length);
}
export function husbandPriceMilli(row: Acquaintance): number {
  const rules = NPC_WANDER.husband.pay, value = Math.ceil(rules.goldByClass[row.husband.socialClass] * (1 + rules.stepPercent / 100) ** row.payments) * 1000;
  return value;
}
export function visitChance(session: CharacterLifeSessionState, row: Acquaintance, action: 'date' | 'intimacy'): InteractionChance {
  const {npc} = wanderNpc(session.city.world.worldMetadata.worldSeed, row), rules = NPC_INTERACTION;
  const privacy = [npc.household.will.preference, npc.household.will.flaw].reduce((sum, trait) => sum + (trait.id === 'privacy'
    ? Math.trunc((action === 'date' ? rules.traits.privacy.tavernDate : rules.traits.privacy.hallIntimacy) * trait.strength / 100) : 0), 0);
  return chance([['she comes by choice', NPC_WANDER.consentBase], ['affection', row.affection],
    ['attraction', npc.character.relationshipToPlayer.attraction / 2], ['Lust', npc.life.lust / 2],
    ['shame', -npc.character.emotions.shame], ['Intimacy', rules.consent.action[action]], ['privacy', privacy]], rules.consent.clamp);
}
export function joinNpc(session: CharacterLifeSessionState, row: Acquaintance, home: string, room: string | null): ReturnType<typeof generateNpc> {
  const seed = session.city.world.worldMetadata.worldSeed, result = wanderNpc(seed, row), {npc} = result;
  npc.household.home = home; npc.household.room = room; npc.household.boughtWeek = session.city.world.week;
  npc.household.contract!.weeksLeft = P7B_TRIAL.contractWeeks;
  const random = npcLifeRandom(seed, 'join:' + row.id), [min, max] = NPC_INTERACTION.actions.intimacy.sexExp;
  for (const part of Object.keys(npc.life.sexExp) as SexPart[]) {
    const acts = row.intimacy[part] ?? 0;
    if (acts) npc.life.history.counters['withPlayer.' + part] = acts;
    for (let i = 0; i < acts; i++) {
      addSexExp(npc.life, part, min + Math.floor(random() * (max - min + 1)));
      addBody(npc.body, part, NPC_NTR.body.intimacyAct[part], 'player', 'together');
    }
  }
  npc.ntr.lanes.push({id: 'r1', live: NPC_WANDER.rival.live, core: NPC_WANDER.rival.core});
  npc.ntr.regulars.push({id: 'r1', ...row.husband}); npc.ntr.discovered.push('r1');
  addRecent(npc.life, session.city.world.week, WANDER_TEXT.joined.replaceAll('{husband}', row.husband.name));
  return result;
}
