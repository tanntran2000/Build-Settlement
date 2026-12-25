
import type { WorldMetadata } from "./gamestate.js";
import { createPopulationCohort, type PopulationCohort } from "./population.js";

export const WEEKLY_RESOURCE_KEYS = ["gold", "wheat", "food", "wood", "iron"] as const;
export type WeeklyResource = typeof WEEKLY_RESOURCE_KEYS[number];
export type WeeklyStocks = Record<WeeklyResource, number>;

// Society keeps stocks and cohorts on the settlement and one clock on the world.
export interface CanonicalSettlement {
  id: string; name: string; status: 'unexplored' | 'discovered' | 'active' | 'handoff' | 'legacy';
  cohorts: PopulationCohort[]; inventory: WeeklyStocks; foodProcessorOperational: boolean;
}
export interface CanonicalGameState {
  week: number;
  worldMetadata: WorldMetadata;
  settlements: Record<string, CanonicalSettlement>;
  activeSettlementId: string | null;
}

function dataRecordKeys(value: unknown): string[] | null {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  const prototype = Object.getPrototypeOf(value);
  if (prototype !== Object.prototype && prototype !== null) return null;
  const keys = Reflect.ownKeys(value);
  for (const key of keys) {
    const descriptor = Object.getOwnPropertyDescriptor(value, key);
    if (typeof key !== "string" || !descriptor?.enumerable || !("value" in descriptor)) return null;
  }
  return keys as string[];
}

function isDataRecord(value: unknown): value is Record<string, unknown> {
  return dataRecordKeys(value) !== null;
}

// With ordered set the keys must also come in this order.
export function hasWeeklyKeys(value: unknown, keys: readonly string[], ordered = false): value is Record<string, unknown> {
  try {
    const ownKeys = dataRecordKeys(value);
    return ownKeys !== null && ownKeys.length === keys.length && (ordered
      ? ownKeys.every((key, index) => key === keys[index])
      : keys.every(key => ownKeys.includes(key)));
  } catch { return false; }
}

// Copies validated, acyclic game data: plain records, dense arrays and simple values.
export function copyData<T>(value: T): T {
  if (value === null || typeof value !== "object") return value;
  if (Array.isArray(value)) return value.map(item => copyData(item)) as T;
  const copy: Record<string, unknown> = {};
  for (const key of Object.keys(value)) {
    const item = copyData((value as Record<string, unknown>)[key]);
    if (key === "__proto__") Object.defineProperty(copy, key, { value: item, enumerable: true, writable: true, configurable: true });
    else copy[key] = item;
  }
  return copy as T;
}
const nonempty = (value: unknown): value is string => typeof value === "string" && value.trim().length > 0;
const oneOf = (value: unknown, values: readonly string[]): boolean => typeof value === "string" && values.includes(value);
const COHORT_KEYS = ["id", "occupation", "socialClass", "legalStatus", "count", "averageHealth", "morale", "productivity", "resentment", "loyalty", "livingStandard"];

export function isCanonicalGameState(value: unknown): value is CanonicalGameState {
  try {
    if (!hasWeeklyKeys(value, ["week", "worldMetadata", "settlements", "activeSettlementId"]) ||
        !Number.isSafeInteger(value.week) || (value.week as number) < 1 ||
        !hasWeeklyKeys(value.worldMetadata, ["worldSeed", "gameVersion"]) ||
        !Number.isSafeInteger(value.worldMetadata.worldSeed) || !nonempty(value.worldMetadata.gameVersion) ||
        !isDataRecord(value.settlements) ||
        !(value.activeSettlementId === null || nonempty(value.activeSettlementId))) return false;
    let activeId: string | null = null;
    for (const [key, settlement] of Object.entries(value.settlements)) {
      if (!hasWeeklyKeys(settlement, ["id", "name", "status", "inventory", "cohorts", "foodProcessorOperational"]) ||
          typeof settlement.foodProcessorOperational !== "boolean" ||
          !nonempty(settlement.id) || key !== settlement.id || !nonempty(settlement.name) ||
          !oneOf(settlement.status, ["unexplored", "discovered", "active", "handoff", "legacy"]) ||
          !hasWeeklyKeys(settlement.inventory, WEEKLY_RESOURCE_KEYS) || !Array.isArray(settlement.cohorts)) return false;
      const inventory = settlement.inventory;
      if (!WEEKLY_RESOURCE_KEYS.every(resource => Number.isSafeInteger(inventory[resource]) && (inventory[resource] as number) >= 0)) return false;
      const cohortIds = new Set<string>();
      if (Reflect.ownKeys(settlement.cohorts).length !== settlement.cohorts.length + 1) return false;
      for (let index = 0; index < settlement.cohorts.length; index++) {
        const descriptor = Object.getOwnPropertyDescriptor(settlement.cohorts, String(index));
        if (!descriptor || !descriptor.enumerable || !("value" in descriptor)) return false;
        const cohort: unknown = descriptor.value;
        if (!hasWeeklyKeys(cohort, COHORT_KEYS) || !nonempty(cohort.id) || cohortIds.has(cohort.id) ||
            !Number.isSafeInteger(cohort.count) || (cohort.count as number) < 0 ||
            !oneOf(cohort.occupation, ["unassigned", "worker", "technician", "doctor", "farmer", "security", "manager", "trader", "advisor", "governor"]) ||
            !oneOf(cohort.legalStatus, ["citizen", "free_resident", "contract_bound", "enslaved", "prisoner", "outsider"]) ||
            !oneOf(cohort.livingStandard, ["starvation", "bare_survival", "decent", "comfortable", "luxurious"])) return false;
        createPopulationCohort(cohort as unknown as PopulationCohort);
        cohortIds.add(cohort.id);
      }
      if (settlement.status === "active") {
        if (activeId !== null) return false;
        activeId = settlement.id;
      }
    }
    return value.activeSettlementId === activeId;
  } catch { return false; }
}
