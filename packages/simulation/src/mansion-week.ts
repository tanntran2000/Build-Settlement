import { applyNpcFurnitureDeltas, REQUIRED_SKILLS, npcTrainingSkill, isIntimateMansionRole, mansionResidentRole, MANSION_CATALOG, MANSION_TILE_ID, needsWeek, type MansionTerms, type MansionWeekReport, type PlayerCharacter, type WorldNpc } from '@haven/core';

// This receipt is local to one dispatch and never enters the city or save.
export interface MansionWeekCharge {
  absentNpcIds?:ReadonlySet<string>;
  terms: MansionTerms;
  paid?: boolean;
  stressPenalty?: number;
  tavernOperated?: boolean;
}

const clamp = (value: number) => Math.min(100, Math.max(0, value));

export function runMansionWeek(npcs: readonly WorldNpc[], player: PlayerCharacter, week: number,
  { terms, paid, tavernOperated = false, absentNpcIds }: MansionWeekCharge, closingTerms = terms): Readonly<MansionWeekReport> {
  if (paid === undefined) throw Error('Mansion upkeep was not resolved.');
  let lustPoints = 0, lightRoles = 0;
  const training: MansionWeekReport['training'] = [];
  const yard = terms.trainingRoom;
  const gain = yard?.level === 3 ? MANSION_CATALOG.calibration.trainingLevelThreeGain : MANSION_CATALOG.calibration.trainingGainPerWeek;
  for (const npc of npcs) {
    if(absentNpcIds?.has(npc.character.id) || npc.raiders?.wornOutUntil!==null && npc.raiders?.wornOutUntil!==undefined && week<npc.raiders.wornOutUntil)continue;
    const skill = npcTrainingSkill(npc), before = skill ? npc.character.skills[skill] : 0;
    if (paid && closingTerms.furniture.length && (npc.household.home === MANSION_TILE_ID || skill !== null)) applyNpcFurnitureDeltas(npc, closingTerms.npcFurniture(npc));
    if (paid && yard && skill) {
      npc.character.skills[skill] = clamp(npc.character.skills[skill] + gain);
      training.push({ id: npc.character.id, skill, gain: npc.character.skills[skill] - before });
    }
    if (npc.household.home !== MANSION_TILE_ID) npc.household.training = null;
    if (npc.household.home !== MANSION_TILE_ID) continue;
    const effects = !paid || npc.household.room === null ? undefined : terms.effectsByRoom.get(npc.household.room);
    const relationship = npc.character.relationshipToPlayer;
    if (effects?.npcStress) npc.life.stress = clamp(npc.life.stress + effects.npcStress);
    if (effects?.npcAffection) relationship.affection = clamp(relationship.affection + effects.npcAffection);
    const role = mansionResidentRole(npc.household);
    if (!isIntimateMansionRole(role)) continue;
    lustPoints += MANSION_CATALOG.lustPoints[role];
    if (paid) {
      const { obedience, fear, resentment } = terms.intimateNpcEffects;
      npc.household.obedience = clamp(npc.household.obedience + obedience);
      relationship.fear = clamp(relationship.fear + fear);
      relationship.resentment = clamp(relationship.resentment + resentment);
    }
    if ((role === 'concubine' || role === 'wife') && relationship.affection >= MANSION_CATALOG.calibration.lightReliefAffectionMin) lightRoles++;
  }
  const effects = paid ? terms.paid : terms.plain;
  const closing = paid ? closingTerms.paid : closingTerms.plain;
  const needs = needsWeek(player.needs, player.character.emotions.stress, {
    week, lustPoints, lightRoles, tavernOperated,
    comfortShort: closing.comfortSupply < closingTerms.comfortNeed,
    stressRelief: closing.playerStressRelief,
    arousalRelief: closing.playerArousalRelief,
  });
  player.needs = needs.needs;
  player.character.emotions.stress = needs.stress;
  if (paid && yard && player.needs.trainingSkill) {
    const skill = player.needs.trainingSkill, before = player.character.skills[skill];
    if (closingTerms.furniture.length) {
      for (const [index, key] of REQUIRED_SKILLS.entries()) {
        player.character.skills[key] = clamp(player.character.skills[key] + closingTerms.playerFurnitureSkills[index] + (key === skill ? gain : 0));
      }
    } else {
      const next = clamp(before + gain);
      if (next !== before) player.character.skills[skill] = next;
    }
    training.push({ id: 'player', skill, gain: player.character.skills[skill] - before });
  }
  return Object.freeze({
    comfortSupply: effects.comfortSupply,
    comfortNeed: terms.comfortNeed,
    upkeepMilli: terms.upkeepMilli,
    upkeepPaid: paid,
    authority: effects.authority,
    ...needs.report,
    training,
  });
}
