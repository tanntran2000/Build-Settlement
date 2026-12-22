# D1 contracts proposed for release

Pinned base: `2d9baa377966e9c58cd86803076b909b25f4686d`. Plan/spec: `db1086da6a9446aff92db232d40a4dd134e49d1f`. These are design text, not implemented code. The plan wins at its seven documented differences. D1 introduces no weekly body effects, commands, clothing bonuses, sale modifiers or screens.

## Decision 2: final public TypeScript

```ts
// packages/core/src/condition/types.ts
import type { SexPart } from '../world/npc-life.js';
export interface PartCondition {
  wear: number; worn: number; permanent: boolean; load: number; careWeek: number | null;
}
export type BodyRegion = SexPart | 'armpit' | 'belly' | 'leg';
export interface NpcMark {
  region: BodyRegion; kind: 'bruise' | 'scratch'; untilWeek: number;
}
export interface NpcCondition {
  parts: Record<SexPart, PartCondition>;
  marks: NpcMark[];
  perfume: { kind: 'fresh' | 'rose'; untilWeek: number } | null;
  surgeryWeek: number | null;
  basics: { rags: boolean; bra: boolean; panties: boolean };
}
export type Scent = 'pleasant' | 'alluring' | 'heavy' | 'neutral';
```

`NpcMark.region` deliberately uses the plan's `BodyRegion` type, although the runtime invariant rejects `vagina`. This keeps Decision 2 byte-for-byte in meaning rather than silently narrowing its public type. `condition` is appended after `body` in `WorldNpc`; `strayed: boolean` is appended after `lastTier` in `NpcNtr`.

## Task D1.1: final catalog type and exports

```ts
// packages/core/src/condition/catalog.ts
import type { BodyRegion, NpcMark } from './types.js';
export interface NpcConditionCatalog {
  marker: 'TRIAL';
  wear: {
    levels: [number, number, number]; freeLoad: number; perLoad: number;
    actLoad: number; extraLoad: number; harassment: number; rest: number;
    restWorn: number; permanentWeeks: number; warnAt: number;
    pastPerCount: number; pastCap: number;
  };
  marks: {
    max: number; harassmentPercent: number; weeks: [number, number];
    kinds: NpcMark['kind'][]; regions: Exclude<BodyRegion, 'vagina'>[];
  };
  scent: {
    heavyMean: number; alluringMind: number; pleasantBelow: number;
    alluring: { consent: number; intimacyAffection: number; harassmentPercent: number };
  };
  exposure: { rags: number; partial: number; naked: number; braless: number; cap: number };
  lewd: {
    consent: number; alluringConsentMultiplier: number;
    light: { stress: number; obedience: number };
  };
  missing: {
    naked: { light: { stress: number; obedience: number }; middle: { stress: number }; dark: { arousal: number } };
    braless: { light: { stress: number } };
    pantieless: { light: { stress: number }; middle: { stress: number }; dark: { arousal: number } };
    lifelong: { trust: number; affection: number };
  };
  dateBeautyDivisor: number;
  harassment: { basePercent: number; perExposure: number; corruptionDivisor: number; capPercent: number; stress: number; darkStress: number };
  horny: { arousalMin: number; loyalAbove: number; requestMin: number; neglectWeeks: number; strayPercent: number; perWeekPercent: number; strayCapPercent: number; reliefDivisor: number };
  care: {
    ointment: { 'ointment-1': number; 'ointment-2': number; 'ointment-3': number };
    clearsPermanent: ('ointment-1' | 'ointment-2' | 'ointment-3')[];
    perfume: { 'fresh-perfume': 'fresh'; 'rose-perfume': 'rose' };
    perfumeWeeks: number; surgery: { priceMilli: number; stress: number };
  };
  sale: { levelBps: [number, number, number, number]; pleasantBps: number; heavyBps: number };
  workGroups: { field: string[]; labour: string[]; craft: string[]; trade: string[]; guard: string[]; care: string[] };
  text: { harassment: string; warn: string; permanent: string; exposed: string; stray: string };
}
export const NPC_CONDITION: NpcConditionCatalog;
// packages/core/src/data/validate.ts
export function validateNpcCondition(raw: unknown): NpcConditionCatalog;
```

