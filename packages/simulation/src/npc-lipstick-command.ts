import {
  actionPointsLeft, addBody, addRecent, hasWeeklyKeys, isGagged, isLiveCharacterLifeSessionState, lipsState, lipstickColour, LIPSTICK_TEXT,
  NPC_BONDS, NPC_CONDITION, NPC_LIPSTICK, NPC_NTR, npcLevel, npcLifeRandom, sceneEligible, sceneOpen, truthPercent, wornLipstick,
  type CharacterLifeSessionState, type ClueScene, type InteractionReport, type LaneId, type NtrTier, type WorldNpc,
  SCENE_OPEN,
} from '@haven/core';
import type { CharacterLifeCommandResult } from './character-life-command.js';
import { plainFields } from './npc-care-command.js';
import { trialSafe } from './tile-trial-week.js';
import { openConfrontation } from './npc-ntr-week.js';

export const LIPSTICK_COMMAND_TYPES = ['APPLY_LIPSTICK', 'BATHE', 'ANSWER_SCENE'] as const;
export type LipstickCommandType = typeof LIPSTICK_COMMAND_TYPES[number];
type Refusal = { code: string; message: string };
const refuse = (code: string, message: string): Refusal => ({ code, message });
const failed = () => refuse('EXECUTION_ERROR', 'The action failed validation; the original session was preserved.');
const clamp = (value: number) => Math.min(100, Math.max(0, Math.trunc(value)));

function openScene(session: CharacterLifeSessionState, npc: WorldNpc, scene: ClueScene): void {
  session.player.scene = scene; npc.ntr.lastSceneWeek = session.city.world.week;
  if (scene.lips === 'smeared') npc.condition.smearWeek = session.city.world.week;
}
function mood(npc: WorldNpc): ClueScene['mood'] {
  return npc.life.mind < NPC_BONDS.arcs.road.lightMax ? 'light' : npc.life.mind >= NPC_BONDS.arcs.road.darkMin ? 'dark' : 'middle';
}
export function maybeDoorScene(session: CharacterLifeSessionState, npc: WorldNpc, _seq: number): void {
  if (!NPC_LIPSTICK.scene.enabled) return;
  const memory = npc.ntr.doorstep;
  if (!memory || memory.week !== session.city.world.week - 1) return;
  npc.ntr.doorstep = null; // The first Talk, Gift or Order rest is her one opportunity.
  if (!sceneEligible(session, npc)) return;
  const draw = npcLifeRandom(session.city.world.worldMetadata.worldSeed, `scene-door:${session.city.world.week}:${npc.character.id}`);
  if (draw() * 100 >= NPC_LIPSTICK.scene.doorPercent) return;
  openScene(session, npc, { npcId: npc.character.id, kind: 'door', laneId: memory.laneId, week: memory.week, mood: mood(npc), colour: memory.colour,
    lips: memory.colour === null ? null : lipsState(npc.life.mind, draw()), act: null, answer: null, view: null });
}
// Reuse the route's lane weights; no new distribution or tuning number is introduced.
function awayLane(npc: WorldNpc, draw: number): LaneId {
  const lanes = npc.ntr.lanes.filter(lane => lane.id !== 'leader');
  const weights = lanes.map(lane => lane.live + NPC_NTR.plan.laneWeightBonus);
  let ticket = draw * weights.reduce((sum, weight) => sum + weight, 0);
  for (const [i, weight] of weights.entries()) { ticket -= weight; if (ticket < 0) return lanes[i].id; }
  return lanes.at(-1)!.id;
}
export function maybeAwayScene(session: CharacterLifeSessionState, npc: WorldNpc, seq: number, before: { tier: NtrTier; affection: number }): void {
  if (!sceneEligible(session, npc) || before.tier === 'pure' || isGagged(session, npc)) return;
  const week = session.city.world.week, rules = NPC_LIPSTICK.scene;
  const draw = npcLifeRandom(session.city.world.worldMetadata.worldSeed, `scene-away:${week}:${seq}`);
  if (draw() * 100 >= rules.awayPercent[before.tier]) return;
  const laneId = awayLane(npc, draw()), allowed = npc.ntr.boundaries[laneId]?.encounter === true;
  if (before.affection > NPC_CONDITION.horny.loyalAbove && !allowed) return;
  const act = draw() * 100 < rules.kissingPercent ? 'kissing' : 'oral', colour = wornLipstick(session, npc), lips = colour === null ? null : lipsState(npc.life.mind, draw());
  const meter = allowed ? npc.ntr.sharing : npc.ntr.lanes.find(row => row.id === laneId)!;
  meter.live = clamp(meter.live + rules.awayLive);
  addBody(npc.body, 'mouth', act, laneId, allowed ? 'shared' : 'cheating');
  if (allowed) {
    addRecent(npc.life, week, LIPSTICK_TEXT.allowed.replaceAll('{man}', npc.ntr.discovered.includes(laneId) ? npc.ntr.regulars.find(man => man.id === laneId)?.name ?? 'a stranger' : 'a stranger'));
    return;
  }
  openScene(session, npc, { npcId: npc.character.id, kind: 'away', laneId, week, mood: mood(npc), colour, lips, act, answer: null, view: null });
}

