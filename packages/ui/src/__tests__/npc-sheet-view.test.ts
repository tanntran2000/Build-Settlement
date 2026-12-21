import { DEFAULT_PLAYER_DRAFT, createCharacterLifeSession } from '@haven/core';
import { describe, expect, it } from 'vitest';
import { withNpcs } from '../../../core/src/__tests__/helpers/npcs.js';

const modules = import.meta.glob<typeof import('../npc-sheet-view.js')>('../npc-sheet-view.ts', { eager: true });

function project() {
  const module = modules['../npc-sheet-view.ts'];
  expect(module, 'NPC sheet projection is required').toBeDefined();
  return module.buildNpcSheetView;
}

function generated() {
  const created = createCharacterLifeSession(12345, { ...structuredClone(DEFAULT_PLAYER_DRAFT), currentName: 'Ana' });
  if (!created.success) throw Error(created.error.message);
  return withNpcs(created.value, [{ week: 1, source: 'guild', slot: 0 }]).npcs[0];
}

describe('NPC sheet projection', () => {
  it('projects the NPC profile and five skills from life and character data', () => {
    const npc = generated();
    npc.life.origin = 'frontier';
    npc.life.hobbies = ['reading', 'gardening'];
    npc.character.relationshipToPlayer.affection = 73;
    npc.character.skills = { management: 40, technical: 65, medical: 15, combat: 30, negotiation: 25 };
    const before = JSON.stringify(npc);
    const { origin, hobbies, affection, skills } = project()(npc);
    expect({ origin, hobbies, affection, skills }).toStrictEqual({
      origin: 'Frontier',
      hobbies: ['Reading', 'Gardening'],
      affection: 73,
      skills: [
        { label: 'Management', score: 40 }, { label: 'Technical', score: 65 },
        { label: 'Medical', score: 15 }, { label: 'Combat', score: 30 }, { label: 'Negotiation', score: 25 },
      ],
    });
    expect(JSON.stringify(npc)).toBe(before);
  });

  it('projects contract, home and will and classifies the two split boundaries', () => {
    const npc = generated();
    npc.household.will = { preference: { id: 'patient', strength: 64 }, flaw: { id: 'restless', strength: 42 } };
    npc.household.obedience = 50;
    npc.character.relationshipToPlayer.affection = 50;
    npc.household.contract = { weeksLeft: 19, wageMilli: 2000, unpaidWeeks: 1, stressHits: 2 };
    expect(project()(npc).household).toStrictEqual({
      status: 'Servant', home: "Retainers' Hall (estate-2)", contract: { weeksLeft: 19, wageMilli: 2000 },
      obedience: 50, quadrant: 'Devoted', preference: { label: 'Patient', strength: 64 },
      flaw: { label: 'Restless', strength: 42 },
    });
    for (const [affection, obedience, quadrant] of [
      [50, 50, 'Devoted'], [50, 49, 'Willful lover'], [49, 50, 'Submissive out of fear'], [49, 49, 'Rebellious'],
    ] as const) {
      npc.character.relationshipToPlayer.affection = affection;
      npc.household.obedience = obedience;
      expect(project()(npc).household.quadrant).toBe(quadrant);
    }
  });

  it('projects actual starting past as names and counts in approved order', () => {
    const npc = generated();
    npc.life.history.counters = { 'partners.outsider': 2, 'sex.hand.outsider': 4, 'act.withNpc': 1 };
    expect(project()(npc).history.groups.at(-1)).toStrictEqual({ label: 'Starting past', counters: [
      { label: 'Outsider partners', count: 2 },
      { label: 'With another NPC', count: 1 },
    ] });
  });

  it('assigns the exact Stress bands and reads working independently', () => {
    const npc = generated(), build = project();
    npc.life.working = true;
    for (const [value, band] of [[0, 'Calm'], [49, 'Calm'], [50, 'Tired'], [79, 'Tired'], [80, 'Exhausted'], [100, 'Exhausted']] as const) {
      npc.life.stress = value;
      expect(build(npc).stress).toEqual({ value, band, notWorking: false });
    }
    npc.life.stress = 80;
    npc.life.working = false;
    expect(build(npc).stress).toEqual({ value: 80, band: 'Exhausted', notWorking: true });
  });

  it('assigns the exact Mind bands and meter value', () => {
    const npc = generated(), build = project();
    for (const [value, band] of [[0, 'Light'], [33, 'Light'], [34, 'Balanced'], [50, 'Balanced'], [66, 'Balanced'], [67, 'Dark'], [100, 'Dark']] as const) {
      npc.life.mind = value;
      expect(build(npc).mind).toEqual({ value, band });
    }
  });

  it('keeps the approved Sex-exp part order, labels and level caps', () => {
    const npc = generated();
    npc.life.sexExp.hand = { level: 'novice', exp: 17 };
    npc.life.sexExp.mouth = { level: 'professional', exp: 110 };
    npc.life.sexExp.breast = { level: 'expert', exp: 300 };
    npc.life.sexExp.vagina = { level: 'novice', exp: 0 };
    npc.life.sexExp.ass = { level: 'novice', exp: 0 };
    expect(project()(npc).experience).toEqual([
      { label: 'Hand', level: 'Novice', exp: 17, cap: 100 },
      { label: 'Mouth', level: 'Professional', exp: 110, cap: 200 },
      { label: 'Breast', level: 'Expert', exp: 300, cap: 300 },
      { label: 'Vagina', level: 'Novice', exp: 0, cap: 100 },
      { label: 'Ass', level: 'Novice', exp: 0, cap: 100 },
    ]);
  });

  it('groups History counters and keeps the newest twenty in display order', () => {
    const npc = generated(), build = project();
    expect(build(npc).history.recent).toEqual([]);
    npc.life.history = {
      counters: { birthday: 7, 'travel-note': 3, recovered: 4, 'post-assigned': 10, exhausted: 6, 'post-cleared': 2 },
      recent: Array.from({ length: 20 }, (_, index) => ({ week: index + 1, kind: index % 2 ? 'birthday' : 'post-assigned' })),
    };
    const before = JSON.stringify(npc.life.history);
    expect(build(npc).history).toEqual({
      groups: [
        { label: 'Posts', counters: [{ label: 'Post assigned', count: 10 }, { label: 'Post cleared', count: 2 }] },
        { label: 'Wellbeing', counters: [{ label: 'Exhausted', count: 6 }, { label: 'Recovered', count: 4 }] },
        { label: 'Milestones', counters: [{ label: 'Birthday', count: 7 }] },
        { label: 'Other', counters: [{ label: 'Travel note', count: 3 }] },
      ],
      recent: Array.from({ length: 20 }, (_, index) => ({ week: 20 - index, label: index % 2 ? 'Post assigned' : 'Birthday' })),
    });
    expect(JSON.stringify(npc.life.history)).toBe(before);
  });
});

