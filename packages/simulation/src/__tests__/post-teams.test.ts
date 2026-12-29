import { expect, it, vi } from 'vitest';
import * as core from '@haven/core';
import { NPC_TEST_KEYS, withNpcs } from '@haven/core/testing/npcs';
import { itemOutput, resolveWorkshopOperation } from '../workshop-operation.js';
import { runNpcLifeWeek } from '../npc-life-week.js';
import { runBondStep } from '../npc-bonds-week.js';
import { runTileTrialWeek } from '../tile-trial-week.js';
import { resolveOrderWeek } from '../order-week.js';
import { executeCharacterLifeCommand } from '../character-life-command.js';
const skills = (value: number): core.Skills => ({ management: value, technical: value, medical: value, combat: value, negotiation: value });
type Team = {
  members: {
    id: string;
    lead: boolean;
    skills: core.Skills;
  }[];
  rivals: [
    string,
    string
  ][];
  leadTraits: string[];
};
const team = (values: number[]): Team => ({ members: values.map((v, i) => ({ id: String(i), lead: i === 0, skills: skills(v) })), rivals: [], leadTraits: [] });
const bonus = (t: Team | undefined, part = (s: core.Skills) => Math.max(0, Math.min(10, Math.floor((s.technical - 50) / 5)))) => {
  const fn = Reflect.get(core, 'teamBonus');
  expect(fn, 'F1 shared bonus').toBeTypeOf('function');
  return fn(t, part);
};
function fixture(seed = 42) {
  const r = core.createCharacterLifeSession(seed, { ...core.DEFAULT_PLAYER_DRAFT, currentName: 'Team Keeper' });
  if (!r.success)
    throw Error(r.error.message);
  const s = withNpcs(r.value, NPC_TEST_KEYS);
  s.city.tiles.find(tile => tile.id === 'field-1')!.building!.level = 2;
  for (const [i, n] of s.npcs.entries()) {
    n.postTileId = 'field-1';
    Reflect.set(n, 'postLead', i === 0);
    n.character.skills = skills(100);
  }
  return s;
}
it.each([[[100, 100, 100], 20], [[100, 80, 60], 14], [[100, 75], 12], [[100], 10], [[49, 49], 0]] as const)('calculates one rounded sum for %j', (values, wanted) => expect(bonus(team([...values]))).toBe(wanted));
it('calculates Authority, Security and order steps independently per member', () => {
  expect(bonus(team([100, 100]), s => Math.floor(Math.max(0, s.negotiation - 50) / 10))).toBe(7);
  expect(bonus(team([100, 100, 100]), s => Math.min(5, Math.floor(Math.max(0, s.combat - 50) / 10)))).toBe(10);
  const orders = (s: core.Skills) => [60, 80].filter(v => s.medical >= v).length;
  expect(bonus(team([80, 80, 80]), orders)).toBe(4);
  expect(bonus(team([80, 60]), orders)).toBe(2);
});
it.each([14, 11, 13, 10, 13, 11, 13, 10].map((wanted, index) => [index, wanted]))('handles rival graph %i without dropping a helper twice', (index, wanted) => {
  const t = team([100, 80, 60]), edges: [
    string,
    string
  ][] = [['0', '1'], ['0', '2'], ['1', '2']];
  t.rivals = edges.filter((_, i) => (index & (1 << i)) !== 0);
  expect(bonus(t)).toBe(wanted);
  expect(bonus({ ...t, rivals: [...t.rivals].reverse() })).toBe(wanted);
});
it('drops the higher-id helper on equal parts and evaluates each part once', () => {
  const t = team([100, 80, 80]);
  t.rivals = [['1', '2']];
  const called: string[] = [];
  expect(bonus(t, s => {
    called.push(String(s.technical));
    return Math.max(0, Math.floor((s.technical - 50) / 5));
  })).toBe(13);
  expect(called).toHaveLength(3);
  expect(bonus(undefined)).toBe(0);
});
it('keeps helpers at half while an exhausted lead retains her title and loses her traits', () => {
  const s = fixture();
  s.npcs = s.npcs.slice(0, 2);
  s.profiles = s.profiles.slice(0, 2);
  s.npcs[0].life.working = false;
  const ctx = core.buildItemWeekContext(s), posts = Reflect.get(ctx, 'posts');
  expect(posts, 'F1 posts').toBeDefined();
  expect(posts['field-1'].members.map((m: {
    id: string;
  }) => m.id)).toEqual([s.npcs[1].character.id]);
  expect(posts['field-1'].leadTraits).toEqual([]);
  expect(bonus(posts['field-1'])).toBe(5);
  expect(Reflect.get(s.npcs[0], 'postLead')).toBe(true);
});
it.each(['rest', 'training', 'surgery', 'away'])('excludes a helper during %s without clearing her post', mode => {
  const s = fixture();
  s.npcs = s.npcs.slice(0, 2);
  const n = s.npcs[1];
  if (mode === 'rest')
    n.interaction.orderedRest = true;
  if (mode === 'training')
    n.household.training = 'technical';
  if (mode === 'surgery')
    n.condition.surgeryWeek = s.city.world.week;
  if (mode === 'away') {
    n.character.relationshipToPlayer.affection = 80;
    n.character.relationshipToPlayer.attraction = 80;
    n.ntr.planned = { week: 1, kind: 'encounter', laneId: 'strangers', venue: 'post', part: 'mouth', absent: true };
  }
  const posts = Reflect.get(core.buildItemWeekContext(s), 'posts');
  expect(posts).toBeDefined();
  expect(posts['field-1'].members).toHaveLength(1);
  expect(n.postTileId).toBe('field-1');
});
it('shares raw and prepared team output and keeps helper traits inactive', () => {
  const s = fixture();
  s.npcs = s.npcs.slice(0, 2);
  s.profiles = s.profiles.slice(0, 2);
  const items = s.city.society!.items;
  items.equipped[s.npcs[1].character.id] = { necklace: { id: 1, defId: 'ledger-of-plenty' } };
  items.nextItemId = 2;
  const ctx = core.buildItemWeekContext(s), posts = Reflect.get(ctx, 'posts');
  expect(posts).toBeDefined();
  expect(posts['field-1'].leadTraits).toEqual([]);
  expect(resolveWorkshopOperation(s.city, s.npcs)).toEqual(resolveWorkshopOperation(s.city, ctx));
  expect(itemOutput(1000, 'field-1', 'management', ctx)).toBe(1150);
});
it('rolls Mine materials once per building and pins the next material draw', () => {
  const s = fixture(1);
  s.city.tiles.find(tile => tile.id === 'field-1')!.building!.level = 1;
  s.city.tiles.find(tile => tile.id === 'ore-1')!.building = {
    typeId: 'mine', level: 2, workers: 0, enabled: true,
  };
  for (const npc of s.npcs) npc.postTileId = 'ore-1';
  expect(core.isCharacterLifeSessionState(s)).toBe(true);
  const many = core.buildItemWeekContext(s), one = structuredClone(many);
  one.posts['ore-1'].members = many.posts['ore-1'].members.slice(0, 1);
  const streams: (() => number)[] = [], original = core.itemRandom;
  const random = vi.spyOn(core, 'itemRandom').mockImplementation((seed, week, stream) => {
    const next = original(seed, week, stream);
    if (stream === 'material') streams.push(next);
    return next;
  });
  try {
    const teamReport = runTileTrialWeek(structuredClone(s.city), many);
    const afterTeam = streams[0]();
    const singleReport = runTileTrialWeek(structuredClone(s.city), one);
    const afterSingle = streams[1]();
    const iron = [{ tileId: 'ore-1', materialId: 'iron', lost: false }];
    expect(teamReport.items.materials).toEqual(iron);
    expect(singleReport.items.materials).toEqual(iron);
    expect(afterTeam).toBe(0.7006645577494055);
    expect(afterSingle).toBe(afterTeam);
  } finally { random.mockRestore(); }
});