The data equals Decision 1 exactly, including every number and string. `catalog.ts` imports the JSON and uses `deepFreeze(validateNpcCondition(json))`. `validate.ts` imports catalog types with `import type`, avoiding a runtime catalog/validator cycle. Validate every nested object's exact keys, dense nonempty unique choice arrays, finite safe integers, and closed ids. Signed deltas in `lewd.light` and `missing` remain signed; do not accidentally reject the negative obedience/trust/affection numbers. Percent fields are integer 0–100; divisors and durations are positive integers; levels are strictly ascending in 0–100; `warnAt < permanentWeeks`; `pastCap <= 100`; marks weeks are an ascending inclusive pair; sale BPS are nonnegative, with the four level factors nonincreasing. Work groups cover each of `NPC_MANAGER_BUILDING_TYPES` once, reject unknown/missing/repeated ids. These groups do not activate item behavior in D1.

Diagnostics are `npc-condition.json#<path>: <rule>`, not `#catalog.<path>`. Required placeholders: harassment `{names}`; warn/permanent `{name}` and `{part}`; exposed `{name}` and `{state}`; stray `{venue}`. Reject unknown placeholders too. Proposed exact rule phrases: `expected strictly ascending levels`, `expected integer in [0, 100]`, `expected ascending week range`, `unknown mark region`, `expected every manager building exactly once`, `expected nonincreasing levelBps`, `missing placeholder {name}` (substitute the actual missing token). Pin these complete messages in tests before implementation.

## Task D1.2: exports and invariants

```ts
// packages/core/src/condition/invariants.ts
import type { NpcCondition } from './types.js';
export function isNpcCondition(raw: unknown, week: number): raw is NpcCondition;
// packages/core/src/condition/rules.ts
import type { NpcBody } from '../ntr/types.js';
export function freshCondition(): NpcCondition;
export function conditionFromBody(body: NpcBody): NpcCondition;
export function wearLevel(wear: number): 1 | 2 | 3 | 4;
export function meanWear(condition: NpcCondition): number;
```

`isNpcCondition` returns false without throwing or invoking accessors. Week is a safe integer >= 1. Require exact plain-data keys at every level, dense marks, five exact part keys, wear integer 0–100, worn integer 0–3, permanent boolean and only true at wear >= 75, load safe integer >= 0, careWeek/surgeryWeek null or safe integers 1..week. Marks have exact `{region,kind,untilWeek}` keys, allowed non-genital regions, known kind, a safe untilWeek >= week, and at most five entries. Perfume is null or exact `{kind,untilWeek}` with fresh/rose and safe untilWeek >= week. Basics are exactly three booleans. No added requirement that a permanent part's `worn` must be zero: Decision 2 does not require it. Bounds for nullable week fields and perfume are explicit proposed interpretations for owner decision 4.

`freshCondition` allocates independent part objects, arrays and basics on each call. Part order is hand, mouth, breast, vagina, ass. Each part is `{wear:0,worn:0,permanent:false,load:0,careWeek:null}`. Outer order is parts, marks, perfume, surgeryWeek, basics. `conditionFromBody` starts fresh, sums `how.together + how.cheating + how.shared` per part exactly once, caps at `pastCap` before unsafe multiplication (or uses BigInt), and sets `wear = min(60, 4 * total)`. Do not sum both `acts` and `how`, or infer a previous week from counters. It consumes no RNG. `wearLevel` uses data thresholds 25,50,75. `meanWear` is the arithmetic mean of five wears (no flooring; 1,0,0,0,0 gives 0.2).

`generateNpc` keeps its existing signature and calls `conditionFromBody` on the same body object it returns. `emptyNtr` keeps its signature and appends false. Every new export is re-exported by `core/src/index.ts`. No D2 functions are exported early.

## Task D1.3: exports and strict historical bridge

```ts
export const V18_RULESET = 'tile-society-18';
export function upgradeV18City(raw: unknown): TileTrialState | null;
export function upgradeV18WorldSession(raw: unknown): WorldSessionState | null;
export function upgradeV18NpcWorldSession(raw: unknown): NpcWorldSessionState | null;
export function upgradeV18Session(raw: unknown, week: number): CharacterLifeSessionState | null;
```

Return current v19 data or null, never a partial result. Use `captureSaveData` then `structuredClone` before writes. Require historical version and exact historical container/NPC/NTR key sets before adding anything. A v18 NPC must have exactly the old 11 keys through body; its NTR must have exactly the old 13 keys through lastTier. Reject an old record already containing condition or strayed rather than overwrite it. Preserve key order and append only strayed and condition. Add fresh condition (not conditionFromBody) to every already owned NPC, regardless of her body history. Set only society.rulesetId to v19; codecs write the current envelope marker separately. City-only and World inputs gain no NPC containers. Check supplied week equals saved city week for the life upgrader.

