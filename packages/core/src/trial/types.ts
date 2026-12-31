import type { CrisisCardKind, CrisisStage, CrisisState } from './crisis.js';
import type { ResearchTopic } from './outside.js';
import type { OrderState } from './order.js';
import type { SocietyState } from './society.js';
import type { CanonicalGameState, WeeklyStocks } from "../domain/canonical-state.js";
import type { GoodsStock } from './goods-stock.js';
import type { LawId } from './law.js';
import type { SocietyClassKey } from './society.js';
import type { ItemGoal } from './items.js';
import type { MansionWeekReport } from '../mansion/effects.js';
import type { InteractionReport } from '../interaction/types.js';

export type SocietyWallRing = 1 | 2 | 3 | 4;

export interface LawWeekReport {
 inForce: LawId[];
 costs: {lawId:LawId;goldMilli:number}[];
 unfunded: LawId[];
 incomeMilli:number;
 promise:{group:SocietyClassKey;lawId:LawId;outcome:'kept'|'broken'}|null;
}

export interface TrialBuilding { typeId: string; level: number; workers: number; enabled: boolean }
export interface TrialTile { id: string; terrain: string; building: TrialBuilding | null }
export interface TileTrialState {
  goodsStock?: GoodsStock;
  society?: SocietyState;
  world: CanonicalGameState;
  revision: number;
  phase: "planning" | "report";
  tiles: TrialTile[];
  happiness: number;
}
export interface CrisisReport {
 stageBefore: CrisisStage; stageAfter: CrisisStage; hungry: boolean;
 hungerStreak: number; calmStreak: number; weeksInStage: number;
 promise: { stage: CrisisCardKind; result: 'kept' | 'broken' | 'pending'; tensionDelta: number; authorityDelta: number } | null;
 cardOpened: CrisisCardKind | null; lastChoice: CrisisState['lastChoice']; tensionBefore: number; tensionAfter: number;
}
export interface CrimeEventReport {
 betrayer?:string;
 standingBefore:number; standingAfter:number; chancePercent:number;
 event:null | {kind:'robbery'|'smear'|'raid'|'assassination';severity:'minor'|'serious'|'severe';target?:keyof OrderReport['theftMilli'];lossMilli?:number;soldiersKilled?:number;soldiersSaved?:number;outcome?:'foiled'|'wounded'|'killed'|'saved';standingLoss?:number;authorityLoss?:number};
 lordHealthLoss:number;
 wifeSaved?: { id: string; name: string };
}
export type HomeRobberyReport =
  | { outcome: 'pending'; excessMilli: number }
  | { outcome: 'pay' | 'chase-success' | 'chase-failure' | 'let-go'; excessMilli: number; lossMilli: number };
export type HomeRobberyResolution = Exclude<HomeRobberyReport, { outcome: 'pending' }> & { week: number };

