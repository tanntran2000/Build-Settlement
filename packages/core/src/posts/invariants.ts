import { hasWeeklyKeys } from '../domain/canonical-state.js';
import { readDenseArray } from '../world/arrays.js';
import type { SocietyState } from '../trial/society.js';
import type { TileTrialState } from '../trial/types.js';
import { NPC_POSTS } from './catalog.js';
export interface Garrison {
  soldiers: number;
  recruits: number[];
}
const count = (v: unknown): v is number => Number.isSafeInteger(v) && (v as number) >= 0;
export function isGarrisonShape(raw: unknown): raw is Record<string, Garrison> {
  try {
    if (!raw || typeof raw !== 'object' || !hasWeeklyKeys(raw, Object.keys(raw)))
      return false;
    for (const [id, value] of Object.entries(raw)) {
      if (!id.trim() || id !== id.trim() || !hasWeeklyKeys(value, ['soldiers', 'recruits']) || !count(value.soldiers))
        return false;
      const recruits = readDenseArray(value.recruits);
      if (!recruits || recruits.length !== NPC_POSTS.training.weeks || !recruits.every(count))
        return false;
      const total = recruits.reduce<number>((n, v) => n + (v as number), value.soldiers);
      if (!Number.isSafeInteger(total) || total === 0)
        return false;
    }
    return true;
  }
  catch {
    return false;
  }
}
export function isGarrison(raw: unknown, city: TileTrialState): raw is Record<string, Garrison> {
  if (!isGarrisonShape(raw))
    return false;
  const buildings = new Map(city.tiles.map(t => [t.id, t.building]));
  return Object.entries(raw).every(([id, row]) => {
    const b = buildings.get(id);
    return b?.enabled && b.typeId === 'military-barracks' && row.soldiers + row.recruits.reduce((a, b) => a + b, 0) <= b.workers;
  });
}
// Called after the owner has changed the worker count on its detached transaction.
export function trimGarrison(society: SocietyState, tileId: string, workers: number): void {
  const entry = Object.hasOwn(society.garrison, tileId) ? society.garrison[tileId] : undefined;
  if (!entry)
    return;
  let excess = Math.max(0, entry.soldiers + entry.recruits.reduce((a, b) => a + b, 0) - workers);
  for (let i = 0; i < entry.recruits.length && excess > 0; i++) {
    const n = Math.min(excess, entry.recruits[i]);
    entry.recruits[i] -= n;
    excess -= n;
  }
  entry.soldiers -= Math.min(excess, entry.soldiers);
  if (entry.soldiers + entry.recruits.reduce((a, b) => a + b, 0) === 0)
    delete society.garrison[tileId];
}