Frozen v17 -> v18 before chaining: `upgrade-v17.ts:15` currently assigns live SOCIETY_RULESET and `:23` calls live emptyNtr. Replace the former with literal `'tile-society-18'`, and use a private frozen `Omit<NpcNtr,'strayed'>` constructor with the exact 13-key v18 zero shape. Its NPC remains 11 keys, with no condition. Keep counter alias precedence and the historical Brothel refusal at `:14`. Its conversion helper calls a finish function returning `T | null`, rather than a current type predicate; finish through the matching upgradeV18* export. Never claim a frozen v18 intermediate is a live `WorldNpc` or `TileTrialState`.

No live v19 validator accepts that raw historical intermediate. After checking old closed keys, validate a detached augmented v19 view with live `isTileTrialState`, `isWorldSessionState`, `isNpcWorldSessionState`, or `isCharacterLifeSessionState`. That validates all unchanged old fields as well. `isNpcNtr` is used only after adding strayed; `isNpcBody`, `isNpcLife`, profile, player and bond validators have unchanged structural contracts. Do not temporarily weaken current validators to accept both shapes. Existing v14 -> v15 -> v16 -> v17 functions already delegate onward and need no product edit.

The private frozen NTR constructor is this exact closed shape (13 old keys):

```ts
type V18NpcNtr = Pick<NpcNtr,
  'lanes' | 'regulars' | 'sharing' | 'pleas' | 'caught' | 'lastView' |
  'planned' | 'choice' | 'discovered' | 'confrontations' | 'letGo' | 'boundaries' | 'lastTier'>;
function emptyV18Ntr(): V18NpcNtr {
  return { lanes: [{ id: 'strangers', live: 0, core: 0 }], regulars: [],
    sharing: { live: 0, core: 0 }, pleas: 0, caught: 0, lastView: null,
    planned: null, choice: null, discovered: [], confrontations: [],
    letGo: false, boundaries: {}, lastTier: 'pure' };
}
```

The matching finish mapping is City -> upgradeV18City, World -> upgradeV18WorldSession, NPC World -> upgradeV18NpcWorldSession, and life -> `next => upgradeV18Session(next, week)`. Intermediate `cityToV18` returns boolean on plain data rather than a live TileTrialState predicate. `convert` returns `finish(change(snapshot))` after safe capture/clone and catches failures to null. Type aliases and constructors stay private; only the five documented v18 exports are public.

## Validator entry points and error ownership

| Entry route (current source anchors) | Proposed validation and before -> after |
|---|---|
| `core/world/npc.ts:73-79` | Exact live 11 NPC keys and isNpcNtr/isNpcBody -> 12 keys, isNpcNtr with strayed, isNpcCondition(condition, city.world.week). Historical household branch remains its old keys. Planned-event bond gate is unchanged until D2. |
| `persistence/character-life-save.ts:38-46,58-74` | Current v18 strict serialize/deserialize -> current v19 strict; add explicit V18 version route through upgradeV18Session, then complete life validator. Keep existing error strings. Old malformed v18 maps to OLD as other historical upgrades do; malformed v19 maps to INVALID_STATE. |
| `persistence/world-session-save.ts:66-75` | Supported V14..V17 list -> V14..V18; upgradeV18WorldSession finishes with complete World validator. |
| `persistence/session-records.ts:21-29,78,103,179-234` | Add v18 city/item/player/bond/version branches. Original V18 rows remain historical while rebuilding. Per-candidate v18 roster uses upgradeV18NpcWorldSession, and full rebuilt v18 session uses upgradeV18Session. Current v19 candidates use strict live roster validation; preserve StoreRecordError refs. Read world:bonds for v18 as for v17/current, not an invented empty row. |
| `ui/character-life-session.ts:43-55,98,109` | Add V18 to direct-load dispatch and both local/legacy preservation lists; final complete validator still runs before replacing state. Do not rewrite old rows or legacy text on read. |
| `ui/world-npc-session.ts:13`, `ui/world-session.ts:12` | Add explicit V18 upgrade branches, retain revision bump and final validators. |
| `simulation/__tests__/guard-bot/properties.ts:58-68,91-145` | Add condition and strayed checks to its independent oracle and a tampering self-test; do not add body behavior or change the gate. |

`recoverV18NtrPlans` at `character-life-save.ts:18-35` currently corrects only obsolete event-part plans on an owned copy, validates everything, then clears that plan/choice. Preserve that existing compatibility policy for historical v18 and current saves, with current validation applied after v19 augmentation. Valid planned events, pending refusals, choice, caught, lastView, bonds, stock and lot raises are preserved exactly. Do not extend recovery to arbitrary corrupt condition fields. Cover portable, stored and direct UI routes separately; do not discard the returned recovered copy.
