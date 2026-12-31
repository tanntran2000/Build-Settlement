import { npcBeauty } from '@haven/core';
import { NPC_NTR, NPC_INTERACTION, NPC_HOBBIES, NPC_ORIGINS, P7A_TRIAL, P7B_TRIAL, REQUIRED_SKILLS, TRIAL_BUILDINGS, type SexPart, type WorldNpc } from '@haven/core';

import texts from './npc-descriptions.json';

const partLabels = {
  hand: 'Hand', mouth: 'Mouth', breast: 'Breast', vagina: 'Vagina', ass: 'Ass',
} as const satisfies Record<SexPart, string>;
const parts = Object.keys(partLabels) as SexPart[];
const levelLabels = { novice: 'Novice', professional: 'Professional', expert: 'Expert' } as const;

const eventLabels = {
  'post-assigned': 'Post assigned', 'post-cleared': 'Post cleared',
  exhausted: 'Exhausted', recovered: 'Recovered', birthday: 'Birthday',
} as const;
const groups = [
  { label: 'Posts', kinds: ['post-assigned', 'post-cleared'] },
  { label: 'Wellbeing', kinds: ['exhausted', 'recovered'] },
  { label: 'Milestones', kinds: ['birthday'] },
] as const;

function title(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function eventLabel(kind: string): string {
  return Object.hasOwn(eventLabels, kind)
    ? eventLabels[kind as keyof typeof eventLabels]
    : title(kind.replaceAll('-', ' '));
}

const startingPast = [
  { key: 'partners.outsider', label: 'Outsider partners' },
  { key: 'brothel.customers', label: 'Brothel customers' },
  { key: 'act.threesome', label: 'Threesome' },
  { key: 'act.withNpc', label: 'With another NPC' },
];
const pastKeys = new Set(startingPast.map(row => row.key));
const bodyCounters = new Set(Object.keys(NPC_NTR.body.parts).flatMap(part => [`sex.${part}.outsider`, `sex.${part}.player`, `withPlayer.${part}`]));

function historyView({ counters, recent }: WorldNpc['life']['history']) {
  const counter = (kind: string) => ({
    label: eventLabel(kind),
    count: Object.hasOwn(counters, kind) ? counters[kind] : 0,
  });
  const categories: { label: string; counters: ReturnType<typeof counter>[] }[] =
    groups.map(({ label, kinds }) => ({ label, counters: kinds.map(counter) }));
  const knownPast = startingPast.filter(row => Object.hasOwn(counters, row.key));
  if (knownPast.length) categories.push({
    label: 'Starting past', counters: knownPast.map(({ key, label }) => ({ label, count: counters[key] })),
  });
  const other = Object.keys(counters).filter(kind => !Object.hasOwn(eventLabels, kind) && !pastKeys.has(kind) && !bodyCounters.has(kind)).sort();
  if (other.length) categories.push({ label: 'Other', counters: other.map(counter) });
  return {
    groups: categories,
    recent: recent.slice(-P7A_TRIAL.recentCap).reverse().map(({ week, kind }) => ({ week, label: eventLabel(kind) })),
  };
}

export function buildNpcSheetView({ character, life, household, interaction, condition, raiders }: WorldNpc, week = 0) {
  const lustChange = Math.trunc(life.lust) - condition.lustOpen;
  const { quadrantSplit } = P7B_TRIAL.household;
  const affection = character.relationshipToPlayer.affection;
  const obedient = household.obedience >= quadrantSplit;
  const quadrant = affection >= quadrantSplit
    ? (obedient ? 'Devoted' : 'Willful lover')
    : (obedient ? 'Submissive out of fear' : 'Rebellious');
  const homeType = household.home === 'estate-1' ? 'mansion' : 'retainers-hall';
  const will = ({ id, strength }: { id: string; strength: number }) => ({
    label: title(id.replaceAll('-', ' ')), strength,
  });
  return {
    household: {
      status: { slave: 'Slave', servant: 'Servant', lifelong: 'Lifelong' }[household.status],
      home: TRIAL_BUILDINGS[homeType].name + ' (' + household.home + ')' + (household.room ? ' · ' + household.room : ''),
      contract: household.contract && { weeksLeft: household.contract.weeksLeft, wageMilli: household.contract.wageMilli },
      obedience: household.obedience, quadrant,
      preference: will(household.will.preference), flaw: will(household.will.flaw),
    },
    lipstick: condition.lipstick && condition.lipstick.untilWeek >= week ? title(condition.lipstick.colour) + ' lipstick · ' + (condition.lipstick.untilWeek - week + 1) + ' ' + (condition.lipstick.untilWeek === week ? 'week' : 'weeks') + ' left' : null,
    tsundere: interaction.tsundere ? texts.lipstick.tsundere : null,
    origin: NPC_ORIGINS[life.origin].name,
    hobbies: life.hobbies.map(id => NPC_HOBBIES[id].name),
    affection,
    jealousy: { value: character.emotions.jealousy, band: character.emotions.jealousy >= NPC_INTERACTION.consent.bands.likely ? 'High' : character.emotions.jealousy >= NPC_INTERACTION.consent.bands.uncertain ? 'Moderate' : 'Low' },
    weeksNeglected: interaction.weeksNeglected,
    skills: REQUIRED_SKILLS.map(key => ({ label: title(key), score: character.skills[key] })),
    stress: {
      value: life.stress,
      band: life.stress < 50 ? 'Calm' : life.stress < 80 ? 'Tired' : 'Exhausted',
      notWorking: !life.working,
    },
    mind: { value: life.mind, band: life.mind <= 33 ? 'Light' : life.mind <= 66 ? 'Balanced' : 'Dark' },
    lust: life.lust, lustWeek: lustChange ? `${lustChange > 0 ? 'up' : 'down'} ${Math.abs(lustChange)} this week` : null,
    arousal: life.arousal,
    beauty: npcBeauty({life,raiders}),
    experience: parts.map(part => {
      const { level, exp } = life.sexExp[part];
      return { label: partLabels[part], level: levelLabels[level], exp, cap: P7A_TRIAL.sexExpCaps[level] };
    }),
    history: historyView(life.history),
  };
}
