import tuningJson from '../data/tuning.json' with { type: 'json' };
import { deepFreeze, shipped } from '../data/freeze.js';
import type { validateTuning } from '../data/validate.js';
export const GOODS_STOCK_RULESET = 'tile-population-goods-01';
// Reversible IMPLEMENTATION TRIAL values, not owner-selected balance.
export const GOODS_STOCK_TRIAL = deepFreeze(shipped<ReturnType<typeof validateTuning>>(tuningJson).GOODS_STOCK_TRIAL);
export interface GoodsStock { rulesetId: typeof GOODS_STOCK_RULESET; amountMilli: number }
