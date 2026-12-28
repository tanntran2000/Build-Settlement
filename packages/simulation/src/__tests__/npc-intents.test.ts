import { expect, it } from 'vitest';
import * as core from '@haven/core';
import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '@haven/persistence';
import * as simulation from '../index.js';
import { runInteractionWeek } from '../npc-interaction-week.js';
import { populate, stock, town } from './acquisition-fixture.js';

type S = core.CharacterLifeSessionState;
type Factors = (s: S, n: core.WorldNpc) => Record<string, number>;
type Scores = (s: S, n: core.WorldNpc) => { id: core.IntentId; score: number; top: [string,string,string] }[];
type IntentStep = (s: S, input: { week: number; seed: number }) => { requests: string[]; unasked: string[] };
const invalid = { success: false, error: { code: 'INVALID_SAVE_STATE', message: 'Checkpoint must contain a valid complete Character Life session in Planning.' } };
function api<T>(owner: object, name: string, source: string): T {
  const fn: unknown = Reflect.get(owner, name);
  expect(typeof fn, `Missing ${source} export ${name}`).toBe('function');
  return fn as T;
}
const factors = (s:S,n=s.npcs[0]) => api<Factors>(core,'intentFactors','core')(s,n);
const scores = (s:S,n=s.npcs[0]) => api<Scores>(core,'intentScores','core')(s,n);
function fixture(count=1,seed=42):S {
  const s=town(seed); populate(s,Array<string>(count).fill('estate-2'));
  Object.assign(stock(s),{gold:1000000,food:1000000,wheat:1000000,wood:1000000,iron:1000000});
  s.player.actions=core.createPlayerActionLog(s.city.world.week,false);
  for(const n of s.npcs){
    Object.assign(n.household,{notice:null,role:null,training:null,obedience:50});
    n.household.contract={weeksLeft:1000,wageMilli:1000,unpaidWeeks:0,stressHits:0};
    n.household.will={preference:{id:'privacy',strength:0},flaw:{id:'impatient',strength:0}};
    Object.assign(n.life,{mind:50,lust:0,arousal:0,stress:0,working:true,hobbies:['reading','cooking']});
    n.life.history={counters:{},recent:[]};
    for(const key of core.REQUIRED_RELATIONSHIP)n.character.relationshipToPlayer[key]=0;
    Object.assign(n.character.needs,{intimacy:100,recognition:100});
    Object.assign(n.character.emotions,{joy:0,sadness:0,jealousy:0,shame:0});
    n.interaction=core.createNpcInteraction();n.intent=null;
  }
  return s;
}
function bytes(s:S):string {const r=serializeCharacterLifeSave(s);expect(r.success,'Fixture exports through real codec').toBe(true);if(!r.success)throw Error(r.error.message);return r.text;}
function imported(s:S):S {const r=deserializeCharacterLifeSave(bytes(s));expect(r.success,'Fixture imports through real codec').toBe(true);if(!r.success)throw Error(r.error.message);expect(r.state).toStrictEqual(s);return r.state;}
function stage(s:S):S {const next=structuredClone(imported(s));next.city.world.week++;next.city.phase='report';return next;}
function run(s:S){const fn=api<IntentStep>(simulation,'runIntentStep','simulation'),next=stage(s);return {next,result:fn(next,{week:next.city.world.week,seed:next.city.world.worldMetadata.worldSeed})};}
function interaction(s:S){const original=imported(s),before=bytes(original),next=stage(original);const r=runInteractionWeek(next,{week:next.city.world.week,seed:next.city.world.worldMetadata.worldSeed});expect(bytes(original)).toBe(before);return r;}
function command(s:S,type:string,fields:Record<string,unknown>={}){return simulation.executeCharacterLifeCommand(s,{type,expectedRevision:s.city.revision,...fields});}
function ok(s:S,type:string,fields:Record<string,unknown>={}){const r=command(s,type,fields);expect(r.success,`${type} succeeds`).toBe(true);if(!r.success)throw Error(r.error.message);return r;}
function bond(s:S,closeness=60,rivalry=0,lovers=false){const [a,b]=s.npcs.map(n=>n.character.id).sort();s.bonds=[{a,b,closeness,rivalry,lovers,since:1}];}
function tavern(s:S){s=ok(s,'BUILD',{tileId:'service-1',typeId:'tavern'}).next;return ok(s,'SET_WORKERS',{tileId:'service-1',workers:2}).next;}
function scoring(){let s=fixture(2);const n=s.npcs[0];Object.assign(n.life,{stress:50,arousal:80,lust:30,hobbies:['music','reading']});Object.assign(n.character.emotions,{sadness:20});Object.assign(n.character.relationshipToPlayer,{affection:60,attraction:40,resentment:10});Object.assign(n.character.needs,{intimacy:30,recognition:20});bond(s);s=tavern(s);return s;}

