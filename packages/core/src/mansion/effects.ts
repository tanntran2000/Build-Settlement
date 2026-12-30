import { npcBeds, trialBuilding } from '../trial/catalog.js';
import { applyDifficulty, difficultyProfile } from '../trial/difficulty.js';
import type { TileTrialState } from '../trial/types.js';
import { MANSION_CATALOG, type EffectKind } from './catalog.js';
import { mansionLevel, mansionResidentRole, trainingYard, MANSION_TILE_ID } from './rules.js';
import { MANSION_ROLES, type MansionRole, type MansionRoom } from './types.js';
import type { WorldNpc } from '../world/npc.js';
import type { SkillKey } from './types.js';
import type { MansionNeedsReport } from './needs.js';
import { compileFurniture, compileNpcFurniture, furnitureDelta, furnitureForNpc, type RoomFurniture } from './furniture.js';
import { REQUIRED_SKILLS } from '../domain/gamestate.js';

const fullBps = 10_000;
type EffectAmounts = Partial<Record<EffectKind, number>>;
type CatalogEffects = typeof MANSION_CATALOG.roles.maid.effects;

function sumEffects(rows: CatalogEffects, level: number): EffectAmounts {
  const amounts: EffectAmounts = {};
  for (const row of rows) if (row.level <= level) amounts[row.kind] = (amounts[row.kind] ?? 0) + row.amount;
  return amounts;
}

const roomLevels = new Map(Object.entries(MANSION_CATALOG.roomTypes).map(([id, type]) =>
  [id, type.upkeepMilli.map((_, index) => sumEffects(type.effects, index + 1))] as const));
const roleEffects = new Map(MANSION_ROLES.map(role => [role, sumEffects(MANSION_CATALOG.roles[role].effects, 1)]));

export interface MansionWeekReport extends MansionNeedsReport {
  training: { id: string; skill: SkillKey; gain: number }[];
  comfortSupply: number;
  comfortNeed: number;
  upkeepMilli: number;
  upkeepPaid: boolean;
  authority: number;
}

export interface MansionTerms {
  furniture: readonly RoomFurniture[];
  npcFurniture: ReturnType<typeof compileNpcFurniture>;
  playerFurnitureSkills: readonly number[];
  trainingRoom?: MansionRoom;
  comfortNeed: number;
  plain: MansionEffects;
  paid: MansionEffects;
  buildingUpkeepMilli: number;
  roomUpkeepMilli: number;
  upkeepFactors: readonly { source: string; bps: number }[];
  upkeepMilli: number;
  effectsByRoom: ReadonlyMap<string, EffectAmounts>;
  intimateNpcEffects: Readonly<{ obedience: number; fear: number; resentment: number }>;
  wife?: { id: string; name: string };
}

export interface MansionPurseTerms {
  safeAmount: Readonly<{ guard: number; captain: number; vault: number; accountant: number }>;
  robberyChanceBps: number;
  chaseSuccessBps: number;
  vaultLossCapBps: number | undefined;
}

interface MansionEffects extends MansionPurseTerms {
  comfortSupply: number;
  fatalChanceBps: number;
  authority: number;
  playerStressRelief: number;
  playerArousalRelief: number;
  playerRegen: number;
}

type MansionHousehold = { city: TileTrialState; npcs: readonly WorldNpc[] };

type StaffCount = { count: number; fit: number };
const newStaffCount = (): StaffCount => ({ count: 0, fit: 0 });

function staffWeightBps(staff: StaffCount, paid: boolean): number {
  return staff.count * fullBps + (paid ? staff.fit * (MANSION_CATALOG.fitMultiplierBps - fullBps) : 0);
}

const bps = BigInt(fullBps);
const leadershipScale = bps ** 3n;
const boostedLeadershipScale = leadershipScale ** 2n;
const roleScale = bps * leadershipScale * boostedLeadershipScale;
const plainRoleScale = leadershipScale * boostedLeadershipScale;

