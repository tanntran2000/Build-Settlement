import {
  addMark, applyWearWeek, boredomWeek, GEAR_PARTS, gearWeek, gearWeeks, harassmentPercent, hornyBand, ITEM_CATALOG, NPC_BONDS, NPC_CONDITION, npcLevel, npcLifeRandom, npcOutfit, outfitWeek,
  takeOffItems, takeOffPercent, wornGear, type BodyRegion, type CharacterLifeSessionState, type GearSlot, type InteractionReport, type NpcCondition, type NpcOutfit, type SexPart, type Slot, type WorldNpc, type WornGear,
  NPC_LIPSTICK, wornLipstick,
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
function settleOutfit(session: CharacterLifeSessionState, npc: WorldNpc, worn: readonly WornGear[]): { state: string | null; bored: boolean } {
  const outfit = npcOutfit(session, npc), effect = outfitWeek(npc, outfit), relationship = npc.character.relationshipToPlayer;
  const gear = gearWeek(session, npc, worn), boredom = boredomWeek(session, npc, worn);
  const add = (value: number, delta: number) => delta ? Math.min(100, Math.max(0, Math.trunc(value + delta))) : value;
  npc.life.stress = add(npc.life.stress, effect.stress + gear.stress + boredom.stress);
  npc.life.arousal = add(npc.life.arousal, effect.arousal + gear.arousal);
  npc.household.obedience = add(npc.household.obedience, effect.obedience + gear.obedience + boredom.obedience);
  relationship.trust = add(relationship.trust, effect.trust);
  relationship.affection = add(relationship.affection, effect.affection);
  return { state: exposedState(outfit), bored: boredom.casual };
}
// The closed week of each piece that shapes the body. Taking it off and on inside one week changes nothing here.
function closedGear(npc: WorldNpc, worn: readonly WornGear[]): NpcCondition['gear'] {
  const gear: NpcCondition['gear'] = { nipple: null, vagina: null, anus: null, mouth: null };
  for (const { slot, item } of worn) if (Object.hasOwn(gear, slot))
    gear[slot as GearSlot] = { itemId: item.id, weeks: gearWeeks(npc, slot, item.id) };
  return gear;
}
// Lust grows under long wear and falls back to her own base in a week without any stimulation.
function settleLust(npc: WorldNpc, worn: readonly WornGear[], gear: NpcCondition['gear'], week: number, grape = false): void {
  const rules = NPC_CONDITION.lust, { life } = npc;
  const stimulated = npc.interaction.lastActionWeek.intimacy === week || npc.condition.doses.lust === week ||
    npc.condition.bookWeek === week && npc.life.history.recent.some(row => row.week === week && row.kind === `Read the ${ITEM_CATALOG['lust-book'].name}`) ||
    worn.some(row => row.intimate.type !== 'underwear');
  if (Object.values(gear).some(row => row !== null && row.weeks >= NPC_CONDITION.gear.longWeek)) life.lust = Math.min(100, Math.trunc(life.lust + rules.longWear));
  else if (!stimulated && !grape && life.lust > life.lustBase) life.lust = Math.max(life.lustBase, Math.trunc(life.lust - rules.drift));
}
// Her own answer to what she wears: a Light NPC takes off one piece, a bored Dark one all her Casual clothes.
function takeOff(session: CharacterLifeSessionState, npc: WorldNpc, worn: readonly WornGear[], bored: boolean, week: number, seed: number): { line: 'takeOff' | 'bored'; text: string } | null {
  const society = session.city.society!, { id, name } = npc.character, light = npc.life.mind < NPC_BONDS.arcs.road.lightMax;
  const pieces = light ? worn : [], line = pieces.length ? 'takeOff' : bored && npc.condition.basics.rags ? 'bored' : null;
  if (line === null) return null;
  const draw = npcLifeRandom(seed, `${line === 'bored' ? 'bored' : 'takeoff'}:${week}:${id}`);
  if (draw() >= takeOffPercent(npc, line === 'bored' ? 'boredom' : 'takeOff') / 100) return null;
  const piece = line === 'takeOff' ? pick(pieces, draw()) : null, casual: Slot[] = ['top', 'bottom', 'shoes'];
  const items = takeOffItems(society.items, id, piece ? [piece.slot] : casual, week);
  // Without a free place she keeps it on, and nobody hears of it.
  if (!items) return null;
  society.items = items;
  return { line, text: NPC_CONDITION.text[line].replaceAll('{name}', name).replaceAll('{item}', piece ? ITEM_CATALOG[piece.item.defId].name : '') };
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
      if (happens < harassmentPercent(session, npc, week) / 100) {
        harassed = pick(HARASSED, part);
        const { stress, darkStress } = NPC_CONDITION.harassment, key = 'harassed-' + harassed, { counters } = npc.life.history;
        npc.life.stress = Math.min(100, npc.life.stress + (npc.life.mind >= NPC_BONDS.arcs.road.darkMin ? darkStress : stress));
        npc.life.history.counters = { ...counters, [key]: trialSafe((counters[key] ?? 0) + 1) };
        if (mark < chance) markNpc(npc, markRegion(harassed), week, kind, weeks);
        bothered.push(name);
      }
    }
    const parts = { ...npc.condition.parts }, worn = wornGear(session, npc), gear = closedGear(npc, worn);
    const long = new Set((Object.keys(gear) as GearSlot[]).filter(slot => (gear[slot]?.weeks ?? 0) >= NPC_CONDITION.gear.longWeek).map(slot => GEAR_PARTS[slot]));
    for (const key of PARTS) {
      const before = parts[key], after = parts[key] = applyWearWeek(before, key === harassed ? 1 : 0, harassed === undefined, long.has(key));
      const line = after.permanent && !before.permanent ? 'permanent' : after.worn === NPC_CONDITION.wear.warnAt ? 'warn' : null;
      if (line) rows.push({ npcId: id, line, text: NPC_CONDITION.text[line].replaceAll('{name}', name).replaceAll('{part}', key) });
    }
    const { state, bored } = settleOutfit(session, npc, worn);
    if (state) rows.push({ npcId: id, line: 'exposed', text: NPC_CONDITION.text.exposed.replaceAll('{name}', name).replaceAll('{state}', state) });
    const lipstick = wornLipstick(session, npc, week), colours = NPC_LIPSTICK.colours;
    if (lipstick === 'peach') npc.life.stress = Math.max(0, Math.trunc(npc.life.stress + colours.peach.stress));
    if (lipstick === 'grape') {
      npc.life.lust = Math.min(100, Math.trunc(npc.life.lust + colours.grape.lust));
      if (npc.life.mind < NPC_BONDS.arcs.road.lightMax) npc.life.stress = Math.min(100, Math.trunc(npc.life.stress + colours.grape.lightStress));
    }
    if (lipstick === 'blackberry') npc.household.obedience = Math.min(100, Math.trunc(npc.household.obedience + colours.blackberry.obedience));
    settleLust(npc, worn, gear, week, lipstick === 'grape');
    const rise = npc.life.lust - npc.condition.lustOpen, lust = NPC_CONDITION.lust;
    const smells = rise >= lust.riseMin && npcLifeRandom(input.seed, `pheromone:${week}:${id}`)() < Math.min(lust.capPercent, rise * lust.percentPerPoint) / 100;
    const off = takeOff(session, npc, worn, bored, week, input.seed);
    if (off) rows.push({ npcId: id, ...off });
    if (npc.condition.berserkUntil !== null && npc.condition.berserkUntil < input.week) {
      npc.life.stress = Math.min(100, npc.life.stress + NPC_CONDITION.potions['berserker-potion'].stressAfter);
      rows.push({ npcId: id, line: 'potion', text: NPC_CONDITION.text.berserk.replaceAll('{name}', name) });
    }
    if (smells) rows.push({ npcId: id, line: 'pheromone', text: NPC_CONDITION.text.pheromone.replaceAll('{name}', name) });
    const { perfume, marks, pheromoneUntil, berserkUntil } = npc.condition, lasting = (until: number | null) => until !== null && until >= input.week ? until : null;
    npc.condition = { ...npc.condition, parts, marks: marks.filter(row => row.untilWeek >= input.week),
      lipstick: npc.condition.lipstick && npc.condition.lipstick.untilWeek >= input.week ? npc.condition.lipstick : null,
      prints: npc.condition.prints.filter(row => row.untilWeek >= input.week),
      smearWeek: null,
      perfume: perfume && perfume.untilWeek >= input.week ? perfume : null,
      gear, lustOpen: Math.trunc(npc.life.lust), loveGain: 0, pheromoneUntil: smells ? week + lust.pheromoneWeeks : lasting(pheromoneUntil), berserkUntil: lasting(berserkUntil) };
  }
  return bothered.length ? [{ npcId: null, line: 'harassment', text: NPC_CONDITION.text.harassment.replaceAll('{names}', joinNames(bothered)) }, ...rows] : rows;
}
