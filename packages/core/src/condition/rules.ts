import { NPC_CONDITION } from './catalog.js';
import type { CharacterLifeSessionState } from '../character/types.js';
import type { NpcBody } from '../ntr/types.js';
import type { WorldNpc } from '../world/npc.js';
import type { NpcCondition, NpcMark, PartCondition } from './types.js';

export function freshCondition(): NpcCondition {
  const part = () => ({ wear: 0, worn: 0, permanent: false, load: 0, careWeek: null });
  return { parts: { hand: part(), mouth: part(), breast: part(), vagina: part(), ass: part() },
    marks: [], perfume: null, surgeryWeek: null, basics: { rags: true, bra: true, panties: true } };
}
export function conditionFromBody(body: NpcBody): NpcCondition {
  const condition = freshCondition(), cap = BigInt(NPC_CONDITION.wear.pastCap), factor = BigInt(NPC_CONDITION.wear.pastPerCount);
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
// One closed week for one part. restWeek means that no part of this NPC was harassed.
export function applyWearWeek(part: PartCondition, harassments: number, restWeek: boolean): PartCondition {
  const rules = NPC_CONDITION.wear, high = rules.levels[2], touched = part.load > 0 || harassments > 0;
  const rest = restWeek && part.load === 0 ? part.wear >= high ? rules.restWorn : rules.rest : 0;
  const change = Math.max(0, part.load - rules.freeLoad) * rules.perLoad + harassments * rules.harassment - rest;
  const wear = Math.min(100, Math.max(part.permanent ? high : 0, part.wear + change));
  // A permanent part has nothing left to count, so it never warns again.
  const worn = touched && wear >= high && !part.permanent ? part.worn + 1 : 0;
  const permanent = part.permanent || worn >= rules.permanentWeeks;
  return { ...part, wear, worn: permanent ? 0 : worn, permanent, load: 0 };
}
// Callers own the condition; the marks array is replaced, never edited in place.
export function addMark(condition: NpcCondition, mark: NpcMark): void {
  condition.marks = [...condition.marks, mark].slice(-NPC_CONDITION.marks.max);
}
export function harassmentPercent(session: CharacterLifeSessionState, _npc: WorldNpc): number {
  const rules = NPC_CONDITION.harassment;
  return Math.min(rules.capPercent, rules.basePercent + session.city.society!.corruption / rules.corruptionDivisor);
}
export function hornyBand(npc: WorldNpc): 'loyal' | 'asks' | 'drifts' | null {
  const rules = NPC_CONDITION.horny, { affection } = npc.character.relationshipToPlayer;
  if (npc.life.arousal < rules.arousalMin) return null;
  return affection > rules.loyalAbove ? 'loyal' : affection >= rules.requestMin ? 'asks' : 'drifts';
}
