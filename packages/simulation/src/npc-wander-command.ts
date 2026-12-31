import {
  ACQUISITION_NAME_SALT_MAX, actionPointsLeft, allCampNpcs, canSpendMoney, cityNpcName, hasWeeklyKeys, interactionDelta,
  isLiveCharacterLifeSessionState, ITEM_CATALOG, joinNpc, leavePrint, meetPercent, NPC_INTERACTION, NPC_LIPSTICK,
  NPC_NTR, NPC_WANDER, npcLifeRandom, placeOpen, visitChance, visitsLeft, wanderNpc, WANDER_TEXT, husbandPriceMilli,
  type Acquaintance, type CharacterLifeSessionState, type SexPart, type WanderPlace,
} from '@haven/core';
import type { CharacterLifeCommandResult } from './character-life-command.js';
import { ACQUISITION_MESSAGES, recruitCheck } from './npc-acquisition.js';
import { trialSafe } from './tile-trial-week.js';

export const WANDER_COMMAND_TYPES = ['GO_OUT', 'ANSWER_MEETING', 'VISIT', 'ANSWER_HUSBAND', 'PERSUADE'] as const;
export type WanderCommandType = typeof WANDER_COMMAND_TYPES[number];
type State = CharacterLifeSessionState;
type Raw = Record<string, unknown>;
type Refusal = { code: string; message: string };
type Outcome = 'done' | 'refused';
type VisitAction = 'talk' | 'gift' | 'date' | 'intimacy';
const FIELDS = { GO_OUT: ['place'], ANSWER_MEETING: ['choice'], VISIT: ['id', 'action'],
  ANSWER_HUSBAND: ['id', 'choice'], PERSUADE: ['id', 'homeTileId'] } as const;
const clamp = (value: number) => Math.min(100, Math.max(0, Math.trunc(value)));
const fail = (code: string, message: string): CharacterLifeCommandResult => ({ success: false, error: { code, message } });
const error = (code: keyof typeof WANDER_TEXT.errors, week?: number): Refusal =>
  ({ code, message: WANDER_TEXT.errors[code].replaceAll('{week}', String(week)) });

function planning(state: State, point = true): Refusal | null {
  if (state.city.phase !== 'planning') return { code: 'FORBIDDEN', message: 'Read the report, then choose Plan next week.' };
  if (state.player.actions.week !== state.city.world.week) return { code: 'STALE_COMMAND', message: ACQUISITION_MESSAGES.STALE_COMMAND };
  if (point && state.player.actions.pending) return error('REFUSAL_OPEN');
  return point && actionPointsLeft(state) <= 0 ? error('NO_ACTION_POINTS') : null;
}
export function goOutAvailability(state: State, place: WanderPlace): Refusal | null {
  return planning(state) ?? (!placeOpen(state.city, place) ? error('NO_PLACE')
    : state.player.wander.meeting ? error('MEETING_OPEN') : null);
}
export function meetingAvailability(state: State): Refusal | null {
  return planning(state, false) ?? (!state.player.wander.meeting ? error('NO_MEETING') : null);
}
function held(state: State, id: unknown) {
  const items = state.city.society!.items;
  return [...items.inventory, ...items.consumables, ...items.storage.map(row => row.item)].find(item => item.id === id);
}
export function visitAvailability(state: State, id: string, action: string, itemId?: unknown, part?: unknown): Refusal | null {
  const base = planning(state);
  if (base) return base;
  const row = state.player.wander.known.find(row => row.id === id), week = state.city.world.week;
  if (!row) return error('UNKNOWN_WOMAN');
  if (row.card) return error('HUSBAND_CARD');
  if (row.awayUntil !== null && row.awayUntil >= week) return error('STAY_AWAY', row.awayUntil);
  if (visitsLeft(state, id) === 0) return error('VISITS_USED');
  if (action === 'gift' && !held(state, itemId)) return error('NO_ITEM');
  if (action === 'date' && !placeOpen(state.city, 'tavern')) return error('NO_TAVERN');
  if (action === 'intimacy' && row.affection <= NPC_WANDER.intimacyAbove)
    return { ...error('INTIMACY_EARLY'), code: 'TOO_EARLY' };
  if (action === 'intimacy' && (typeof part !== 'string' || !Object.hasOwn(NPC_INTERACTION.actions.intimacy.mindByPart, part)))
    return error('BAD_PART');
  return null;
}
export function husbandAvailability(state: State, id: string, choice: string): Refusal | null {
  const base = planning(state, false);
  if (base) return base;
  const row = state.player.wander.known.find(row => row.id === id);
  if (!row?.card) return error('NO_HUSBAND_CARD');
  return choice === 'pay' && !canSpendMoney(state.player.purse, husbandPriceMilli(row)) ? error('NOT_ENOUGH_MONEY') : null;
}
export function persuadeAvailability(state: State, id: string, home: string): Refusal | null {
  const base = visitAvailability(state, id, 'persuade');
  if (base) return base;
  const row = state.player.wander.known.find(row => row.id === id)!;
  if (row.affection <= NPC_WANDER.persuade.above) return { ...error('PERSUADE_EARLY'), code: 'TOO_EARLY' };
  if (row.askFrom !== null && state.city.world.week < row.askFrom) return error('ASK_LATER', row.askFrom);
  const check = recruitCheck(state, home, 0);
  return 'error' in check ? { code: check.error, message: ACQUISITION_MESSAGES[check.error] } : null;
}

