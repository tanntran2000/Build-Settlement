import { npcActionsView } from '../npc-actions-view.js';
import { interactionReportGroups } from '../report-letters.js';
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
    (n.postTileId = null, Reflect.set(n, 'postLead', n.postTileId !== null), n.postTileId); n.interaction = core.createNpcInteraction(); n.arc = { stage: 0, stageWeek: 1, road: null }; n.secret = null;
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

type BodyView = { parts: { id: string; name: string; tier: string; recorded: number;
  how: { together: number; cheating: number; shared: number };
  acts: { label: string; count: number; partners: string[] }[] }[] };
function bodyProject(s: Pick<S, 'npcs'>, id = s.npcs[0]?.character.id ?? 'missing'): BodyView | null {
  const fn: unknown = modules['../npc-ntr-view.ts']?.npcBodyView;
  expect(typeof fn, 'E4B_TARGET: npcBodyView export is required').toBe('function');
  return (fn as (state: Pick<S, 'npcs'>, id: string) => BodyView | null)(s, id);
}
function bodyFixture(): S {
  const s = fixture(), n = s.npcs[0];
  n.ntr.regulars.push({ id: 'r3', name: 'Corwin', socialClass: 'merchants' });
  n.ntr.lanes.push({ id: 'r3', live: 0, core: 0 }); n.ntr.discovered = ['r1'];
  n.body = {
    hand: { acts: { handjob: { player: 2 } }, how: { together: 2, cheating: 0, shared: 0 } },
    mouth: { acts: { earlier: { player: 2, strangers: 1 }, kissing: { strangers: 1 },
      oral: { strangers: 1, r3: 1, r2: 1, r1: 3, player: 1 } }, how: { together: 3, cheating: 5, shared: 3 } },
    breast: { acts: { groped: { r2: 2 } }, how: { together: 0, cheating: 2, shared: 0 } },
    vagina: { acts: { earlier: { strangers: 4 } }, how: { together: 0, cheating: 4, shared: 0 } },
  };
  n.life.sexExp = { hand: { level: 'novice', exp: 17 }, mouth: { level: 'professional', exp: 110 },
    breast: { level: 'expert', exp: 300 }, vagina: { level: 'novice', exp: 0 }, ass: { level: 'professional', exp: 0 } };
  return checked(s);
}
const bodyNames = ['Hand', 'Mouth', 'Breast', 'Vagina', 'Ass'];
const reportGroups = (report: Parameters<typeof interactionReportGroups>[0], npcs: Parameters<typeof interactionReportGroups>[1]) => interactionReportGroups(report, npcs);
const venueView = (s: S, venue: 'tavern' | 'brothel') =>
  (npcActionsView as (s: S, id: string, venue?: 'tavern' | 'brothel') => ReturnType<typeof npcActionsView>)(s, s.npcs[0].character.id, venue);
const dateButton = (s: S, venue: 'tavern' | 'brothel') => venueView(s, venue).buttons.find(row => row.action === 'date')!;
function unitTavern(s: S): S {
  s.city.tiles.find(t => t.id === 'service-1')!.building = { typeId: 'tavern', level: 1, workers: core.buildingWorkerCap('tavern', 1), enabled: true };
  return checked(s);
}

