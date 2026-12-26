import type { CharacterLifeSessionState } from '../character/types.js';
import type { WorldNpc } from '../world/npc.js';
import type { ClueScene, LipPrint, LipstickColour } from './types.js';
import { npcLevel, onRoute } from '../ntr/rules.js';
import { NPC_LIPSTICK } from './catalog.js';
import text from '../data/npc-lipstick-text.json' with { type: 'json' };

export const LIPSTICK_TEXT = Object.freeze(text);

// End Week callers supply the closed week; duration is settled only after effects.
export function wornLipstick(session: CharacterLifeSessionState, npc: WorldNpc, week = session.city.world.week): LipstickColour | null {
  const lipstick = npc.condition.lipstick;
  const { equipped } = session.city.society!.items, id = npc.character.id;
  const mouth = Object.hasOwn(equipped, id) && equipped[id].mouth;
  return lipstick && lipstick.untilWeek >= week && !mouth ? lipstick.colour : null;
}

export function leavePrint<R>(prints: readonly LipPrint<R>[], print: LipPrint<R>): LipPrint<R>[] {
  return [...prints, print].slice(-NPC_LIPSTICK.printsMax);
}

export function tsundereNotice(session: CharacterLifeSessionState, npc: WorldNpc): 'scolded' | 'pleased' | null {
  if (!npc.interaction.tsundere || npc.interaction.noticed !== null) return null;
  const fresh = session.player.prints.filter(row => row.untilWeek >= session.city.world.week);
  if (fresh.some(row => row.from !== npc.character.id)) return 'scolded';
  return fresh.some(row => row.from === npc.character.id) ? 'pleased' : null;
}

export function lipsState(mind: number, draw: number): 'smeared' | 'forgotten' | 'untouched' {
  const rules = NPC_LIPSTICK.scene, smeared = rules.smeared.atMind0 + (rules.smeared.atMind100 - rules.smeared.atMind0) * mind / 100;
  return draw * 100 < smeared ? 'smeared' : draw * 100 < smeared + rules.forgottenPercent ? 'forgotten' : 'untouched';
}
export function sceneOpen(session: CharacterLifeSessionState, npcId?: string): boolean {
  const scene = session.player.scene;
  return scene !== null && scene.answer === null && (npcId === undefined || scene.npcId === npcId);
}
export function sceneEligible(session: CharacterLifeSessionState, npc: WorldNpc): boolean {
  const week = session.city.world.week;
  return NPC_LIPSTICK.scene.enabled && session.player.scene === null && onRoute(session, npc) && !npc.ntr.letGo && npcLevel(npc.ntr).tier !== 'pure' &&
    (npc.ntr.lastSceneWeek === null || week - npc.ntr.lastSceneWeek >= NPC_LIPSTICK.scene.cooldownWeeks);
}
export function truthPercent(npc: WorldNpc, scene: ClueScene): number {
  if (scene.lips === 'untouched') return 100;
  const rules = NPC_LIPSTICK.scene.truth;
  return Math.min(rules.cap, rules.base + npc.character.relationshipToPlayer.trust / rules.trustDivisor +
    (scene.lips === 'smeared' ? rules.smeared : scene.lips === 'forgotten' ? rules.forgotten : 0));
}

export const SCENE_OPEN = Object.freeze({ code: 'SCENE_OPEN', message: 'Answer the scene with her first.' });
