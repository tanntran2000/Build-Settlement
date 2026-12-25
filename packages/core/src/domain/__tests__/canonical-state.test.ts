import { describe, expect, expectTypeOf, it } from "vitest";
import { copyData, hasWeeklyKeys, isCanonicalGameState, type CanonicalGameState, type CanonicalSettlement } from "../canonical-state.js";

import type { PopulationCohort } from "../population.js";

function world(): CanonicalGameState {
  return { week: 1, worldMetadata: { worldSeed: 2026, gameVersion: "0.1.0" }, activeSettlementId: "haven", settlements: {
    haven: { id: "haven", name: "Haven", status: "active", foodProcessorOperational: true, inventory: { gold: 10000, wheat: 0, food: 4000, wood: 0, iron: 0 }, cohorts: [{
      id: "middle", occupation: "worker", socialClass: "common", legalStatus: "citizen", count: 100,
      averageHealth: 80, morale: 80, productivity: 80, resentment: 0, loyalty: 80, livingStandard: "decent",
    }] },
  } };
}
const invalidNumbers = [-1, 0.1, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1, "1000", null];

describe("canonical weekly world boundary", () => {
  it("accepts a canonical world without introducing an R1 date or root stocks", () => {
    expect(isCanonicalGameState(world())).toBe(true);

    expectTypeOf<CanonicalSettlement["cohorts"]>().toEqualTypeOf<PopulationCohort[]>();
  });
  it.each([null, [], 1, "world", {}, { week: 1, resources: { gold: 10000, food: 4000, wood: 0, iron: 0 } }])("rejects noncanonical root %j", value => {
    expect(isCanonicalGameState(value)).toBe(false);
  });
  it.each(["day", "currentDate", "resources", "extra"])("rejects parallel root field %s", key => {
    expect(isCanonicalGameState({ ...world(), [key]: 1 })).toBe(false);
  });
  it.each([0, ...invalidNumbers])("rejects invalid week %j", week => {
    expect(isCanonicalGameState({ ...world(), week })).toBe(false);
  });
  it.each([null, [], {}, { worldSeed: 1 }, { worldSeed: 1, gameVersion: "" }, { worldSeed: NaN, gameVersion: "a" }, { worldSeed: 1.5, gameVersion: "a" }, { worldSeed: Number.MAX_SAFE_INTEGER + 1, gameVersion: "a" }, { worldSeed: 1, gameVersion: "a", extra: 0 }])("rejects malformed metadata %j", worldMetadata => {
    expect(isCanonicalGameState({ ...world(), worldMetadata })).toBe(false);
  });
  it.each([null, [], "settlements", { haven: null }])("rejects malformed settlements %j", settlements => {
    expect(isCanonicalGameState({ ...world(), settlements })).toBe(false);
  });
  it.each(["id", "name", "status", "inventory", "cohorts", "foodProcessorOperational"])("requires settlement field %s", key => {
    const state = world(); delete (state.settlements.haven as unknown as Record<string, unknown>)[key];
    expect(isCanonicalGameState(state)).toBe(false);
  });
  it.each([{ id: "wrong" }, { name: " " }, { status: "future" }, { extra: 0 }, { week: 1 }, { resources: {} }])("rejects settlement defect %j", defect => {
    const state = world(); Object.assign(state.settlements.haven, defect);
    expect(isCanonicalGameState(state)).toBe(false);
  });
  it.each([null, [], {}, { gold: 0, food: 0, wood: 0 }, { gold: 0, food: 0, wood: 0, iron: 0, Water: 0 }, { gold: 0, food: 0, wood: 0, iron: 0, Goods: 0 }, { gold: 0, wheat: 0, food: 0, wood: 0, iron: 0, goods: 0 }])("rejects malformed inventory %j", inventory => {
    const state = world(); Object.assign(state.settlements.haven, { inventory });
    expect(isCanonicalGameState(state)).toBe(false);
  });
  it.each([null, 0, 1, "true", {}, undefined])("rejects invalid processor availability %j", foodProcessorOperational => {
    const state = world(); Object.assign(state.settlements.haven, { foodProcessorOperational });
    expect(isCanonicalGameState(state)).toBe(false);
  });
  it("accepts absent operational processor but does not migrate the old four-stock state", () => {
    const state = world(); state.settlements.haven.foodProcessorOperational = false;
    expect(isCanonicalGameState(state)).toBe(true);
    const old = world(); delete (old.settlements.haven.inventory as Partial<typeof old.settlements.haven.inventory>).wheat;
    expect(isCanonicalGameState(old)).toBe(false);
    expect(old.settlements.haven.inventory).not.toHaveProperty("wheat");
  });
  it.each(invalidNumbers)("rejects invalid stock %j for all five resources", value => {
    for (const key of ["gold", "wheat", "food", "wood", "iron"]) {
      const state = world(); Object.assign(state.settlements.haven.inventory, { [key]: value });
      expect(isCanonicalGameState(state)).toBe(false);
    }
  });
  it.each([null, [], 1, "", "missing", "toString"])("rejects invalid/dangling active pointer %j", activeSettlementId => {
    expect(isCanonicalGameState({ ...world(), activeSettlementId })).toBe(false);
  });
  it("accepts zero active only when the pointer and statuses agree", () => {
    expect(isCanonicalGameState({ ...world(), settlements: {}, activeSettlementId: null })).toBe(true);
    const state = world(); state.activeSettlementId = null;
    expect(isCanonicalGameState(state)).toBe(false);
    state.settlements.haven.status = "legacy";
    expect(isCanonicalGameState(state)).toBe(true);
    state.activeSettlementId = "haven";
    expect(isCanonicalGameState(state)).toBe(false);
  });
  it("rejects multiple active settlements and key/id mismatch", () => {
    const state = world(); state.settlements.other = { ...structuredClone(state.settlements.haven), id: "other", cohorts: [] };
    expect(isCanonicalGameState(state)).toBe(false);
    state.settlements.other.status = "legacy";
    expect(isCanonicalGameState(state)).toBe(true);
    state.settlements.other.id = "mismatch";
    expect(isCanonicalGameState(state)).toBe(false);
  });
  it.each([null, {}, "cohorts", [null], new Array(1)])("rejects malformed cohort array %j", cohorts => {
    const state = world(); Object.assign(state.settlements.haven, { cohorts });
    expect(isCanonicalGameState(state)).toBe(false);
  });
  it.each([{ id: " " }, { count: -1 }, { count: 0.1 }, { count: Number.MAX_SAFE_INTEGER + 1 }, { count: "100" }, { occupation: "future" }, { legalStatus: "future" }, { socialClass: "future" }, { livingStandard: "future" }, { averageHealth: NaN }, { morale: Infinity }, { productivity: 101 }, { resentment: -1 }, { loyalty: "80" }, { extra: 1 }])("rejects malformed cohort %j", defect => {
    const state = world(); Object.assign(state.settlements.haven.cohorts[0], defect);
    expect(isCanonicalGameState(state)).toBe(false);
  });
  it.each(["id", "occupation", "socialClass", "legalStatus", "count", "averageHealth", "morale", "productivity", "resentment", "loyalty", "livingStandard"])("requires cohort field %s", key => {
    const state = world(); delete (state.settlements.haven.cohorts[0] as unknown as Record<string, unknown>)[key];
    expect(isCanonicalGameState(state)).toBe(false);
  });
  it("allows the same cohort ID in a different settlement", () => {
    const state = world(); state.settlements.other = { ...structuredClone(state.settlements.haven), id: "other", status: "legacy" };
    expect(isCanonicalGameState(state)).toBe(true);
  });
  it("rejects duplicate cohort identities", () => {
    const state = world(); state.settlements.haven.cohorts.push({ ...state.settlements.haven.cohorts[0] });
    expect(isCanonicalGameState(state)).toBe(false);
  });
  it("rejects inherited, symbolic, hidden and accessor data without invoking getters", () => {
    expect(isCanonicalGameState(Object.create(world()))).toBe(false);
    expect(isCanonicalGameState({ ...world(), [Symbol("extra")]: 1 })).toBe(false);
    const state = world(); let reads = 0;
    Object.defineProperty(state.settlements.haven.inventory, "gold", { get() { reads++; throw new Error("getter"); }, enumerable: true });
    expect(isCanonicalGameState(state)).toBe(false); expect(reads).toBe(0);
    expect(isCanonicalGameState(Object.defineProperty(world(), "hidden", { value: 0 }))).toBe(false);
  });
  it("rejects invalid inactive settlement inventory and cohort data", () => {
    const state = world(); state.settlements.other = { ...structuredClone(state.settlements.haven), id: "other", status: "legacy" };
    state.settlements.other.inventory.food = -1;
    expect(isCanonicalGameState(state)).toBe(false);
    state.settlements.other.inventory.food = 0; state.settlements.other.cohorts[0].count = NaN;
    expect(isCanonicalGameState(state)).toBe(false);
  });
  it("rejects array extensions and indexed getters without reading them", () => {
    const state = world(); Object.assign(state.settlements.haven.cohorts, { extra: () => 1 });
    expect(isCanonicalGameState(state)).toBe(false);
    const next = world(); let reads = 0;
    Object.defineProperty(next.settlements.haven.cohorts, "0", { get() { reads++; return world().settlements.haven.cohorts[0]; }, enumerable: true });
    expect(isCanonicalGameState(next)).toBe(false); expect(reads).toBe(0);
  });
  it("accepts zero cohorts, empty idle world, safe stock/week boundaries and frozen input", () => {
    const state = world(); state.week = Number.MAX_SAFE_INTEGER;
    state.settlements.haven.inventory.gold = Number.MAX_SAFE_INTEGER; state.settlements.haven.cohorts = [];
    const before = structuredClone(state); Object.freeze(state.settlements.haven.inventory); Object.freeze(state);
    expect(isCanonicalGameState(state)).toBe(true); expect(state).toEqual(before);
  });
});

