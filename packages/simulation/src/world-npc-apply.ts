import { managerSlotTileIds, type NpcWorldSessionState, type TileTrialState, type ItemWeekContext } from '@haven/core';
import { applyTileTrialCommand } from './tile-trial-apply.js';
import type { MansionWeekCharge } from './mansion-week.js';
import type { WorldNpcCityResult } from './world-npc.js';

// Internal function: requires a fully validated session; all command-level checks remain.
// City commands for an NPC session: a post whose tile was replaced or lost its slot is cleared in the same result.
export function applyWorldNpcCityCommand(session: NpcWorldSessionState, raw: unknown, ctx: ItemWeekContext | undefined, levyPenalty: number, mansion: MansionWeekCharge | undefined): WorldNpcCityResult {
  const fail = (code: string, message: string): WorldNpcCityResult => ({ success: false, error: { code, message } });
  try {
    const type = raw && typeof raw === "object" ? Object.getOwnPropertyDescriptor(raw, "type")?.value : undefined;
    if (type === "LOAD_TRIAL") return fail("INVALID_COMMAND", "Load an NPC world checkpoint through Continue or Import.");
    const occupiedHomes = new Set<string>();
    for (let index = 0; index < session.npcs.length; index++) occupiedHomes.add(session.npcs[index].household.home);
    const result = applyTileTrialCommand(session.city, raw,ctx,occupiedHomes,levyPenalty,mansion);
    if (!result.success) return fail(result.error.code, result.error.message);
    const city: TileTrialState = result.nextState, slots = managerSlotTileIds(city);
    const replaced = type === "REPLACE" ? Object.getOwnPropertyDescriptor(raw, "tileId")?.value : undefined;
    const npcs: NpcWorldSessionState["npcs"] = [];
    for (let index = 0; index < session.npcs.length; index++) npcs.push(structuredClone(session.npcs[index]));
    const bonds = structuredClone(session.bonds);
    for (const npc of npcs) if (npc.postTileId !== null && (!slots.includes(npc.postTileId) || npc.postTileId === replaced)) npc.postTileId = null;
    return { success: true, next: { city, outside: structuredClone(session.outside) as NpcWorldSessionState["outside"], npcs, bonds }, ...(result.report ? { report: result.report } : {}) };
  } catch { return fail("EXECUTION_ERROR", "The action failed validation; the original session was preserved."); }
}
