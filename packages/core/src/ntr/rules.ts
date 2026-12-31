import type { CharacterLifeSessionState } from '../character/types.js';
import type { WorldNpc } from '../world/npc.js';
import type { Skills } from '../trial/items.js';
import type { TileTrialState } from '../trial/types.js';
import { npcLifeRandom, type SexPart } from '../world/npc-life.js';
import { NPC_NTR } from './catalog.js';
import type { LaneId, NpcNtr, NtrPlanned, NtrRegular, NtrTier, NtrVenue } from './types.js';

export function ntrTier(live: number): NtrTier {
  const tiers = NPC_NTR.tiers;
  return live >= tiers.corrupted ? 'corrupted' : live >= tiers.willing ? 'willing' : live >= tiers.curious ? 'curious' : 'pure';
}
export function npcLevel(ntr: NpcNtr): { tier: NtrTier; laneId: LaneId } {
  let lead = ntr.lanes[0];
  for (const lane of ntr.lanes) if (lane.live > lead.live) lead = lane;
  return { tier: ntrTier(lead.live), laneId: lead.id };
}
// Her bond opens the route; so does having strayed, at any bond.
export function onRoute(session: Pick<CharacterLifeSessionState, 'city'>, npc: WorldNpc): boolean {
  const home = session.city.tiles.find(tile => tile.id === npc.household.home);
  const bond = Math.floor((npc.character.relationshipToPlayer.affection + npc.character.relationshipToPlayer.attraction) / 2);
  return !npc.raiders?.patient && !npc.raiders?.inside && home?.building?.typeId === 'retainers-hall' && (npc.ntr.strayed || bond >= NPC_NTR.gate.bondMin);
}
// Callers own this NPC before changing its pending state.
export function clearNtrPlanOutsideRoute(session: CharacterLifeSessionState, npc: WorldNpc): void {
  if (onRoute(session, npc)) return;
  npc.ntr.planned = null;
  npc.ntr.choice = null;
}
export function ntrPostAbsent(session: Pick<CharacterLifeSessionState, 'city'>, npc: WorldNpc, workWeek: number, seed: number): boolean {
  // A patient keeps her bed for the whole week, on the route or not.
  if (npc.condition.surgeryWeek === workWeek) return true;
  if (!onRoute(session, npc)) return false;
  if (npc.ntr.planned?.week === workWeek && npc.ntr.planned.kind === 'encounter') return true;
  const percent = npc.ntr.letGo ? NPC_NTR.letGo.skipPercent
    : npcLevel(npc.ntr).tier === 'corrupted' ? NPC_NTR.tierBehaviour.corrupted.skipPercent : 0;
  return percent > 0 && npcLifeRandom(seed, `ntr-skip:${workWeek}:${npc.character.id}`)() < percent / 100;
}
export function planChancePercent(session: CharacterLifeSessionState, npc: WorldNpc): number {
  const rules = NPC_NTR.plan;
  return Math.min(rules.capPercent, rules.tierPercent[npcLevel(npc.ntr).tier] + npc.interaction.weeksNeglected * rules.perNeglectWeekPercent +
    session.city.society!.corruption / rules.corruptionDivisor + npc.life.arousal / rules.arousalDivisor);
}
function weighted<T>(rows: { value: T; weight: number }[], draw: number): T | undefined {
  const total = rows.reduce((sum, row) => sum + row.weight, 0);
  if (total <= 0) return undefined;
  let point = draw * total;
  for (const row of rows) { point -= row.weight; if (point < 0) return row.value; }
  return rows.at(-1)?.value;
}
export function ntrVenues(session: Pick<CharacterLifeSessionState, 'city'>) {
  return NPC_NTR.venues.filter(venue => venue === 'slum' || session.city.tiles.some(tile => tile.building?.typeId === venue));
}
export function planNtrEvent(session: CharacterLifeSessionState, npc: WorldNpc, week: number,
  draws: readonly [number, number, number, number, number], loyal = false): NtrPlanned | null {
  if (draws[0] >= planChancePercent(session, npc) / 100) return null;
  const tier = npcLevel(npc.ntr).tier;
  const lane = weighted(npc.ntr.lanes.filter(lane => lane.id !== 'leader').map(value => ({ value, weight: value.live + NPC_NTR.plan.laneWeightBonus })), draws[2])!;
  // A loyal NPC only meets a man in private when the Player allowed that lane.
  const kind = draws[1] < NPC_NTR.plan.encounterPercent[tier] / 100 && (!loyal || npc.ntr.boundaries[lane.id]?.encounter === true) ? 'encounter' : 'harassment';
  const venues = ntrVenues(session);
  const venue = kind === 'harassment' ? 'post' : venues[Math.floor(draws[3] * venues.length)];
  const parts = Object.keys(kind === 'harassment' ? NPC_NTR.body.harassmentParts : NPC_NTR.body.intimacyAct) as SexPart[];
  return { week, kind, laneId: lane.id, venue, part: parts[Math.floor(draws[4] * parts.length)], absent: kind === 'encounter' };
}
export function chooseNtrRegular(session: CharacterLifeSessionState, npc: WorldNpc, venue: NtrVenue,
  classDraw: number, nameDraw: number): NtrRegular | undefined {
  const ids = ['r1', 'r2', 'r3'] as const, ntr = npc.ntr;
  const id = ids.find(key => !ntr.regulars.some(man => man.id === key));
  if (!id || ntr.regulars.length >= NPC_NTR.regulars.max) return undefined;
  const classes = session.city.society!.classes;
  const population = { free: classes.free, makers: classes.makers.common + classes.makers.elite,
    luminaries: classes.luminaries.common + classes.luminaries.elite, merchants: classes.merchants.common + classes.merchants.elite,
    bound: Object.values(classes.bound).reduce((sum, count) => sum + count, 0) };
  const post = venue === 'post' ? session.city.tiles.find(tile => tile.id === npc.postTileId)?.building?.typeId : undefined;
  const weights = post !== undefined && Object.hasOwn(NPC_NTR.regulars.postClassWeights, post)
    ? NPC_NTR.regulars.postClassWeights[post] : NPC_NTR.regulars.classWeights[venue === 'post' ? 'slum' : venue];
  const socialClass = weighted((Object.keys(weights) as NtrRegular['socialClass'][]).map(value => ({ value, weight: population[value] * weights[value] })), classDraw);
  const names = NPC_NTR.regulars.names.filter(name => !ntr.regulars.some(man => man.name === name));
  if (!socialClass || !names.length) return undefined;
  return { id, name: names[Math.floor(nameDraw * names.length)], socialClass };
}

