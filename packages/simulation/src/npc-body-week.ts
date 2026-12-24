import {
  addMark, applyWearWeek, harassmentPercent, hornyBand, NPC_BONDS, NPC_CONDITION, npcLevel, npcLifeRandom, npcOutfit, outfitWeek,
  type BodyRegion, type CharacterLifeSessionState, type InteractionReport, type NpcOutfit, type SexPart, type WorldNpc,
} from '@haven/core';
import { runStray, type NtrWeekTally } from './npc-ntr-week.js';
import { trialSafe } from './tile-trial-week.js';

const PARTS: readonly SexPart[] = ['hand', 'mouth', 'breast', 'vagina', 'ass'];
const HARASSED: readonly SexPart[] = ['mouth', 'breast', 'vagina', 'ass'];
const pick = <T>(rows: readonly T[], draw: number): T => rows[Math.floor(draw * rows.length)];
const markRegion = (part: SexPart): BodyRegion => part === 'vagina' ? 'leg' : part;
const joinNames = (names: readonly string[]) => names.length < 2 ? names.join('') : names.slice(0, -1).join(', ') + ' and ' + names.at(-1);

function markNpc(npc: WorldNpc, region: BodyRegion, week: number, kindDraw: number, weeksDraw: number): void {
  const { kinds, weeks: [min, max] } = NPC_CONDITION.marks;
  npc.condition = { ...npc.condition };
  addMark(npc.condition, { region, kind: pick(kinds, kindDraw), untilWeek: week + min + Math.floor(weeksDraw * (max - min + 1)) - 1 });
}
export function markForcedAction(npc: WorldNpc, week: number, seq: number, seed: number): void {
  const draw = npcLifeRandom(seed, `mark-forced:${week}:${seq}`);
  markNpc(npc, pick(NPC_CONDITION.marks.regions, draw()), week, draw(), draw());
}

function exposedState(outfit: NpcOutfit): string | null {
  if (outfit.naked) return 'naked';
  return outfit.braless ? outfit.pantieless ? 'without a bra or panties' : 'without a bra' : outfit.pantieless ? 'without panties' : null;
}
// What she wears when the week closes counts for the whole week.
function settleOutfit(session: CharacterLifeSessionState, npc: WorldNpc): string | null {
  const outfit = npcOutfit(session, npc), effect = outfitWeek(npc, outfit), relationship = npc.character.relationshipToPlayer;
  const add = (value: number, delta: number) => delta ? Math.min(100, Math.max(0, Math.trunc(value + delta))) : value;
  npc.life.stress = add(npc.life.stress, effect.stress);
  npc.life.arousal = add(npc.life.arousal, effect.arousal);
  npc.household.obedience = add(npc.household.obedience, effect.obedience);
  relationship.trust = add(relationship.trust, effect.trust);
  relationship.affection = add(relationship.affection, effect.affection);
  return exposedState(outfit);
}
export interface BodyWeekInput { week: number; seed: number; worked?: ReadonlySet<string>; attended?: ReadonlySet<string> }
// Settled for every NPC before any harassment, on the values the NTR step left.
function runHornyRule(session: CharacterLifeSessionState, npc: WorldNpc, week: number, input: BodyWeekInput, tally: NtrWeekTally): void {
  const { id } = npc.character, rules = NPC_CONDITION.horny, band = hornyBand(npc);
  if (npc.ntr.strayed && input.attended?.has(id) && npcLevel(npc.ntr).tier === 'pure') npc.ntr.strayed = false;
  if (band === null || npc.ntr.letGo || npc.household.home === 'estate-1') return;
  if (band === 'loyal') {
    const { counters } = npc.life.history;
    npc.life.arousal = Math.floor(npc.life.arousal / rules.reliefDivisor);
    npc.life.history.counters = { ...counters, 'self-relief': trialSafe((counters['self-relief'] ?? 0) + 1) };
  } else if (npc.interaction.weeksNeglected >= rules.neglectWeeks && !tally.encounters.has(id)) {
    const percent = Math.min(rules.strayCapPercent, rules.strayPercent + rules.perWeekPercent * (npc.interaction.weeksNeglected - rules.neglectWeeks));
    runStray(session, npc, week, percent, input.seed, tally);
  }
}
// input.week is the week that opens; every roll here belongs to the closed week.
export function runBodyStep(session: CharacterLifeSessionState, input: BodyWeekInput,
  tally: NtrWeekTally): NonNullable<InteractionReport['body']> {
  const week = input.week - 1, chance = NPC_CONDITION.marks.harassmentPercent / 100;
  const ordered = [...session.npcs].sort((a, b) => a.character.id < b.character.id ? -1 : a.character.id > b.character.id ? 1 : 0);
  const bothered: string[] = [], rows: NonNullable<InteractionReport['body']> = [];
  for (const npc of ordered) runHornyRule(session, npc, week, input, tally);
  for (const npc of ordered) {
    const { id, name } = npc.character;
    let harassed = tally.harassed.get(id);
    if (harassed) {
      const draw = npcLifeRandom(input.seed, `mark:${week}:${id}`), marked = draw() < chance, kind = draw(), weeks = draw();
      if (marked) markNpc(npc, markRegion(harassed), week, kind, weeks);
    } else if (input.worked?.has(id) && npc.household.home !== 'estate-1') {
      const draw = npcLifeRandom(input.seed, `harass:${week}:${id}`);
      const happens = draw(), part = draw(), mark = draw(), _region = draw(), kind = draw(), weeks = draw();
      if (happens < harassmentPercent(session, npc) / 100) {
        harassed = pick(HARASSED, part);
        const { stress, darkStress } = NPC_CONDITION.harassment, key = 'harassed-' + harassed, { counters } = npc.life.history;
        npc.life.stress = Math.min(100, npc.life.stress + (npc.life.mind >= NPC_BONDS.arcs.road.darkMin ? darkStress : stress));
        npc.life.history.counters = { ...counters, [key]: trialSafe((counters[key] ?? 0) + 1) };
        if (mark < chance) markNpc(npc, markRegion(harassed), week, kind, weeks);
        bothered.push(name);
      }
    }
    const parts = { ...npc.condition.parts };
    for (const key of PARTS) {
      const before = parts[key], after = parts[key] = applyWearWeek(before, key === harassed ? 1 : 0, harassed === undefined);
      const line = after.permanent && !before.permanent ? 'permanent' : after.worn === NPC_CONDITION.wear.warnAt ? 'warn' : null;
      if (line) rows.push({ npcId: id, line, text: NPC_CONDITION.text[line].replaceAll('{name}', name).replaceAll('{part}', key) });
    }
    const state = settleOutfit(session, npc);
    if (state) rows.push({ npcId: id, line: 'exposed', text: NPC_CONDITION.text.exposed.replaceAll('{name}', name).replaceAll('{state}', state) });
    const { perfume, marks, pheromoneUntil, berserkUntil } = npc.condition, lasting = (until: number | null) => until !== null && until >= input.week ? until : null;
    npc.condition = { ...npc.condition, parts, marks: marks.filter(row => row.untilWeek >= input.week),
      perfume: perfume && perfume.untilWeek >= input.week ? perfume : null,
      loveGain: 0, pheromoneUntil: lasting(pheromoneUntil), berserkUntil: lasting(berserkUntil) };
  }
  return bothered.length ? [{ npcId: null, line: 'harassment', text: NPC_CONDITION.text.harassment.replaceAll('{names}', joinNames(bothered)) }, ...rows] : rows;
}