function meeting(state: State, place: WanderPlace, seq: number): Acquaintance | null {
  const { week, worldMetadata: { worldSeed: seed } } = state.city.world;
  const random = npcLifeRandom(seed, `outing:${week}:${seq}`);
  if (random() >= meetPercent(state, place) / 100) return null;
  const classes = state.city.society!.classes;
  const population = { free: classes.free, makers: classes.makers.common + classes.makers.elite,
    merchants: classes.merchants.common + classes.merchants.elite, luminaries: classes.luminaries.common + classes.luminaries.elite,
    bound: Object.values(classes.bound).reduce((sum, value) => sum + value, 0) };
  const weights = NPC_WANDER.places[place].classWeights;
  const keys = Object.keys(weights) as Acquaintance['husband']['socialClass'][];
  let roll = random() * keys.reduce((sum, key) => sum + weights[key] * population[key], 0);
  const socialClass = keys.find(key => (roll -= weights[key] * population[key]) < 0) ?? 'free';
  const likes = random() < NPC_WANDER.places[place].giftsPercent / 100 ? 'gifts' : 'company';
  const names = NPC_NTR.regulars.names.filter(name => !state.player.wander.known.some(row => row.husband.name === name));
  const name = names[Math.floor(random() * names.length)], [min, max] = NPC_WANDER.start.affection;
  const affection = min + Math.floor(random() * (max - min + 1));
  const used = new Set([...allCampNpcs(state).map(npc => npc.character.name),
    ...state.player.wander.known.map(row => wanderNpc(seed, row).npc.character.name),
    ...state.city.society!.acquisition.departures.map(row => row.name)]);
  let nameSalt = 0;
  while (nameSalt <= ACQUISITION_NAME_SALT_MAX && used.has(cityNpcName(seed, week, seq, nameSalt))) nameSalt++;
  if (nameSalt > ACQUISITION_NAME_SALT_MAX) throw Error('City name salt exhausted.');
  return { id: `npc_w${week}_city_${seq}`, place, nameSalt, husband: { name, socialClass }, likes, affection,
    trust: NPC_WANDER.start.trust, suspicion: 0, lastMetWeek: week, awayUntil: null, askFrom: null,
    payments: 0, warned: false, card: false, intimacy: {}, lipstick: null };
}
function visit(state: State, row: Acquaintance, action: VisitAction, itemId: unknown, part: SexPart, seq: number): boolean {
  const { worldSeed: seed } = state.city.world.worldMetadata, week = state.city.world.week;
  const { npc } = wanderNpc(seed, row), rules = NPC_INTERACTION;
  const agreed = action !== 'date' && action !== 'intimacy' ||
    npcLifeRandom(seed, `visit:${week}:${seq}`)() * 100 < visitChance(state, row, action).percent;
  row.suspicion = clamp(row.suspicion + NPC_WANDER.suspicion[action]); row.lastMetWeek = week;
  if (!agreed) return false;
  if (action === 'talk') {
    const effects = [['tenderness', rules.traits.tenderness.kindMultiplier], ['greedy', rules.traits.greedy.talkMultiplier]] as const;
    row.affection = clamp(row.affection + interactionDelta(npc, NPC_WANDER.talk.affection, effects));
    row.trust = clamp(row.trust + interactionDelta(npc, NPC_WANDER.talk.trust, effects));
  } else if (action === 'gift') {
    const item = held(state, itemId)!, items = state.city.society!.items, definition = ITEM_CATALOG[item.defId];
    const delta = interactionDelta(npc, rules.actions.gift.affectionByRarity[definition.rarity],
      [['greedy', rules.traits.greedy.giftMultiplier]]);
    row.affection = clamp(row.affection + delta + (row.likes === 'gifts' ? NPC_WANDER.likeBonus : 0));
    const colour = item.defId.replace('-lipstick', '');
    if (Object.hasOwn(NPC_LIPSTICK.colours, colour)) {
      row.lipstick = { colour: colour as NonNullable<Acquaintance['lipstick']>['colour'],
        untilWeek: Math.min(Number.MAX_SAFE_INTEGER, week + (colour === 'strawberry' ? NPC_LIPSTICK.colours.strawberry.weeks : NPC_LIPSTICK.weeks) - 1) };
    }
    items.inventory = items.inventory.filter(item => item.id !== itemId);
    items.consumables = items.consumables.filter(item => item.id !== itemId);
    items.storage = items.storage.filter(item => item.item.id !== itemId);
  } else {
    if (action === 'date') {
      const hobby = npc.life.hobbies.includes(rules.actions.date.hobbyMatch.tavern) ? rules.actions.date.hobbyMultiplier : 1;
      const delta = interactionDelta(npc, rules.actions.date.affection * hobby, [['roleplay', rules.traits.roleplay.dateMultiplier]]);
      row.affection = clamp(row.affection + delta + (row.likes === 'company' ? NPC_WANDER.likeBonus : 0));
    } else {
      row.intimacy[part] = trialSafe((row.intimacy[part] ?? 0) + 1);
      state.player.needs.arousal = clamp(state.player.needs.arousal + rules.actions.intimacy.playerArousal);
    }
    if (row.lipstick && row.lipstick.untilWeek >= week) {
      const { colour } = row.lipstick, regions = NPC_LIPSTICK.regions[action];
      const draw = npcLifeRandom(seed, `print:${week}:${seq}`)();
      state.player.prints = leavePrint(state.player.prints, { from: row.id, name: npc.character.name, colour,
        region: regions[Math.floor(draw * regions.length)],
        untilWeek: Math.min(Number.MAX_SAFE_INTEGER, week + (colour === 'peach' ? NPC_LIPSTICK.colours.peach.printWeeks : NPC_LIPSTICK.printWeeks) - 1) });
    }
  }
  return true;
}

