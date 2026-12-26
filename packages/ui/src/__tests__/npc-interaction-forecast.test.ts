import { expect, it } from 'vitest';
import * as core from '@haven/core';
import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '@haven/persistence';
import { executeCharacterLifeCommand, type CharacterLifeCommandResult } from '../../../simulation/src/character-life-command.js';
import { payNpcWages } from '../../../simulation/src/household-week.js';
import { resolveWorkshopOperation } from '../../../simulation/src/workshop-operation.js';
import { populate, stock, town } from '../../../simulation/src/__tests__/acquisition-fixture.js';
import { workshopForecast } from '../items-view.js';
import { forecastWorkshopOperation, orderRows, planningOrderCity, storageView } from '../society-view.js';
import { projectMansionWeek } from '../mansion-projection.js';

interface Entry { seq: number; action: core.LogAction; npcId: string | null; outcome: core.ActionOutcome }
interface Log { week: number; entries: Entry[]; pending: { seq: number; npcId: string; action: 'date' | 'intimacy'; part: core.SexPart | null } | null }
interface Interaction { weeksNeglected: number; consentLocked: boolean; forcedThisTerm: number; orderedRest: boolean; lastActionWeek: Record<string, number>; lastRefusedWeek: number | null }
type Session = Omit<core.CharacterLifeSessionState, 'player' | 'npcs'> & {
  player: core.PlayerCharacter & { actions: Log };
  npcs: (core.WorldNpc & { interaction: Interaction })[];
};
interface InteractionReport { actions: { npcId: string; action: string; outcome: string }[]; requests: string[]; expired: string[] }
type Report = core.TileTrialReport & { interactions?: InteractionReport };
type Success = Extract<CharacterLifeCommandResult, { success: true }> & { next: Session; report?: Readonly<Report> };
const EMPTY = { weeksNeglected: 0, consentLocked: false, forcedThisTerm: 0, orderedRest: false, lastActionWeek: {}, lastRefusedWeek: null , tsundere: false, noticed: null };

function fixture(count = 1): Session {
  const state = town(); populate(state, Array<string>(count).fill('estate-2'));
  for (const npc of state.npcs) {
    npc.household.contract!.weeksLeft = 100;
    npc.household.obedience = 50;
    npc.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
    Object.assign(npc.life, { mind: 50, stress: 50, working: true });
    Object.assign(npc.character.relationshipToPlayer, { familiarity: 50, trust: 50, affection: 50, respect: 50, fear: 50, resentment: 50 });
    npc.character.needs.recognition = 40;
    npc.life.history.recent = [];
  }
  const next = state as Session;
  // populate deliberately changes the fixture clock. Do not add missing product state on base.
  if (next.player.actions) next.player.actions.week = next.city.world.week;
  return next;
}

function ok(state: Session, type: string, fields: Record<string, unknown> = {}): Success {
  const result = executeCharacterLifeCommand(state, { type, expectedRevision: state.city.revision, ...fields });
  const description = `${type}${fields.action ? ' ' + fields.action : ''} must succeed${result.success ? '' : ': ' + result.error.code}`;
  expect(result.success, description).toBe(true);
  if (!result.success) throw Error(result.error.message);
  return result as Success;
}

function bytes(state: Session): string {
  const encoded = serializeCharacterLifeSave(state);
  expect(encoded.success, 'Fixture must export through the real codec').toBe(true);
  if (!encoded.success) throw Error(encoded.error.message);
  return encoded.text;
}

function imported(state: Session): Session {
  const text = JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-21', state });
  const decoded = deserializeCharacterLifeSave(text);
  expect(decoded.success, 'Valid v17 hand-authored fixture must import through the real codec').toBe(true);
  if (!decoded.success) throw Error(decoded.error.message);
  expect(decoded.state).toStrictEqual(state);
  return decoded.state as Session;
}

function handAuthoredV17(state: Session): Session {
  const next = structuredClone(state);
  Reflect.set(next.city.society!, 'rulesetId', 'tile-society-21');
  if (!next.player.actions) next.player.actions = { week: next.city.world.week, entries: [], pending: null };
  for (const npc of next.npcs) if (!npc.interaction) npc.interaction = structuredClone(EMPTY);
  return next;
}

function end(state: Session): Success {
  return ok(state, 'END_WEEK', { expectedWeek: state.city.world.week });
}

