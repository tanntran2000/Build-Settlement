import { secretFor } from '../bonds/secrets.js';
import { emptyNtr, bodyFromCounters } from '../ntr/body.js';
import { conditionFromBody } from '../condition/rules.js';
import generatorJson from '../data/npc-generator.json' with { type: 'json' };
import { deepFreeze, shipped } from '../data/freeze.js';
import type { validateNpcGenerator } from '../data/validate.js';
import { createNamedCharacter } from '../domain/character.js';
import { createNpcInteraction } from '../interaction/rules.js';
import { SOCIAL_RESOURCE_SCALE } from '../social/profile.js';
import type { CharacterProfile } from '../character/types.js';
import { drawTsundere } from '../lipstick/catalog.js';
import { WORLD_TRAITS } from './npc-content.js';
import { createNpcLifeFromDraws, NPC_HOBBIES, NPC_ORIGINS, npcLifeRandom, P7A_TRIAL, type SexPart } from './npc-life.js';
import type { NpcHousehold } from './npc-household.js';
import type { WorldNpc } from './npc.js';
import { NPC_WANDER } from '../wander/catalog.js';
import { NPC_INTERACTION } from '../interaction/catalog.js';

export type AcquisitionSource = 'guild' | 'auction-house' | 'slave-market';
export type NpcSource = AcquisitionSource | 'city';
export const NPC_GENERATOR_CATALOG = deepFreeze(shipped<ReturnType<typeof validateNpcGenerator>>(generatorJson));
export const P7B_TRIAL = NPC_GENERATOR_CATALOG.P7B_TRIAL;

export function cityKey(id: string): {week: number; slot: number} | undefined {
  const match = /^npc_w([1-9][0-9]*)_city_(0|[1-9][0-9]*)$/.exec(id);
  if (match && Number.isSafeInteger(+match[1]) && +match[2] < NPC_INTERACTION.actionPointsMax) return {week: +match[1], slot: +match[2]};
}
export function cityNpcName(seed: number, week: number, slot: number, nameSalt: number): string {
  const id = `npc_w${week}_city_${slot}`, random = npcLifeRandom(seed, id), catalog = NPC_GENERATOR_CATALOG;
  const origin = drawOne(random, Object.keys(NPC_ORIGINS)), culture = catalog.cultures[catalog.originCulture[origin]];
  const given = drawOne(random, culture.given), families = [...NPC_WANDER.families], index = nameSalt % families.length;
  let family = '';
  for (let salt = 0; salt <= index; salt++) family = families.splice(Math.floor(npcLifeRandom(seed, `${id}:family:${salt}`)() * families.length), 1)[0];
  return given + ' ' + family + (nameSalt < NPC_WANDER.families.length ? '' : '-' + nameSalt.toString(36));
}

type Random = () => number;
const drawOne = <T>(random: Random, values: readonly T[]): T => values[Math.floor(random() * values.length)];
const drawRange = (random: Random, [minimum, maximum]: readonly [number, number]): number =>
  minimum + Math.floor(random() * (maximum - minimum + 1));

function drawEpithet(seed: number, id: string, epithets: readonly string[], first: string, nameSalt: number): string {
  const unused = epithets.filter(epithet => epithet !== first);
  let epithet = first;
  for (let attempt = 1; attempt <= nameSalt; attempt += 1) {
    const index = Math.floor(npcLifeRandom(seed, id + ':name:' + attempt)() * unused.length);
    epithet = unused.splice(index, 1)[0];
  }
  return epithet;
}

// Resolve market display names without generating a full NPC or consuming her stat stream.
export function marketNpcName(seed: number, week: number, source: AcquisitionSource, slot: number | 'lot', nameSalt: number):
  { name: string; generatorSalt: number } {
  const id = `npc_w${week}_${source}_${slot}`;
  const random = npcLifeRandom(seed, id);
  const catalog = NPC_GENERATOR_CATALOG;
  const origin = drawOne(random, Object.keys(NPC_ORIGINS));
  const culture = catalog.cultures[catalog.originCulture[origin]];
  const given = drawOne(random, culture.given), first = drawOne(random, culture.epithets);
  const generatorSalt = nameSalt % culture.epithets.length;
  const epithet = drawEpithet(seed, id, culture.epithets, first, generatorSalt);
  const suffix = nameSalt === generatorSalt ? '' : '-' + nameSalt.toString(36);
  return { name: given + ' ' + epithet + suffix, generatorSalt };
}