function leadershipExtra(staff: StaffCount, role: MansionRole, roomBonus: number | undefined, paid: boolean): bigint {
  const bonus = Math.max(0, (roleEffects.get(role)!.roleBonusBps ?? fullBps) - fullBps);
  const roomBps = paid ? (roomBonus ?? fullBps) : fullBps;
  return BigInt(staffWeightBps(staff, paid)) * BigInt(bonus) * BigInt(roomBps);
}

function roleTerm(role: MansionRole, kind: EffectKind, weight: bigint): bigint {
  return weight * BigInt(roleEffects.get(role)![kind] ?? 0);
}

const floorRoles = (numerator: bigint) => Number(numerator / roleScale);

function upkeepWithFactors(milli: number, factors: readonly number[]): number {
  const [first, ...rest] = factors;
  if (first === undefined) return milli;
  if (!rest.length) return applyDifficulty(milli, first);
  const numerator = factors.reduce((product, bps) => product * BigInt(bps), BigInt(milli));
  const result = Number(numerator / (BigInt(fullBps) ** BigInt(factors.length)));
  if (!Number.isSafeInteger(result)) throw Error('Mansion upkeep overflow.');
  return result;
}

export function mansionRoomUpkeepMilli(room: Pick<MansionRoom, 'typeId' | 'level'>): number {
  return MANSION_CATALOG.roomTypes[room.typeId].upkeepMilli[room.level - 1];
}

