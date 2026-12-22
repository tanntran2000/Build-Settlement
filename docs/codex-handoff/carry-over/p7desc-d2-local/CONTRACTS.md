# D2 contracts at the proposed implementation boundary

All existing text/line references below refer to 2d606fadaad33a3de147bddddb2e682a2e7ff289. New declarations have no base line. Gameplay questions 2–5 are deliberately not silently encoded into these signatures.

## Exact public signatures

```ts
// packages/core/src/condition/rules.ts
export function applyWearWeek(
  part: PartCondition, harassments: number, restWeek: boolean
): PartCondition;
export function addMark(condition: NpcCondition, mark: NpcMark): void;
export function harassmentPercent(
  session: CharacterLifeSessionState, npc: WorldNpc
): number;
export function hornyBand(npc: WorldNpc): 'loyal' | 'asks' | 'drifts' | null;

// packages/simulation/src/npc-ntr-week.ts
export interface NtrWeekTally {
  cityGain: number;
  harassed: Map<string, Partial<Record<SexPart, number>>>;
  encounters: Set<string>;
}
export function runNtrStep(
  session: CharacterLifeSessionState,
  input: { week: number; seed: number },
  tally: NtrWeekTally = {
    cityGain: 0, harassed: new Map(), encounters: new Set()
  }
): InteractionReport['ntr'];

// packages/simulation/src/npc-body-week.ts
export function runBodyStep(
  session: CharacterLifeSessionState,
  input: { week: number; seed: number; worked?: ReadonlySet<string> },
  tally: NtrWeekTally
): NonNullable<InteractionReport['body']>;

// packages/simulation/src/npc-interaction-week.ts
export function runInteractionWeek(
  session: CharacterLifeSessionState,
  input: { week: number; seed: number; worked?: ReadonlySet<string> }
): {
  session: CharacterLifeSessionState;
  report: InteractionReport | undefined;
  recovered: string[];
};

// packages/simulation/src/npc-bonds-week.ts — unchanged
export function runIntentStep(
  session: CharacterLifeSessionState,
  input: { week: number; seed: number }
): { requests: string[]; unasked: string[] };
```

The core barrel already has `export * from './condition/rules.js'` at core/src/index.ts:79. No barrel edit or new dependency is necessary. Keep NtrWeekTally local to simulation; npc-body-week imports it with `import type`. A private/existing-file helper may apply a silent Encounter using caller-supplied XP/extra values; its random inputs must be released by the Orchestrator.

## Before → after contracts

| Base location and current text | After |
|---|---|
| condition/rules.ts:5,10,20,24: only freshCondition, conditionFromBody, wearLevel, meanWear | Append the four pure rules above; retain existing functions and values. |
| npc-ntr-week.ts:166: `runNtrStep(session: Session, input: { week: number; seed: number })` | Add optional third tally; no persistent save key or command. |
| npc-ntr-week.ts:173: `let cityGain = 0` | Read/write `tally.cityGain`; never reinitialize a supplied tally. |
| npc-interaction-week.ts:11: input has only week/seed | Add optional worked; no worked means no everyday harassment, while load/wear/NTR marks/horny still run. |
| npc-interaction-week.ts:86: `const ntr = runNtrStep(session, input)` | Allocate one fresh tally per End Week; call NTR with it, then body immediately, then clearNtrPlanOutsideRoute for every survivor. |
| interaction/types.ts:18–27: report ends with optional ntr rows | Add optional body rows below. |
| npc-bonds-week.ts:19–54: requests derive solely from chosen seekPlayer, then score/id sort | Keep signature and ordinary chosen intent/draws. Merge eligible horny loyal/asks candidates and sort band priority before existing score/id order; deduplicate NPC ids. |

```ts
interface InteractionReport {
  // all current fields retain their types
  body?: {
    npcId: string | null;
    line: 'harassment' | 'warn' | 'permanent' | 'exposed';
    text: string;
  }[];
}
```

`exposed` is admitted for the D3 contract but D2 emits none. Harassment is one Household row with npcId null. Warn/permanent name the NPC and part using catalog text. Self-relief and straying never add a body row. An otherwise empty report is emitted for body rows; no empty body property. Freeze each new row and its array, like ntr at npc-interaction-week.ts:99.

## Tally and opening work semantics

