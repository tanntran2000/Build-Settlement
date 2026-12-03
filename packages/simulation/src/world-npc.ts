import { createSocietyState, hasWeeklyKeys, isNpcWorldSessionState, isTileTrialState, isWorldNpcList, isWorldSessionState, MANSION_TILE_ID, type NpcWorldSessionState, type TileTrialReport, type ItemWeekContext } from '@haven/core';
import type { RoomMoveErrorCode } from './mansion-command.js';
import type { MansionWeekCharge } from './mansion-week.js';
import { applyWorldNpcCommand, applyWorldNpcCityCommand } from './world-npc-apply.js';

export type WorldNpcErrorCode = "INVALID_STATE" | "INVALID_COMMAND" | "STALE_COMMAND" | "FORBIDDEN" | "UNKNOWN_NPC" | "LOCKED_POST" | "POST_OCCUPIED" | "ALREADY_ASSIGNED" | "UNSUPPORTED_RULESET" | "NO_BED" | "NOT_A_HOME" | "NOT_IN_HALL" | "NPC_CAP" | RoomMoveErrorCode;
export type WorldNpcResult = { success: true; next: NpcWorldSessionState } | { success: false; error: { code: WorldNpcErrorCode; message: string } };
export type WorldNpcCityResult = { success: true; next: NpcWorldSessionState; report?: Readonly<TileTrialReport> } | { success: false; error: { code: string; message: string } };

// Assignment uses the NPC's home and post eligibility. Character stats and traits remain outside the assignment check.
export function executeWorldNpcCommand(session: unknown, raw: unknown): WorldNpcResult {
  const fail = (code: WorldNpcErrorCode, message: string): WorldNpcResult => ({ success: false, error: { code, message } });
  try {
    if (!hasWeeklyKeys(session, ["city", "outside", "npcs"]) || !isTileTrialState(session.city)) return fail("INVALID_STATE", "World session is invalid; nothing was changed.");
    const keys: Record<string, string[]> = { ASSIGN_NPC: ["npcId", "tileId"], UNASSIGN_NPC: ["npcId"], MOVE_NPC_HOME: ["npcId", "homeTileId"] };
    if (!raw || typeof raw !== "object" || !hasWeeklyKeys(raw, Object.keys(raw)) || typeof raw.type !== "string" || !Object.hasOwn(keys, raw.type)) {
      return fail("INVALID_COMMAND", "Unknown NPC command or fields.");
    }
    const mansion = raw.type === "MOVE_NPC_HOME" && raw.homeTileId === MANSION_TILE_ID;
    const expected = ["type", "expectedRevision", ...keys[raw.type], ...(mansion ? ["roomId"] : [])];
    if (!hasWeeklyKeys(raw, expected) || typeof raw.npcId !== "string" ||
        (raw.type === "ASSIGN_NPC" && typeof raw.tileId !== "string") ||
        (raw.type === "MOVE_NPC_HOME" && typeof raw.homeTileId !== "string") || (mansion && typeof raw.roomId !== "string")) {
      return fail("INVALID_COMMAND", "Unknown NPC command or fields.");
    }
    if (raw.expectedRevision !== session.city.revision) return fail("STALE_COMMAND", "The plan changed. Refresh the action before retrying.");
    if (session.city.phase === "report") return fail("FORBIDDEN", "Read the report, then choose Plan next week.");
    if (!isNpcWorldSessionState(session)) return fail("INVALID_STATE", "World session is invalid; nothing was changed.");
    // Keep command/revision/phase errors ahead of the full NPC-session check, as before.
    return applyWorldNpcCommand(session, raw);
  } catch { return fail("INVALID_STATE", "The NPC action failed validation; the original session was preserved."); }
}

// City commands for an NPC session: a post whose tile was replaced or lost its slot is cleared in the same result.
export function executeWorldNpcCityCommand(session: unknown, raw: unknown,ctx?:ItemWeekContext,levyPenalty=0,mansion?:MansionWeekCharge): WorldNpcCityResult {
  const fail = (code: string, message: string): WorldNpcCityResult => ({ success: false, error: { code, message } });
  try {
    if (!hasWeeklyKeys(session, ["city", "outside", "npcs"]) || !isTileTrialState(session.city) || !isWorldNpcList(session.npcs, session.city)) return fail("INVALID_STATE", "World session is invalid; nothing was changed.");
    // Outside rules live in the Planning-only session validator; pair outside with a fresh Planning
    // city so only outside is judged, while the live city (Planning or Report) is checked above.
    if (!isWorldSessionState({ city: createSocietyState(), outside: session.outside })) return fail("INVALID_STATE", "World session is invalid; nothing was changed.");
    return applyWorldNpcCityCommand({ city: session.city, outside: session.outside as NpcWorldSessionState['outside'], npcs: session.npcs }, raw, ctx, levyPenalty, mansion, true);
  } catch { return fail("EXECUTION_ERROR", "The action failed validation; the original session was preserved."); }
}
