import { expect, it } from 'vitest';
import * as core from '@haven/core';
import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '@haven/persistence';
import { executeCharacterLifeCommand } from '../character-life-command.js';
import { observeCharacterLife } from '../character-life-observation.js';
import { populate, stock, town } from './acquisition-fixture.js';

type S = core.CharacterLifeSessionState;
type N = core.WorldNpc;
type Part = core.SexPart;
type ConsentAction = 'date' | 'intimacy';
type Chance = { percent: number; band: 'Likely' | 'Uncertain' | 'Unlikely'; factors: string[] };
type Consent = (s: S, npc: N, action: ConsentAction) => Chance;
type Force = (npc: N) => Chance;
const MESSAGE: Record<string, string> = {
  NO_TAVERN: 'An operating Tavern is required for a Date.', NPC_LOCKED: 'She refuses you until the week ends',
  NO_REFUSAL: 'There is no pending refusal.', CANNOT_FORCE: 'Only a Slave or Servant can be forced.',
  WRONG_NOTICE: 'Choose Accept or Decline for this request.', BAD_PART: 'Choose a valid part only for Intimacy.',
  REFUSAL_OPEN: 'Answer the pending refusal first.', NO_ACTION_POINTS: 'No action points remain this week.',
  UNKNOWN_NPC: 'Select a known NPC.', STALE_COMMAND: 'The plan changed. Refresh the action before retrying.',
  FORBIDDEN: 'Read the report, then choose Plan next week.',
  EXECUTION_ERROR: 'The action failed validation; the original session was preserved.',
  INVALID_COMMAND: 'Choose Accept or Force for the pending refusal.',
};
const npc = (s: S, index = 0) => s.npcs[index];
function fixture(count = 1, seed = 42, status: core.NpcStatus = 'servant'): S {
  const s = town(seed); populate(s, Array<string>(count).fill('estate-2'));
  if (status === 'slave') { const g = core.generateNpc(seed, 1, 'slave-market', 0); s.npcs[0] = g.npc; s.profiles[0] = g.profile; }
  else if (status === 'lifelong') s.npcs[0].household.status = 'lifelong';
  Object.assign(stock(s), { gold: 1000000, food: 1000000, wheat: 1000000, wood: 1000000, iron: 1000000 });
  s.city.society!.stocksMilli = { stone: 1000000, wool: 1000000, cloth: 1000000, herbs: 1000000 };
  s.player.actions = { week: s.city.world.week, entries: [], pending: null }; s.player.needs.arousal = 70;
  for (const n of s.npcs) {
    n.household.home = 'estate-2'; n.household.room = null; n.household.role = null; n.household.training = null;
    n.household.contract = n.household.status === 'servant' ? { weeksLeft: 100, wageMilli: 1000, unpaidWeeks: 0, stressHits: 0 } : null;
    n.household.obedience = 100; n.household.notice = null;
    n.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
    for (const key of core.REQUIRED_RELATIONSHIP) n.character.relationshipToPlayer[key] = 50;
    Object.assign(n.character.relationshipToPlayer, { attraction: 100, resentment: 0 });
    Object.assign(n.character.emotions, { shame: 0, jealousy: 0 }); n.character.needs.intimacy = 40;
    Object.assign(n.life, { mind: 50, stress: 50, working: true, lust: 40, arousal: 90, hobbies: ['reading', 'cooking'] });
    for (const part of Object.keys(n.life.sexExp) as Part[]) n.life.sexExp[part] = { level: 'novice', exp: 0 };
    n.life.history = { counters: {}, recent: [] }; n.interaction = core.createNpcInteraction();
  }
  return s;
}
function bytes(s: S) { const r = serializeCharacterLifeSave(s); expect(r.success, 'Fixture exports through real codec').toBe(true); if (!r.success) throw Error(r.error.message); return r.text; }
function imported(s: S): S { const r = deserializeCharacterLifeSave(bytes(s)); expect(r.success, 'Fixture imports through real codec').toBe(true); if (!r.success) throw Error(r.error.message); expect(r.state).toStrictEqual(s); return r.state; }
function command(s: S, type: string, fields: Record<string, unknown> = {}) { return executeCharacterLifeCommand(s, { type, expectedRevision: s.city.revision, ...fields }); }
function ok(s: S, type: string, fields: Record<string, unknown> = {}) { const r = command(s, type, fields); expect(r.success, `${type} must succeed${r.success ? '' : ': ' + r.error.code}`).toBe(true); if (!r.success) throw Error(r.error.message); return r; }
function deny(s: S, type: string, fields: Record<string, unknown>, code: string, message = MESSAGE[code]) { const before = serializeCharacterLifeSave(s), raw = JSON.stringify(s); if (s.city.phase === 'planning') expect(before.success).toBe(true); expect(command(s, type, fields)).toStrictEqual({ success: false, error: { code, message } }); expect(serializeCharacterLifeSave(s)).toStrictEqual(before); expect(JSON.stringify(s)).toBe(raw); }
function api<T>(name: string): T { const fn: unknown = Reflect.get(core, name); expect(typeof fn, 'Missing core export ' + name).toBe('function'); return fn as T; }
const consent = (s: S, action: ConsentAction = 'date') => api<Consent>('consentChance')(s, npc(s), action);
const force = (s: S) => api<Force>('forceChance')(npc(s));
function zero(): S { const s = fixture(1, 42, 'slave'); for (const key of core.REQUIRED_RELATIONSHIP) npc(s).character.relationshipToPlayer[key] = 0; npc(s).life.lust = 0; npc(s).life.stress = 0; npc(s).household.obedience = 0; return s; }
function seedFor(week: number, seq: number, kind: 'consent' | 'force', percent: number, success: boolean) { for (let seed = 0; seed < 65536; seed++) if ((Math.floor(core.npcLifeRandom(seed, `act:${week}:${seq}:${kind}`)() * 100) < percent) === success) return seed; throw Error('No deterministic seed'); }
function pending(s = fixture(), action: ConsentAction = 'date', part: Part | null = null, index = 0): S { s.player.actions.entries = [{ seq: 0, action, npcId: npc(s, index).character.id, outcome: 'refused' }]; s.player.actions.pending = { seq: 0, action, npcId: npc(s, index).character.id, part }; return imported(s); }
function tavern(s = fixture()) { s = ok(s, 'BUILD', { tileId: 'service-1', typeId: 'tavern' }).next; return ok(s, 'SET_WORKERS', { tileId: 'service-1', workers: core.buildingWorkerCap('tavern', 1) }).next; }
function mansion(s: S, index = 0) { Object.assign(npc(s, index).household, { home: 'estate-1', room: 'room-3' }); (npc(s, index).postTileId = null, Reflect.set(npc(s, index), 'postLead', npc(s, index).postTileId !== null), npc(s, index).postTileId); return s; }
const act = (s: S, action: string, fields: Record<string, unknown> = {}) => ok(s, 'NPC_ACTION', { npcId: npc(s).character.id, action, ...fields }).next;
const end = (s: S) => ok(s, 'END_WEEK', { expectedWeek: s.city.world.week });
function winDate() { return tavern(fixture(1, seedFor(2, 0, 'consent', 95, true))); }
function forceFixture(success: boolean, action: ConsentAction = 'date', part: Part | null = null) { return pending(fixture(1, seedFor(2, 0, 'force', 72, success)), action, part); }

