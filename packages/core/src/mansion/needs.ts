import { MANSION_CATALOG } from './catalog.js';
import type { PlayerNeeds } from './types.js';

interface NeedsInputs {
  week: number;
  lustPoints: number;
  stressRelief: number;
  arousalRelief: number;
  comfortShort: boolean;
  lightRoles: number;
  tavernOperated: boolean;
}

export interface MansionNeedsReport {
  stress: { before: number; after: number };
  arousal: { before: number; after: number };
  lust: number;
  lustRequirement: number;
  lustPoints: number;
  graceActive: boolean;
}

const clamp = (value: number) => Math.min(100, Math.max(0, value));
const lustDecile = (lust: number) => Math.floor(lust / 10);

export function lustRequirement(lust: number): number {
  return Math.min(MANSION_CATALOG.lustRequirementMax, lustDecile(lust) + 1);
}

export function stressPenalty(needs: PlayerNeeds, stress: number, week: number): number {
  const { stressPenaltyFrom, stressPenaltyMax } = MANSION_CATALOG;
  if (week < needs.graceEndsWeek || stress <= stressPenaltyFrom) return 0;
  return Math.floor(stressPenaltyMax * (stress - stressPenaltyFrom) / (100 - stressPenaltyFrom));
}

export function needsWeek(needs: PlayerNeeds, stress: number, inputs: NeedsInputs) {
  const { calibration, arousalPerWeek, arousalStressMax } = MANSION_CATALOG;
  const { lustPoints, week } = inputs;
  const { arousal, lust } = needs;
  const graceActive = week < needs.graceEndsWeek;
  const requirement = lustRequirement(lust);
  const arousalGain = graceActive ? 0 : arousalPerWeek + calibration.arousalPerLust * lustDecile(lust);
  const arousalAfter = clamp(arousal + arousalGain - inputs.arousalRelief);
  const pressure = graceActive ? 0
    : calibration.stressPerShortfall * Math.max(0, requirement - lustPoints)
      + Number(inputs.comfortShort) * calibration.comfortShortStress
      + Math.floor(arousalStressMax * arousalAfter / 100);
  const relief = lustPoints * calibration.stressReliefPerPoint + inputs.stressRelief
    + inputs.lightRoles * calibration.lightRoleStressRelief + Number(inputs.tavernOperated) * calibration.tavernStressRelief;
  const stressAfter = clamp(stress + pressure - relief);
  const penalty = -stressPenalty(needs, stress, week) || 0;
  const report: MansionNeedsReport = {
    stress: { before: stress, after: stressAfter },
    arousal: { before: arousal, after: arousalAfter },
    lust, lustRequirement: requirement, lustPoints, graceActive,
  };
  return {
    needs: { ...needs, arousal: arousalAfter },
    stress: stressAfter,
    penalty: { authority: penalty, security: penalty },
    report,
  };
}