describe('E4b Body history projection', () => {
  it('E4B_B01 projects five catalog parts, independent tiers and recorded totals', () => {
    const s = bodyFixture(), before = JSON.stringify(s), v = bodyProject(s)!;
    expect(v.parts.map(({ id, name, tier, recorded }) => ({ id, name, tier, recorded }))).toStrictEqual([
      { id: 'hand', name: 'Hand', tier: 'Novice', recorded: 2 }, { id: 'mouth', name: 'Mouth', tier: 'Professional', recorded: 11 },
      { id: 'breast', name: 'Breast', tier: 'Expert', recorded: 2 }, { id: 'vagina', name: 'Vagina', tier: 'Novice', recorded: 4 },
      { id: 'ass', name: 'Ass', tier: 'Professional', recorded: 0 },
    ]); expect(JSON.stringify(s)).toBe(before);
  });
  it('E4B_B02 how preserves all three buckets and their exact act sums', () => {
    const s = bodyFixture(), parts = bodyProject(s)!.parts;
    expect(parts.map(p => p.how)).toStrictEqual([{ together: 2, cheating: 0, shared: 0 }, { together: 3, cheating: 5, shared: 3 },
      { together: 0, cheating: 2, shared: 0 }, { together: 0, cheating: 4, shared: 0 }, { together: 0, cheating: 0, shared: 0 }]);
    for (const p of parts) { expect(Object.values(p.how).reduce((a, n) => a + n, 0)).toBe(p.recorded); expect(p.acts.reduce((a, r) => a + r.count, 0)).toBe(p.recorded); }
  });
  it('E4B_B03 masks regular partners until discovered and keeps stable partner order', () => {
    const s = bodyFixture();
    expect(bodyProject(s)!.parts[1].acts.find(a => a.label === 'Oral')!.partners).toStrictEqual(['You', 'Aldric', 'a man', 'a man', 'Strangers']);
    expect(JSON.stringify(bodyProject(s))).not.toMatch(/Bram|Corwin/);
    s.npcs[0].ntr.discovered = ['r1', 'r2', 'r3'];
    expect(bodyProject(checked(s))!.parts[1].acts.find(a => a.label === 'Oral')!.partners).toStrictEqual(['You', 'Aldric', 'Bram', 'Corwin', 'Strangers']);
  });
  it('E4B_B04 Earlier is first only where recorded, configured empty rows stay', () => {
    const s = bodyFixture(), p = bodyProject(s)!.parts;
    expect(p[1].acts).toStrictEqual([{ label: 'Earlier', count: 3, partners: ['You', 'Strangers'] },
      { label: 'Kissing', count: 1, partners: ['Strangers'] }, { label: 'Oral', count: 7, partners: ['You', 'Aldric', 'a man', 'a man', 'Strangers'] },
      { label: 'Swallow', count: 0, partners: [] }]);
    expect(p[3].acts.map(a => [a.label, a.count])).toStrictEqual([['Earlier', 4], ['Groped', 0], ['Fingering', 0], ['Sex', 0], ['Creampie', 0]]);
    expect(p[0].acts).toStrictEqual([{ label: 'Handjob', count: 2, partners: ['You'] }]);
  });
  it('E4B_B05 an empty body has zero how counts and catalog act rows without partners', () => {
    const s = bodyFixture(); s.npcs[0].body = {}; const p = bodyProject(checked(s))!.parts;
    expect(p.map(row => row.name)).toStrictEqual(bodyNames);
    expect(p.map(row => row.recorded)).toStrictEqual([0, 0, 0, 0, 0]);
    expect(p.map(row => row.acts.map(a => a.label))).toStrictEqual([['Handjob'], ['Kissing', 'Oral', 'Swallow'], ['Groped', 'Breast play'], ['Groped', 'Fingering', 'Sex', 'Creampie'], ['Groped', 'Anal']]);
    for (const row of p) { expect(row.how).toStrictEqual({ together: 0, cheating: 0, shared: 0 }); for (const act of row.acts) expect(act).toStrictEqual({ label: act.label, count: 0, partners: [] }); }
  });
  it('E4B_B06 frozen aliased input stays independent from output mutations', () => {
    const s = bodyFixture(), second = structuredClone(s.npcs[0]); second.character.id = 'alias-npc';
    second.body = s.npcs[0].body; second.ntr = s.npcs[0].ntr;
    const input = { npcs: [s.npcs[0], second] }, before = JSON.stringify(input); freeze(input);
    const v = bodyProject(input)!; v.parts[1].how.shared = 100; v.parts[1].acts[2].partners.push('caller'); v.parts[1].acts[2].count = 100;
    expect(JSON.stringify(input)).toBe(before);
    expect(bodyProject(input)!.parts[1].how).toStrictEqual({ together: 3, cheating: 5, shared: 3 });
    expect(bodyProject(input, 'alias-npc')).toStrictEqual(bodyProject(input));
  });
  it('E4B_B07 unknown NPC and empty roster return null without fabricating records', () => {
    const s = bodyFixture(); expect(bodyProject(s, 'missing')).toBeNull(); expect(bodyProject({ npcs: [] })).toBeNull();
  });
});