export function mansionTerms({ city, npcs }: MansionHousehold, absent?:ReadonlySet<string>): MansionTerms | undefined {
  const level = mansionLevel(city);
  if (!level || !city.society) return;
  const effectsByRoom = new Map<string, EffectAmounts>();
  const roomTypes = new Map<string, string>();
  const roomBonuses = new Map<string, number>();
  const presentTypes = new Set<string>();
  const staff: Record<MansionRole, StaffCount> = {
    maid: newStaffCount(), 'head-maid': newStaffCount(), guard: newStaffCount(), captain: newStaffCount(), accountant: newStaffCount(),
    fucktoy: newStaffCount(), concubine: newStaffCount(), wife: newStaffCount(),
  };
  const upkeepFactors: { source: string; bps: number }[] = [];
  const difficultyBps = difficultyProfile(city.society.difficulty).upkeepBps;
  if (difficultyBps !== fullBps) upkeepFactors.push({ source: 'Difficulty', bps: difficultyBps });
  let roomUpkeepMilli = 0, roomComfort = 0, roomAuthority = 0, roomSafe = 0;
  let chaseSuccessBps = 0, robberyChanceBps = 0, roomFatal = 0;
  let roomStressRelief = 0, roomArousalRelief = 0;
  const intimateNpcEffects = { obedience: 0, fear: 0, resentment: 0 };
  let vaultLossCapBps: number | undefined;
  const furniture = compileFurniture(city.society.mansion.rooms);
  const npcFurniture = compileNpcFurniture(furniture, npcs);
  const playerFurnitureSkills = furniture.length ? REQUIRED_SKILLS.map(skill => furnitureDelta(furniture.reduce((sum, row) =>
    sum + (row.trainees ? row.amounts[`skillGrowth:${skill}`] ?? 0n : 0n), 0n))) : [];
  let furnitureRegen = 0;
  for (const row of furniture) {
    roomComfort += furnitureDelta(row.amounts.comfort);
    roomArousalRelief += furnitureDelta(row.amounts.playerArousalRelief);
    furnitureRegen += furnitureDelta(row.amounts.playerRegen);
  }
  for (const room of city.society.mansion.rooms) {
    const effects = roomLevels.get(room.typeId)![room.level - 1];
    presentTypes.add(room.typeId);
    effectsByRoom.set(room.id, effects);
    roomTypes.set(room.id, room.typeId);
    roomUpkeepMilli += mansionRoomUpkeepMilli(room);
    roomComfort += effects.comfort ?? 0;
    roomAuthority += effects.authority ?? 0;
    roomSafe += effects.safeAmountMilli ?? 0;
    roomFatal += effects.fatalChanceBps ?? 0;
    roomStressRelief += effects.playerStressRelief ?? 0;
    roomArousalRelief += effects.playerArousalRelief ?? 0;
    intimateNpcEffects.obedience += effects.npcObedience ?? 0;
    intimateNpcEffects.fear += effects.npcFear ?? 0;
    intimateNpcEffects.resentment += effects.npcResentment ?? 0;
    chaseSuccessBps += effects.chaseSuccessBps ?? 0;
    robberyChanceBps += effects.robberyChanceBps ?? 0;
    if (effects.vaultLossCapBps !== undefined)
      vaultLossCapBps = Math.min(vaultLossCapBps ?? fullBps, effects.vaultLossCapBps);
    if (effects.upkeepBps !== undefined)
      upkeepFactors.push({ source: MANSION_CATALOG.roomTypes[room.typeId].name, bps: effects.upkeepBps });
    if (effects.roleBonusBps !== undefined) roomBonuses.set(room.typeId, effects.roleBonusBps);
  }
  let residentCount = 0;
  let wife: MansionTerms['wife'];
  for (const { household, character, raiders } of npcs) {
    if (household.home !== MANSION_TILE_ID) continue;
    residentCount++;
    if(absent?.has(character.id) || raiders?.wornOutUntil!==null && raiders?.wornOutUntil!==undefined && city.world.week<raiders.wornOutUntil)continue;
    const role = mansionResidentRole(household);
    if (role === null) continue;
    if (role === 'wife') wife = { id: character.id, name: character.name };
    const fitRoom = MANSION_CATALOG.roles[role].fitRoom;
    const count = staff[role];
    count.count++;
    const functionFit = MANSION_CATALOG.roomTypes[fitRoom].kind === 'function' && presentTypes.has(fitRoom);
    if (role === 'fucktoy' || functionFit || (household.room !== null && roomTypes.get(household.room) === fitRoom)) count.fit++;
  }
  const accountant = roleEffects.get('accountant')!;
  const accountantNpc = npcs.find(npc => mansionResidentRole(npc.household) === 'accountant' && npc.household.home === MANSION_TILE_ID && !absent?.has(npc.character.id) &&
    (npc.raiders?.wornOutUntil===null || npc.raiders?.wornOutUntil===undefined || city.world.week>=npc.raiders.wornOutUntil));
  const penExtra = accountantNpc ? (furnitureForNpc(furniture, accountantNpc).roleBonusBps ?? 0n) / bps : 0n;
  const accountantFurnitureBps = bps + penExtra;
  const discount = fullBps - (accountant.upkeepBps ?? fullBps);
  if (staff.accountant.count && discount)
    upkeepFactors.push({ source: MANSION_CATALOG.roles.accountant.name, bps: Math.max(0, fullBps - Number(
      BigInt(staffWeightBps(staff.accountant, true)) * BigInt(discount) * accountantFurnitureBps / (bps * bps))) });
  const terms = (paid: boolean): MansionEffects => {
    const leadership = (role: MansionRole) => leadershipExtra(staff[role], role, roomBonuses.get(MANSION_CATALOG.roles[role].fitRoom), paid);
    const wifeBonus = leadershipScale + leadership('wife');
    // Keep fit, Wife and staff leadership at their common scale until the final floor.
    const staffWeight = (role: MansionRole, leader?: MansionRole) => BigInt(staffWeightBps(staff[role], paid))
      * wifeBonus * (boostedLeadershipScale + (leader ? leadership(leader) * wifeBonus : 0n));
    const guardWeight = staffWeight('guard', 'captain');
    const captainWeight = staffWeight('captain');
    const accountantWeight = BigInt(staffWeightBps(staff.accountant, paid)) * plainRoleScale * (paid ? accountantFurnitureBps : bps) / bps;
    const concubineWeight = staffWeight('concubine');
    const fucktoyWeight = staffWeight('fucktoy');
    const wifeWeight = BigInt(staffWeightBps(staff.wife, paid)) * plainRoleScale;
    const comfortSupply = floorRoles(roleTerm('maid', 'comfort', staffWeight('maid', 'head-maid'))
      + roleTerm('head-maid', 'comfort', staffWeight('head-maid'))) + (paid ? roomComfort : 0);
    const fatal = floorRoles(roleTerm('guard', 'fatalChanceBps', guardWeight) + roleTerm('captain', 'fatalChanceBps', captainWeight));
    const fatalChanceBps = fatal + (paid && (staff.guard.count || staff.captain.count) ? roomFatal : 0);
    const relief = (kind: 'playerStressRelief' | 'playerArousalRelief') => floorRoles(
      roleTerm('fucktoy', kind, fucktoyWeight) + roleTerm('concubine', kind, concubineWeight) + roleTerm('wife', kind, wifeWeight),
    );
    return {
      comfortSupply, fatalChanceBps,
      authority: floorRoles(roleTerm('accountant', 'authority', accountantWeight) + roleTerm('concubine', 'authority', concubineWeight)) + (paid ? roomAuthority : 0),
      playerStressRelief: relief('playerStressRelief') + (paid ? roomStressRelief : 0),
      playerArousalRelief: relief('playerArousalRelief') + (paid ? roomArousalRelief : 0),
      playerRegen: staff.concubine.count * MANSION_CATALOG.concubineRegen + (paid ? furnitureRegen : 0),
      safeAmount: {
        guard: floorRoles(roleTerm('guard', 'safeAmountMilli', guardWeight)),
        captain: floorRoles(roleTerm('captain', 'safeAmountMilli', captainWeight)),
        vault: paid ? roomSafe : 0,
        accountant: floorRoles(roleTerm('accountant', 'safeAmountMilli', accountantWeight)),
      },
      chaseSuccessBps: paid ? chaseSuccessBps : 0,
      robberyChanceBps: paid ? robberyChanceBps : 0,
      vaultLossCapBps: paid ? vaultLossCapBps : undefined,
    };
  };
  const plain = terms(false), paid = terms(true);
  const comfortNeed = residentCount * MANSION_CATALOG.calibration.comfortPerResident;
  if (paid.comfortSupply < comfortNeed)
    upkeepFactors.push({ source: 'Comfort shortfall', bps: MANSION_CATALOG.comfortShortUpkeepBps });
  const buildingUpkeepMilli = level * trialBuilding('mansion')!.upkeepMilli;
  return {
    comfortNeed, plain, paid, buildingUpkeepMilli, roomUpkeepMilli, upkeepFactors,
    upkeepMilli: upkeepWithFactors(buildingUpkeepMilli + roomUpkeepMilli, upkeepFactors.map(factor => factor.bps)),
    effectsByRoom, intimateNpcEffects, wife, furniture, npcFurniture, playerFurnitureSkills, trainingRoom: trainingYard(city),
  };
}

export function homeUpkeepMilli(building: { typeId: string; level: number }, difficultyBps: number): number {
  return applyDifficulty(trialBuilding(building.typeId)!.upkeepMilli * building.level, difficultyBps);
}

export function mansionUpkeepFunded(city: TileTrialState, due: number, gold: number): boolean {
  const bps = difficultyProfile(city.society!.difficulty).upkeepBps;
  for (const { id, building } of city.tiles) {
    if (id === MANSION_TILE_ID) return gold >= due;
    if (!building || !npcBeds(building.typeId, building.level)) continue;
    const earlier = homeUpkeepMilli(building, bps);
    if (gold >= earlier) gold -= earlier;
  }
  return false;
}

export function mansionPlanningEffects(state: MansionHousehold, terms = mansionTerms(state)) {
  if (!terms) return;
  const { city } = state, { world } = city;
  const gold = world.settlements[world.activeSettlementId!].inventory.gold;
  return mansionUpkeepFunded(city, terms.upkeepMilli, gold) ? terms.paid : terms.plain;
}
