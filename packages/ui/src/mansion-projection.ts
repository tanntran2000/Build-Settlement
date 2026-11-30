import {buildItemWeekContext, donationGoldMilli, levySatisfactionCost, mansionTerms, stressPenalty, type CharacterLifeSessionState} from '@haven/core';
import {payNpcWages} from '../../simulation/src/household-week.js';
import {runTileTrialWeek} from '../../simulation/src/tile-trial-week.js';
import type {MansionWeekCharge} from '../../simulation/src/mansion-week.js';

// Same opening and allocation as End Week, on detached city state. A valid save
// may still overflow during resolution; rendering must remain available.
export function projectMansionWeek(session: CharacterLifeSessionState) {
  try {
    const opening = payNpcWages(session).session, terms = mansionTerms(opening);
    if (!terms) return;
    const charge: MansionWeekCharge = {terms, stressPenalty: stressPenalty(opening.player.needs, opening.player.character.emotions.stress, opening.city.world.week)};
    const {purse} = opening.player;
    const report = runTileTrialWeek(structuredClone(opening.city), buildItemWeekContext(opening),
      levySatisfactionCost(purse.levyPercent, donationGoldMilli(purse.donatedThisWeekMilli, opening.city.society!.difficulty)), charge);
    return {opening, terms, charge, report};
  } catch { return undefined; }
}
