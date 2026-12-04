import { isTileTrialState, type ItemWeekContext, type TileTrialResult } from '@haven/core';
import { applyTileTrialCommand } from './tile-trial-apply.js';
import type { MansionWeekCharge } from './mansion-week.js';

export function executeTileTrialCommand(state: unknown, raw: unknown, ctx?: ItemWeekContext, occupiedHomeTileIds?: ReadonlySet<string>, levyPenalty = 0, mansion?: MansionWeekCharge): TileTrialResult {
  const fail = (code: string, message: string): TileTrialResult => ({ success: false, state, error: { code, message } });
  try {
    if (!isTileTrialState(state) || !state.society || !state.goodsStock) return fail("INVALID_STATE", "Trial state is invalid; nothing was changed.");
    return applyTileTrialCommand(state, raw, ctx, occupiedHomeTileIds, levyPenalty, mansion, true);
  } catch { return fail("EXECUTION_ERROR", "The action failed validation or safe arithmetic; the original state was preserved."); }
}