export function answerSceneAvailability(state: CharacterLifeSessionState, input: unknown): Refusal | null {
  const raw = plainFields(input);
  if (!raw || raw.type !== 'ANSWER_SCENE' || !hasWeeklyKeys(raw, ['type', 'expectedRevision', 'answer']) || !['ask', 'silent', 'follow'].includes(raw.answer as string))
    return refuse('INVALID_COMMAND', 'Choose a supported NPC action and its fields.');
  if (raw.expectedRevision !== state.city.revision) return refuse('STALE_COMMAND', 'The plan changed. Refresh the action before retrying.');
  if (state.city.phase !== 'planning') return refuse('FORBIDDEN', 'Read the report, then choose Plan next week.');
  if (!sceneOpen(state)) return refuse('NO_SCENE', 'There is no unanswered scene.');
  if (raw.answer === 'follow' && state.player.actions.pending) return refuse('REFUSAL_OPEN', 'Answer the pending refusal first.');
  return raw.answer === 'follow' && actionPointsLeft(state) === 0 ? refuse('NO_ACTION_POINTS', 'No action points remain this week.') : null;
}
function answerScene(session: CharacterLifeSessionState, answer: 'ask' | 'silent' | 'follow'): void {
  const scene = session.player.scene!, npc = session.npcs.find(n => n.character.id === scene.npcId)!;
  const draw = npcLifeRandom(session.city.world.worldMetadata.worldSeed, `scene-answer:${session.city.world.week}:${npc.character.id}`);
  const truth = draw() * 100 < truthPercent(npc, scene);
  if (answer === 'silent') {
    const lane = npc.ntr.lanes.find(l => l.id === scene.laneId)!; lane.live = clamp(lane.live + NPC_LIPSTICK.scene.silentLive); scene.answer = 'silent';
  } else if (answer === 'ask') {
    scene.answer = truth ? 'truth' : 'excuse';
    if (!truth) npc.character.relationshipToPlayer.trust = clamp(npc.character.relationshipToPlayer.trust + NPC_LIPSTICK.scene.excuseTrust);
  } else {
    const clear = Object.keys(NPC_NTR.peek.views).filter(id => NPC_NTR.peek.views[id].clear), clearDraw = draw(), partDraw = draw();
    scene.view = clearDraw * 100 < NPC_NTR.peek.clearPercent ? clear[Math.floor(partDraw * clear.length)] : scene.kind === 'door' ? NPC_NTR.peek.spotCover.post : NPC_NTR.peek.spotCover.tavern;
    const noticed = draw() * 100 < NPC_NTR.peek.caughtPercent;
    scene.answer = noticed ? 'noticed' : 'followed';
    if (noticed) npc.ntr.caught = Math.min(NPC_NTR.peek.caughtMax, npc.ntr.caught + 1);
    session.player.needs.arousal = clamp(session.player.needs.arousal + NPC_NTR.peek.views[scene.view].playerArousal);
    session.player.actions.entries.push({ seq: session.player.actions.entries.length, action: 'sceneFollow', npcId: npc.character.id, outcome: 'done' });
  }
  const discovered = scene.answer === 'truth' || answer === 'follow';
  if ((discovered || scene.lips === 'forgotten' && scene.laneId !== 'strangers') && !npc.ntr.discovered.includes(scene.laneId)) npc.ntr.discovered.push(scene.laneId);
  if (discovered) openConfrontation(npc, scene.laneId, 'encounter', scene.week, 'scene-' + scene.week);
}