export function styleScore(npc: WorldNpc): number {
  const rules = NPC_NTR.style;
  const preferences: Readonly<Partial<Record<string, number>>> = rules.preference;
  const flaws: Readonly<Partial<Record<string, number>>> = rules.flaw;
  return npc.life.mind + (preferences[npc.household.will.preference.id] ?? 0) + (flaws[npc.household.will.flaw.id] ?? 0) +
    (npc.life.mind >= rules.publicMin ? NPC_NTR.peek.stylePerCatch * npc.ntr.caught : 0);
}
export function isPublic(npc: WorldNpc): boolean { return styleScore(npc) >= NPC_NTR.style.publicMin; }

// Both post readers pass opening city/week/seed and already-equipped skills.
// Prepared ItemWeekContext maps pass through their consumer unchanged.
export function ntrPostSkills(city: TileTrialState, npc: WorldNpc, skills: Skills): Skills | undefined {
  if (ntrPostAbsent({ city }, npc, city.world.week, city.world.worldMetadata.worldSeed)) return undefined;
  if (!npc.ntr.letGo || !onRoute({ city }, npc)) return skills;
  return Object.fromEntries(Object.entries(skills).map(([key, value]) =>
    [key, Math.floor(value * NPC_NTR.letGo.distractedBonusPercent / 100)])) as Skills;
}
