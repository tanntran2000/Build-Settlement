import {
  addBody, chooseNtrRegular, isNtrEventPart, NPC_NTR, npcLevel, npcLifeRandom, ntrPostAbsent, onRoute, P7A_TRIAL, planNtrEvent, TRIAL_BUILDINGS,
  type CharacterLifeSessionState, type InteractionReport, type LaneId, type NtrPlanned, type NtrTier, type NtrVenue, type WorldNpc,
} from '@haven/core';
import { trialSafe } from './tile-trial-week.js';

type Session = CharacterLifeSessionState;
const clamp = (value: number) => Math.min(100, Math.max(0, Math.trunc(value)));
const laneOrder: LaneId[] = ['strangers', 'r1', 'r2', 'r3'];
function gain(meter: { live: number; core: number }, amount: number): void {
  meter.live = clamp(meter.live + amount);
  meter.core = clamp(meter.core + Math.floor(amount * NPC_NTR.coreSharePercent / 100));
}
function venueName(session: Session, npc: WorldNpc, venue: NtrVenue): string {
  if (venue === 'post') {
    const post = session.city.tiles.find(tile => tile.id === npc.postTileId)?.building;
    return TRIAL_BUILDINGS[post?.typeId ?? 'retainers-hall'].name;
  }
  return venue === 'slum' ? venue[0].toUpperCase() + venue.slice(1) : TRIAL_BUILDINGS[venue].name;
}
function neglected(npc: WorldNpc): boolean {
  const bond = Math.floor((npc.character.relationshipToPlayer.affection + npc.character.relationshipToPlayer.attraction) / 2);
  const thresholds = NPC_NTR.neglectThresholds;
  const weeks = bond >= thresholds.veryClose[0] ? thresholds.veryClose[1] : bond >= thresholds.close[0] ? thresholds.close[1] : thresholds.warm[1];
  return npc.interaction.weeksNeglected >= weeks;
}
function regularLane(session: Session, npc: WorldNpc, event: NtrPlanned, seed: number): LaneId {
  if (event.kind !== 'harassment' || event.laneId !== 'strangers' || npc.ntr.regulars.length >= NPC_NTR.regulars.max) return event.laneId;
  const draw = npcLifeRandom(seed, `ntr-regular:${event.week}:${npc.character.id}`);
  const face = draw(), socialClass = draw(), name = draw();
  const rules = NPC_NTR.regulars.familiarFace;
  const post = event.venue === 'post' ? session.city.tiles.find(tile => tile.id === npc.postTileId)?.building?.typeId : undefined;
  const bonus = post !== undefined && Object.hasOwn(NPC_NTR.regulars.postClassWeights, post) ? rules.postBonusPercent : 0;
  // Read Strangers Live before this event's gain or rerouting to a new regular.
  const live = npc.ntr.lanes.find(lane => lane.id === 'strangers')!.live;
  const percent = Math.min(rules.capPercent, rules.basePercent + live / rules.liveDivisor + bonus);
  if (face >= percent / 100) return event.laneId;
  const regular = chooseNtrRegular(session, npc, event.venue, socialClass, name);
  if (!regular) return event.laneId;
  npc.ntr.regulars = [...npc.ntr.regulars, regular];
  npc.ntr.lanes = [...npc.ntr.lanes, { id: regular.id, live: 0, core: 0 }].sort((a, b) => laneOrder.indexOf(a.id) - laneOrder.indexOf(b.id));
  return regular.id;
}
function experience(npc: WorldNpc, event: NtrPlanned, amount: number): void {
  const entry = { ...npc.life.sexExp[event.part] }, tiers = ['novice', 'professional', 'expert'] as const;
  entry.exp += amount;
  while (entry.level !== 'expert' && entry.exp >= P7A_TRIAL.sexExpCaps[entry.level]) {
    entry.exp -= P7A_TRIAL.sexExpCaps[entry.level]; entry.level = tiers[tiers.indexOf(entry.level) + 1];
  }
  entry.exp = Math.min(entry.exp, P7A_TRIAL.sexExpCaps[entry.level]);
  npc.life.sexExp = { ...npc.life.sexExp, [event.part]: entry };
}
function stopped(npc: WorldNpc, event: NtrPlanned, seed: number): boolean {
  if (npc.ntr.choice !== 'intervene') return false;
  const tiers: NtrTier[] = ['pure', 'curious', 'willing', 'corrupted'], rules = NPC_NTR.intervene;
  const percent = Math.min(rules.clamp[1], Math.max(rules.clamp[0], rules.basePercent - rules.perTierPercent * tiers.indexOf(npcLevel(npc.ntr).tier) +
    npc.character.relationshipToPlayer.trust / rules.trustDivisor));
  if (npcLifeRandom(seed, `ntr-intervene:${event.week}:${npc.character.id}`)() >= percent / 100) return false;
  const lane = npc.ntr.lanes.find(row => row.id === event.laneId)!;
  lane.live = Math.max(lane.core, clamp(lane.live + rules.successLive));
  return true;
}
function outcome(session: Session, npc: WorldNpc, event: NtrPlanned, seed: number, cityGain: number): { laneId: LaneId; cityGain: number } {
  const tier = npcLevel(npc.ntr).tier;
  const laneId = regularLane(session, npc, event, seed), lane = npc.ntr.lanes.find(row => row.id === laneId)!;
  const approved = !npc.ntr.letGo && npc.ntr.boundaries[event.laneId]?.[event.kind] === true;
  if (approved) npc.ntr.sharing = { ...npc.ntr.sharing };
  const meter = approved ? npc.ntr.sharing : lane;
  npc.body = { ...npc.body };
  const how = approved ? 'shared' : 'cheating';
  if (event.kind === 'harassment') {
    const rules = NPC_NTR.outcomes.harassment;
    gain(meter, rules.live + (neglected(npc) ? rules.neglectLive : 0));
    if (tier === 'pure') npc.life.stress = clamp(npc.life.stress + rules.pureStress);
    npc.life.arousal = clamp(npc.life.arousal + rules.arousal);
    addBody(npc.body, event.part, NPC_NTR.body.harassmentParts[event.part], laneId, how);
  } else {
    const rules = NPC_NTR.outcomes.encounter, draw = npcLifeRandom(seed, `ntr-extra:${event.week}:${npc.character.id}`);
    const xp = draw(), extraDraw = draw(), [min, max] = rules.sexExp;
    gain(meter, rules.live); npc.life.arousal = 0; npc.character.needs.intimacy = 100;
    experience(npc, event, min + Math.floor(xp * (max - min + 1)));
    const key = 'sex.' + event.part + '.outsider', counters = npc.life.history.counters;
    npc.life.history.counters = { ...counters, [key]: trialSafe((counters[key] ?? 0) + 1) };
    addBody(npc.body, event.part, NPC_NTR.body.intimacyAct[event.part], laneId, how);
    const extra = NPC_NTR.body.extras[event.part];
    if (extra && extraDraw < extra[1] / 100) addBody(npc.body, event.part, extra[0], laneId, how);
    if (npc.life.mind < NPC_NTR.style.publicMin) npc.character.emotions.shame = clamp(npc.character.emotions.shame + rules.lightShame);
    else {
      const amount = Math.min(rules.darkCorruption, rules.cityCorruptionCapPerWeek - cityGain);
      session.city.society!.corruption = clamp(session.city.society!.corruption + amount); cityGain += amount;
    }
  }
  return { laneId, cityGain };
}