export function closeOpenScene(session: CharacterLifeSessionState): { session: CharacterLifeSessionState; lines: NonNullable<InteractionReport['body']> } {
  if (session.player.scene === null) return { session, lines: [] };
  const next = structuredClone(session), lines: NonNullable<InteractionReport['body']> = [];
  next.npcs = next.npcs.map(n => structuredClone(n));
  if (sceneOpen(next)) {
    const npc = next.npcs.find(n => n.character.id === next.player.scene!.npcId)!;
    answerScene(next, 'silent');
    lines.push({ npcId: npc.character.id, line: 'scene', text: LIPSTICK_TEXT.unanswered.replaceAll('{name}', npc.character.name) });
  }
  next.player.scene = null; return { session: next, lines };
}

export function batheAvailability(state: CharacterLifeSessionState, input: unknown): Refusal | null {
  const raw = plainFields(input);
  if (!raw || raw.type !== 'BATHE' || !hasWeeklyKeys(raw, ['type', 'expectedRevision'])) return refuse('INVALID_COMMAND', 'Choose a supported NPC action and its fields.');
  if (raw.expectedRevision !== state.city.revision) return refuse('STALE_COMMAND', 'The plan changed. Refresh the action before retrying.');
  if (state.city.phase !== 'planning') return refuse('FORBIDDEN', 'Read the report, then choose Plan next week.');
  if (state.player.actions.pending) return refuse('REFUSAL_OPEN', 'Answer the pending refusal first.');
  if (!state.player.prints.length) return refuse('NO_PRINTS', 'There are no lip prints to wash off.');
  return actionPointsLeft(state) === 0 ? refuse('NO_ACTION_POINTS', 'No action points remain this week.') : null;
}

export function applyLipstickAvailability(state: CharacterLifeSessionState, input: unknown): Refusal | null {
  const raw = plainFields(input);
  if (!raw || !hasWeeklyKeys(raw, ['type', 'expectedRevision', 'npcId', 'itemId']) || raw.type !== 'APPLY_LIPSTICK')
    return refuse('INVALID_COMMAND', 'Choose the item and the shop or the person.');
  if (raw.expectedRevision !== state.city.revision) return refuse('STALE_COMMAND', 'The plan changed. Refresh the action before retrying.');
  if (state.city.phase !== 'planning') return refuse('FORBIDDEN', 'Read the report, then choose Plan next week.');
  const npc = state.npcs.find(n => n.character.id === raw.npcId);
  if (!npc) return refuse('UNKNOWN_NPC', 'Select a known NPC.');
  if (state.player.actions.pending?.npcId === raw.npcId) return refuse('REFUSAL_OPEN', 'Answer the pending refusal first.');
  if (sceneOpen(state, npc.character.id)) return SCENE_OPEN;
  if (isGagged(state, npc)) return refuse('GAGGED', 'Take off her mouth gag before applying lipstick.');
  const item = state.city.society!.items.consumables.find(row => row.id === raw.itemId);
  return item && lipstickColour(item.defId) !== null ? null : refuse('ITEM_UNKNOWN', 'This item is no longer available.');
}

export function executeLipstickCommand(state: CharacterLifeSessionState, input: unknown): CharacterLifeCommandResult {
  const raw = plainFields(input), refusal = raw?.type === 'BATHE' ? batheAvailability(state, raw)
    : raw?.type === 'ANSWER_SCENE' ? answerSceneAvailability(state, raw) : applyLipstickAvailability(state, raw);
  if (refusal) return { success: false, error: refusal };
  try {
    const next = structuredClone(state), items = next.city.society!.items;
    next.npcs = next.npcs.map(n => structuredClone(n));
    if (raw!.type === 'BATHE') {
      next.player.prints = [];
      next.player.actions.entries.push({ seq: next.player.actions.entries.length, action: 'bathe', npcId: null, outcome: 'done' });
    } else if (raw!.type === 'ANSWER_SCENE') answerScene(next, raw!.answer as 'ask' | 'silent' | 'follow');
    else {
      const npc = next.npcs.find(n => n.character.id === raw!.npcId)!;
      const index = items.consumables.findIndex(row => row.id === raw!.itemId), colour = lipstickColour(items.consumables[index].defId)!;
      npc.condition.lipstick = { colour, untilWeek: trialSafe(next.city.world.week + (colour === 'strawberry' ? NPC_LIPSTICK.colours.strawberry.weeks : NPC_LIPSTICK.weeks) - 1) };
      items.consumables.splice(index, 1);
    }
    next.city.revision = trialSafe(next.city.revision + 1);
    if (isLiveCharacterLifeSessionState(next)) return { success: true, next };
  } catch { /* preserve the source on failed validation or overflow */ }
  return { success: false, error: failed() };
}