describe('E4a sheet integration', () => {
  it('E4A_SHEET preserves existing Profile Skills adult and History data through a Relationship read', () => {
    const created = createCharacterLifeSession(12345, { ...structuredClone(DEFAULT_PLAYER_DRAFT), currentName: 'Ana' });
    if (!created.success) throw Error(created.error.message);
    const session = withNpcs(created.value, [{ week: 1, source: 'guild', slot: 0 }]);
    const npc = session.npcs[0], before = JSON.stringify(session), sheet = project()(npc);
    const ntrModules = import.meta.glob<Record<string, unknown>>('../npc-ntr-view.ts', { eager: true });
    const fn: unknown = ntrModules['../npc-ntr-view.ts']?.npcNtrView;
    expect(typeof fn, 'E4A_TARGET: Relationship projection is required').toBe('function');
    const ntr = (fn as (s: typeof session, id: string) => { bond: { live: number } } | null)(session, npc.character.id);
    expect(ntr).not.toBeNull(); ntr!.bond.live = 0;
    expect(project()(npc)).toStrictEqual(sheet); expect(JSON.stringify(session)).toBe(before);
  });
});

describe('E4b History counter filtering', () => {
  it('E4B_HISTORY removes every catalog part counter without dropping unrelated history or mutating storage', () => {
    const npc = generated(); npc.life.history = { counters: { 'partners.outsider': 2, 'brothel.customers': 3, 'act.threesome': 4, 'act.withNpc': 5,
      'player.talk': 6, 'sex.future.outsider': 7 }, recent: [{ week: 1, kind: 'birthday' }] };
    for (const part of ['hand', 'mouth', 'breast', 'vagina', 'ass']) for (const key of [`sex.${part}.outsider`, `sex.${part}.player`, `withPlayer.${part}`]) npc.life.history.counters[key] = 8;
    const before = JSON.stringify(npc), view = project()(npc).history;
    expect(view.groups.slice(3)).toStrictEqual([{ label: 'Starting past', counters: [
      { label: 'Outsider partners', count: 2 }, { label: 'Brothel customers', count: 3 }, { label: 'Threesome', count: 4 }, { label: 'With another NPC', count: 5 },
    ] }, { label: 'Other', counters: [{ label: 'Player.talk', count: 6 }, { label: 'Sex.future.outsider', count: 7 }] }]);
    expect(view.recent).toStrictEqual([{ week: 1, label: 'Birthday' }]); expect(JSON.stringify(npc)).toBe(before);
  });
});