function executeGoOut(state: State, raw: Raw): Outcome {
  const wander = state.player.wander;
  wander.meeting = meeting(state, raw.place as WanderPlace, state.player.actions.entries.length);
  if (wander.meeting) wander.bonus = 0;
  else {
    if (wander.known.length < NPC_WANDER.knownMax) wander.bonus = Math.min(NPC_WANDER.bonusCap, wander.bonus + NPC_WANDER.emptyBonus);
    state.player.character.emotions.stress = clamp(state.player.character.emotions.stress + NPC_WANDER.emptyStress);
  }
  return 'done';
}
function executeMeeting(state: State, raw: Raw): Outcome {
  if (raw.choice === 'introduce') state.player.wander.known.push(state.player.wander.meeting!);
  state.player.wander.meeting = null;
  return 'done';
}
function executeVisit(state: State, raw: Raw): Outcome {
  const row = state.player.wander.known.find(row => row.id === raw.id)!;
  return visit(state, row, raw.action as VisitAction, raw.itemId, raw.part as SexPart,
    state.player.actions.entries.length) ? 'done' : 'refused';
}
function executeHusband(state: State, raw: Raw): Outcome {
  const row = state.player.wander.known.find(row => row.id === raw.id)!;
  if (raw.choice === 'pay') {
    state.player.purse.moneyMilli -= husbandPriceMilli(row);
    row.payments = trialSafe(row.payments + 1); row.suspicion = NPC_WANDER.husband.pay.suspicion;
  } else if (raw.choice === 'threaten') {
    const rule = NPC_WANDER.husband.threaten;
    state.city.society!.standing = Math.max(0, state.city.society!.standing + rule.standing);
    row.trust = clamp(row.trust + rule.trust); row.affection = clamp(row.affection + rule.affection);
    row.suspicion = rule.suspicion;
  } else {
    row.affection = clamp(row.affection + NPC_WANDER.husband.backOff.affection);
    row.awayUntil = Math.min(Number.MAX_SAFE_INTEGER, state.city.world.week + NPC_WANDER.husband.backOff.weeks - 1);
  }
  row.card = false;
  return 'done';
}
function executePersuade(state: State, raw: Raw): Outcome {
  const row = state.player.wander.known.find(row => row.id === raw.id)!;
  const { week, worldMetadata: { worldSeed: seed } } = state.city.world, seq = state.player.actions.entries.length;
  const agreed = npcLifeRandom(seed, `persuade:${week}:${seq}`)() * 100 < NPC_WANDER.persuade.percent;
  row.lastMetWeek = week;
  if (agreed) {
    const check = recruitCheck(state, raw.homeTileId as string, 0);
    if ('error' in check) throw Error('Recruitment changed.');
    const generated = joinNpc(state, row, raw.homeTileId as string, check.roomId);
    state.npcs.push(generated.npc); state.profiles.push(generated.profile);
    state.player.wander.known = state.player.wander.known.filter(woman => woman !== row);
  } else {
    row.affection = clamp(row.affection + NPC_WANDER.persuade.affection);
    row.suspicion = clamp(row.suspicion + NPC_WANDER.persuade.suspicion);
    row.askFrom = Math.min(Number.MAX_SAFE_INTEGER, week + NPC_WANDER.persuade.waitWeeks);
  }
  return agreed ? 'done' : 'refused';
}
const EXECUTORS: Record<WanderCommandType, (state: State, raw: Raw) => Outcome> = {
  GO_OUT: executeGoOut, ANSWER_MEETING: executeMeeting, VISIT: executeVisit,
  ANSWER_HUSBAND: executeHusband, PERSUADE: executePersuade,
};

