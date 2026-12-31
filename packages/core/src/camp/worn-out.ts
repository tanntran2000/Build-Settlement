import type {WorldNpc} from '../world/npc.js';

// Leaf predicate: Mansion effects must not import the complete camp rules graph.
export function isWornOut(npc:Pick<WorldNpc,'raiders'>,week:number):boolean {
  const until=npc.raiders?.wornOutUntil;
  return until!==null&&until!==undefined&&week<until;
}