describe("weekly keys", () => {
  const plain = { a: 1, b: undefined };
  it("C3_K01 accepts exactly the given keys, in any order unless the order counts", () => {
    expect([hasWeeklyKeys(plain, ["a", "b"]), hasWeeklyKeys(plain, ["b", "a"]), hasWeeklyKeys(plain, ["a", "b"], true), hasWeeklyKeys(plain, ["b", "a"], true)]).toStrictEqual([true, true, true, false]);
    expect(hasWeeklyKeys(Object.assign(Object.create(null) as object, plain), ["a", "b"], true)).toBe(true); expect(hasWeeklyKeys({}, [])).toBe(true);
    for (const keys of [[], ["a"], ["a", "c"], ["a", "b", "c"], ["a", "toString"]]) expect(hasWeeklyKeys(plain, keys), keys.join()).toBe(false);
  });
  it("C3_K02 refuses everything that is not a plain record of enumerable data, without running a getter", () => {
    let read = 0;
    const odd: unknown[] = [null, undefined, 1, "a", [1], () => 1, new Date(), Object.create({ a: 1 }), Object.assign(Object.create({}) as object, { a: 1 }), { a: 1, [Symbol("s")]: 1 }, { [Symbol("s")]: 1 },
      Object.defineProperty({}, "a", { value: 1, enumerable: false }), Object.defineProperty({}, "a", { get: () => { read++; return 1; }, enumerable: true }), new Proxy({ a: 1 }, { ownKeys: () => { throw Error("trap"); } })];
    for (const [index, value] of odd.entries()) for (const ordered of [false, true]) expect(hasWeeklyKeys(value, ["a"], ordered), String(index)).toBe(false);
    expect(read).toBe(0);
  });
  it.each([false, true])("C3_F02 reads the keys once and judges that answer (ordered: %s)", ordered => {
    let reads = 0;
    const value = new Proxy({ a: 1 }, { ownKeys: () => { reads++; return ["a"]; } });
    expect(hasWeeklyKeys(value, ["a"], ordered)).toBe(true);
    expect(reads).toBe(1);
  });
  it("C3_F09 refuses a symbol in the first key read and keeps the answer for a list with a hole", () => {
    const mark = Symbol("first");
    expect(hasWeeklyKeys({ a: 1, [mark]: 1 }, ["a"])).toBe(false);
    let turn = 0;
    const late = new Proxy({ a: 1, [mark]: 1 }, { ownKeys: () => turn++ ? ["a", mark] : ["a"] });
    expect(hasWeeklyKeys(late, ["a"])).toBe(true); expect(hasWeeklyKeys({ a: 1 }, Array<string>(1))).toBe(true);
  });
  it.each([false, true])("S_K01 refuses a wrong key with the right key count (ordered: %s)", ordered => {
    expect(hasWeeklyKeys({ a: 1, c: 2 }, ["a", "b"], ordered)).toBe(false);
  });
  it("S_K02 preserves both answers for a key list with a hole", () => {
    expect([hasWeeklyKeys({ a: 1 }, Array<string>(1)), hasWeeklyKeys({ a: 1 }, Array<string>(1), true)]).toEqual([true, false]);
  });
});

