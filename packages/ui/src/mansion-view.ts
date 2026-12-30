import { projectMansionWeek } from './mansion-projection.js';
import {
  campResidents, canMoveToMansionRoom, isIntimateMansionRole, lustRequirement, mansionLevel, mansionPlanningEffects, mansionResidentRole, mansionRoleRefusal, mansionRoomUpkeepMilli, mansionTerms,
  SCENE_OPEN, sceneOpen, MANSION_CATALOG, MANSION_ROLE_REFUSALS, MANSION_ROLES, MANSION_ROOM_TYPES, MANSION_TILE_ID, roomBeds, safeAmountMilli, SUITE_MOVE_REFUSAL,
  type CharacterLifeSessionState, type PlayerCharacter, type TileTrialState, type WorldNpc,
} from '@haven/core';
import { formatMilli } from './milli-format.js';
import {
  canSpendMoney, furnitureBedInUse, furniturePlacementRefusal, furnitureResaleMilli, furnitureSlotsUsed, FURNITURE_REFUSALS,
  npcTrainingSkill, REQUIRED_SKILLS, trainingCount, trainingLimit, trainingCandidateRefusal, TRAINING_REFUSALS,
  type EffectKind,
} from '@haven/core';

const title = (value: string) => value[0].toUpperCase() + value.slice(1);
function furnitureEffect(kind: EffectKind, amount: number): string {
  if (kind.startsWith('skillGrowth:')) return title(kind.slice(12)) + ' growth +' + amount + '/week';
  if (kind === 'roleBonusBps') return 'Accountant effects +' + (amount - 10000) / 100 + '%';
  if (kind === 'npcMind') return 'Mind ' + Math.abs(amount) + ' toward ' + (amount < 0 ? 'Light' : 'Dark') + '/week';
  if (kind === 'playerArousalRelief') return 'Player Arousal relief ' + amount + '/week';
  if (kind === 'playerRegen') return 'Player regen +' + amount + '/week';
  if (kind === 'sexExpGrowth') return 'sexExp growth +' + amount + '/week';
  const names: Partial<Record<EffectKind, string>> = { npcStress: 'NPC Stress', npcJoy: 'Joy', npcHope: 'Hope', npcShame: 'Shame', npcObedience: 'Obedience', nutrition: 'Nutrition', comfort: 'Comfort' };
  return (names[kind] ?? kind) + ' ' + (amount < 0 ? '−' : '+') + Math.abs(amount) + '/week';
}

export function mansionFurnitureView(city: TileTrialState, npcs: readonly WorldNpc[], player: PlayerCharacter, roomId: string, locked: boolean, session?:CharacterLifeSessionState) {
  const rooms = city.society!.mansion.rooms, room = rooms.find(row => row.id === roomId)!;
  const lockReason = locked ? 'Plan next week to change furniture.' : '';
  const placementReason = (target: typeof room, id: string) => {
    const refusal = furniturePlacementRefusal(target, id);
    return refusal ? FURNITURE_REFUSALS[refusal] : '';
  };
  return {
    slots: { used: furnitureSlotsUsed(room), limit: MANSION_CATALOG.roomTypes[room.typeId].furnitureSlots[room.level - 1] },
    catalog: Object.entries(MANSION_CATALOG.furniture).map(([id, piece]) => ({
      id, name: piece.name, price: formatMilli(piece.priceMoneyMilli) + ' Money',
      fitRooms: piece.fitRooms.map(type => MANSION_CATALOG.roomTypes[type].name).join(', '),
      effects: piece.addsBed ? 'Adds 1 bed; no furniture slot.' : piece.effects.map(effect => furnitureEffect(effect.kind, effect.amount)).join('; ') + '.',
      hobby: piece.hobby?.replaceAll('_', ' ') ?? null,
      reason: lockReason || placementReason(room, id) || (canSpendMoney(player.purse, piece.priceMoneyMilli) ? '' :
        'Not enough Money.' + (player.purse.robbery ? ' Held for robbery: ' + formatMilli(player.purse.robbery.excessMilli) + ' Money.' : '')),
    })),
    placed: room.furniture.map((id, index) => {
      const reason = lockReason || (furnitureBedInUse(room, id, session?campResidents(session):npcs) ? FURNITURE_REFUSALS.BED_IN_USE : '');
      const refund = furnitureResaleMilli(id);
      const sellReason = reason || (player.purse.moneyMilli > Number.MAX_SAFE_INTEGER - refund ? 'The Money refund exceeds the safe balance limit.' : '');
      return { id, index, name: MANSION_CATALOG.furniture[id].name, reason, sellReason, resale: formatMilli(furnitureResaleMilli(id)) + ' Money',
        destinations: rooms.filter(target => target.id !== room.id).map(target => ({ id: target.id,
          name: MANSION_CATALOG.roomTypes[target.typeId].name + ' · ' + target.id, reason: reason || placementReason(target, id) })) };
    }),
  };
}