it('consent clamps and all four band edges are exact', () => { // C001
  for (const [affection, percent, band] of [[0,5,'Unlikely'],[39,39,'Unlikely'],[40,40,'Uncertain'],[69,69,'Uncertain'],[70,70,'Likely'],[100,95,'Likely']] as const) {
    const s = zero(); npc(s).character.relationshipToPlayer.affection = affection;
    expect(consent(imported(s))).toStrictEqual({ percent, band, factors: affection ? ['affection'] : [] });
  }
});
it('status and action terms use the shipped values', () => { // C002
  for (const [status, date, intimacy] of [['slave',40,25],['servant',45,30],['lifelong',50,35]] as const) {
    const s = zero(); if (status !== 'slave') { const g = fixture(1,42,status); s.npcs = g.npcs; s.profiles = g.profiles; }
    Object.assign(npc(s).character.relationshipToPlayer,{affection:40,attraction:0,resentment:0}); npc(s).life.lust=0; npc(s).life.stress=0; npc(s).household.obedience=0;
    expect(consent(imported(s)).percent).toBe(date); expect(consent(s,'intimacy').percent).toBe(intimacy);
  }
});
it('factors sort absolute terms stably and omit zero terms', () => { // C003
  const s=zero(); Object.assign(npc(s).character.relationshipToPlayer,{affection:40,attraction:40,resentment:20}); npc(s).life.stress=40; npc(s).character.emotions.jealousy=40;
  expect(consent(s)).toStrictEqual({percent:5,band:'Unlikely',factors:['affection','attraction','Stress']});
  const f=zero(); Object.assign(npc(f).character.relationshipToPlayer,{affection:80,trust:80,resentment:80}); npc(f).household.obedience=80; npc(f).life.stress=80; npc(f).character.emotions.shame=80;
  expect(force(f)).toStrictEqual({percent:5,band:'Unlikely',factors:['obedience','relationship','shame']}); expect(consent(zero()).factors).toStrictEqual([]);
});
it('keyed rolls and experience do not advance existing streams', () => { // C004
  const roll=api<(seed:number,week:number,seq:number,kind:'consent'|'force')=>number>('actionRoll');
  const snapshot=()=>({npc:core.generateNpc(42,1,'guild',0),rivals:core.auctionRivals(42,1,'auction-house'),item:core.itemRandom(42,2,'find')(),crime:core.crimeRandom(42,2)(),home:core.homeRobberyRoll(42,2,'home-robbery')});
  const before=snapshot();
  for(const seed of [0,42,2026]) for(const week of [1,2]) for(const seq of [0,1]) for(const kind of ['consent','force'] as const){const want=Math.floor(core.npcLifeRandom(seed,`act:${week}:${seq}:${kind}`)()*100);expect(roll(seed,week,seq,kind)).toBe(want);expect(roll(seed,week,seq,kind)).toBe(want);}
  for(const seed of [0,42,2026]) core.npcLifeRandom(seed,'act:2:0:sexExp')(); expect(snapshot()).toStrictEqual(before);
});
it('force clamps bands and ignores Mind', () => { // C005
  const low=zero(); npc(low).life.stress=100; npc(low).character.emotions.shame=100; npc(low).character.relationshipToPlayer.resentment=100; expect(force(low).percent).toBe(5);
  const high=zero(); Object.assign(npc(high).character.relationshipToPlayer,{affection:100,trust:100}); npc(high).household.obedience=100; expect(force(high).percent).toBe(90);
  for(const [obed,affection,percent,band] of [[58,0,39,'Unlikely'],[60,0,40,'Uncertain'],[100,36,69,'Uncertain'],[100,40,70,'Likely']] as const){const s=zero();npc(s).household.obedience=obed;npc(s).character.relationshipToPlayer.affection=affection;expect(force(s).percent).toBe(percent);expect(force(s).band).toBe(band);const before=force(s);for(const mind of [0,50,100]){npc(s).life.mind=mind;expect(force(s)).toStrictEqual(before);}}
  const can=api<(n:N)=>boolean>('canForce');expect(['slave','servant','lifelong'].map(status=>can(npc(fixture(1,42,status as core.NpcStatus))))).toStrictEqual([true,true,false]);
});
it('formula fractions are retained until final chance rounding', () => { // C006
  const s=zero();Object.assign(npc(s).character.relationshipToPlayer,{affection:39,attraction:1});npc(s).life.lust=1;expect(consent(s).percent).toBe(40);npc(s).character.emotions.shame=0.5;expect(consent(imported(s)).percent).toBe(39);
  const f=zero();Object.assign(npc(f).character.relationshipToPlayer,{affection:1,trust:1.5});npc(f).household.obedience=1;expect(force(imported(f)).percent).toBe(11);
});
it('privacy and novelty scale and use only last week', () => { // C007
  for(const [strength,m,h,d] of [[0,45,45,60],[50,50,40,55],[100,55,35,50]]){const s=zero();npc(s).character.relationshipToPlayer.affection=60;npc(s).household.will.preference={id:'privacy',strength};expect(consent(mansion(s),'intimacy').percent).toBe(m);Object.assign(npc(s).household,{home:'estate-2',room:null});expect(consent(s,'intimacy').percent).toBe(h);expect(consent(s).percent).toBe(d);}
  for(const [strength,percent] of [[0,60],[50,55],[100,50]]){const s=zero();npc(s).character.relationshipToPlayer.affection=60;npc(s).household.will.preference={id:'novelty',strength};npc(s).interaction.lastActionWeek.date=s.city.world.week-1;expect(consent(s).percent).toBe(percent);for(const week of [s.city.world.week,s.city.world.week-2]){npc(s).interaction.lastActionWeek.date=week;expect(consent(s).percent).toBe(60);}delete npc(s).interaction.lastActionWeek.date;expect(consent(s).percent).toBe(60);}
});
it('Intimacy requires a valid selected part atomically', () => { // C008
  const s=imported(fixture());for(const fields of [{},{part:null},{part:'unknown'}])deny(s,'NPC_ACTION',{npcId:npc(s).character.id,action:'intimacy',...fields},'BAD_PART');deny(s,'NPC_ACTION',{npcId:npc(s).character.id,action:'date',part:'hand'},'BAD_PART');
  for(const part of ['hand','mouth','breast','vagina','ass'])expect(command(s,'NPC_ACTION',{npcId:npc(s).character.id,action:'intimacy',part}).success).toBe(true);
});
it('Date requires an enabled fully staffed Tavern', () => { // C009
  const s=imported(fixture());deny(s,'NPC_ACTION',{npcId:npc(s).character.id,action:'date'},'NO_TAVERN');const ready=tavern(s);
  for(const [enabled,workers] of [[false,0],[true,1]] as const){const a=structuredClone(ready);Object.assign(a.city.tiles.find(t=>t.id==='service-1')!.building!,{enabled,workers});deny(imported(a),'NPC_ACTION',{npcId:npc(a).character.id,action:'date'},'NO_TAVERN');}
  stock(ready).gold=0;expect(command(imported(ready),'NPC_ACTION',{npcId:npc(ready).character.id,action:'date'}).success).toBe(true);
});
it('consent commands preserve revision phase and lock refusals', () => { // C010
  const s=imported(fixture());deny(s,'NPC_ACTION',{npcId:npc(s).character.id,action:'date',expectedRevision:-1},'STALE_COMMAND');const report=structuredClone(s);report.city.phase='report';deny(report,'NPC_ACTION',{npcId:npc(s).character.id,action:'date'},'FORBIDDEN');
  for(const action of ['date','intimacy']){const locked=structuredClone(s);npc(locked).interaction.consentLocked=true;deny(imported(locked),'NPC_ACTION',{npcId:npc(locked).character.id,action,...(action==='intimacy'?{part:'hand'}:{})},'NPC_LOCKED');}
  const full=structuredClone(s);full.player.actions.entries=Array.from({length:5},(_,seq)=>({seq,action:'talk' as const,npcId:npc(s).character.id,outcome:'done' as const}));deny(imported(full),'NPC_ACTION',{npcId:npc(s).character.id,action:'date'},'NO_ACTION_POINTS');deny(s,'NPC_ACTION',{npcId:'missing',action:'date'},'UNKNOWN_NPC');
});
function completed(s:S,action:ConsentAction,mutate:(e:S)=>void,part:Part|null=null,forced=false):S {
  const e=structuredClone(s),n=npc(e),week=e.city.world.week;mutate(e);e.city.revision++;
  if(e.player.actions.pending){e.player.actions.entries.at(-1)!.outcome=forced?'forced':'done';e.player.actions.pending=null;}
  else e.player.actions.entries.push({seq:e.player.actions.entries.length,action,npcId:n.character.id,outcome:forced?'forced':'done'});
  if (part !== null) {
    const acts = { hand: 'handjob', mouth: 'oral', breast: 'breastPlay', vagina: 'sex', ass: 'anal' };
    const row = n.body[part] ?? { acts: {}, how: { together: 0, cheating: 0, shared: 0 } };
    const extras = part === 'mouth' ? 'swallow' : part === 'vagina' ? 'creampie' : null;
    const expectedActs = [acts[part]];
    if (extras) {
      const draw = core.npcLifeRandom(e.city.world.worldMetadata.worldSeed, 'ntr-extra:' + week + ':' + n.character.id);
      draw(); if (draw() < 0.3) expectedActs.push(extras);
    }
    for (const act of expectedActs) { row.acts[act] = { ...row.acts[act], player: (row.acts[act]?.player ?? 0) + 1 }; row.how.together++; }
    n.body[part] = row;
    n.condition.parts[part].load += 2 + (expectedActs.length > 1 ? 1 : 0);
  }
  if (forced) {
    const seq = e.player.actions.entries.at(-1)!.seq;
    const draw = core.npcLifeRandom(e.city.world.worldMetadata.worldSeed, `mark-forced:${week}:${seq}`);
    const { regions, kinds, weeks: [min, max] } = core.NPC_CONDITION.marks;
    n.condition.marks = [...n.condition.marks, {
      region: regions[Math.floor(draw() * regions.length)], kind: kinds[Math.floor(draw() * kinds.length)],
      untilWeek: week + min + Math.floor(draw() * (max - min + 1)) - 1,
    }].slice(-core.NPC_CONDITION.marks.max);
  }
  n.interaction.lastActionWeek[action]=week;
  for(const key of ['player.'+action,...(part?['withPlayer.'+part]:[]),...(forced?['forcedByPlayer']:[])]) n.life.history.counters[key]=(n.life.history.counters[key]??0)+1;
  n.life.history.recent=[...n.life.history.recent,{week,kind:action==='date'?'You spent time together at the Tavern.':'You shared a private moment.'}].slice(-20);return e;
}
const xp=(s:S,seq=0)=>5+Math.floor(core.npcLifeRandom(s.city.world.worldMetadata.worldSeed,`act:${s.city.world.week}:${seq}:sexExp`)()*6);
it('Date applies exact Music and roleplay effects',()=>{ // C011
  for(const [strength,plain,music] of [[0,55,60],[50,56,62],[100,57,65]])for(const match of [false,true]){const s=winDate();npc(s).household.will.preference={id:'roleplay',strength};if(match)npc(s).life.hobbies=['music','reading'];const before=bytes(s);expect(act(imported(s),'date')).toStrictEqual(completed(s,'date',e=>{npc(e).character.relationshipToPlayer.affection=match?music:plain;npc(e).life.stress=40;npc(e).life.mind=49;npc(e).character.needs.intimacy=100;}));expect(bytes(s)).toBe(before);}
});
it('completed consent actions clamp every written stat',()=>{ // C012
  const s=winDate();Object.assign(npc(s).life,{mind:0,stress:0});npc(s).character.relationshipToPlayer.affection=99;const a=act(imported(s),'date');expect([npc(a).character.relationshipToPlayer.affection,npc(a).life.stress,npc(a).life.mind]).toStrictEqual([100,0,0]);
  const t=fixture(1,seedFor(2,0,'consent',95,true));npc(t).life.lust=99;npc(t).life.mind=99;t.player.needs.arousal=10;const b=act(imported(t),'intimacy',{part:'ass'});expect([npc(b).life.lust,b.player.needs.arousal,npc(b).life.mind]).toStrictEqual([100,0,100]);
});
it('refusal spends one point and writes only pending state',()=>{ // C013
  for(const action of ['date','intimacy'] as const){let s=fixture(1,seedFor(2,0,'consent',95,false));if(action==='date')s=tavern(s);const e=structuredClone(s),part=action==='date'?null:'ass';e.city.revision++;e.player.actions.entries=[{seq:0,action,npcId:npc(s).character.id,outcome:'refused'}];e.player.actions.pending={seq:0,npcId:npc(s).character.id,action,part};expect(act(imported(s),action,part?{part}:{})).toStrictEqual(e);expect(core.actionPointsLeft(e)).toBe(4);}
});
it('every selected part gains seeded experience and correct Mind',()=>{ // C014
  for(const [part,mind] of [['hand',50],['mouth',50],['breast',50],['vagina',51],['ass',52]] as const)for(const [level,old,nextLevel,offset] of [['novice',0,'novice',0],['novice',99,'professional',-1],['professional',199,'expert',-1],['expert',299,'expert',300],['novice',100,'professional',0]] as const){const s=fixture(1,seedFor(2,0,'consent',95,true));npc(s).life.sexExp[part]={level,exp:old};const g=xp(s),want=old===299?300:g+offset;expect(act(imported(s),'intimacy',{part})).toStrictEqual(completed(s,'intimacy',e=>{Object.assign(npc(e).life,{arousal:0,lust:42,mind});npc(e).character.needs.intimacy=100;e.player.needs.arousal=45;npc(e).life.sexExp[part]={level:nextLevel,exp:want};},part));expect(g>=5&&g<=10).toBe(true);}
});
it('Accept preserves the spent point and gains exact integer trust',()=>{ // C015
  const s=pending();npc(s).character.relationshipToPlayer.trust=50.5;const e=structuredClone(s);e.city.revision++;npc(e).character.relationshipToPlayer.trust=52;e.player.actions.pending=null;e.player.actions.entries[0].outcome='refusalAccepted';const a=ok(imported(s),'ANSWER_REFUSAL',{choice:'accept'}).next;expect(a).toStrictEqual(e);expect(core.actionPointsLeft(a)).toBe(4);deny(a,'ANSWER_REFUSAL',{choice:'accept'},'NO_REFUSAL');
});
it('completed history uses one line and safe exact counters',()=>{ // C016
  const s=fixture(1,seedFor(2,0,'consent',95,true));npc(s).life.history.recent=Array.from({length:20},()=>({week:1,kind:'birthday'}));const a=act(imported(s),'intimacy',{part:'ass'});expect(npc(a).life.history).toStrictEqual({counters:{'player.intimacy':1,'withPlayer.ass':1},recent:[...npc(s).life.history.recent.slice(1),{week:s.city.world.week,kind:'You shared a private moment.'}]});
  const f=forceFixture(true,'intimacy','ass'),b=ok(f,'ANSWER_REFUSAL',{choice:'force'}).next;expect(npc(b).life.history).toStrictEqual({counters:{'player.intimacy':1,'withPlayer.ass':1,forcedByPlayer:1},recent:[{week:f.city.world.week,kind:'You shared a private moment.'}]});
  const overflow=structuredClone(s);npc(overflow).life.history.counters['withPlayer.ass']=Number.MAX_SAFE_INTEGER;deny(imported(overflow),'NPC_ACTION',{npcId:npc(overflow).character.id,action:'intimacy',part:'ass'},'EXECUTION_ERROR');
});
it('open refusal blocks all point spending NPC actions',()=>{ // C017
  const s=fixture(2);(npc(s).postTileId='field-1', Reflect.set(npc(s), 'postLead', npc(s).postTileId !== null), npc(s).postTileId);(npc(s,1).postTileId='plain-1', Reflect.set(npc(s,1), 'postLead', npc(s,1).postTileId !== null), npc(s,1).postTileId);s.city.society!.items.storage=[{item:{id:100,defId:'common-ring'},expiresWeek:1000}];s.city.society!.items.nextItemId=101;const p=pending(s);for(const n of p.npcs)for(const action of ['talk','gift','praise','discipline','orderRest'])deny(p,'NPC_ACTION',{npcId:n.character.id,action,...(action==='gift'?{itemId:100}:{})},'REFUSAL_OPEN');
});
it('open refusal blocks Player joining but permits free clearing',()=>{ // C018
  const s=ok(fixture(),'BUILD_ROOM',{typeId:'training-yard'}).next;deny(pending(s),'SET_TRAINING',{npcId:'player',skill:'technical'},'REFUSAL_OPEN');
  const t=structuredClone(s);t.player.needs.trainingSkill='technical';t.player.actions.entries=[{seq:0,action:'training',npcId:null,outcome:'done'},{seq:1,action:'date',npcId:npc(t).character.id,outcome:'refused'}];t.player.actions.pending={seq:1,action:'date',npcId:npc(t).character.id,part:null};const e=structuredClone(t);e.player.needs.trainingSkill=null;e.city.revision++;expect(ok(imported(t),'SET_TRAINING',{npcId:'player',skill:null}).next).toStrictEqual(e);
});
it('pending NPC cannot change training',()=>{ // C019
  const s=pending(ok(fixture(2),'BUILD_ROOM',{typeId:'training-yard'}).next);for(const skill of ['technical',null])deny(s,'SET_TRAINING',{npcId:npc(s).character.id,skill},'REFUSAL_OPEN');const a=ok(s,'SET_TRAINING',{npcId:npc(s,1).character.id,skill:'technical'}).next;expect(a.player.actions).toStrictEqual(s.player.actions);expect(npc(a,1).household.training).toBe('technical');
});
it('notice guards distinguish target mutation from point spending',()=>{ // C020
  const s=fixture(2);npc(s).household.notice='renewal';npc(s).household.contract!.weeksLeft=0;const p=pending(s);deny(p,'ANSWER_NOTICE',{npcId:npc(p).character.id,choice:'renew'},'REFUSAL_OPEN');
  const other=structuredClone(p);npc(other,1).household.notice='request';deny(imported(other),'ANSWER_NOTICE',{npcId:npc(other,1).character.id,choice:'accept',part:'hand'},'REFUSAL_OPEN');const a=ok(other,'ANSWER_NOTICE',{npcId:npc(other,1).character.id,choice:'decline'}).next;expect([npc(a,1).character.relationshipToPlayer.affection,npc(a,1).household.notice]).toStrictEqual([47,null]);expect(a.player.actions).toStrictEqual(other.player.actions);
  deny(p,'ANSWER_NOTICE',{npcId:npc(p).character.id,choice:'release'},'REFUSAL_OPEN');
  const lifelong=structuredClone(p);npc(lifelong).household.notice='lifelong';npc(lifelong).household.contract!.weeksLeft=100;npc(lifelong).character.relationshipToPlayer.affection=75;
  for(const choice of ['accept','decline'])deny(imported(lifelong),'ANSWER_NOTICE',{npcId:npc(lifelong).character.id,choice},'REFUSAL_OPEN');
  const renewal=structuredClone(p);npc(renewal,1).household.notice='renewal';npc(renewal,1).household.contract!.weeksLeft=0;
  const expected=structuredClone(renewal);expected.city.revision++;npc(expected,1).household.notice=null;npc(expected,1).household.contract={weeksLeft:20,wageMilli:2000,unpaidWeeks:0,stressHits:0};npc(expected,1).interaction.forcedThisTerm=0;
  expect(ok(imported(renewal),'ANSWER_NOTICE',{npcId:npc(renewal,1).character.id,choice:'renew'}).next).toStrictEqual(expected);
});
it('pending slave cannot be sold or released',()=>{ // C021
  const s=pending(ok(fixture(2,42,'slave'),'BUILD',{tileId:'slum-1',typeId:'slave-market'}).next);for(const type of ['SELL_NPC','RELEASE_NPC'])deny(s,type,{npcId:npc(s).character.id},'REFUSAL_OPEN');expect(ok(s,'RELEASE_NPC',{npcId:npc(s,1).character.id}).next.npcs.map(n=>n.character.id)).toStrictEqual([npc(s).character.id]);
});
it('acquisition of other NPCs does not consume the pending point',()=>{ // C022
  let s=fixture();s=ok(s,'BUILD',{tileId:'service-1',typeId:'guild'}).next;s=ok(s,'BUILD',{tileId:'spec-2',typeId:'auction-house'}).next;const p=pending(s);
  for(const [type,fields] of [['BUY_NPC',{source:'guild',slot:0,homeTileId:'estate-2'}],['BID_NPC',{source:'auction-house',raise:5000,homeTileId:'estate-2'}],['WITHDRAW_BID',{source:'auction-house'}]] as const){const control=structuredClone(p);control.player.actions.pending=null;const expected=ok(control,type,fields);expected.next.player.actions=structuredClone(p.player.actions);expect(command(p,type,fields)).toStrictEqual(expected);}
});
it('an orphan refusal blocks buying the matching Guild offer atomically',()=>{ // C2.6 P1-1 purchase
  const s=ok(fixture(),'BUILD',{tileId:'service-1',typeId:'guild'}).next;
  const offer=s.city.society!.acquisition.stock.find(row=>row.source==='guild'&&row.slot===0)!;
  const id=core.acquisitionNpc(s.city.world.worldMetadata.worldSeed,s.city.world.week,'guild',offer.slot,offer.nameSalt).npc.character.id;
  const p=pending(s);p.player.actions.entries[0].npcId=id;p.player.actions.pending!.npcId=id;
  const input=imported(p),before=bytes(input),funds=stock(input).gold,market=structuredClone(input.city.society!.acquisition),roster=structuredClone(input.npcs),profiles=structuredClone(input.profiles);
  expect(input.npcs.some(n=>n.character.id===id)).toBe(false);
  deny(input,'BUY_NPC',{source:'guild',slot:0,homeTileId:'estate-2'},'REFUSAL_OPEN');
  expect(bytes(input)).toBe(before);expect(stock(input).gold).toBe(funds);expect(input.city.society!.acquisition).toStrictEqual(market);expect(input.npcs).toStrictEqual(roster);expect(input.profiles).toStrictEqual(profiles);
  const control=structuredClone(input);control.player.actions.pending=null;const expected=ok(control,'BUY_NPC',{source:'guild',slot:1,homeTileId:'estate-2'});expected.next.player.actions=structuredClone(input.player.actions);
  expect(command(input,'BUY_NPC',{source:'guild',slot:1,homeTileId:'estate-2'})).toStrictEqual(expected);expect(bytes(input)).toBe(before);
});
it('an orphan refusal blocks a matching winning auction bid atomically',()=>{ // C2.6 P1-1 auction
  const seed=Array.from({length:256},(_,value)=>value).find(value=>{const rivals=core.auctionRivals(value,2,'auction-house'),price=core.auctionOpeningMilli(core.npcValueMilli(core.generateNpc(value,2,'auction-house','lot').npc,'auction-house',true));return core.auctionRound(price,5000,rivals.map(()=>false),rivals).leader!=='player';});
  expect(seed).not.toBe(undefined);if(seed===undefined)throw Error('No non-winning opening auction seed');
  const s=ok(fixture(1,seed),'BUILD',{tileId:'spec-2',typeId:'auction-house'}).next;
  const openingLot=s.city.society!.acquisition.lots.find(row=>row.source==='auction-house')!;
  const id=core.acquisitionNpc(s.city.world.worldMetadata.worldSeed,s.city.world.week,'auction-house','lot',openingLot.nameSalt).npc.character.id;
  let p=pending(s);p.player.actions.entries[0].npcId=id;p.player.actions.pending!.npcId=id;p=imported(p);
  const fields={source:'auction-house',raise:5000,homeTileId:'estate-2'},rivals=core.auctionRivals(p.city.world.worldMetadata.worldSeed,p.city.world.week,'auction-house');let nonWinning=0;
  for(let turn=0;turn<100;turn++){
    const lot=p.city.society!.acquisition.lots.find(row=>row.source==='auction-house')!,round=core.auctionRound(lot.priceMilli,5000,lot.out,rivals);
    if(round.leader==='player')break;
    const before=bytes(p),control=structuredClone(p);control.player.actions.pending=null;const expected=ok(control,'BID_NPC',fields);expected.next.player.actions=structuredClone(p.player.actions);
    const actual=command(p,'BID_NPC',fields);expect(actual).toStrictEqual(expected);expect(bytes(p)).toBe(before);expect(actual.success).toBe(true);if(!actual.success)throw Error(actual.error.message);p=imported(actual.next);nonWinning++;
  }
  expect(nonWinning>0).toBe(true);const lot=p.city.society!.acquisition.lots.find(row=>row.source==='auction-house')!;expect(core.auctionRound(lot.priceMilli,5000,lot.out,rivals).leader).toBe('player');
  const before=bytes(p),funds=stock(p).gold,market=structuredClone(p.city.society!.acquisition),roster=structuredClone(p.npcs),profiles=structuredClone(p.profiles);
  deny(p,'BID_NPC',fields,'REFUSAL_OPEN');expect(bytes(p)).toBe(before);expect(stock(p).gold).toBe(funds);expect(p.city.society!.acquisition).toStrictEqual(market);expect(p.npcs).toStrictEqual(roster);expect(p.profiles).toStrictEqual(profiles);
});
it('pending target cannot assign unassign or move home',()=>{ // C023
  const s=pending(fixture(2));deny(s,'ASSIGN_NPC',{npcId:npc(s).character.id,tileId:'field-1'},'REFUSAL_OPEN');const posted=structuredClone(s);(npc(posted).postTileId='field-1', Reflect.set(npc(posted), 'postLead', npc(posted).postTileId !== null), npc(posted).postTileId);deny(imported(posted),'UNASSIGN_NPC',{npcId:npc(posted).character.id},'REFUSAL_OPEN');for(const fields of [{homeTileId:'house-5'},{homeTileId:'estate-1',roomId:'room-3'}])deny(s,'MOVE_NPC_HOME',{npcId:npc(s).character.id,...fields},'REFUSAL_OPEN');expect(ok(s,'MOVE_NPC_HOME',{npcId:npc(s,1).character.id,homeTileId:'house-5'}).next.player.actions).toStrictEqual(s.player.actions);
});
it('invalid refusal answers and lifelong force are exact',()=>{ // C024
  const s=imported(fixture());for(const choice of ['accept','force'])deny(s,'ANSWER_REFUSAL',{choice},'NO_REFUSAL');deny(pending(fixture(1,42,'lifelong')),'ANSWER_REFUSAL',{choice:'force'},'CANNOT_FORCE');const p=pending();deny(p,'ANSWER_REFUSAL',{choice:'accept',expectedRevision:-1},'STALE_COMMAND');for(const fields of [{choice:'other'},{choice:'accept',extra:true}])deny(p,'ANSWER_REFUSAL',fields,'INVALID_COMMAND');const r=structuredClone(p);r.city.phase='report';deny(r,'ANSWER_REFUSAL',{choice:'accept'},'FORBIDDEN');
});
it('locked orphan and odd-part pending imports remain safe',()=>{ // C025
  const locked=pending();npc(locked).interaction.consentLocked=true;deny(imported(locked),'ANSWER_REFUSAL',{choice:'force'},'NPC_LOCKED');const a=ok(locked,'ANSWER_REFUSAL',{choice:'accept'}).next;expect([npc(a).character.relationshipToPlayer.trust,npc(a).interaction.consentLocked,a.player.actions.pending]).toStrictEqual([52,true,null]);
  const orphan=pending();orphan.player.actions.entries[0].npcId='missing';orphan.player.actions.pending!.npcId='missing';deny(imported(orphan),'ANSWER_REFUSAL',{choice:'force'},'UNKNOWN_NPC');expect(ok(orphan,'ANSWER_REFUSAL',{choice:'accept'}).next.player.actions.pending).toBe(null);
  const odd=pending(fixture(),'intimacy',null);deny(odd,'ANSWER_REFUSAL',{choice:'force'},'BAD_PART');expect(ok(odd,'ANSWER_REFUSAL',{choice:'accept'}).next.player.actions.pending).toBe(null);const date=forceFixture(true);date.player.actions.pending!.part='hand';expect(ok(imported(date),'ANSWER_REFUSAL',{choice:'force'}).next.player.actions.entries[0].outcome).toBe('forced');
});
it('reload between refusal and answer preserves exact force result',()=>{ // C026
  for(const action of ['date','intimacy'] as const)for(const success of [false,true]){let seed=0;while(seed<65536){const refuse=Math.floor(core.npcLifeRandom(seed,'act:2:0:consent')()*100)>=95;const win=Math.floor(core.npcLifeRandom(seed,'act:2:0:force')()*100)<72;if(refuse&&win===success)break;seed++;}expect(seed<65536).toBe(true);let s=fixture(1,seed);if(action==='date')s=tavern(s);const fields=action==='intimacy'?{part:'ass'}:{};const p=act(s,action,fields);expect(p.player.actions.pending).toStrictEqual({seq:0,npcId:npc(s).character.id,action,part:action==='date'?null:'ass'});const a=ok(p,'ANSWER_REFUSAL',{choice:'force'}),b=ok(imported(p),'ANSWER_REFUSAL',{choice:'force'});expect(b).toStrictEqual(a);expect(bytes(b.next)).toBe(bytes(a.next));expect(command(s,'NPC_ACTION',{npcId:npc(s).character.id,action,...fields})).toStrictEqual({success:true,next:p});expect(core.actionPointsLeft(a.next)).toBe(4);}
});
it('replacing the pending NPC post is refused atomically',()=>{ // C027
  const s=fixture();(npc(s).postTileId='field-1', Reflect.set(npc(s), 'postLead', npc(s).postTileId !== null), npc(s).postTileId);const p=pending(s);deny(p,'REPLACE',{tileId:'field-1',typeId:'farm'},'REFUSAL_OPEN');expect(ok(p,'REPLACE',{tileId:'plain-1',typeId:'processor'}).next.player.actions).toStrictEqual(p.player.actions);
});
it('role normalization cannot mutate a pending NPC indirectly',()=>{ // C028
  const s=pending(mansion(fixture(2)));deny(s,'SET_ROLE',{npcId:npc(s).character.id,role:'maid'},'REFUSAL_OPEN');const t=mansion(structuredClone(s),1);npc(t).household.role='maid';npc(t).household.notice='renewal';npc(t).household.contract!.weeksLeft=0;deny(imported(t),'SET_ROLE',{npcId:npc(t,1).character.id,role:'guard'},'REFUSAL_OPEN');const clean=mansion(structuredClone(s),1);expect(ok(clean,'SET_ROLE',{npcId:npc(clean,1).character.id,role:'guard'}).next.player.actions).toStrictEqual(s.player.actions);
});
it('pending Mansion room movement is refused',()=>{ // C029
  let s=mansion(mansion(fixture(2)),1);s=ok(s,'BUILD_ROOM',{typeId:'bedroom'}).next;const room=s.city.society!.mansion.rooms.at(-1)!.id;const p=pending(s);deny(p,'MOVE_TO_ROOM',{npcId:npc(p).character.id,roomId:room},'REFUSAL_OPEN');expect(ok(p,'MOVE_TO_ROOM',{npcId:npc(p,1).character.id,roomId:room}).next.player.actions).toStrictEqual(p.player.actions);
});
it('pending NPC equipment cannot be changed',()=>{ // C030
  const s=fixture(2);s.city.society!.items.inventory.push({id:100,defId:'common-ring-npc'});s.city.society!.items.nextItemId=101;const p=pending(s);deny(p,'EQUIP_ITEM',{itemId:100,characterId:npc(p).character.id},'REFUSAL_OPEN');const worn=structuredClone(p);worn.city.society!.items.inventory=worn.city.society!.items.inventory.filter(i=>i.id!==100);worn.city.society!.items.equipped[npc(worn).character.id]={ring:{id:100,defId:'common-ring-npc'}};deny(imported(worn),'UNEQUIP_ITEM',{characterId:npc(worn).character.id,slot:'ring'},'REFUSAL_OPEN');expect(ok(p,'EQUIP_ITEM',{itemId:100,characterId:npc(p,1).character.id}).next.player.actions).toStrictEqual(p.player.actions);
  const equipped=ok(p,'EQUIP_ITEM',{itemId:100,characterId:npc(p,1).character.id}).next;
  const unequipped=ok(equipped,'UNEQUIP_ITEM',{characterId:npc(p,1).character.id,slot:'ring'}).next;
  const expected=structuredClone(p);expected.city.revision+=2;expect(unequipped).toStrictEqual(expected);expect(unequipped.player.actions).toStrictEqual(p.player.actions);
});
it('unrelated city furniture item and purse commands stay available',()=>{ // C031
  const p=pending();p.player.purse.moneyMilli=1000000;
  const cases:[string,Record<string,unknown>,S][]=[['SET_ENABLED',{tileId:'field-1',enabled:false},p],['SET_WORKERS',{tileId:'field-1',workers:0},p],['BUILD_ROOM',{typeId:'bedroom'},p],['BUY_FURNITURE',{roomId:'room-3',furnitureId:'armchair'},p],['DONATE_MONEY',{amountMilli:1000},p]];
  const placed=structuredClone(p);placed.city.society!.mansion.rooms.find(r=>r.id==='room-3')!.furniture=['armchair'];cases.push(['MOVE_FURNITURE',{fromRoomId:'room-3',toRoomId:'room-1',furnitureId:'armchair'},placed],['SELL_FURNITURE',{roomId:'room-3',furnitureId:'armchair'},placed]);
  const gear=structuredClone(p);gear.city.society!.items.inventory.push({id:100,defId:'rare-shoes-player'});gear.city.society!.items.nextItemId=101;cases.push(['EQUIP_ITEM',{itemId:100,characterId:'player'},gear]);
  const worn=structuredClone(gear);worn.city.society!.items.inventory=worn.city.society!.items.inventory.filter(item=>item.id!==100);worn.city.society!.items.equipped[worn.player.character.id]={...(worn.city.society!.items.equipped[worn.player.character.id]??{}),shoes:{id:100,defId:'rare-shoes-player'}};
  cases.push(['UNEQUIP_ITEM',{characterId:'player',slot:'shoes'},worn]);
  for(const input of [gear,worn]){const orphan=structuredClone(input);expect(orphan.player.character.id).toBe('player');orphan.player.actions.entries[0].npcId='player';orphan.player.actions.pending!.npcId='player';cases.push(input===gear?['EQUIP_ITEM',{itemId:100,characterId:'player'},orphan]:['UNEQUIP_ITEM',{characterId:'player',slot:'shoes'},orphan]);}
  for(const [type,fields,input] of cases){const s=imported(input),control=structuredClone(s);control.player.actions.pending=null;const expected=ok(control,type,fields);expected.next.player.actions=structuredClone(s.player.actions);expect(command(s,type,fields)).toStrictEqual(expected);}
});
it('answering a paid Date does not recheck a changed Tavern',()=>{ // C032
  let s=tavern(fixture(1,seedFor(2,0,'force',72,true)));s=pending(s);s=ok(s,'SET_ENABLED',{tileId:'service-1',enabled:false}).next;const a=ok(s,'ANSWER_REFUSAL',{choice:'force'}).next;expect([npc(a).character.relationshipToPlayer.affection,npc(a).life.stress,npc(a).life.mind,a.player.actions.entries.length,a.player.actions.entries[0].outcome]).toStrictEqual([50,40,54,1,'forced']);
});
it('Date affection feeds the next P7-A halving decision',()=>{ // C033
  const s=winDate();npc(s).character.relationshipToPlayer.affection=65;npc(s).condition.lustOpen=npc(s).life.lust;(npc(s).postTileId='field-1', Reflect.set(npc(s), 'postLead', npc(s).postTileId !== null), npc(s).postTileId);s.city.society!.order.authority=100;const a=act(imported(s),'date');expect([npc(a).character.relationshipToPlayer.affection,npc(a).life.stress]).toStrictEqual([70,40]);const r=end(a);expect(r.next.city.society!.order.authority>=70).toBe(true);expect([npc(r.next).life.stress,npc(r.next).life.working]).toStrictEqual([42,true]);expect(r.report!.interactions).toStrictEqual({actions:[{npcId:npc(s).character.id,action:'date',outcome:'done'}],requests:[npc(s).character.id],expired:[],arcs:[{npcId:npc(s).character.id,stage:1,road:null}]});
});
it('force costs precede the lifelong notice check',()=>{ // C034
  const s=winDate();npc(s).character.relationshipToPlayer.affection=70;npc(s).household.obedience=50;Object.assign(npc(s).life,{lust:0,arousal:0});expect(npc(end(act(imported(s),'date')).next).household.notice).toBe('lifelong');
  const f=fixture(1,seedFor(2,0,'force',52,true));npc(f).character.relationshipToPlayer.affection=70;npc(f).household.obedience=50;Object.assign(npc(f).life,{lust:0,arousal:0});const forced=ok(pending(f),'ANSWER_REFUSAL',{choice:'force'}).next;expect(npc(forced).character.relationshipToPlayer.affection).toBe(70);expect(npc(end(forced).next).household.notice).toBe(null);
});
it('Date preserves the existing posted recovery rule',()=>{ // C035
  const s=winDate();(npc(s).postTileId='field-1', Reflect.set(npc(s), 'postLead', npc(s).postTileId !== null), npc(s).postTileId);Object.assign(npc(s).life,{stress:90,working:false});s.city.society!.order.authority=0;const a=act(imported(s),'date');expect([npc(a).life.stress,npc(a).life.working]).toStrictEqual([80,false]);const r=end(a);expect([npc(r.next).life.stress,npc(r.next).life.working,npc(r.next).postTileId]).toStrictEqual([76,true,'field-1']);
});
it('Intimacy Player Arousal is Mansion opening input',()=>{ // C036
  const s=fixture(1,seedFor(2,0,'consent',95,true));s.player.needs.graceEndsWeek=1;const a=act(imported(s),'intimacy',{part:'hand'});expect(a.player.needs.arousal).toBe(45);expect(end(a).report!.mansion!.arousal).toStrictEqual({before:45,after:80});
});
it('next consent reads the jealousy written this week',()=>{ // C037
  api<Consent>('consentChance');const s=fixture(2);const n=npc(s);Object.assign(n.character.relationshipToPlayer,{affection:60,attraction:0});n.household.obedience=0;Object.assign(n.life,{lust:0,arousal:0,stress:0});n.character.emotions.jealousy=20;s.player.actions.entries=[0,1].map(seq=>({seq,action:'talk',npcId:npc(s,1).character.id,outcome:'done'}));const a=end(imported(s)).next;expect(npc(a).character.emotions.jealousy).toBe(24);expect(consent(a)).toStrictEqual({percent:53,band:'Uncertain',factors:['affection','jealousy','service status']});
});
it('forced Date applies action then exact servant costs',()=>{ // C038
  const s=forceFixture(true);const a=ok(s,'ANSWER_REFUSAL',{choice:'force'}).next;expect(a).toStrictEqual(completed(s,'date',e=>{Object.assign(npc(e).character.relationshipToPlayer,{affection:50,fear:55,resentment:8,trust:45});Object.assign(npc(e).life,{stress:40,mind:54});npc(e).character.needs.intimacy=100;npc(e).interaction.forcedThisTerm=1;},null,true));expect(core.actionPointsLeft(a)).toBe(4);
});
it('forced Intimacy applies every cost and scaled resentment',()=>{ // C039
  for(const status of ['servant','slave'] as const)for(const [strength,resentment] of [[0,8],[50,12],[100,16]]){const s=fixture(1,seedFor(2,0,'force',72,true),status);npc(s).household.will.preference={id:'tenderness',strength};const p=pending(s,'intimacy','ass');expect(ok(p,'ANSWER_REFUSAL',{choice:'force'}).next).toStrictEqual(completed(p,'intimacy',e=>{Object.assign(npc(e).life,{mind:57,arousal:0,lust:42});Object.assign(npc(e).character.relationshipToPlayer,{fear:55,resentment,trust:45,affection:status==='servant'?45:50});npc(e).interaction.forcedThisTerm=status==='servant'?1:0;npc(e).character.needs.intimacy=100;npc(e).life.sexExp.ass={level:'novice',exp:xp(p)};e.player.needs.arousal=45;},'ass',true));}
});
it('failed force locks without completing any action',()=>{ // C040
  for(const [strength,resentment] of [[0,12],[50,18],[100,24]]){const s=forceFixture(false,'intimacy','ass');npc(s).household.will.preference={id:'tenderness',strength};const e=structuredClone(s);e.city.revision++;Object.assign(npc(e).character.relationshipToPlayer,{resentment,trust:42});npc(e).household.obedience=95;npc(e).interaction.consentLocked=true;e.player.actions.pending=null;e.player.actions.entries[0].outcome='forceFailed';expect(ok(imported(s),'ANSWER_REFUSAL',{choice:'force'}).next).toStrictEqual(e);expect(core.actionPointsLeft(e)).toBe(4);}
});
it('a locked NPC still accepts the five simple actions',()=>{ // C041
  const s=fixture();npc(s).interaction.consentLocked=true;deny(imported(s),'NPC_ACTION',{npcId:npc(s).character.id,action:'date'},'NPC_LOCKED');deny(s,'NPC_ACTION',{npcId:npc(s).character.id,action:'intimacy',part:'hand'},'NPC_LOCKED');
  for(const action of ['talk','gift','praise','discipline','orderRest']){const t=structuredClone(s);(npc(t).postTileId='field-1', Reflect.set(npc(t), 'postLead', npc(t).postTileId !== null), npc(t).postTileId);t.city.society!.items.storage=[{item:{id:100,defId:'common-ring'},expiresWeek:1000}];t.city.society!.items.nextItemId=101;expect(core.actionPointsLeft(act(imported(t),action,action==='gift'?{itemId:100}:{}))).toBe(4);}
  const r=structuredClone(s);npc(r).household.notice='request';deny(imported(r),'ANSWER_NOTICE',{npcId:npc(r).character.id,choice:'accept',part:'hand'},'NPC_LOCKED');expect(npc(ok(r,'ANSWER_NOTICE',{npcId:npc(r).character.id,choice:'decline'}).next).character.relationshipToPlayer.affection).toBe(47);
});
it('imported fractional force stats become clamped integers',()=>{ // C042
  for(const success of [true,false]){const s=fixture(1,seedFor(2,0,'force',47,success));Object.assign(npc(s).character.relationshipToPlayer,{fear:50.5,resentment:50.5,trust:50.5});const p=pending(s),before=bytes(p),a=ok(p,'ANSWER_REFUSAL',{choice:'force'}).next;const r=npc(a).character.relationshipToPlayer;expect([r.resentment,r.trust,npc(a).household.obedience]).toStrictEqual(success?[58,45,100]:[62,42,95]);if(success)expect(r.fear).toBe(55);expect([r.resentment,r.trust,npc(a).household.obedience].every(Number.isInteger)).toBe(true);expect(bytes(p)).toBe(before);}
  const s=fixture(1,seedFor(2,0,'force',10,true));Object.assign(npc(s).character.relationshipToPlayer,{fear:99.5,resentment:99.5,trust:2.5});const a=ok(pending(s),'ANSWER_REFUSAL',{choice:'force'}).next;expect([npc(a).character.relationshipToPlayer.fear,npc(a).character.relationshipToPlayer.resentment,npc(a).character.relationshipToPlayer.trust]).toStrictEqual([100,100,0]);const f=fixture(1,seedFor(2,0,'force',5,false));Object.assign(npc(f).character.relationshipToPlayer,{resentment:50.5,trust:50.5});npc(f).household.obedience=2;expect(npc(ok(pending(f),'ANSWER_REFUSAL',{choice:'force'}).next).household.obedience).toBe(0);
});
it('observation advertises refusal only while pending in Planning',()=>{ // C043
  const s=fixture(),P=['BUILD','REPLACE','UPGRADE','SET_WORKERS','SET_ENABLED','END_WEEK','ASSIGN_NPC','UNASSIGN_NPC','EXTEND_WALL','SET_TRAINING','SET_LEVY','DONATE_MONEY','RELEASE_NPC','NPC_ACTION'];expect(observeCharacterLife(s,null).actionTypes).toStrictEqual(P);const p=pending(s);expect(observeCharacterLife(p,null).actionTypes).toStrictEqual([...P,'ANSWER_REFUSAL']);npc(p).household.notice='request';expect(observeCharacterLife(p,null).actionTypes).toStrictEqual([...P,'ANSWER_REFUSAL','ANSWER_NOTICE']);p.city.phase='report';expect(observeCharacterLife(p,null).actionTypes).toStrictEqual(['NEXT_WEEK']);
});