describe("plain game data copy", () => {
  it.each(["record", "array"])("S_C05 reads %s entries without input methods, iterators or indexed getters", kind => {
    let reads = 0;
    const target = kind === "array" ? [{ value: 1 }] : { nested: { value: 1 } };
    const value = new Proxy(target, { get() { reads++; throw Error("input property read"); } });
    const copy = copyData(value);
    expect(copy).toStrictEqual(kind === "array" ? [{ value: 1 }] : { nested: { value: 1 } });
    expect(copy === value).toBe(false);
    expect(reads).toBe(0);
  });
  it.each(["record", "array"])("S_C05 throws for an accessor in a %s without calling it", kind => {
    let reads = 0;
    const value = kind === "array" ? [1] : { a: 1 };
    Object.defineProperty(value, kind === "array" ? "0" : "a", { get() { reads++; return 1; }, enumerable: true });
    expect(() => copyData(value)).toThrow();
    expect(reads).toBe(0);
  });
  it("S_C05 throws for a hole", () => {
    expect(() => copyData(new Array(1))).toThrow();
  });
  it("S_C05 throws for a listed record entry with no own descriptor", () => {
    const value = new Proxy({}, { ownKeys: () => ["missing"] });
    expect(() => copyData(value)).toThrow();
  });
  it("S_C02 detaches every depth and makes a frozen input writable without changing it", () => {
    const objects = (value: unknown): object[] => value !== null && typeof value === "object"
      ? [value, ...Object.values(value).flatMap(objects)] : [];
    const state = world(), before = structuredClone(state), originals = new Set(objects(state));
    for (const object of originals) Object.freeze(object);
    const copy = copyData(state), copied = objects(copy);
    expect(copy).toStrictEqual(before);
    expect(copied).toHaveLength(originals.size);
    for (const object of copied) {
      expect(originals.has(object)).toBe(false);
      expect(Object.isFrozen(object)).toBe(false);
    }
    copy.settlements.haven.inventory.gold = 1;
    copy.settlements.haven.cohorts[0].count = 2;
    copy.settlements.haven.cohorts.push({ ...copy.settlements.haven.cohorts[0], id: "new" });
    expect(copy.settlements.haven.cohorts).toHaveLength(2);
    expect(state).toStrictEqual(before);
  });

  it("S_C03 matches structuredClone for simple values, null prototypes and an own __proto__ key", () => {
    const withoutPrototype = Object.assign(Object.create(null) as Record<string, unknown>, { nested: { value: 1 } });
    const ownProto = Object.defineProperty({}, "__proto__", { value: { nested: [1] }, enumerable: true });
    for (const value of [null, undefined, -0, [], withoutPrototype, ownProto]) {
      expect(copyData(value)).toStrictEqual(structuredClone(value));
    }
    expect(Object.is(copyData(-0), -0)).toBe(true);
    expect(Object.getPrototypeOf(copyData(withoutPrototype))).toBe(Object.prototype);
    const copy = copyData(ownProto);
    expect(Object.getPrototypeOf(copy)).toBe(Object.prototype);
    expect(Object.hasOwn(copy, "__proto__")).toBe(true);
    expect(Object.getOwnPropertyDescriptor(copy, "__proto__")).toEqual({
      value: { nested: [1] }, enumerable: true, writable: true, configurable: true,
    });
  });
});