export function mansionSceneReason(session: CharacterLifeSessionState | undefined, npc: WorldNpc): string {
  if (!session || !sceneOpen(session, npc.character.id)) return '';
  if (session.city.phase !== 'planning') return 'Read the report, then choose Plan next week.';
  return session.player.actions.pending?.npcId === npc.character.id ? 'Answer the pending refusal first.' : SCENE_OPEN.message;
}

export function mansionTrainingView(city: TileTrialState, npcs: readonly WorldNpc[], player: PlayerCharacter, locked: boolean, session?: CharacterLifeSessionState) {
  const limit = trainingLimit(city);
  if (!limit) return { limit, used: 0, candidates: [] };
  const used = trainingCount(npcs, player.needs.trainingSkill);
  return { limit, used,
    candidates: [...npcs.map(npc => ({ id: npc.character.id, name: npc.character.name, skill: npcTrainingSkill(npc), npc,
      tenure: npc.household.home === MANSION_TILE_ID ? 'Trains until changed, cleared or she leaves.' : 'Trains this closing week; her saved city post resumes next week.' })),
    { id: 'player', name: 'Player', skill: player.needs.trainingSkill, npc: null, tenure: 'Trains until changed or cleared. Costs 1 action each week.' }]
      .map(candidate => ({ ...candidate, options: [null, ...REQUIRED_SKILLS].map(skill => {
        const refusal = trainingCandidateRefusal(used, limit, player.needs.trainingSkill, candidate.npc, skill);
        return { skill, name: skill ? title(skill) : 'None', reason: (candidate.npc ? mansionSceneReason(session, candidate.npc) : '') || (locked ? 'Plan next week to change training.' : refusal ? TRAINING_REFUSALS[refusal] : '') };
      }) })),
  };
}

type Cost = { gold: number; wood: number; iron: number };
const costLabel = ({ gold, wood, iron }: Cost) => formatMilli(gold) + ' Gold · ' + formatMilli(wood) + ' Wood · ' + formatMilli(iron) + ' Iron';
const moveMessages = {
  SUITE_ROLE_ONLY: SUITE_MOVE_REFUSAL,
  MANSION_FULL: 'The Mansion has no free bed.',
  ROOM_FULL: 'That room has no free bed.',
};

export function mansionRoleOptions(city: TileTrialState, npcs: readonly WorldNpc[], npc: WorldNpc, session?: CharacterLifeSessionState) {
  return [null, ...MANSION_ROLES].map(role => {
    const definition = role === null ? undefined : MANSION_CATALOG.roles[role];
    const refusal = mansionRoleRefusal(city, session?campResidents(session):npcs, npc, role);
    return {
      role,
      name: definition?.name ?? 'None',
      fitRoom: definition ? MANSION_CATALOG.roomTypes[definition.fitRoom].name : null,
      reason: mansionSceneReason(session, npc) || (refusal ? MANSION_ROLE_REFUSALS[refusal] : ''),
    };
  });
}

export function mansionNeedsView(player: PlayerCharacter, npcs: readonly WorldNpc[], week: number) {
  const { lust, arousal, graceEndsWeek } = player.needs;
  let points = 0;
  for (const { household } of npcs) {
    if (household.home !== MANSION_TILE_ID) continue;
    const role = mansionResidentRole(household);
    if (isIntimateMansionRole(role)) points += MANSION_CATALOG.lustPoints[role];
  }
  return { stress: player.character.emotions.stress, lust, arousal, points, requirement: lustRequirement(lust), graceWeeks: Math.max(0, graceEndsWeek - week) };
}