it('ordered rest forecasts use the same paid-wage opening as End Week', () => {
  let template = fixture(); const npcId = template.npcs[0].character.id;
  Object.assign(stock(template), { gold: 1000000, wood: 1000000, iron: 1000000 });
  template = ok(template, 'BUILD', { tileId: 'spec-2', typeId: 'smithy' }).next;
  template = ok(template, 'SET_WORKERS', { tileId: 'plain-1', workers: 0 }).next;
  template = ok(template, 'SET_WORKERS', { tileId: 'spec-2', workers: 1 }).next;
  template = ok(template, 'ASSIGN_NPC', { npcId, tileId: 'spec-2' }).next;
  template.npcs[0].character.skills.technical = 100;
  template.player.purse.moneyMilli = 100000;
  for (const input of core.RECIPES['refine-silver'].inputs) {
    expect(core.ITEM_CATALOG[input.defId].category).toBe('material');
    template.city.society!.items.materials[input.defId] = 3 * input.count;
  }
  for (let index = 0; index < 3; index++) template = ok(template, 'PLACE_CRAFT_ORDER', { tileId: 'spec-2', recipeId: 'refine-silver' }).next;
  const classes = template.city.society!.classes; classes.free = 1;
  for (const [key, group] of [['makers', classes.makers], ['luminaries', classes.luminaries], ['merchants', classes.merchants]] as const) { group.common = key === 'makers' ? 10 : 0; group.elite = 0; }
  for (const key of ['free', 'makers', 'luminaries', 'merchants'] as const) classes.bound[key] = 0;
  template.city.world.settlements[template.city.world.activeSettlementId!].cohorts[0].count = 11;
  for (const tile of template.city.tiles) if (tile.building) tile.building.workers = tile.id === 'spec-2' ? 1 : 0;
  const itemId = template.city.society!.items.nextItemId++;
  template.city.society!.items.equipped[npcId] = { necklace: { id: itemId, defId: 'ledger-of-plenty' } };
  expect(template.npcs[0].household.contract!.wageMilli).toBe(2000);
  for (const [gold, wages, capacity, completed, retained] of [[1999, 0, 1, 1, 2], [2000, 2000, 0, 0, 3], [2001, 2000, 0, 0, 3], [1000000, 2000, 1, 1, 2]]) {
    const candidate = handAuthoredV17(template); candidate.npcs[0].interaction.orderedRest = true; stock(candidate).gold = gold;
    const state = imported(candidate), before = bytes(state), opening = payNpcWages(state).session;
    const context = core.buildItemWeekContext(opening);
    expect({ postSkills: context.postSkills, postTraits: context.postTraits }).toStrictEqual({ postSkills: {}, postTraits: {} });
    expect(resolveWorkshopOperation(opening.city, opening.npcs)).toStrictEqual(resolveWorkshopOperation(opening.city, context));
    expect(forecastWorkshopOperation(state.city, state)).toStrictEqual(resolveWorkshopOperation(opening.city, context));
    expect(workshopForecast(state.city, state.npcs, 'spec-2', state)).toStrictEqual({ capacity, reason: capacity ? null : 'Idle this week: upkeep unpaid.' });
    const projected = projectMansionWeek(state); expect(projected, 'Mansion projection is available').toBeDefined();
    const forecastOrder = orderRows(planningOrderCity(state)), storage = storageView(state.city, state), result = end(state);
    expect(result.report!.household!.wagesPaidMilli).toBe(wages);
    expect((result.report!.items.crafted ?? []).filter(row => row.tileId === 'spec-2')).toHaveLength(completed);
    expect(result.next.city.society!.items.workshops!['spec-2'].orders).toHaveLength(retained);
    expect(projected!.report.order).toStrictEqual(result.report!.order);
    expect(projected!.report.outside).toStrictEqual(result.report!.outside);
    expect(projected!.report.goods).toStrictEqual(result.report!.goods);
    expect(forecastOrder.map(row => row.target)).toStrictEqual([result.report!.order!.targets.security, result.report!.order!.targets.crime, result.report!.order!.targets.authority]);
    expect(storage.map(row => row.capacity)).toStrictEqual(Array<number>(10).fill(core.OUTSIDE_TRIAL.storage.baseMilli / 1000));
    expect(bytes(state)).toBe(before);
  }
});
