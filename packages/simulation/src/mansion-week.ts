import { mansionResidentRole, MANSION_CATALOG, MANSION_TILE_ID, needsWeek, type MansionTerms, type MansionWeekReport, type PlayerCharacter, type WorldNpc } from '@haven/core';

// This receipt is local to one dispatch and never enters the city or save.
export interface MansionWeekCharge {
  terms: MansionTerms;
  paid?: boolean;
  stressPenalty?: number;
  tavernOperated?: boolean;
}

const clamp = (value: number) => Math.min(100, Math.max(0, value));

export function runMansionWeek(npcs: readonly WorldNpc[], player: PlayerCharacter, week: number,
  { terms, paid, tavernOperated = false }: MansionWeekCharge): Readonly<MansionWeekReport> {
  if (paid === undefined) throw Error('Mansion upkeep was not resolved.');
  let lustPoints = 0, lightRoles = 0;
  for (const npc of npcs) {
    if (npc.household.home !== MANSION_TILE_ID) continue;
    const effects = !paid || npc.household.room === null ? undefined : terms.effectsByRoom.get(npc.household.room);
    const relationship = npc.character.relationshipToPlayer;
    if (effects?.npcStress) npc.life.stress = clamp(npc.life.stress + effects.npcStress);
    if (effects?.npcAffection) relationship.affection = clamp(relationship.affection + effects.npcAffection);
    const role = mansionResidentRole(npc.household);
    if (role === 'fucktoy' || role === 'concubine' || role === 'wife') lustPoints += MANSION_CATALOG.lustPoints[role];
    if ((role === 'concubine' || role === 'wife') && relationship.affection >= MANSION_CATALOG.calibration.lightReliefAffectionMin) lightRoles++;
  }
  const effects = paid ? terms.paid : terms.plain;
  const needs = needsWeek(player.needs, player.character.emotions.stress, {
    week, lustPoints, lightRoles, tavernOperated,
    comfortShort: effects.comfortSupply < terms.comfortNeed,
    stressRelief: effects.playerStressRelief,
    arousalRelief: effects.playerArousalRelief,
  });
  player.needs = needs.needs;
  player.character.emotions.stress = needs.stress;
  return Object.freeze({
    comfortSupply: effects.comfortSupply,
    comfortNeed: terms.comfortNeed,
    upkeepMilli: terms.upkeepMilli,
    upkeepPaid: paid,
    authority: effects.authority,
    ...needs.report,
  });
}