| Member/input | Meaning and writer |
|---|---|
| input.week | New session week W+1, matching every existing interaction step; the closed week W = input.week − 1. New rolls, straying history and NTR event facts use W, not W+1. |
| tally.cityGain | Amount of this closed week's Encounter-derived city Corruption already consumed, including normal and approved NTR outcomes. outcome/stray application cap against NPC_NTR.outcomes.encounter.cityCorruptionCapPerWeek (3). Absolute Corruption is separately clamped to 100. |
| tally.harassed | NPC id → part/count for actually resolved harassment. Stopped or cancelled harassment contributes nothing. NTR resolution writes it; body reads it for no-double-roll and wear/marks, then may add the one everyday hit. It must not infer an event from next week's planned value. |
| tally.encounters | NPC ids whose closed-week P7-E Encounter actually resolved; body skips the stray roll for them. A stopped Encounter is not a resolved outcome; mark this distinction in tests. New next-week plans are not members. |
| worked | Opening survivor candidate ids whose city post is active (owner decision 5), npcCityPostActive is true, life.working true, and whose already-read ntrPostAbsent result was false for W. Capture before pay/production/life/rest flag reset; departed ids are harmless because body iterates the surviving roster. Missing set means zero everyday rolls. |

Implementation choice: derive absence from the already prepared item-week context (or its cached skip result), rather than invoking ntrPostAbsent again. Existing buildItemWeekContext uses npcCityPostActive/life.working and ntrPostSkills at core/trial/items.ts:193–196. Keep that single snapshot/context for production as well as worked. Whether failed operation itself excludes a post is owner decision 5; no new staff threshold is selected. Check the opening building explicitly: a saved post id alone is insufficient for a paused building.

## Exact field ownership

`condition` currently has no weekly writer (condition/rules.ts:5–27 only constructs/reads it). The command dispatcher deep-owns every NPC at world-npc-apply.ts:18 before weekly mutations.

| Field | Proposed writer; untouched fields |
|---|---|
| parts[part].load | completeConsentAction at successful Intimacy adds actLoad 2 and extraLoad 1 iff the existing extra draw succeeds. NTR outcome does the same for resolved Encounter. Silent stray applies decision 2. applyWearWeek reads the accumulated value and clears to 0 exactly once, including Mansion NPCs' Player-action load. Use safe checked addition; never reconstruct part from the lossy action log. |
| parts[part].wear, worn, permanent | applyWearWeek returns a detached PartCondition. runBodyStep assigns each part in the fixed hand/mouth/breast/vagina/ass order, comparing prior/new worn and permanent for rows. wear arithmetic saturates 0–100, permanent floor 75; touched-high weeks count to 4 and reset. |
| parts[part].careWeek | Preserved unchanged by applyWearWeek; D4 command owns future writes. |
| marks | addMark appends/caps at 5. Successful forced action adds exactly one immediately (date or intimacy); body adds marks for resolved NTR/everyday harassment on their independent streams. For a mark created in W with duration d, set untilWeek=W+d−1 so it covers d closed weeks including W. Body removes marks whose untilWeek < input.week at the end. Vagina harassment maps to leg. |
| perfume | No D2 creation/change. Body expires it when untilWeek < input.week, after this week's effects. |
| surgeryWeek, basics | Preserved unchanged throughout D2. D3/D4 own commands; no surgery absence added early. |

| NTR field | End Week writer now → after |
|---|---|
| lanes | outcome gain, stopped intervention, regular creation, settle (npc-ntr-week.ts:10–12,40–41,60,73,80,188) → same writers plus silent Strangers gain in body; no second settle after straying. |
| regulars | regularLane at :40 for NTR harassment → unchanged. Everyday harassment and straying never create/replace a regular, including when full. |
| sharing | approved outcome at :67–68 → unchanged for P7-E. Silent stray uses Strangers/cheating per spec; never boundary-approved Sharing. |
| pleas | No End Week write; confrontation commands own it. |
| caught | reportEvent :112 → unchanged; no stray/everyday Peek flow. |
| lastView | reportEvent :106,117 → unchanged; silent events do not fabricate a view. |
| planned, choice | route/invalid-part cleanup :177; due resolution clear :185; planner :201/:203 → plus final clearNtrPlanOutsideRoute after body. Next-plan/stray collision awaits owner decision 3. |
| discovered | reportEvent :142 → unchanged; no silent discovery. |
| confrontations | reportEvent :152 → unchanged; no silent card. |
| letGo, boundaries | No End Week assignment; existing commands retain authority. New horny/stray paths skip letGo. |
| lastTier | existing NTR tier observation :193 → preserved. A body-stage stray gain is seen by that observation next End Week; do not emit a silent stray tierUp row here. |
| strayed | No current writer (emptyNtr creates false) → silent stray sets true; body clears only when every lane Live < 25 and actual completed attention occurred in W. Scan the still-present paid action entries with the same eligible action/outcome rules as interaction-week.ts:21–23; weeksNeglected === 0 alone is insufficient because Light slow-neglect can leave it at 0. |

Fractional chance arithmetic remains as shipped: Corruption / 10 can yield fractional percentages; percentages are not themselves stats. Final Stress/Arousal/affection writes are integer-clamped. No force, consent or refusal formula changes in D2.