function mansionSummary(city: TileTrialState, npcs: readonly WorldNpc[], session?: CharacterLifeSessionState) {
  const state = { city, npcs }, terms = mansionTerms(state);
  const effects = mansionPlanningEffects(state, terms);
  if (!terms || !effects) return;
  const { security } = city.society!.order;
  const { difficulty } = city.society!;
  const gold = (label: string, milli: number) => ({ label, value: formatMilli(milli) + ' Gold' });
  const money = (label: string, milli: number) => ({ label, value: formatMilli(milli) + ' Money' });
  const safe = effects.safeAmount;
  const roomCharges = city.society!.mansion.rooms.flatMap(room => {
    const due = mansionRoomUpkeepMilli(room);
    const name = MANSION_CATALOG.roomTypes[room.typeId].name;
    return due ? [gold(name + ' · Level ' + room.level + ' (' + room.id + ')', due)] : [];
  });
  return {
    comfort: session ? (() => { const projection = projectMansionWeek(session);
      return projection ? (projection.charge.paid ? projection.terms.paid : projection.terms.plain).comfortSupply + ' / ' + projection.terms.comfortNeed : 'Unavailable this week'; })()
      : effects.comfortSupply + ' / ' + terms.comfortNeed,
    upkeep: [
      gold('Mansion building', terms.buildingUpkeepMilli),
      ...roomCharges,
      ...terms.upkeepFactors.map(({ source, bps }) => ({ label: source, value: '× ' + bps / 100 + '%' })),
      gold('Total due', terms.upkeepMilli),
    ],
    safeAmount: [
      money('Security and difficulty', safeAmountMilli(security, difficulty)),
      money('Guards', safe.guard), money('Captain', safe.captain), money('Vault', safe.vault),
      money('Accountant', safe.accountant), money('Total safe', safeAmountMilli(security, difficulty, effects)),
    ],
  };
}

export function mansionRoomChoices(city: TileTrialState, npcs: readonly WorldNpc[], npc: WorldNpc, session?: CharacterLifeSessionState) {
  return (city.society?.mansion.rooms ?? []).map(room => {
    const code = canMoveToMansionRoom(city, session?campResidents(session):npcs, npc, room);
    return { id: room.id, label: MANSION_CATALOG.roomTypes[room.typeId].name + ' · ' + room.id, reason: mansionSceneReason(session, npc) || (code ? moveMessages[code] : '') };
  });
}

export function mansionView(city: TileTrialState, npcs: readonly WorldNpc[], session?: CharacterLifeSessionState) {
  const mansion = city.society!.mansion;
  const level = mansionLevel(city);
  const locked = city.phase === 'report';
  const inventory = city.world.settlements[city.world.activeSettlementId!].inventory;
  const fundsReason = (cost: Cost) => inventory.gold < cost.gold ? 'There is not enough Gold for that room.'
    : inventory.wood < cost.wood || inventory.iron < cost.iron ? 'There is not enough Wood or Iron for that room.' : '';
  const builds = MANSION_ROOM_TYPES.map(id => {
    const type = MANSION_CATALOG.roomTypes[id];
    const reason = locked ? 'Plan next week to build rooms.'
      : !level || type.unlockLevel > level ? 'Needs Mansion level ' + type.unlockLevel
      : mansion.rooms.filter(room => room.typeId === id).length >= type.maxCount[level - 1] ? 'The Mansion has reached the limit for this room type.'
      : fundsReason(type.cost[0]);
    return { id, name: type.name, cost: costLabel(type.cost[0]), reason };
  });
  const rooms = mansion.rooms.map(room => {
    const type = MANSION_CATALOG.roomTypes[room.typeId];
    const cost = room.level === 3 ? undefined : type.cost[room.level];
    const upgradeReason = locked ? 'Plan next week to upgrade rooms.'
      : !cost ? 'That room is already level 3.' : fundsReason(cost);
    return { ...room, name: type.name, reportAccess: type.reportAccess, beds: roomBeds(room), ...(session?.camp.held.some(r=>!r.joined)?{occupied:campResidents(session).filter(n=>n.household.home===MANSION_TILE_ID&&n.household.room===room.id).length}:{}), residents: npcs.filter(npc => npc.household.room === room.id),
      upgradeCost: cost ? costLabel(cost) : null, upgradeReason };
  });
  return { builds, rooms, summary: mansionSummary(city, npcs, session) };
}