function drawDistinct<T>(random: Random, values: readonly T[], count: number): T[] {
  const remaining = [...values];
  return Array.from({ length: count }, () => remaining.splice(Math.floor(random() * remaining.length), 1)[0]);
}

function drawSize(random: Random, sizes: Readonly<Record<string, { share: number; overWaistCm: readonly [number, number] }>>): number {
  const rows = Object.values(sizes);
  let roll = random() * 100;
  const row = rows.find(({ share }) => (roll -= share) < 0) ?? rows[rows.length - 1];
  return drawRange(random, row.overWaistCm);
}

// Height, body mass and waist keep the three main-stream draws they had; bust and hips use their own stream.
function drawAppearance(random: Random, seed: number, id: string): CharacterProfile['appearance'] {
  const { appearance: a, figure } = NPC_GENERATOR_CATALOG;
  const look = {
    presentation: drawOne(random, a.presentation),
    skinTone: drawOne(random, a.skinTone),
    eyeColor: drawOne(random, a.eyeColor),
    hair: { color: drawOne(random, a.hair.color), length: drawOne(random, a.hair.length),
      texture: drawOne(random, a.hair.texture), style: drawOne(random, a.hair.style) },
    face: { shape: drawOne(random, a.face.shape), features: [...drawOne(random, a.face.features)] },
    build: drawOne(random, a.build),
  };
  const build = figure.builds[look.build], heightCm = drawRange(random, figure.heightCm);
  const weightKg = Math.round(drawRange(random, build.bmi10) * heightCm ** 2 / 100_000);
  const outfit = drawOne(random, a.outfit), waistCm = drawRange(random, build.waistCm);
  const sizes = npcLifeRandom(seed, id + ':figure');
  const chestCm = waistCm + drawSize(sizes, figure.bust), hipsCm = waistCm + drawSize(sizes, figure.hips);
  return { ...look, heightCm, weightKg, outfit, measurements: { chestCm, waistCm, hipsCm, disclosure: 'unknown' } };
}

function rollPast(life: WorldNpc['life'], random: Random, range: readonly [number, number]): void {
  const counters = life.history.counters;
  let partners = 0;
  for (const part of Object.keys(life.sexExp) as SexPart[]) {
    const count = drawRange(random, range);
    counters[`sex.${part}.outsider`] = count;
    partners += count;
    const level = count >= P7B_TRIAL.expertAtCount ? 'expert' : count >= P7B_TRIAL.professionalAtCount ? 'professional' : 'novice';
    life.sexExp[part] = { level, exp: Math.min(count, P7A_TRIAL.sexExpCaps[level]) };
  }
  counters['partners.outsider'] = partners;
  for (const key of ['brothel.customers', 'act.threesome', 'act.withNpc']) counters[key] = drawRange(random, range);
}