it('reads all integer intent factors without mutating the imported session',()=>{ // N001
  const s=imported(scoring()),before=bytes(s);
  expect(factors(s)).toStrictEqual({stress:50,sadness:20,arousal:80,lust:30,affection:60,attraction:40,resentment:10,fear:0,lowStress:50,intimacyUnmet:70,recognitionUnmet:80,venueOpen:100,refusedRecently:0,loverLonely:0,friends:25,loverCloseness:0,loverRivalry:0,mind:50});
  expect(bytes(s)).toBe(before);
  const many=fixture(6),ids=many.npcs.map(n=>n.character.id).sort();
  for(let count=0;count<=5;count++){many.bonds=ids.slice(1,count+1).map(b=>({a:ids[0],b,closeness:40,rivalry:0,lovers:false,since:1}));expect(factors(imported(many)).friends).toBe([0,25,50,75,100,100][count]);}
  bond(many,39);expect(factors(imported(many)).friends).toBe(0);bond(many,40);expect(factors(imported(many)).friends).toBe(25);
});
it('scores each eligible intent with the shipped weights and three ordered labels',()=>{ // N002
  const s=imported(scoring());
  const expected=[{id:'rest',score:30,top:['high Stress','high Arousal','sad']},{id:'hobby',score:46,top:['high Arousal','low Stress','a venue is open']},{id:'seekPlayer',score:86,top:['high Arousal','longs for closeness','fond of you']},{id:'socialise',score:37,top:['wants to be noticed','high Stress','has friends here']}];
  expect(scores(s)).toStrictEqual(expected);bond(s,80,10,true);s.npcs.forEach(n=>{n.interaction.weeksNeglected=2;});
  expect(scores(imported(s))).toStrictEqual([...expected,{id:'seekNpcPartner',score:79,top:['her lover is lonely too','close to her lover','quarrels with her lover']}]);
});
it('truncates each signed contribution before summing',()=>{ // N003
  const s=fixture();Object.assign(s.npcs[0].character.emotions,{sadness:1});s.npcs[0].life.arousal=1;
  Object.assign(s.npcs[0].character.relationshipToPlayer,{affection:1,attraction:1,resentment:1,fear:1});s.npcs[0].character.needs.intimacy=99;
  expect(scores(imported(s))).toStrictEqual([{id:'rest',score:0,top:['high Stress','sad','high Arousal']},{id:'hobby',score:70,top:['low Stress','a venue is open','high Arousal']},{id:'seekPlayer',score:-20,top:['high Arousal','fond of you','drawn to you']},{id:'socialise',score:10,top:['wants to be noticed','has friends here','high Stress']}]);
});
it('restores integer factor reads from a valid fractional import without rewriting it',()=>{ // N004
  const s=fixture();s.npcs[0].character.emotions.sadness=20.9;Object.assign(s.npcs[0].character.relationshipToPlayer,{fear:10.9,attraction:40.9});Object.assign(s.npcs[0].character.needs,{intimacy:30.9,recognition:20.9});const input=imported(s),before=bytes(input),f=factors(input);
  expect([f.sadness,f.fear,f.attraction,f.intimacyUnmet,f.recognitionUnmet]).toStrictEqual([20,10,40,70,80]);expect(bytes(input)).toBe(before);
});
it('keeps Rest and adds a horny request for a not working NPC even when Seek Player scores higher',()=>{ // N005
  const s=fixture(),n=s.npcs[0];Object.assign(n.life,{stress:100,working:false,arousal:100});Object.assign(n.character.relationshipToPlayer,{affection:100,attraction:100});n.character.needs.intimacy=0;const r=run(s);
  expect(r.next.npcs[0].intent).toStrictEqual({id:'rest',week:r.next.city.world.week,hobby:null,factors:['high Stress','high Arousal','sad']});expect(r.next.npcs[0].life.stress).toBe(92);expect(r.result).toStrictEqual({requests:[n.character.id],unasked:[]});
});
it('keeps a consent locked NPC out of Seek Player and never selects Seek man',()=>{ // N006
  for(let seed=0;seed<16;seed++){const s=fixture(1,seed),n=s.npcs[0];Object.assign(n.life,{arousal:100,lust:100,mind:100});Object.assign(n.character.relationshipToPlayer,{affection:100,attraction:100});n.character.needs.intimacy=0;n.character.needs.recognition=0;n.interaction.consentLocked=true;const r=run(s);
    expect(r.next.npcs[0].intent).toStrictEqual({id:'socialise',week:r.next.city.world.week,hobby:null,factors:['wants to be noticed','has friends here','high Stress']});expect(r.next.npcs[0].character.needs.recognition).toBe(10);expect(r.result).toStrictEqual({requests:[],unasked:[]});}
});
it('decays drives once before scoring with floors and integer writes',()=>{ // N007
  for(const [before,want] of [[[5,15,4,6],[0,5,0,1]],[[100,100,100,100],[90,90,95,95]],[[15.9,15.9,10.9,10.9],[5,5,5,5]]]){const s=fixture(),n=s.npcs[0];n.household.notice='renewal';n.household.contract!.weeksLeft=0;Object.assign(n.life,{arousal:100});Object.assign(n.character.relationshipToPlayer,{affection:100,attraction:100});[n.character.needs.intimacy,n.character.needs.recognition,n.character.emotions.joy,n.character.emotions.sadness]=before;const r=interaction(s),a=r.session.npcs[0];expect([a.character.needs.intimacy,a.character.needs.recognition,a.character.emotions.joy,a.character.emotions.sadness]).toStrictEqual(want);expect(r.report).toBe(undefined);}
});
it('expires a request before sadness easing and before the intent outcome',()=>{ // N008
  const s=fixture(),n=s.npcs[0];n.household.notice='request';n.character.relationshipToPlayer.affection=50;Object.assign(n.life,{stress:100,working:false});const r=interaction(s),a=r.session.npcs[0];expect(a.character.emotions.sadness).toBe(5);expect([a.character.relationshipToPlayer.affection,a.life.stress,a.interaction.lastRefusedWeek]).toStrictEqual([47,92,null]);expect(r.report).toStrictEqual({actions:[],requests:[],expired:[n.character.id]});
});
it('stamps request decline and adds ten sadness without spending a point',()=>{ // N009
  for(const sadness of [0,95,10.5]){const s=fixture(),n=s.npcs[0];n.household.notice='request';n.character.relationshipToPlayer.affection=50;n.character.emotions.sadness=sadness;const input=imported(s),before=bytes(input),r=ok(input,'ANSWER_NOTICE',{npcId:n.character.id,choice:'decline'}),a=r.next.npcs[0];expect(a.character.emotions.sadness).toBe(Math.min(100,Math.trunc(sadness+10)));const e=structuredClone(input);e.city.revision++;e.npcs[0].household.notice=null;e.npcs[0].character.relationshipToPlayer.affection=47;e.npcs[0].character.emotions.sadness=Math.min(100,Math.trunc(sadness+10));e.npcs[0].interaction.lastRefusedWeek=s.city.world.week;expect(r).toStrictEqual({success:true,next:e});expect(core.actionPointsLeft(r.next)).toBe(5);expect(bytes(input)).toBe(before);}
});
it('counts a refusal only this week and next week',()=>{ // N010
  const s=fixture(),w=s.city.world.week;s.npcs[0].interaction.lastRefusedWeek=w;const flags:number[]=[],values:number[]=[];
  for(let offset=0;offset<3;offset++){const a=structuredClone(s);a.city.world.week=w+offset;a.player.actions.week=a.city.world.week;const valid=imported(a);flags.push(factors(valid).refusedRecently);values.push(scores(valid).find(row=>row.id==='seekPlayer')!.score);}
  expect(flags).toStrictEqual([100,100,0]);expect(values).toStrictEqual([-70,-70,-20]);const bad=JSON.parse(bytes(s));bad.state.npcs[0].interaction.lastRefusedWeek=w+1;const before=bytes(s);expect(deserializeCharacterLifeSave(JSON.stringify(bad))).toStrictEqual(invalid);expect(bytes(s)).toBe(before);
});
it('uses only an enabled fully staffed matching hobby venue',()=>{ // N011
  let s=fixture();s.npcs[0].life.hobbies=['music','reading'];expect(factors(imported(s)).venueOpen).toBe(0);s=tavern(s);
  for(const [enabled,workers,want] of [[false,0,0],[true,1,0],[true,2,100]] as const){const a=structuredClone(s);Object.assign(a.city.tiles.find(t=>t.id==='service-1')!.building!,{enabled,workers});const input=imported(a),before=bytes(input);expect(factors(input).venueOpen).toBe(want);expect(bytes(input)).toBe(before);}
  s.npcs[0].life.hobbies=['reading','cooking'];expect(factors(imported(s)).venueOpen).toBe(0);
});
it('stores the venue hobby or the parity hobby with exactly three labels',()=>{ // N012
  for(const venue of [false,true])for(const offset of [0,1]){let s=fixture();s.npcs[0].life.hobbies=['music','reading'];s.city.world.week+=offset;s.player.actions.week=s.city.world.week;if(venue)s=tavern(s);const r=run(s),w=r.next.city.world.week;expect(r.next.npcs[0].intent).toStrictEqual({id:'hobby',week:w,hobby:venue?'music':s.npcs[0].life.hobbies[w%2],factors:['low Stress','a venue is open','high Arousal']});expect(r.next.npcs[0].life.history).toStrictEqual({counters:{},recent:[]});}
});
it('applies fixed Rest relief and clamps the bottom',()=>{ // N013
  const s=fixture();s.npcs[0].life.stress=50;s.npcs[0].character.emotions.sadness=100;const a=run(s);expect(a.next.npcs[0].life.stress).toBe(42);expect(a.next.npcs[0].intent!.id).toBe('rest');expect([a.next.npcs[0].life.mind,a.next.npcs[0].life.lust,a.next.npcs[0].life.arousal,a.next.npcs[0].character.needs]).toStrictEqual([50,0,0,s.npcs[0].character.needs]);const low=fixture();Object.assign(low.npcs[0].life,{stress:3,working:false});expect(run(low).next.npcs[0].life.stress).toBe(0);
});
it('applies Hobby relief and joy with one final integer write',()=>{ // N014
  for(const [joy,want] of [[98,100],[10.5,15]])for(const strength of [0,100]){const s=fixture(),n=s.npcs[0];n.life.stress=20;n.character.emotions.joy=joy;n.household.will.flaw={id:'lazy',strength};const r=run(s),a=r.next.npcs[0];expect(a.intent!.id).toBe('hobby');expect([a.life.stress,a.character.emotions.joy,a.life.mind,a.character.needs]).toStrictEqual([16,want,50,n.character.needs]);expect(Number.isInteger(a.character.emotions.joy)).toBe(true);}
});
it('socialises for recognition without resetting neglect',()=>{ // N015
  const s=fixture(3),ids=s.npcs.map(n=>n.character.id).sort();s.npcs[0].character.needs.recognition=0;s.npcs[0].interaction.weeksNeglected=3;s.bonds=ids.slice(1).map(b=>({a:ids[0],b,closeness:40,rivalry:0,lovers:false,since:1}));const r=run(s);expect(r.next.npcs[0].intent).toStrictEqual({id:'socialise',week:r.next.city.world.week,hobby:null,factors:['wants to be noticed','has friends here','high Stress']});expect([r.next.npcs[0].character.needs.recognition,r.next.npcs[0].interaction.weeksNeglected]).toStrictEqual([10,3]);expect(r.result).toStrictEqual({requests:[],unasked:[]});
});
it('seeks only an existing lonely lover and halves Arousal',()=>{ // N016
  const s=fixture(2);bond(s,100,0,true);for(const n of s.npcs){n.interaction.weeksNeglected=2;n.life.arousal=99;n.character.needs.intimacy=60;}const r=run(s);
  for(const a of r.next.npcs){expect(a.intent).toStrictEqual({id:'seekNpcPartner',week:r.next.city.world.week,hobby:null,factors:['her lover is lonely too','close to her lover','quarrels with her lover']});expect([a.life.arousal,a.character.needs.intimacy,a.interaction.weeksNeglected,a.life.lust]).toStrictEqual([49,100,2,0]);}
  for(const index of [0,1]){const a=structuredClone(s);a.npcs[index].interaction.weeksNeglected=1;expect(factors(imported(a)).loverLonely).toBe(0);}
  s.bonds=[];expect(scores(imported(s)).map(row=>row.id)).toStrictEqual(['rest','hobby','seekPlayer','socialise']);
});
it('ranks Seek Player requests by score then id with an exact unasked remainder',()=>{ // N017
  const s=fixture(6),ids=s.npcs.map(n=>n.character.id);for(const [i,n] of s.npcs.entries()){Object.assign(n.life,{stress:50,arousal:[80,100,90,90,99,79][i]});Object.assign(n.character.relationshipToPlayer,{affection:50,attraction:100,fear:50});Object.assign(n.character.needs,{intimacy:30,recognition:40});n.character.emotions.sadness=5;}
  const want={requests:[ids[1],ids[4],ids[2]],unasked:[ids[3],ids[0],ids[5]]};const a=run(s);expect(a.result).toStrictEqual(want);expect(a.next.npcs.map(n=>n.intent!.id)).toStrictEqual(Array(6).fill('seekPlayer'));expect(a.next.npcs.filter(n=>n.household.notice==='request').map(n=>n.character.id).sort()).toStrictEqual([...want.requests].sort());const reversed=structuredClone(s);reversed.npcs.reverse();reversed.profiles.reverse();const b=run(reversed);expect(b.result).toStrictEqual(want);expect(b.next.npcs.map(n=>n.character.id)).toStrictEqual(reversed.npcs.map(n=>n.character.id));
  for(const n of s.npcs){n.character.needs.intimacy=40;n.character.needs.recognition=50;n.character.emotions.sadness=10;}const full=interaction(s);expect(full.report).toStrictEqual({actions:[],requests:want.requests,expired:[],unasked:want.unasked,ntr:[{line:'warning',npcId:'npc_w1_guild_0',text:"Someone keeps lingering near Ardis Frostmere at the Retainers' Hall."},{line:'warning',npcId:'npc_w5_guild_0',text:"Someone keeps lingering near Caedra Saltglass at the Retainers' Hall."}]});expect(Object.keys(full.report!)).toStrictEqual(['actions','requests','expired','unasked','ntr']);expect(Object.isFrozen(full.report!.unasked)).toBe(true);
});
it('keeps renewal and lifelong notices out of requests and unasked',()=>{ // N018
  for(const notice of ['renewal','lifelong'] as const){const s=fixture(),n=s.npcs[0];n.household.notice=notice;if(notice==='renewal')n.household.contract!.weeksLeft=0;Object.assign(n.life,{arousal:100});Object.assign(n.character.relationshipToPlayer,{affection:100,attraction:100});n.character.needs.intimacy=0;const r=run(s);expect(r.next.npcs[0].household.notice).toBe(notice);expect(r.result).toStrictEqual({requests:[],unasked:[]});n.household.notice=null;n.household.contract!.weeksLeft=1000;expect(run(s).result).toStrictEqual({requests:[n.character.id],unasked:[]});}
});
it('creates a horny request at arousal80 while preserving Rest',()=>{ // N019
  const s=fixture();Object.assign(s.npcs[0].life,{stress:100,working:false,arousal:80});s.npcs[0].character.relationshipToPlayer.affection=40;const r=interaction(s);expect(r.session.npcs[0].household.notice).toBe('request');expect(r.session.npcs[0].intent!.id).toBe('rest');expect(r.report?.requests??[]).toStrictEqual([s.npcs[0].character.id]);
});
it('resumes work after intent relief and merges one recovered event',()=>{ // N020
  const s=fixture();Object.assign(s.npcs[0].life,{stress:80,working:false});(s.npcs[0].postTileId='field-1', Reflect.set(s.npcs[0], 'postLead', s.npcs[0].postTileId !== null), s.npcs[0].postTileId);const input=imported(s),before=bytes(input),r=ok(input,'END_WEEK',{expectedWeek:input.city.world.week}),a=r.next.npcs[0],id=a.character.id;
  expect(a.life.stress).toBe(76);expect(a.life.working).toBe(true);expect(a.life.history).toStrictEqual({counters:{recovered:1},recent:[{week:r.next.city.world.week,kind:'recovered'}]});expect(r.report!.npcLife).toStrictEqual({exhausted:[],recovered:[id],birthdays:[]});expect(Object.isFrozen(r.report!.npcLife!.recovered)).toBe(true);expect(core.buildItemWeekContext(r.next).posts['field-1'].members[0].skills).toStrictEqual(a.character.skills);expect(bytes(input)).toBe(before);
  const high=fixture();(high.npcs[0].postTileId='field-1', Reflect.set(high.npcs[0], 'postLead', high.npcs[0].postTileId !== null), high.npcs[0].postTileId);Object.assign(high.npcs[0].life,{stress:100,working:false});const resting=ok(imported(high),'NPC_ACTION',{npcId:high.npcs[0].character.id,action:'orderRest'}).next;const closed=ok(resting,'END_WEEK',{expectedWeek:resting.city.world.week});expect([closed.next.npcs[0].life.stress,closed.next.npcs[0].life.working,closed.next.npcs[0].interaction.orderedRest,closed.next.npcs[0].life.history.counters.recovered]).toStrictEqual([72,true,false,1]);
  const unassigned=fixture();(unassigned.npcs[0].postTileId='field-1', Reflect.set(unassigned.npcs[0], 'postLead', unassigned.npcs[0].postTileId !== null), unassigned.npcs[0].postTileId);unassigned.npcs[0].life.stress=50;const ordered=ok(imported(unassigned),'NPC_ACTION',{npcId:unassigned.npcs[0].character.id,action:'orderRest'}).next;expect(core.actionPointsLeft(ordered)).toBe(4);const moved=ok(ordered,'UNASSIGN_NPC',{npcId:ordered.npcs[0].character.id}).next;const end=ok(moved,'END_WEEK',{expectedWeek:moved.city.world.week});expect([end.next.npcs[0].life.stress,end.next.npcs[0].postTileId,end.next.npcs[0].interaction.orderedRest]).toStrictEqual([26,null,false]);
});
it('resolves an imported locked pending refusal before late lock clearing',()=>{ // N021
  const s=fixture(),n=s.npcs[0];Object.assign(n.life,{stress:100,working:false,arousal:100});Object.assign(n.character.relationshipToPlayer,{affection:100,attraction:100});n.interaction.consentLocked=true;s.player.actions.entries=[{seq:0,action:'date',npcId:n.character.id,outcome:'refused'}];s.player.actions.pending={seq:0,action:'date',npcId:n.character.id,part:null};const r=ok(imported(s),'END_WEEK',{expectedWeek:s.city.world.week});
  expect(r.next.npcs[0].intent).toStrictEqual({id:'rest',week:r.next.city.world.week,hobby:null,factors:['high Stress','high Arousal','sad']});expect(r.next.player.actions.pending).toBe(null);expect(r.next.npcs[0].interaction.consentLocked).toBe(false);expect(r.report!.interactions).toStrictEqual({actions:[{npcId:n.character.id,action:'date',outcome:'refusalAccepted'}],requests:[],expired:[]});
});
it('keeps ties reloads and unrelated random streams deterministic',()=>{ // N022
  for(let seed=0;seed<16;seed++){const s=fixture(1,seed);s.npcs[0].life.stress=50;const id=s.npcs[0].character.id,w=s.city.world.week+1;
    const stream=()=>['consent','force','sexExp'].map(kind=>core.npcLifeRandom(seed,`act:${s.city.world.week}:0:${kind}`)());const draws=stream(),generated=JSON.stringify(core.generateNpc(seed,7,'guild',0)),secret=core.secretFor(seed,id);const r=run(s),again=run(imported(s));const choice=(['rest','hobby'] as const)[Math.floor(core.npcLifeRandom(seed,`intent:${w}:${id}`)()*2)];
    expect(r.next.npcs[0].intent).toStrictEqual({id:choice,week:w,hobby:choice==='hobby'?s.npcs[0].life.hobbies[w%2]:null,factors:choice==='rest'?['high Stress','sad','high Arousal']:['low Stress','a venue is open','high Arousal']});expect(JSON.stringify(again)).toBe(JSON.stringify(r));expect(stream()).toStrictEqual(draws);expect(JSON.stringify(core.generateNpc(seed,7,'guild',0))).toBe(generated);expect(core.secretFor(seed,id)).toBe(secret);
  }
});