function validFields(raw: Raw, type: WanderCommandType): boolean {
  const optional = type === 'VISIT' ? ['itemId', 'part'].filter(key => Object.hasOwn(raw, key)) : [];
  if (!hasWeeklyKeys(raw, ['type', 'expectedRevision', ...FIELDS[type], ...optional])) return false;
  if (type === 'GO_OUT') return ['market', 'tavern', 'streets'].includes(raw.place as string);
  if (type === 'ANSWER_MEETING') return ['introduce', 'walk'].includes(raw.choice as string);
  if (typeof raw.id !== 'string') return false;
  if (type === 'VISIT') return ['talk', 'gift', 'date', 'intimacy'].includes(raw.action as string);
  if (type === 'ANSWER_HUSBAND') return ['pay', 'threaten', 'backOff'].includes(raw.choice as string);
  return typeof raw.homeTileId === 'string';
}
function commandRefusal(state: State, raw: Raw): Refusal | null {
  if (raw.type === 'GO_OUT') return goOutAvailability(state, raw.place as WanderPlace);
  if (raw.type === 'VISIT') return visitAvailability(state, raw.id as string, raw.action as string, raw.itemId, raw.part);
  if (raw.type === 'ANSWER_HUSBAND') return husbandAvailability(state, raw.id as string, raw.choice as string);
  if (raw.type === 'PERSUADE') return persuadeAvailability(state, raw.id as string, raw.homeTileId as string);
  return meetingAvailability(state);
}
export function executeWanderCommand(state: State, raw: Raw): CharacterLifeCommandResult {
  const type = raw.type as WanderCommandType;
  if (!WANDER_COMMAND_TYPES.includes(type) || !validFields(raw, type))
    return fail('INVALID_COMMAND', 'Choose a supported NPC action and its fields.');
  if (raw.expectedRevision !== state.city.revision) return fail('STALE_COMMAND', ACQUISITION_MESSAGES.STALE_COMMAND);
  const blocked = commandRefusal(state, raw);
  if (blocked) return { success: false, error: blocked };
  if (type === 'VISIT' && raw.action !== 'intimacy' && Object.hasOwn(raw, 'part'))
    return { success: false, error: error('BAD_PART') };
  if (type === 'VISIT' && raw.action !== 'gift' && Object.hasOwn(raw, 'itemId'))
    return fail('INVALID_COMMAND', 'Choose a supported NPC action and its fields.');
  try {
    const next = structuredClone(state), seq = next.player.actions.entries.length;
    const outcome = EXECUTORS[type](next, raw);
    if (type === 'GO_OUT' || type === 'VISIT' || type === 'PERSUADE') {
      next.player.actions.entries.push({ seq, action: type === 'GO_OUT' ? 'goOut' : type === 'VISIT' ? 'visit' : 'persuade',
        npcId: type === 'GO_OUT' ? null : raw.id as string, outcome });
    }
    next.city.revision = trialSafe(next.city.revision + 1);
    if (isLiveCharacterLifeSessionState(next)) return { success: true, next };
  } catch { /* Publish only the completely validated detached session. */ }
  return fail('EXECUTION_ERROR', 'The action failed validation; the original session was preserved.');
}
