import {
  addBody, addRecent, chooseNtrRegular, isNtrEventPart, isPublic, NPC_CONDITION, NPC_NTR, npcLevel, npcLifeRandom, ntrPostAbsent, ntrVenues, onRoute, P7A_TRIAL, planNtrEvent, TRIAL_BUILDINGS,
  type CharacterLifeSessionState, type InteractionReport, type LaneId, type NtrPlanned, type NtrTier, type NtrVenue, type SexPart, type WorldNpc,
  NPC_LIPSTICK, wornLipstick,
} from '@haven/core';
import { trialSafe } from './tile-trial-week.js';

type Session = CharacterLifeSessionState;
// What this End Week's resolved events did, for the body step that follows.
export interface NtrWeekTally { cityGain: number; harassed: Map<string, SexPart>; encounters: Set<string> }
const clamp = (value: number) => Math.min(100, Math.max(0, Math.trunc(value)));
const laneOrder: LaneId[] = ['strangers', 'r1', 'r2', 'r3', 'leader'];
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
export function addPartLoad(npc: WorldNpc, part: SexPart, amount: number): void {
  const { parts } = npc.condition;
  npc.condition = { ...npc.condition, parts: { ...parts, [part]: { ...parts[part], load: trialSafe(parts[part].load + amount) } } };
}
function experience(npc: WorldNpc, event: Pick<NtrPlanned, 'part'>, amount: number): void {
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
// The act itself, shared by a planned Encounter and a silent stray.
function encounter(session: Session, npc: WorldNpc, part: SexPart, laneId: LaneId, meter: { live: number; core: number },
  how: 'shared' | 'cheating', xp: number, both: boolean, tally: NtrWeekTally): void {
  const rules = NPC_NTR.outcomes.encounter, [min, max] = rules.sexExp, wear = NPC_CONDITION.wear, extra = NPC_NTR.body.extras[part];
  gain(meter, rules.live); npc.life.arousal = 0; npc.character.needs.intimacy = 100;
  experience(npc, { part }, min + Math.floor(xp * (max - min + 1)));
  const key = 'sex.' + part + '.outsider', counters = npc.life.history.counters;
  npc.life.history.counters = { ...counters, [key]: trialSafe((counters[key] ?? 0) + 1) };
  addBody(npc.body, part, NPC_NTR.body.intimacyAct[part], laneId, how);
  if (both && extra) addBody(npc.body, part, extra[0], laneId, how);
  addPartLoad(npc, part, wear.actLoad + (both ? wear.extraLoad : 0));
  if (npc.life.mind < NPC_NTR.style.publicMin) npc.character.emotions.shame = clamp(npc.character.emotions.shame + rules.lightShame);
  else {
    const amount = Math.min(rules.darkCorruption, rules.cityCorruptionCapPerWeek - tally.cityGain);
    session.city.society!.corruption = clamp(session.city.society!.corruption + amount); tally.cityGain += amount;
  }
}
// She goes out by herself in the closed week. Nothing is reported; her History keeps it.
export function runStray(session: Session, npc: WorldNpc, week: number, percent: number, seed: number, tally: NtrWeekTally): void {
  const draw = npcLifeRandom(seed, `stray:${week}:${npc.character.id}`), happens = draw(), venueDraw = draw(), partDraw = draw(), xp = draw();
  if (happens >= percent / 100) return;
  const venues = ntrVenues(session), venue = venues[Math.floor(venueDraw * venues.length)];
  const parts = Object.keys(NPC_NTR.body.intimacyAct) as SexPart[], part = parts[Math.floor(partDraw * parts.length)];
  npc.body = { ...npc.body };
  encounter(session, npc, part, 'strangers', npc.ntr.lanes.find(row => row.id === 'strangers')!, 'cheating', xp, false, tally);
  npc.ntr.strayed = true;
  const { counters } = npc.life.history;
  npc.life.history.counters = { ...counters, strayed: trialSafe((counters.strayed ?? 0) + 1) };
  addRecent(npc.life, week, NPC_CONDITION.text.stray.replaceAll('{venue}', venueName(session, npc, venue)));
}
function outcome(session: Session, npc: WorldNpc, event: NtrPlanned, seed: number, tally: NtrWeekTally): { laneId: LaneId; approved: boolean } {
  const tier = npcLevel(npc.ntr).tier;
  const laneId = regularLane(session, npc, event, seed), lane = npc.ntr.lanes.find(row => row.id === laneId)!;
  const approved = !npc.ntr.letGo && npc.ntr.boundaries[event.laneId]?.[event.kind] === true;
  if (approved) npc.ntr.sharing = { ...npc.ntr.sharing };
  const meter = approved ? npc.ntr.sharing : lane;
  npc.body = { ...npc.body };
  const how = approved ? 'shared' : 'cheating';
  if (event.kind === 'harassment') {
    const rules = NPC_NTR.outcomes.harassment;
    gain(meter, rules.live + (neglected(npc) ? rules.neglectLive : 0) + (wornLipstick(session, npc, event.week) === 'lychee' ? NPC_LIPSTICK.colours.lychee.live : 0));
    if (tier === 'pure') npc.life.stress = clamp(npc.life.stress + rules.pureStress);
    npc.life.arousal = clamp(npc.life.arousal + rules.arousal);
    addBody(npc.body, event.part, NPC_NTR.body.harassmentParts[event.part], laneId, how);
    tally.harassed.set(npc.character.id, event.part);
  } else {
    const draw = npcLifeRandom(seed, `ntr-extra:${event.week}:${npc.character.id}`), xp = draw(), extraDraw = draw();
    const extra = NPC_NTR.body.extras[event.part];
    encounter(session, npc, event.part, laneId, meter, how, xp, extra !== undefined && extraDraw < extra[1] / 100, tally);
    if (wornLipstick(session, npc, event.week) === 'lychee') meter.live = clamp(meter.live + NPC_LIPSTICK.colours.lychee.live);
    tally.encounters.add(npc.character.id);
  }
  return { laneId, approved };
}

type Lines = NonNullable<InteractionReport['ntr']>;
const tiers: NtrTier[] = ['pure', 'curious', 'willing', 'corrupted'];
function reportEvent(session: Session, npc: WorldNpc, event: NtrPlanned, laneId: LaneId,
  approved: boolean, seed: number, hasFriend: boolean, lines: Lines): void {
  const ntr = npc.ntr, publicEvent = isPublic(npc), peek = ntr.choice === 'peek';
  const row = (line: Lines[number]['line'], text: string) => lines.push({ npcId: npc.character.id, line, text });
  const fill = (text: string, identified: boolean) => text.replaceAll('{name}', npc.character.name)
    .replaceAll('{venue}', venueName(session, npc, event.venue)).replaceAll('{spot}', NPC_NTR.peek.spots[event.venue])
    .replaceAll('{man}', identified ? ntr.regulars.find(man => man.id === laneId)?.name ?? NPC_NTR.text.stranger : NPC_NTR.text.unidentifiedMan);
  let discovered = approved || ntr.letGo || publicEvent, identified = discovered, covered = false, caught = false;
  ntr.lastView = null;
  if (peek) {
    if (!approved && !ntr.letGo && !publicEvent) {
      const percent = NPC_NTR.style.coverPercent + (npc.life.mind < NPC_NTR.style.publicMin ? ntr.caught * NPC_NTR.peek.coverPerCatchPercent : 0);
      covered = npcLifeRandom(seed, "ntr-cover:" + event.week + ":" + npc.character.id)() < percent / 100;
      caught = npcLifeRandom(seed, "ntr-caught:" + event.week + ":" + npc.character.id)() < NPC_NTR.peek.caughtPercent / 100;
      if (caught) ntr.caught = Math.min(NPC_NTR.peek.caughtMax, ntr.caught + 1);
    }
    if (!covered) {
      const draw = npcLifeRandom(seed, "ntr-view:" + event.week + ":" + npc.character.id), clearDraw = draw(), partDraw = draw();
      const clear = Object.keys(NPC_NTR.peek.views).filter(id => NPC_NTR.peek.views[id].clear);
      ntr.lastView = publicEvent || clearDraw < NPC_NTR.peek.clearPercent / 100
        ? clear[Math.floor(partDraw * clear.length)] : NPC_NTR.peek.spotCover[event.venue];
      const view = NPC_NTR.peek.views[ntr.lastView];
      discovered = true; identified = view.identifies;
      session.player.needs.arousal = clamp(session.player.needs.arousal + view.playerArousal);
      if (publicEvent) {
        npc.character.emotions.joy = clamp(npc.character.emotions.joy + NPC_NTR.style.showOff.joy);
        npc.life.stress = clamp(npc.life.stress + NPC_NTR.style.showOff.stress);
      }
    }
  }
  if (!discovered && !approved && !ntr.letGo && hasFriend &&
      npcLifeRandom(seed, "ntr-gossip:" + event.week + ":" + npc.character.id)() < NPC_NTR.gossip.percent / 100) {
    discovered = true; identified = true;
  }
  if (ntr.lastView !== null) {
    row('peeked', fill(NPC_NTR.text.peeked, identified));
    row('event', fill(NPC_NTR.text.view[ntr.lastView], identified));
  } else if (discovered) row('event', fill(NPC_NTR.text.event[event.kind], true));
  else {
    const draw = npcLifeRandom(seed, "ntr-excuse:" + event.week + ":" + npc.character.id)();
    row('excuse', fill(NPC_NTR.text.excuse[Math.floor(draw * NPC_NTR.text.excuse.length)], false));
  }
  if (caught) row('caught', fill(NPC_NTR.text.caught, identified));
  if (!discovered && event.kind === 'encounter' && !approved && !ntr.letGo)
    ntr.doorstep = { week: event.week, laneId, colour: wornLipstick(session, npc, event.week) };
  if (!discovered || approved || ntr.letGo) return;
  if (identified && !ntr.discovered.includes(laneId)) ntr.discovered = [...ntr.discovered, laneId];
  if (ntr.confrontations.some(card => card.week === event.week && !card.id.startsWith('scene-'))) return;
  const used = new Set(ntr.confrontations.map(card => card.id));
  let id = 'ntr-' + event.week;
  for (let n = 2; used.has(id); n++) id = 'ntr-' + event.week + '-' + n;
  openConfrontation(npc, laneId, event.kind, event.week, id);
  row('confrontation', fill(NPC_NTR.text.confrontation, identified));
}
export function openConfrontation(npc: WorldNpc, laneId: LaneId, kind: NtrPlanned['kind'], week: number, id: string): void {
  const ntr = npc.ntr;
  if (ntr.confrontations.some(card => card.id === id)) return;
  const cards = [...ntr.confrontations, { id, laneId, kind, week }];
  if (cards.length > NPC_NTR.confrontationsMax) {
    const oldest = cards.reduce((index, card, i) => card.week < cards[index].week ? i : index, 0);
    cards.splice(oldest, 1);
  }
  ntr.confrontations = cards;
}
function tierBehaviour(npc: WorldNpc): void {
  const tier = npcLevel(npc.ntr).tier;
  if (tier === 'pure' || npc.ntr.letGo) return;
  const rules = NPC_NTR.tierBehaviour[tier], bond = npc.character.relationshipToPlayer;
  // A strayed NPC can be below the gate already; the weekly loss never lifts her to it.
  const floor = Math.min(bond.affection, Math.max(0, Math.ceil(2 * NPC_NTR.gate.bondMin - bond.attraction)));
  bond.affection = Math.max(floor, clamp(bond.affection + rules.affectionPerWeek));
  bond.respect = clamp(bond.respect + rules.respectPerWeek);
}

// Like the other interaction steps, this mutates the caller's detached closing
// session. The dispatcher and standalone callers own each NPC before any write.
export function runNtrStep(session: Session, input: { week: number; seed: number },
  tally: NtrWeekTally = { cityGain: 0, harassed: new Map(), encounters: new Set() }): InteractionReport['ntr'] {
  const lines: NonNullable<InteractionReport['ntr']> = [], eventWeek = input.week - 1;
  const ordered = [...session.npcs].sort((a, b) => a.character.id < b.character.id ? -1 : a.character.id > b.character.id ? 1 : 0);
  const residents = new Set(session.npcs.map(npc => npc.character.id)), friends = new Set<string>();
  for (const bond of session.bonds) if (bond.closeness >= NPC_NTR.gossip.closenessMin && residents.has(bond.a) && residents.has(bond.b)) {
    friends.add(bond.a); friends.add(bond.b);
  }
  // Read before the weekly tier loss, which can take her from 81 to 80 in this very step.
  const loyal = new Set(ordered.filter(npc => npc.character.relationshipToPlayer.affection > NPC_CONDITION.horny.loyalAbove).map(npc => npc.character.id));
  for (const npc of ordered) {
    const ntr = npc.ntr, eligible = onRoute(session, npc);
    ntr.doorstep = null;
    let eventLane: LaneId | undefined;
    if (!eligible || ntr.planned !== null && !isNtrEventPart(ntr.planned.kind, ntr.planned.part)) { ntr.planned = null; ntr.choice = null; }
    else if (ntr.planned?.week === eventWeek) {
      const event = ntr.planned;
      if (stopped(npc, event, input.seed)) eventLane = event.laneId;
      else {
        const resolved = outcome(session, npc, event, input.seed, tally); eventLane = resolved.laneId;
        reportEvent(session, npc, event, eventLane, resolved.approved, input.seed, friends.has(npc.character.id), lines);
      }
      ntr.planned = null; ntr.choice = null;
    }
    if (eligible) tierBehaviour(npc);
    for (const lane of ntr.lanes) if (lane.id !== eventLane) lane.live = Math.max(lane.core, lane.live - NPC_NTR.settlePerWeek);
    if (eligible) {
      const tier = npcLevel(ntr).tier;
      if (tier !== 'pure' && tiers.indexOf(tier) > tiers.indexOf(ntr.lastTier))
        lines.push({ npcId: npc.character.id, line: 'tierUp', text: NPC_NTR.text.tierUp[tier].replaceAll('{name}', npc.character.name) });
      ntr.lastTier = tier;
    }
  }
  // Every outcome (including city Corruption) is final before any next-week roll.
  for (const npc of ordered) {
    const ntr = npc.ntr;
    if (!onRoute(session, npc) || ntr.planned !== null || session.camp.call?.npcId === npc.character.id) continue;
    const draw = npcLifeRandom(input.seed, `ntr-plan:${input.week}:${npc.character.id}`);
    ntr.planned = planNtrEvent(session, npc, input.week, [draw(), draw(), draw(), draw(), draw()], loyal.has(npc.character.id));
    if (ntr.planned) {
      ntr.planned.absent = ntrPostAbsent(session, npc, input.week, input.seed);
      lines.push({ npcId: npc.character.id, line: 'warning', text: NPC_NTR.text.warning[ntr.planned.kind]
        .replaceAll('{name}', npc.character.name).replaceAll('{venue}', venueName(session, npc, ntr.planned.venue)) });
    }
  }
  return lines.length ? lines : undefined;
}
