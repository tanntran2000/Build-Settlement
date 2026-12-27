import * as core from '../../index.js';

type State = core.CharacterLifeSessionState;
type Change = (state: State) => void;
export function limitSession(): State {
  const made = core.createCharacterLifeSession(42, { ...structuredClone(core.DEFAULT_PLAYER_DRAFT), currentName: 'Limit Keeper' });
  if (!made.success) throw Error(made.error.message);
  const state = made.value;
  state.city.world.week = 10;
  state.player.actions = core.createPlayerActionLog(10);
  state.player.wander = { bonus: 0, meeting: null, known: [{ id: 'npc_w1_city_0', nameSalt: 0, place: 'streets',
    husband: { name: 'Aldric', socialClass: 'free' }, likes: 'gifts', affection: 10, trust: 10, suspicion: 0,
    lastMetWeek: 10, awayUntil: null, askFrom: null, payments: 0, warned: false, card: false, intimacy: {}, lipstick: null }] };
  return state;
}
const row = (s: State) => s.player.wander.known[0];
const meeting = (s: State) => {
  const woman = row(s); woman.id = 'npc_w10_city_0';
  s.player.wander = { bonus: 0, meeting: woman, known: [] };
};
export const limitCases: [string, Change, Change][] = [
  ['away lower bound', s => { row(s).awayUntil = 10; }, s => { row(s).awayUntil = 9; }],
  ['away upper bound', s => { row(s).awayUntil = 13; }, s => { row(s).awayUntil = 14; }],
  ['ask upper bound', s => { row(s).askFrom = 12; }, s => { row(s).askFrom = 13; }],
  ['payment upper bound', s => { row(s).payments = 9; }, s => { row(s).payments = 10; }],
  ['quiet-week upper bound', s => { row(s).lastMetWeek = 4; }, s => { row(s).lastMetWeek = 3; }],
  ['card suspicion', s => { Object.assign(row(s), { card: true, suspicion: 100 }); }, s => { row(s).suspicion = 99; }],
  ['card while away', s => { Object.assign(row(s), { card: true, suspicion: 100 }); }, s => { row(s).awayUntil = 10; }],
  ['unique husbands', s => { const second = structuredClone(row(s)); second.id = 'npc_w1_city_1'; second.husband.name = 'Bram'; s.player.wander.known.push(second); },
    s => { s.player.wander.known[1].husband.name = row(s).husband.name; }],
  ['meeting phase', meeting, s => { s.city.phase = 'report'; }],
  ['meeting week', meeting, s => { s.player.wander.meeting!.id = 'npc_w9_city_0'; }],
  ['meeting affection lower', meeting, s => { s.player.wander.meeting!.affection = 9; }],
  ['meeting affection upper', s => { meeting(s); s.player.wander.meeting!.affection = 25; }, s => { s.player.wander.meeting!.affection = 26; }],
  ['meeting trust', meeting, s => { s.player.wander.meeting!.trust = 11; }],
  ...(['suspicion', 'payments', 'warned', 'card', 'awayUntil', 'askFrom', 'intimacy', 'lipstick'] as const).map(key => [
    'meeting initial ' + key, meeting, (s: State) => { Reflect.set(s.player.wander.meeting!, key,
      key === 'warned' || key === 'card' ? true : key === 'intimacy' ? { hand: 1 } : key === 'lipstick' ? { colour: 'peach', untilWeek: 10 } : 10); },
  ] as [string, Change, Change]),
  ['meeting with three known', s => { meeting(s); s.player.wander.known = [0, 1].map(slot => ({ ...structuredClone(limitSession().player.wander.known[0]),
    id: `npc_w1_city_${slot}`, husband: { name: ['Bram', 'Caldor'][slot], socialClass: 'free' } })); },
    s => { s.player.wander.known.push({ ...structuredClone(row(s)), id: 'npc_w1_city_2', husband: { name: 'Darian', socialClass: 'free' } }); }],
];