export interface PurseWeekReport {
  robbery?: Readonly<HomeRobberyReport>;
  levyPercent: number;
  levyDueMilli: number;
  levyPaidMilli: number;
  donationsMilli: number;
  donationGoldMilli: number;
  moneyAfterMilli: number;
}
export interface TileTrialReport {
  garrison?: { tileId: string; volunteers: number; guardsSigned: number; soldiers: number; paused: boolean }[];
  newLeads?: { tileId: string; npcId: string }[];
  interactions?: Readonly<InteractionReport>;
  mansion?: Readonly<MansionWeekReport>;
  purse?: Readonly<PurseWeekReport>;
  items: ItemWeekReport;
  npcLife?: { exhausted: string[]; recovered: string[]; birthdays: string[] };
  laws?: LawWeekReport;
  crimeEvent?: CrimeEventReport;
  crisis?: CrisisReport;
  order?: OrderReport;
  outside?: {
    producedMilli: {wood:number;iron:number;stone:number;wool:number;herbs:number;cloth:number};
    stocksBefore:{stone:number;wool:number;cloth:number;herbs:number};
    stocksAfter:{stone:number;wool:number;cloth:number;herbs:number};
    hospitalsIdle:string[];cleared:string[];researchCompleted:ResearchTopic[];exhausted:string[];
    spoiledMilli:Partial<Record<'food'|'wheat'|'wood'|'iron'|'goods'|'luxury'|'stone'|'wool'|'cloth'|'herbs',number>>;
  };
  society?: { classes: Record<'free' | 'makers' | 'luminaries' | 'merchants' | 'bound', {
    foodBps:number; goodsBps:number; luxuryBps:number|null; satisfactionBefore:number; satisfactionAfter:number;
    arrivals:number; trained:number; enslaved:number; debtBefore:number|null; debtAfter:number|null; notes:readonly string[];
  }>; eliteArrived:'makers'|'luminaries'|'merchants'|null; desperationBefore:number; desperationAfter:number; tensionBefore:number; tensionAfter:number; corruptionAfter:number };
  luxuryImportedMilli?: number;
  trainingGoldMilli?: number;
  goodsStock?: Readonly<{ openingMilli: number; producedMilli: number; distributedMilli: number; closingMilli: number;
    demandMilli: number; unmetMilli: number; capacityMilli: number; limitedBy: 'none' | 'stock' | 'capacity' }>;
  immigration?: Readonly<TrialImmigrationReport>;
  week: number;
  before: WeeklyStocks;
  after: WeeklyStocks;
  taxMilli: number;
  farmBatchGoldMilli: number;
  farmExtraUpkeepMilli: number;
  upkeepPaidMilli: number;
  unpaidUpkeepMilli: number;
  householdUpkeep?: { paidMilli: number; unpaidMilli: number };
  household?: HouseholdReport;
  camp?: import('../camp/types.js').CampReport;
  foodDemandMilli: number;
  foodConsumedMilli: number;
  happinessBefore: number;
  happinessAfter: number;
  goods: { demandMilli: number; servedMilli: number; fulfillmentBps: number; woodUsed: number; ironUsed: number; revenueMilli: number };
  activities: readonly string[];
}
export interface HouseholdReport {
  bought: string[];
  sold: string[];
  released: string[];
  left: string[];
  lotsToRivals: { source: 'auction-house' | 'slave-market'; priceMilli: number }[];
  wagesPaidMilli: number;
  unpaid: string[];
  notices: string[];
}
export interface ItemWeekReport {
  materials: {tileId:string;materialId:string;lost:boolean}[];
  found: {defId:string;stored:boolean;lost:boolean}|null;
  expired: string[];
  legendary: {goal:'calm'|'authority'|'week52'|'research';defId:string}|null;
  pendingLegendary?: ItemGoal[];
  hospitalOperated: boolean;
  regen: number;
  crafted?: {tileId:string;recipeId:string;output:string;place:'inventory'|'consumables'|'materials'|'storage'|'ready'}[];
  workshopsIdle?: string[];
}
export interface OrderReport {
 soldiers: number; garrisonSecurity: number;
 before: OrderState; targets: OrderState; after: OrderState;
 theftMilli: Partial<Record<'gold'|'food'|'wheat'|'wood'|'iron'|'stone'|'wool'|'cloth'|'herbs'|'goods'|'luxury',number>>;
 tensionAdded: number; satisfactionLost: number; taxModifierBps: number; taxDeltaMilli: number;
 arrivalsBudgetBefore: number; arrivalsBudgetAfter: number;
}
export interface TrialImmigrationReport {
  populationBefore: number; arrivals: number; populationAfter: number;
  target: number; usefulWorkerSlots: number; renewableFoodMilli: number;
  reason: "arrivals" | "zero-population" | "cohort-unavailable" | "no-capacity" | "food-shortage" | "upkeep-unpaid" | "target-unfunded" | "liquidity";
}
export type TileTrialResult = { success: true; nextState: TileTrialState; report?: Readonly<TileTrialReport> }
  | { success: false; state: unknown; error: { code: string; message: string } };
