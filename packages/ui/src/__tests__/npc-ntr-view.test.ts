import { describe, expect, it } from 'vitest';
import * as core from '@haven/core';
import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '@haven/persistence';
import { populate, stock, town } from '../../../simulation/src/__tests__/acquisition-fixture.js';

type S = core.CharacterLifeSessionState;
type Control = { enabled: boolean; reason: string | null };
type Context = Readonly<Pick<core.TileTrialReport, 'week' | 'interactions'>> | null;
type View = {
  level: string | null; lead: string | null;
  bond: { live: number; tier: string }; style: 'hidden' | 'public';
  lanes: { id: core.LaneId; name: string; live: number; core: number; tier: string }[];
  sharing: { live: number; core: number; tier: string };
  warning: string | null;
  choices: (Control & { choice: 'intervene' | 'peek' })[];
  peek: { spot: string; view: string; line: string } | null;
  confrontations: { id: string; text: string; choices: (Control & { answer: 'plead' | 'allow' })[] }[];
  boundaries: { laneId: core.LaneId; name: string; harassment: Control & { allowed: boolean }; encounter: Control & { allowed: boolean } }[];
  letGo: { offered: boolean; done: boolean };
  controls: { boundaries: Control; letGo: Control };
};
const modules = import.meta.glob<Record<string, unknown>>('../npc-ntr-view.ts', { eager: true });
function project(s: S, id = s.npcs[0].character.id, context: Context = null): View | null {
  const fn: unknown = modules['../npc-ntr-view.ts']?.npcNtrView;
  expect(typeof fn, 'E4A_TARGET: npcNtrView export is required').toBe('function');
  return (fn as (s: S, id: string, c?: Context) => View | null)(s, id, context);
}
function checked(s: S): S {
  expect(core.isLiveCharacterLifeSessionState(s), 'E4A fixture is a complete live checkpoint').toBe(true);
  const encoded = serializeCharacterLifeSave(s); expect(encoded.success, 'E4A fixture exports').toBe(true);
  if (!encoded.success) throw Error(encoded.error.message);
  const decoded = deserializeCharacterLifeSave(encoded.text); expect(decoded.success, 'E4A fixture imports').toBe(true);
  if (!decoded.success) throw Error(decoded.error.message);
  expect(decoded.state).toStrictEqual(s); return s;
}
function fixture(count = 1): S {
  const s = town(42); populate(s, Array<string>(count).fill('estate-2'));
  Object.assign(stock(s), { gold: 1000000, food: 1000000, wheat: 1000000, wood: 1000000, iron: 1000000 });
  s.city.society!.stocksMilli = { stone: 1000000, wool: 1000000, cloth: 1000000, herbs: 1000000 };
  s.player.actions = { week: s.city.world.week, entries: [], pending: null };
  s.player.road = { light: 0, dark: 0, trait: null }; s.player.purse.robbery = null;
  s.npcs.forEach((n, i) => {
    n.character.name = i ? 'Sela' : 'Rhea';
    Object.assign(n.character.relationshipToPlayer, { affection: 80, attraction: 80 });
    Object.assign(n.household, { home: 'estate-2', room: null, role: null, training: null, notice: null });
    n.household.contract = { weeksLeft: 100, wageMilli: 1000, unpaidWeeks: 0, stressHits: 0 };
    n.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
    n.postTileId = null; n.interaction = core.createNpcInteraction(); n.arc = { stage: 0, stageWeek: 1, road: null }; n.secret = null;
    n.ntr = { ...core.emptyNtr(), regulars: [{ id: 'r1', name: 'Aldric', socialClass: 'makers' }, { id: 'r2', name: 'Bram', socialClass: 'free' }],
      lanes: [{ id: 'strangers', live: 25, core: 10 }, { id: 'r1', live: 75, core: 50 }, { id: 'r2', live: 0, core: 0 }],
      sharing: { live: 50, core: 25 }, lastTier: 'corrupted',
      planned: { week: s.player.actions.week, kind: 'encounter', laneId: 'r1', venue: 'slum', part: 'mouth', absent: true },
      confrontations: [{ id: 'prior-card', laneId: 'r1', kind: 'encounter', week: 1 }] };
    n.life.mind = 0;
  });
  return checked(s);
}
function pending(s: S, index = 0): S {
  const npcId = s.npcs[index].character.id;
  s.player.actions.entries = [{ seq: 0, npcId, action: 'date', outcome: 'refused' }];
  s.player.actions.pending = { seq: 0, npcId, action: 'date', part: null };
  return checked(s);
}
function context(s: S, ntr: NonNullable<core.InteractionReport['ntr']>): NonNullable<Context> {
  return { week: s.city.world.week - 1, interactions: { actions: [], requests: [], expired: [], ntr } };
}
function freeze<T>(value: T, seen = new WeakSet<object>()): T {
  if (value !== null && typeof value === 'object' && !seen.has(value)) {
    seen.add(value); Object.values(value).forEach(v => freeze(v, seen)); Object.freeze(value);
  }
  return value;
}
const yes = { enabled: true, reason: null } as const;
const choices = (reason: string | null) => [
  { choice: 'intervene', enabled: reason === null, reason }, { choice: 'peek', enabled: reason === null, reason },
];