describe('E4b report and date venue projections', () => {
  it('E4B_R01 groups all emitted NTR lines by NPC including unknown ids in stable order', () => {
    const s = fixture(), id = s.npcs[0].character.id;
    const report = { interactions: { actions: [], requests: [], expired: [], ntr: [
      { npcId: id, line: 'warning' as const, text: 'Someone keeps lingering near Rhea at the Slum.' },
      { npcId: 'zzz', line: 'event' as const, text: 'An emitted event.' },
      { npcId: id, line: 'excuse' as const, text: 'Rhea said she lost track of time.' },
      { npcId: id, line: 'tierUp' as const, text: 'An emitted tier line.' },
    ] } };
    const before = JSON.stringify(report); freeze(report);
    expect(reportGroups(report, s.npcs)).toStrictEqual([{ npcId: id, name: 'Rhea', lines: [
      'Someone keeps lingering near Rhea at the Slum.', 'Rhea said she lost track of time.', 'An emitted tier line.',
    ] }, { npcId: 'zzz', name: 'Unknown NPC', lines: ['An emitted event.'] }]); expect(JSON.stringify(report)).toBe(before);
  });
  it('E4B_R02 NTR follows the existing categories and precedes the closing intent', () => {
    const s = fixture(), n = s.npcs[0], id = n.character.id;
    n.intent = { id: 'rest', week: 2, hobby: null, factors: ['high Stress', 'sad', 'high Arousal'] };
    const report = { week: 1, interactions: { actions: [{ npcId: id, action: 'talk' as const, outcome: 'done' as const }],
      requests: [id], expired: [], ntr: [{ npcId: id, line: 'warning' as const, text: 'Exact emitted warning.' }] } };
    expect(reportGroups(report, s.npcs)).toStrictEqual([{ npcId: id, name: 'Rhea', lines: ['Talk · Done', 'Request made', 'Exact emitted warning.', 'Rested: high Stress, sad, high Arousal.'] }]);
  });
  it('E4B_CONTROL report without NTR preserves existing groups exactly', () => {
    const s = fixture(), id = s.npcs[0].character.id;
    expect(reportGroups({ interactions: { actions: [], requests: [id], expired: [] } }, s.npcs)).toStrictEqual([{ npcId: id, name: 'Rhea', lines: ['Request made'] }]);
  });
  it('E4B_V01 unavailable Brothel uses its own guard even with an operating Tavern', () => {
    const s = unitTavern(fixture());
    expect(core.actionPointsLeft(s)).toBe(5);
    expect(s.city.tiles.some(t => t.building?.typeId === 'brothel')).toBe(false);
    expect(dateButton(s, 'brothel')).toMatchObject({ enabled: false, reason: 'A built Brothel is required for a Date.' });
  });
  it.each([true, false])('E4B_V02 built Brothel enabled=%s works with zero workers and no Tavern', enabled => {
    const s = fixture(); s.city.tiles.find(t => t.id === 'slum-1')!.building = { typeId: 'brothel', level: 1, workers: 0, enabled };
    checked(s); expect(s.city.tiles.some(t => t.building?.typeId === 'tavern')).toBe(false);
    expect(dateButton(s, 'brothel')).toMatchObject({ enabled: true, reason: null });
  });
  it('E4B_CONTROL default Tavern view shape and availability stay identical', () => {
    const s = unitTavern(fixture()), before = JSON.stringify(s); freeze(s);
    expect(venueView(s, 'tavern')).toStrictEqual(npcActionsView(s, s.npcs[0].character.id));
    expect(dateButton(s, 'tavern')).toMatchObject({ enabled: true, reason: null }); expect(JSON.stringify(s)).toBe(before);
  });
  it.each(['pending', 'points'] as const)('E4B_CONTROL %s keeps existing date guard precedence', kind => {
    const s = unitTavern(fixture()); if (kind === 'pending') pending(s);
    else s.player.actions.entries = Array.from({ length: 5 }, (_, seq) => ({ seq, npcId: s.npcs[0].character.id, action: 'talk' as const, outcome: 'done' as const }));
    expect(dateButton(checked(s), 'brothel')).toMatchObject({ enabled: false, reason: kind === 'pending' ? 'Answer the pending refusal first.' : 'No action points remain this week.' });
  });
});
