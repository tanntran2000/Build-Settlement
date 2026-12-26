import { NPC_CONDITION } from './catalog.js';
import { wornLipstick } from '../lipstick/rules.js';
import { NPC_LIPSTICK } from '../lipstick/catalog.js';
import { NPC_BONDS } from '../bonds/catalog.js';
import type { CharacterLifeSessionState } from '../character/types.js';
import type { NpcBody } from '../ntr/types.js';
import type { WorldNpc } from '../world/npc.js';
import { npcOutfit } from './outfit.js';
import type { NpcCondition, NpcMark, PartCondition, Scent } from './types.js';

export function freshCondition(lust = 0): NpcCondition {
  const part = () => ({ wear: 0, worn: 0, permanent: false, load: 0, careWeek: null });
  return { parts: { hand: part(), mouth: part(), breast: part(), vagina: part(), ass: part() },
    marks: [], perfume: null, surgeryWeek: null, basics: { rags: true, bra: true, panties: true },
    lustOpen: lust, pheromoneUntil: null, gear: { nipple: null, vagina: null, anus: null, mouth: null },
    doses: { lust: null, love: null, berserker: null, mindbreak: null }, loveGain: 0, berserkUntil: null, bookWeek: null,
    lipstick: null, prints: [], smearWeek: null };
}
export function conditionFromBody(body: NpcBody, lust = 0): NpcCondition {
  const condition = freshCondition(lust), cap = BigInt(NPC_CONDITION.wear.pastCap), factor = BigInt(NPC_CONDITION.wear.pastPerCount);
  for (const key of Object.keys(condition.parts) as (keyof NpcCondition['parts'])[]) {
    const how = body[key]?.how;
    if (!how) continue;
    const wear = (BigInt(how.together) + BigInt(how.cheating) + BigInt(how.shared)) * factor;
    condition.parts[key].wear = Number(wear > cap ? cap : wear);
  }
  return condition;
}
export function wearLevel(wear: number): 1 | 2 | 3 | 4 {
  const [first, second, third] = NPC_CONDITION.wear.levels;
  return wear < first ? 1 : wear < second ? 2 : wear < third ? 3 : 4;
}
export function meanWear(condition: NpcCondition): number {
  const parts = Object.values(condition.parts);
  return parts.reduce((sum, part) => sum + part.wear, 0) / parts.length;
}
// The first match wins. lewd says whether she wears a lewd outfit.
export function npcScent(npc: WorldNpc, lewd: boolean): Scent {
  const { perfume } = npc.condition, rules = NPC_CONDITION.scent, mean = meanWear(npc.condition), { mind } = npc.life;
  if (perfume) return perfume.kind === 'rose' ? 'alluring' : 'pleasant';
  if (mean >= rules.heavyMean || Object.values(npc.condition.parts).some(part => part.permanent)) return 'heavy';
  if (npc.condition.pheromoneUntil !== null) return 'alluring';
  if (mind >= rules.alluringMind || (lewd && mind >= NPC_BONDS.arcs.road.darkMin)) return 'alluring';
  return mean < rules.pleasantBelow ? 'pleasant' : 'neutral';
}
// One closed week for one part. restWeek means that no part of this NPC was harassed.
// longGear means that a piece has been on this part for long: no rest, and slow wear that never reaches the last level.
export function applyWearWeek(part: PartCondition, harassments: number, restWeek: boolean, longGear = false): PartCondition {
  const rules = NPC_CONDITION.wear, high = rules.levels[2], touched = part.load > 0 || harassments > 0;
  const rest = restWeek && !longGear && part.load === 0 ? part.wear >= high ? rules.restWorn : rules.rest : 0;
  const change = Math.max(0, part.load - rules.freeLoad) * rules.perLoad + harassments * rules.harassment - rest;
  const wear = Math.min(100, Math.max(part.permanent ? high : 0, part.wear + change));
  // A permanent part has nothing left to count, so it never warns again.
  const worn = touched && wear >= high && !part.permanent ? part.worn + 1 : 0;
  const permanent = part.permanent || worn >= rules.permanentWeeks;
  const { wear: gain, wearCap } = NPC_CONDITION.gear;
  return { ...part, wear: longGear && wear < wearCap ? Math.min(wearCap, wear + gain) : wear, worn: permanent ? 0 : worn, permanent, load: 0 };
}
// Below the last level there is no count of worn weeks to continue.
export function treatPart(part: PartCondition, amount: number, clearsPermanent: boolean): PartCondition {
  const high = NPC_CONDITION.wear.levels[2], permanent = part.permanent && !clearsPermanent;
  const wear = Math.max(permanent ? high : 0, part.wear - amount);
  return { ...part, wear, permanent, worn: wear < high ? 0 : part.worn };
}
// Callers own the condition; the marks array is replaced, never edited in place.
export function addMark(condition: NpcCondition, mark: NpcMark): void {
  condition.marks = [...condition.marks, mark].slice(-NPC_CONDITION.marks.max);
}
export function harassmentPercent(session: CharacterLifeSessionState, npc: WorldNpc, week = session.city.world.week): number {
  const rules = NPC_CONDITION.harassment, outfit = npcOutfit(session, npc);
  const scent = npcScent(npc, outfit.style === 'lewd') === 'alluring' ? NPC_CONDITION.scent.alluring.harassmentPercent : 0;
  return Math.min(rules.capPercent, rules.basePercent + outfit.exposure * rules.perExposure + scent + session.city.society!.corruption / rules.corruptionDivisor +
    (wornLipstick(session, npc, week) === 'cherry' ? NPC_LIPSTICK.colours.cherry.harassmentPercent : 0));
}
export const isCondom = (defId: string): boolean => defId === 'condom' || Object.hasOwn(NPC_CONDITION.condoms, defId);
export function hornyBand(npc: WorldNpc): 'loyal' | 'asks' | 'drifts' | null {
  const rules = NPC_CONDITION.horny, { affection } = npc.character.relationshipToPlayer;
  if (npc.life.arousal < rules.arousalMin) return null;
  return affection > rules.loyalAbove ? 'loyal' : affection >= rules.requestMin ? 'asks' : 'drifts';
}