describe('E4a NTR projection', () => {
  it('E4A_V01 hides undiscovered lanes and lead while keeping the current warning', () => {
    const s = fixture(), v = project(s)!;
    expect({ level: v.level, lead: v.lead, lanes: v.lanes, warning: v.warning }).toStrictEqual({
      level: null, lead: null, lanes: [], warning: 'Rhea seems restless about the Slum.',
    });
    expect(v.bond).toStrictEqual({ live: 80, tier: 'Not started' }); expect(v.style).toBe('hidden');
    expect(v.sharing).toStrictEqual({ live: 50, core: 25, tier: 'Open' });
  });
  it('E4A_V02 reveals only identified lanes with numeric Core and text tiers', () => {
    const s = fixture(); s.npcs[0].ntr.discovered = ['strangers', 'r1'];
    expect(project(checked(s))!.lanes).toStrictEqual([
      { id: 'strangers', name: 'Strangers', live: 25, core: 10, tier: 'Curious' },
      { id: 'r1', name: 'Aldric', live: 75, core: 50, tier: 'Corrupted' },
    ]);
    expect({ level: project(s)!.level, lead: project(s)!.lead }).toStrictEqual({ level: 'Corrupted', lead: 'Aldric' });
  });
  it('E4A_V03 never exposes an undiscovered higher lane through the visible level', () => {
    const s = fixture(), ntr = s.npcs[0].ntr;
    ntr.lanes[1] = { id: 'r1', live: 25, core: 10 }; ntr.lanes[2] = { id: 'r2', live: 100, core: 75 }; ntr.discovered = ['r1'];
    const v = project(checked(s))!;
    expect({ level: v.level, lead: v.lead, lanes: v.lanes }).toStrictEqual({
      level: 'Curious', lead: 'Aldric', lanes: [{ id: 'r1', name: 'Aldric', live: 25, core: 10, tier: 'Curious' }],
    });
  });
  it.each([[0, 'Loyal'], [24, 'Loyal'], [25, 'Intrigued'], [49, 'Intrigued'], [50, 'Open'], [74, 'Open'], [75, 'Shared'], [100, 'Shared']] as const)(
    'E4A_V04 Sharing %i displays %s independently of lane level', (live, tier) => {
      const s = fixture(); s.npcs[0].ntr.sharing = { live, core: 0 };
      expect(project(checked(s))!.sharing).toStrictEqual({ live, core: 0, tier });
    });
  it('E4A_V05 returns both paid choices without spending an action on read', () => {
    const s = fixture(), before = JSON.stringify(s);
    expect(project(s)!.choices).toStrictEqual(choices(null)); expect(JSON.stringify(s)).toBe(before);
  });
  it.each([
    ['points', 'No action points remain this week.'],
    ['chosen', 'This event already has a choice.'],
    ['event', 'There is no warned event.'],
    ['letGo', 'She is no longer your partner.'],
    ['report', 'Read the report, then choose Plan next week.'],
    ['refusal', 'Answer the pending refusal first.'],
  ] as const)('E4A_V06 %s has its exact disabled reason', (kind, reason) => {
    const s = fixture(), ntr = s.npcs[0].ntr;
    if (kind === 'points') s.player.actions.entries = Array.from({ length: 5 }, (_, seq) => ({ seq, npcId: s.npcs[0].character.id, action: 'talk' as const, outcome: 'done' as const }));
    if (kind === 'chosen') ntr.choice = 'peek';
    if (kind === 'event') ntr.planned = null;
    if (kind === 'letGo') { ntr.letGo = true; ntr.choice = null; ntr.confrontations = []; }
    if (kind === 'report') s.city.phase = 'report';
    if (kind === 'refusal') pending(s);
    expect(project(s)!.choices).toStrictEqual(choices(reason));
  });
  it('E4A_V07 reads an actual excuse only when no current warning exists', () => {
    const s = fixture(), id = s.npcs[0].character.id; s.npcs[0].ntr.planned = null;
    const c = context(s, [{ npcId: id, line: 'excuse', text: 'Rhea said she lost track of time.' }]);
    expect(project(checked(s), id, c)!.warning).toBe('Rhea said she lost track of time.');
    expect(project(s, id)!.warning).toBeNull();
  });
  it('E4A_V08 a valid Peek context keeps its old spot rather than the next plan venue', () => {
    const s = fixture(), id = s.npcs[0].character.id;
    s.npcs[0].ntr.lastView = 'blur';
    s.npcs[0].ntr.planned = { week: s.player.actions.week, kind: 'harassment', laneId: 'r1', venue: 'post', part: 'mouth', absent: false };
    const c = context(s, [
      { npcId: id, line: 'peeked', text: 'You watched through the back room.' },
      { npcId: id, line: 'event', text: 'Two shapes, blurred through the back room.' },
    ]);
    expect(project(checked(s), id, c)!.peek).toStrictEqual({ spot: 'the back room', view: 'blur', line: 'Two shapes, blurred through the back room.' });
    expect(project(s, id)!.peek).toBeNull();
  });
  it('E4A_V09 stale, mismatched and ambiguous context cannot fabricate a scene', () => {
    const s = fixture(), id = s.npcs[0].character.id; s.npcs[0].ntr.lastView = 'shadow';
    for (const c of [
      { ...context(s, []), week: s.city.world.week - 2 },
      context(s, [{ npcId: 'missing', line: 'peeked', text: 'You watched through a boarded window in the alley.' }]),
      context(s, [{ npcId: id, line: 'peeked', text: 'Unknown spot.' }, { npcId: id, line: 'event', text: 'Unknown scene.' }]),
    ]) expect(project(s, id, c)!.peek).toBeNull();
  });
  it('E4A_V10 cards disclose a man until its lane is identified', () => {
    const s = fixture();
    expect(project(s)!.confrontations).toStrictEqual([{ id: 'prior-card', text: 'a man · Encounter · Week 1',
      choices: [{ answer: 'plead', ...yes }, { answer: 'allow', ...yes }] }]);
    s.npcs[0].ntr.discovered = ['r1'];
    expect(project(s)!.confrontations[0].text).toBe('Aldric · Encounter · Week 1');
  });
  it('E4A_V11 grid preserves each kind and masks unidentified names', () => {
    const s = fixture(); s.npcs[0].ntr.discovered = ['r1'];
    s.npcs[0].ntr.boundaries = { r1: { harassment: true, encounter: false } };
    expect(project(checked(s))!.boundaries).toStrictEqual([
      { laneId: 'strangers', name: 'Strangers', harassment: { allowed: false, ...yes }, encounter: { allowed: false, ...yes } },
      { laneId: 'r1', name: 'Aldric', harassment: { allowed: true, ...yes }, encounter: { allowed: false, ...yes } },
      { laneId: 'r2', name: 'a man', harassment: { allowed: false, ...yes }, encounter: { allowed: false, ...yes } },
    ]);
  });
  it('E4A_FIX1_CARD masks an undiscovered Strangers card while keeping its permission row', () => {
    const s = fixture(), ntr = s.npcs[0].ntr;
    ntr.discovered = [];
    ntr.confrontations = [{ id: 'obscured-card', laneId: 'strangers', kind: 'encounter', week: 1 }];
    const hidden = project(checked(s))!;
    expect(hidden.boundaries.find(row => row.laneId === 'strangers')!.name).toBe('Strangers');
    expect(hidden.confrontations[0].text, 'E4A_FIX1_CARD: an unidentified card must not reveal its lane').toBe('a man · Encounter · Week 1');
    ntr.discovered = ['strangers'];
    expect(project(checked(s))!.confrontations[0].text).toBe('Strangers · Encounter · Week 1');
  });
  it.each(['refusal', 'notice'] as const)('E4A_V12 %s blocks Allow and boundaries, never free Plead', kind => {
    const s = fixture(); if (kind === 'refusal') pending(s); else s.npcs[0].household.notice = 'request';
    const no = { enabled: false, reason: 'Answer the pending refusal or notice first.' }, v = project(checked(s))!;
    expect(v.confrontations[0].choices).toStrictEqual([{ answer: 'plead', ...yes }, { answer: 'allow', ...no }]);
    expect(v.controls.boundaries).toStrictEqual(no);
    expect(v.boundaries[0].harassment).toStrictEqual({ allowed: false, ...no });
  });
  it('E4A_V13 only an actual Corrupted lane offers Let go, never Sharing alone', () => {
    const s = fixture(); expect(project(s)!.letGo).toStrictEqual({ offered: true, done: false });
    s.npcs[0].ntr.lanes.forEach(lane => { lane.live = 24; lane.core = 0; });
    s.npcs[0].ntr.sharing = { live: 100, core: 75 };
    expect(project(checked(s))!.letGo).toStrictEqual({ offered: false, done: false });
  });
  it('E4A_V14 target refusal blocks Let go but another NPC refusal does not', () => {
    const s = fixture(2); pending(s, 1);
    expect(project(s)!.controls.letGo).toStrictEqual(yes);
    pending(s, 0);
    expect(project(s)!.controls.letGo).toStrictEqual({ enabled: false, reason: 'Answer the pending refusal or notice first.' });
  });
  it('E4A_V15 a lasting let-go state has no cards and blocked relationship controls', () => {
    const s = fixture(), ntr = s.npcs[0].ntr; ntr.letGo = true; ntr.choice = null; ntr.confrontations = [];
    const v = project(checked(s))!;
    expect(v.letGo).toStrictEqual({ offered: false, done: true }); expect(v.confrontations).toStrictEqual([]);
    expect(v.controls.boundaries).toStrictEqual({ enabled: false, reason: 'She is no longer your partner.' });
  });
  it('E4A_V16 frozen aliased NPC inputs and context remain independent from output writes', () => {
    const s = fixture(2), id = s.npcs[0].character.id;
    s.npcs[0].ntr.discovered = ['r1']; s.npcs[1].ntr = s.npcs[0].ntr;
    const c = context(s, [{ npcId: id, line: 'excuse', text: 'Rhea said a friend needed her.' }]);
    checked(s); const before = JSON.stringify({ s, c }); freeze(s); freeze(c);
    const v = project(s, id, c)!; v.lanes[0].live = 0; v.boundaries[0].harassment.allowed = true; v.choices[0].reason = 'caller';
    expect(JSON.stringify({ s, c })).toBe(before);
    expect(project(s, id, c)!.lanes).toStrictEqual([{ id: 'r1', name: 'Aldric', live: 75, core: 50, tier: 'Corrupted' }]);
  });
  it('E4A_V17 an empty roster and unknown id return null without a fabricated card', () => {
    const s = town(42), before = JSON.stringify(s);
    expect(project(s, 'missing')).toBeNull(); expect(JSON.stringify(s)).toBe(before);
  });
});