it.each([[60, 0, -2], [0, 60, 1], [60, 60, -1]])(
  'passes same-post neighbour flags through End Week: closeness=%i rivalry=%i',
  (closeness, rivalry, change) => {
    const s = fixture();
    s.city.society!.wallRing = 3;
    s.city.tiles.find(tile => tile.id === 'field-1')!.building!.level = 1;
    s.npcs[2].postTileId = null;
    s.npcs[2].postLead = false;
    s.city.tiles.find(tile => tile.id === 'house-5')!.building = {
      typeId: 'retainers-hall', level: 1, workers: 0, enabled: true,
    };
    s.npcs[1].household.home = 'house-5';
    const inventory = s.city.world.settlements[s.city.world.activeSettlementId!].inventory;
    for (const resource of Object.keys(inventory)) Reflect.set(inventory, resource, 100_000_000);
    for (const npc of s.npcs) {
      npc.life.stress = 40;
      npc.character.relationshipToPlayer.affection = 0;
      npc.household.will = {
        preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 },
      };
    }
    const [a, b] = s.npcs.map(npc => npc.character.id);
    s.bonds = [{ a, b, closeness, rivalry, lovers: false, since: 1 }];
    expect(core.isCharacterLifeSessionState(s)).toBe(true);
    const week = (state: core.CharacterLifeSessionState) => {
      const result = executeCharacterLifeCommand(state, {
        type: 'END_WEEK', expectedRevision: state.city.revision, expectedWeek: state.city.world.week,
      });
      if (!result.success) throw Error(result.error.message);
      return [a, b].map(id => result.next.npcs.find(npc => npc.character.id === id)!.life.stress);
    };
    const control = week({ ...structuredClone(s), bonds: [] });
    expect(control.every(value => value > 10 && value < 90)).toBe(true);
    expect(week(s)).toEqual(control.map(value => value + change));
  },
);
it('uses the best market team once and applies post Authority and Security through the same rule', () => {
  const s = fixture(), ctx = core.buildItemWeekContext(s);
  expect(Reflect.get(ctx, 'posts')).toBeDefined();
  const city = s.city;
  city.society!.wallRing = 2;
  for (const [id, typeId] of [['spec-1', 'town-market'], ['spec-2', 'town-market'], ['service-1', 'town-hall'], ['service-2', 'military-barracks']] as const)
    city.tiles.find(t => t.id === id)!.building = { typeId, level: 1, workers: 0, enabled: true };
  Reflect.set(ctx, 'posts', { 'spec-1': team([100, 100, 100]), 'spec-2': team([80]), 'service-1': team([100, 100]), 'service-2': team([100, 100, 100]) });
  const partial = { before: { ...city.society!.order }, taxModifierBps: 0, taxDeltaMilli: 0, arrivalsBudgetBefore: 0, arrivalsBudgetAfter: 0 };
  const control = structuredClone(city), zero = { ...ctx };
  Reflect.set(zero, 'posts', {});
  const a = resolveOrderWeek(city, new Set(['service-1', 'service-2']), partial, undefined, ctx), b = resolveOrderWeek(control, new Set(['service-1', 'service-2']), partial, undefined, zero);
  expect(a.targets.security - b.targets.security).toBe(10);
  expect(a.targets.authority - b.targets.authority).toBe(7);
  const market = structuredClone(s.city);
  market.society!.order.crime = 0;
  const report = runTileTrialWeek(market, ctx);
  expect(report.items).toBeDefined();
  expect(market.society!.items.market.map(o => o.priceMilli)).toEqual(core.drawItemMarket(42, market.world.week).map(o => o.priceMilli * 80 / 100));
});
it.each((['same', 'different'] as const).flatMap(home =>
  ([[0, 0, 4], [60, 0, 2], [0, 60, 5], [60, 60, 3]] as const).map(values => [home, ...values] as const)
))('counts a post neighbour once with %s homes, closeness=%i rivalry=%i', (home, closeness, rivalry, wanted) => {
  const s = fixture();
  s.npcs = s.npcs.slice(0, 2);
  if (home === 'different') s.npcs[1].household.home = 'house-5';
  for (const n of s.npcs) {
    n.life.stress = 0;
    n.character.relationshipToPlayer.affection = 0;
    n.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
  }
  const [a, b] = s.npcs.map(n => n.character.id), bonds = [{ a, b, closeness, rivalry, lovers: false, since: 1 }], workedAt = new Map([[a, 'field-1'], [b, 'field-1']]);
  const result = Reflect.apply(runNpcLifeWeek, null, [s.npcs, { week: 2, authority: 0, bonds, workedAt }]);
  expect(result.npcs[0].life.stress).toBe(wanted);
});
it('meets at opening posts in different homes even after posts disappear, but not during ordered rest', () => {
  const s = fixture();
  s.npcs = s.npcs.slice(0, 2);
  s.npcs[1].household.home = 'house-5';
  for (const n of s.npcs) {
    n.postTileId = null;
    Reflect.set(n, 'postLead', false);
    n.life.hobbies = ['music', 'reading'];
    n.intent = null;
  }
  const [a, b] = s.npcs.map(n => n.character.id);
  s.npcs[1].life.hobbies = ['hunting', 'gardening'];
  s.bonds = [{ a, b, closeness: 20, rivalry: 0, lovers: false, since: 1 }];
  Reflect.apply(runBondStep, null, [s, { week: 2, seed: 42, workedAt: new Map([[a, 'ore-1'], [b, 'ore-1']]) }]);
  expect(s.bonds[0].closeness).toBe(22);
  Reflect.apply(runBondStep, null, [s, { week: 3, seed: 42, workedAt: new Map([[a, 'ore-1']]) }]);
  expect(s.bonds[0].closeness).toBe(21);
});
