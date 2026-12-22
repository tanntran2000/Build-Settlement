import { NPC_CONDITION } from './catalog.js';
import type { NpcCondition } from './types.js';
import type { NpcBody } from '../ntr/types.js';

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