// Like the other interaction steps, this mutates the caller's detached closing
// session. The dispatcher and standalone callers own each NPC before any write.
export function runNtrStep(session: Session, input: { week: number; seed: number }): InteractionReport['ntr'] {
  const lines: NonNullable<InteractionReport['ntr']> = [], eventWeek = input.week - 1;
  const ordered = [...session.npcs].sort((a, b) => a.character.id < b.character.id ? -1 : a.character.id > b.character.id ? 1 : 0);
  let cityGain = 0;
  for (const npc of ordered) {
    const ntr = npc.ntr, eligible = onRoute(session, npc);
    let eventLane: LaneId | undefined;
    if (!eligible || ntr.planned !== null && !isNtrEventPart(ntr.planned.kind, ntr.planned.part)) { ntr.planned = null; ntr.choice = null; }
    else if (ntr.planned?.week === eventWeek) {
      const event = ntr.planned;
      if (stopped(npc, event, input.seed)) eventLane = event.laneId;
      else { const resolved = outcome(session, npc, event, input.seed, cityGain); eventLane = resolved.laneId; cityGain = resolved.cityGain; }
      ntr.planned = null; ntr.choice = null;
    }
    for (const lane of ntr.lanes) if (lane.id !== eventLane) lane.live = Math.max(lane.core, lane.live - NPC_NTR.settlePerWeek);
  }
  // Every outcome (including city Corruption) is final before any next-week roll.
  for (const npc of ordered) {
    const ntr = npc.ntr;
    if (!onRoute(session, npc) || ntr.planned !== null) continue;
    const draw = npcLifeRandom(input.seed, `ntr-plan:${input.week}:${npc.character.id}`);
    ntr.planned = planNtrEvent(session, npc, input.week, [draw(), draw(), draw(), draw(), draw()]);
    if (ntr.planned) {
      ntr.planned.absent = ntrPostAbsent(session, npc, input.week, input.seed);
      lines.push({ npcId: npc.character.id, line: 'warning', text: NPC_NTR.text.warning[ntr.planned.kind]
        .replaceAll('{name}', npc.character.name).replaceAll('{venue}', venueName(session, npc, ntr.planned.venue)) });
    }
  }
  return lines.length ? lines : undefined;
}
