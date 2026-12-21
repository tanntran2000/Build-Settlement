import type { CharacterLifeSessionState } from '../character/types.js';
import type { WorldNpc } from '../world/npc.js';
import { buildingWorkerCap } from '../trial/catalog.js';
import { NPC_BONDS } from './catalog.js';
import type { IntentId, NpcBond } from './types.js';

const stat = (value: number) => Math.min(100, Math.max(0, Math.trunc(value)));

export function intentFactors(session: CharacterLifeSessionState, npc: WorldNpc): Record<string, number> {
  const id = npc.character.id, relationship = npc.character.relationshipToPlayer;
  const neighbours = session.bonds.filter(bond => bond.a === id || bond.b === id);
  const lover = neighbours.find(bond => bond.lovers);
  const partner = lover && session.npcs.find(row => row.character.id === (lover.a === id ? lover.b : lover.a));
  const lonely = partner !== undefined && npc.interaction.weeksNeglected >= 2 && partner.interaction.weeksNeglected >= 2;
  const venueOpen = session.city.tiles.some(tile => {
    const building = tile.building;
    return building !== null && building.enabled && npc.life.hobbies.includes(NPC_BONDS.venues[building.typeId]) &&
      building.workers === buildingWorkerCap(building.typeId, building.level);
  });
  return {
    stress: stat(npc.life.stress), sadness: stat(npc.character.emotions.sadness), arousal: stat(npc.life.arousal),
    lust: stat(npc.life.lust), affection: stat(relationship.affection), attraction: stat(relationship.attraction),
    resentment: stat(relationship.resentment), fear: stat(relationship.fear), lowStress: 100 - stat(npc.life.stress),
    intimacyUnmet: 100 - stat(npc.character.needs.intimacy), recognitionUnmet: 100 - stat(npc.character.needs.recognition),
    venueOpen: venueOpen ? 100 : 0,
    refusedRecently: npc.interaction.lastRefusedWeek !== null && npc.interaction.lastRefusedWeek >= session.city.world.week - 1 ? 100 : 0,
    loverLonely: lonely ? 100 : 0,
    friends: Math.min(100, neighbours.filter(bond => bond.closeness >= NPC_BONDS.bonds.bands.friend).length * NPC_BONDS.bonds.friendsFactorPerFriend),
    loverCloseness: lover?.closeness ?? 0, loverRivalry: lover?.rivalry ?? 0, mind: stat(npc.life.mind),
  };
}

export function intentScores(session: CharacterLifeSessionState, npc: WorldNpc): { id: IntentId; score: number; top: [string, string, string] }[] {
  const factors = intentFactors(session, npc);
  return (Object.entries(NPC_BONDS.intents) as [IntentId, typeof NPC_BONDS.intents[IntentId]][]).flatMap(([id, rule]) => {
    if (!rule.enabled || (id === 'seekPlayer' && (npc.interaction.consentLocked || npc.ntr.letGo)) || (id === 'seekNpcPartner' && factors.loverLonely === 0)) return [];
    const terms = Object.entries(rule.weights).map(([factor, weight], order) => ({
      contribution: Math.trunc(weight * factors[factor] / 100), label: NPC_BONDS.factorLabels[factor], order,
    }));
    const score = rule.base + terms.reduce((sum, term) => sum + term.contribution, 0);
    terms.sort((a, b) => Math.abs(b.contribution) - Math.abs(a.contribution) || a.order - b.order);
    return [{ id, score, top: terms.slice(0, 3).map(term => term.label) as [string, string, string] }];
  });
}

export function bondBand(bond: NpcBond): 'lovers' | 'friendRival' | 'rival' | 'closeFriend' | 'friend' | null {
  const bands = NPC_BONDS.bonds.bands;
  if (bond.lovers) return 'lovers';
  if (bond.closeness >= bands.friend && bond.rivalry >= bands.rival) return 'friendRival';
  if (bond.rivalry >= bands.rival) return 'rival';
  if (bond.closeness >= bands.closeFriend) return 'closeFriend';
  return bond.closeness >= bands.friend ? 'friend' : null;
}

export function arcTemplate(npc: WorldNpc): 'slave' | 'servant' | 'lifelong' {
  return npc.household.status;
}

export function arcStageName(npc: WorldNpc): string {
  if (npc.arc.stage === 0) return 'Not started';
  const name = NPC_BONDS.arcs.templates[arcTemplate(npc)].stages[npc.arc.stage - 1];
  return name.includes('|') ? name.split('|')[npc.arc.road === 'dark' ? 1 : 0] : name;
}

export function nextGate(npc: WorldNpc, week: number): { any: [string, number][]; weeksLeft: number; road: boolean } | null {
  const gate = NPC_BONDS.arcs.gates[npc.arc.stage];
  if (!gate) return null;
  return { any: gate.any.map(([key, value]) => [key, value]), weeksLeft: Math.max(0, gate.weeks - (week - npc.arc.stageWeek)), road: gate.road };
}

export function arcRoad(npc: WorldNpc): 'light' | 'dark' | null {
  const { lightMax, darkMin } = NPC_BONDS.arcs.road;
  return npc.life.mind <= lightMax ? 'light' : npc.life.mind >= darkMin ? 'dark' : null;
}

export function lordTraitTier(session: CharacterLifeSessionState, road: 'light' | 'dark'): number {
  const trait = session.player.road.trait;
  return trait?.road === road ? trait.tier : 0;
}