it('reuses checked action and notice fields through the public command boundary', () => { // C3.3 P1
  const scenarios = [
    ['action target', 'NPC_ACTION', 'talk', 'npcId', 1, 'other'],
    ['gift item', 'NPC_ACTION', 'gift', 'itemId', 1, 101],
    ['intimacy part', 'NPC_ACTION', 'intimacy', 'part', 1, 'mouth'],
    ['notice target', 'ANSWER_NOTICE', null, 'npcId', 1, 'other'],
    ['notice missing after guard', 'ANSWER_NOTICE', null, 'npcId', 2, 'missing'],
    ['notice choice', 'ANSWER_NOTICE', null, 'choice', 2, 'decline'],
    ['notice part', 'ANSWER_NOTICE', null, 'part', 1, 'mouth'],
  ] as const;
  for (const [label, type, action, changingKey, stableReads, alternative] of scenarios) {
    const setup = fixture(2);
    for (const row of setup.npcs) row.household.notice = 'request';
    setup.city.society!.items.storage = [100, 101].map(id => ({ item: { id, defId: 'common-ring' }, expiresWeek: 1000 }));
    setup.city.society!.items.nextItemId = 102;
    const input = imported(setup), before = bytes(input), firstId = npc(input).character.id;
    const fields: Record<string, unknown> = { type, expectedRevision: input.city.revision, npcId: firstId };
    if (type === 'NPC_ACTION') {
      fields.action = action;
      if (action === 'gift') fields.itemId = 100;
      if (action === 'intimacy') fields.part = 'hand';
    } else { fields.choice = 'accept'; fields.part = 'hand'; }
    const expected = executeCharacterLifeCommand(input, fields);
    expect(expected.success, label + ' stable control succeeds').toBe(true);
    let reads = 0;
    const raw = new Proxy(fields, {
      get(target, key, receiver) {
        if (key === changingKey && ++reads > stableReads) return alternative === 'other' ? npc(input, 1).character.id : alternative;
        return Reflect.get(target, key, receiver);
      },
    });
    let actual: ReturnType<typeof executeCharacterLifeCommand> | undefined;
    expect.soft(() => { actual = executeCharacterLifeCommand(input, raw); }, label + ' never throws').not.toThrow();
    expect.soft(actual, label + ' uses the checked recipient, item, choice and part').toStrictEqual(expected);
    expect.soft(bytes(input), label + ' preserves input bytes').toBe(before);
  }
});
function wearing(s: S, ids: readonly string[], mind = 50): S {
  const { items } = s.city.society!, n = npc(s); n.life.mind = mind; n.condition = core.freshCondition(); delete items.equipped[n.character.id];
  if (ids.length) items.equipped[n.character.id] = Object.fromEntries(ids.map(defId => [core.ITEM_CATALOG[defId].slot!, { id: items.nextItemId++, defId }]));
  return imported(s);
}
it('scent and a lewd outfit add the exact consent bonuses', () => { // D3_K01
  const at = (ids: readonly string[], mind: number) => { const s = wearing(zero(), ids, mind); npc(s).character.relationshipToPlayer.affection = 45;
    return [consent(s).percent, consent(s, 'intimacy').percent]; };
  const [date, intimacy] = at([], 50); expect([date, intimacy]).toStrictEqual([45, 30]);
  for (const [ids, mind, plus] of [[[], 80, [5, 5]], [['common-lewd-set'], 59, [0, 5]], [['common-lewd-set'], 60, [10, 15]], [['common-lewd-set'], 39, [0, 5]],
    [['common-set-npc'], 80, [5, 5]], [['common-set-npc'], 79, [0, 0]]] as const) expect(at(ids, mind), ids.join() + mind).toStrictEqual([date + plus[0], intimacy + plus[1]]);
  const heavy = wearing(zero(), ['common-lewd-set'], 90); npc(heavy).character.relationshipToPlayer.affection = 45; npc(heavy).condition.parts.hand.permanent = true;
  expect([consent(heavy).percent, consent(heavy, 'intimacy').percent]).toStrictEqual([date, intimacy + 5]);
});
it('a Date gains affection from outfit beauty', () => { // D3_K02
  const gain = (ids: readonly string[]) => { const s = wearing(winDate(), ids), before = npc(s).character.relationshipToPlayer.affection;
    const next = act(s, 'date'); expect(next.player.actions.entries.at(-1)!.outcome).toBe('done'); return npc(next).character.relationshipToPlayer.affection - before; };
  const bare = gain([]);
  expect(gain(['epic-top-npc', 'epic-bottom-npc', 'epic-shoes-npc'])).toBe(bare + 2); expect(gain(['rare-top', 'rare-bottom', 'rare-shoes'])).toBe(bare + 1);
  expect(gain(['common-top-npc', 'common-bottom-npc', 'common-shoes-npc'])).toBe(bare); expect(gain(['common-lewd-set'])).toBe(bare);
  expect(gain(['rare-lewd-set'])).toBe(bare + 1); expect(gain(['epic-lewd-set'])).toBe(bare + 2); // Owner, 2026-12-23: lewd sets are as beautiful as casual ones.
});
it('an alluring NPC gains affection 2 from accepted Intimacy, not from forced', () => { // D3_K03
  const affection = (s: S) => npc(s).character.relationshipToPlayer.affection;
  const accepted = (mind: number) => { const s = wearing(fixture(1, seedFor(2, 0, 'consent', 95, true)), [], mind); for (const key of core.REQUIRED_RELATIONSHIP) npc(s).character.relationshipToPlayer[key] = 80;
    npc(s).character.relationshipToPlayer.resentment = 0; const next = act(imported(s), 'intimacy', { part: 'vagina' }); expect(next.player.actions.entries.at(-1)!.outcome).toBe('done'); return affection(next) - 80; };
  expect(accepted(80) - accepted(79)).toBe(2);
  const forced = (mind: number) => { const s = wearing(forceFixture(true, 'intimacy', 'vagina'), [], mind); return affection(ok(s, 'ANSWER_REFUSAL', { choice: 'force' }).next) - affection(s); };
  expect(forced(80)).toBe(forced(79));
});