export function generateNpc(seed: number, week: number, source: NpcSource, slot: number | 'lot', nameSalt = 0):
  { npc: WorldNpc; profile: CharacterProfile } {
  if (!Number.isSafeInteger(seed) || seed < 0 || seed > 4294967295 ||
      !Number.isSafeInteger(week) || week <= 0 || !Number.isSafeInteger(nameSalt) || nameSalt < 0 ||
      (source !== 'guild' && source !== 'auction-house' && source !== 'slave-market' && source !== 'city') ||
      (slot === 'lot' ? source === 'guild' || source === 'city' : !Number.isSafeInteger(slot) || slot < 0 || slot >=
        (source === 'city' ? NPC_INTERACTION.actionPointsMax : P7B_TRIAL.stockSize)))
    throw new RangeError('Invalid NPC generator key.');
  const id = `npc_w${week}_${source}_${slot}`;
  const random = npcLifeRandom(seed, id);
  const catalog = NPC_GENERATOR_CATALOG;
  const sourceId: keyof typeof catalog.sources = slot === 'lot' && source !== 'guild' && source !== 'city' ? `${source}-lot` : source;
  const row = catalog.sources[sourceId];
  const origin = drawOne(random, Object.keys(NPC_ORIGINS));
  const culture = catalog.cultures[catalog.originCulture[origin]];
  const given = drawOne(random, culture.given), first = drawOne(random, culture.epithets);
  if (source !== 'city' && nameSalt >= culture.epithets.length) throw new RangeError('No more epithets are available for this NPC key.');
  const name = source === 'city' ? cityNpcName(seed, week, slot as number, nameSalt)
    : given + ' ' + drawEpithet(seed, id, culture.epithets, first, nameSalt);
  const age = source === 'city' ? drawRange(random, row.age!)
    : drawRange(random, random() < P7B_TRIAL.ageWeightYoung ? P7B_TRIAL.youngAge : P7B_TRIAL.olderAge);
  const skills = {
    management: drawRange(random, row.skills), technical: drawRange(random, row.skills), medical: drawRange(random, row.skills),
    combat: drawRange(random, row.skills), negotiation: drawRange(random, row.skills),
  };
  const traits = drawDistinct(random, WORLD_TRAITS.map(trait => trait.id), drawRange(random, P7B_TRIAL.traitCount));
  const background = catalog.originProfile[origin];
  const allowedClasses = row.socialClass.filter(id => source !== 'guild' || id === background.guildClass);
  const socialClass = drawOne(random, allowedClasses);
  const mind = drawRange(random, row.mind);
  const lustBase = drawRange(random, P7A_TRIAL.lustBase);
  const beauty = drawRange(random, row.beauty);
  const [firstHobby, secondHobby] = drawDistinct(random, Object.keys(NPC_HOBBIES), 2);
  const life = createNpcLifeFromDraws({ mind, lustBase, beauty, birthWeek: week - age * P7A_TRIAL.weeksPerYear,
    origin, hobbies: [firstHobby, secondHobby] });
  const obedience = drawRange(random, row.obedience);
  const affection = drawRange(random, row.affection);
  const preference = { id: drawOne(random, catalog.preferences), strength: drawRange(random, P7B_TRIAL.statRange) };
  const flaw = { id: drawOne(random, catalog.flaws), strength: drawRange(random, P7B_TRIAL.statRange) };
  const appearance = drawAppearance(random, seed, id);
  rollPast(life, random, row.past);
  const [minimumWage, maximumWage] = P7B_TRIAL.wageMilli;
  const contract = row.status === 'servant' ? {
    weeksLeft: P7B_TRIAL.contractWeeks,
    wageMilli: drawRange(random, [minimumWage / SOCIAL_RESOURCE_SCALE, maximumWage / SOCIAL_RESOURCE_SCALE]) * SOCIAL_RESOURCE_SCALE,
    unpaidWeeks: 0, stressHits: 0,
  } : null;
  const character = createNamedCharacter({ id, name, gender: 'female', age, occupation: background.occupation, socialClass,
    legalStatus: row.status === 'slave' ? 'enslaved' : 'contract_bound', skills });
  character.relationshipToPlayer.affection = affection;
  const household: NpcHousehold = {
    home: 'estate-2', status: row.status, obedience, contract, will: { preference, flaw }, notice: null, lifelongAskWeek: null, source, boughtWeek: week,
    room: null, role: null, training: null,
  };
  const profile: CharacterProfile = {
    id,
    identity: { birthName: null, label: null, pronouns: 'she', birthplaceId: background.birthplaceId,
      origin: { regionId: background.regionId, upbringing: background.upbringing }, currentLocationId: 'haven', biography: null },
    traits: { attractiveness: life.beauty, learningAptitude: drawRange(random, P7B_TRIAL.profileAxisRange), warmth: drawRange(random, P7B_TRIAL.profileAxisRange) },
    appearance,
  };
  const secretId = secretFor(seed, id);
  const body = bodyFromCounters(life.history.counters);
  return { npc: { character, traits, postTileId: null, life, household, interaction: createNpcInteraction(drawTsundere(seed, id)),
    intent: null, arc: { stage: 0, stageWeek: week, road: null },
    secret: secretId === null ? null : { id: secretId, sinceWeek: week, revealed: false, answer: null },
    ntr: emptyNtr(), body, condition: conditionFromBody(body, life.lust), postLead: false, raiders: null }, profile };
}
