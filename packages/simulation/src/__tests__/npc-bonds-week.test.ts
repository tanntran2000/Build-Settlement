import { readFileSync } from 'node:fs';
import { expect, it, vi } from 'vitest';
import * as core from '@haven/core';
import { createMemoryGameStore, deserializeCharacterLifeSave, serializeCharacterLifeSave, sessionToRecords } from '@haven/persistence';
import * as simulation from '../index.js';
import { runInteractionWeek } from '../npc-interaction-week.js';
import { runNpcLifeWeek } from '../npc-life-week.js';
import { populate, stock, town } from './acquisition-fixture.js';

vi.mock('@haven/core',async load=>{const actual=await load<typeof import('@haven/core')>();return {...actual,bondBand:Reflect.get(actual,'bondBand'),npcLifeRandom:vi.fn(actual.npcLifeRandom)};});

type S=core.CharacterLifeSessionState;
type Events=NonNullable<core.InteractionReport['bonds']>;
type BondStep=(s:S,i:{week:number;seed:number})=>Events;
type Drop=(s:core.NpcWorldSessionState,id:string)=>void;
type Life=(n:core.WorldNpc[],i:{week:number;authority:number;bonds?:readonly core.NpcBond[]})=>ReturnType<typeof runNpcLifeWeek>;
const invalid={success:false,error:{code:'INVALID_SAVE_STATE',message:'Checkpoint must contain a valid complete Character Life session in Planning.'}};
function api<T>(owner:object,name:string,source:string):T{const fn:unknown=Reflect.get(owner,name);expect(typeof fn,`Missing ${source} export ${name}`).toBe('function');return fn as T;}
function neutral(n:core.WorldNpc){Object.assign(n.household,{notice:null,role:null,training:null,obedience:50});if(n.household.status==='servant')n.household.contract={weeksLeft:1000,wageMilli:1000,unpaidWeeks:0,stressHits:0};n.household.will={preference:{id:'privacy',strength:0},flaw:{id:'impatient',strength:0}};Object.assign(n.life,{mind:50,lust:0,arousal:0,stress:0,working:true,hobbies:['reading','cooking']});n.life.history={counters:{},recent:[]};for(const k of core.REQUIRED_RELATIONSHIP)n.character.relationshipToPlayer[k]=0;Object.assign(n.character.needs,{intimacy:100,recognition:100});Object.assign(n.character.emotions,{joy:0,sadness:0,jealousy:0,shame:0});n.interaction=core.createNpcInteraction();n.intent=null;}
function fixture(count=2,seed=42):S{const s=town(seed);populate(s,Array<string>(count).fill('estate-2'));Object.assign(stock(s),{gold:1000000,food:1000000,wheat:1000000,wood:1000000,iron:1000000});s.player.actions=core.createPlayerActionLog(s.city.world.week,false);s.npcs.forEach(neutral);return s;}
function bytes(s:S){const r=serializeCharacterLifeSave(s);expect(r.success,'Fixture exports through real codec').toBe(true);if(!r.success)throw Error(r.error.message);return r.text;}
function imported(s:S):S{const r=deserializeCharacterLifeSave(bytes(s));expect(r.success,'Fixture imports through real codec').toBe(true);if(!r.success)throw Error(r.error.message);expect(r.state).toStrictEqual(s);return r.state;}
function pair(s:S,i=0,j=1,closeness=10,rivalry=0,lovers=false):core.NpcBond{const [a,b]=[s.npcs[i].character.id,s.npcs[j].character.id].sort();return {a,b,closeness,rivalry,lovers,since:1};}
function home(s:S,index:number){Object.assign(s.npcs[index].household,{home:'estate-1',room:'room-3'});(s.npcs[index].postTileId=null, Reflect.set(s.npcs[index], 'postLead', s.npcs[index].postTileId !== null), s.npcs[index].postTileId);}
function stage(s:S){const a=structuredClone(imported(s));a.city.world.week++;a.city.phase='report';for(const n of a.npcs)if(n.intent)n.intent.week=a.city.world.week;return a;}
function run(s:S){const fn=api<BondStep>(simulation,'runBondStep','simulation'),next=stage(s);return {next,events:fn(next,{week:next.city.world.week,seed:next.city.world.worldMetadata.worldSeed})};}
function interaction(s:S){const before=bytes(s),next=stage(s),r=runInteractionWeek(next,{week:next.city.world.week,seed:next.city.world.worldMetadata.worldSeed});expect(bytes(s)).toBe(before);return r;}
function command(s:S,type:string,fields:Record<string,unknown>={}){return simulation.executeCharacterLifeCommand(s,{type,expectedRevision:s.city.revision,...fields});}
function ok(s:S,type:string,fields:Record<string,unknown>={}){const r=command(s,type,fields);expect(r.success,`${type} succeeds`).toBe(true);if(!r.success)throw Error(r.error.message);return r;}
const end=(s:S)=>ok(s,'END_WEEK',{expectedWeek:s.city.world.week});
function intent(s:S,index:number,id:core.IntentId,hobby:string|null=null){s.npcs[index].intent={id,week:s.city.world.week,hobby,factors:['low Stress','a venue is open','high Arousal']};}
function disjoint(s:S){s.npcs[0].life.hobbies=['reading','cooking'];s.npcs[1].life.hobbies=['music','gardening'];}
function seedFor(s:S,success:boolean){const [a,b]=[s.npcs[0].character.id,s.npcs[1].character.id].sort(),week=s.city.world.week+1;for(let seed=0;seed<65536;seed++)if((core.npcLifeRandom(seed,`lovers:${week}:${a}:${b}`)()<0.1)===success)return seed;throw Error('No deterministic lovers seed');}
function shuffleExpected(s:S){const ids=s.npcs.map(n=>n.character.id).sort(),pairs:[string,string][]=[];for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++)if(!s.bonds.some(b=>b.a===ids[i]&&b.b===ids[j]))pairs.push([ids[i],ids[j]]);const random=core.npcLifeRandom(s.city.world.worldMetadata.worldSeed,`bond-meet:${s.city.world.week+1}`);for(let i=pairs.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[pairs[i],pairs[j]]=[pairs[j],pairs[i]];}const degree=new Map(ids.map(id=>[id,s.bonds.filter(b=>b.a===id||b.b===id).length])),used=new Set<string>(),rows:core.NpcBond[]=[];for(const [a,b] of pairs)if(!used.has(a)&&!used.has(b)&&degree.get(a)!<5&&degree.get(b)!<5){rows.push({a,b,closeness:10,rivalry:0,lovers:false,since:s.city.world.week+1});used.add(a);used.add(b);degree.set(a,degree.get(a)!+1);degree.set(b,degree.get(b)!+1);}return rows;}

it('returns exact bond bands at every threshold and combined state',()=>{ // B001
  const band=api<(b:core.NpcBond)=>string|null>(core,'bondBand','core'),s=fixture();expect([[39,59,false],[40,59,false],[59,0,false],[60,0,false],[0,60,false],[40,60,false],[60,60,false],[80,80,true]].map(([c,r,l])=>band({...pair(s),closeness:c as number,rivalry:r as number,lovers:l as boolean}))).toStrictEqual([null,'friend','friend','closeFriend','rival','friendRival','friendRival','lovers']);
});
it('creates one canonical first meeting bond at ten without same tick drift',()=>{ // B002
  const s=fixture(),a=run(s),want={...pair(s),since:s.city.world.week+1};expect(a.next.bonds).toStrictEqual([want]);expect(a.events).toStrictEqual([]);const r=structuredClone(s);r.npcs.reverse();r.profiles.reverse();expect(run(r).next.bonds).toStrictEqual([want]);expect(a.next.npcs.map(n=>n.character.id)).toStrictEqual(s.npcs.map(n=>n.character.id));
});
it('meets across homes only through the same current Hobby and hobby',()=>{ // B003
  const s=fixture();home(s,1);intent(s,0,'hobby','reading');intent(s,1,'hobby','reading');expect(run(s).next.bonds).toStrictEqual([{...pair(s),since:s.city.world.week+1}]);intent(s,1,'hobby','cooking');expect(run(s).next.bonds).toStrictEqual([]);intent(s,1,'rest');expect(run(s).next.bonds).toStrictEqual([]);
});
it('meets Socialise neighbours at their shared home',()=>{ // B004
  const s=fixture();intent(s,0,'socialise');intent(s,1,'socialise');expect(run(s).next.bonds).toStrictEqual([{...pair(s),since:s.city.world.week+1}]);home(s,1);expect(run(s).next.bonds).toStrictEqual([]);Object.assign(s.npcs[1].household,{home:'estate-2',room:null});intent(s,1,'rest');expect(run(s).next.bonds).toStrictEqual([{...pair(s),since:s.city.world.week+1}]);
});
it('limits a full twenty person Hall to one new bond per NPC using its seeded shuffle',()=>{ // B005
  const s=fixture(20),expected=shuffleExpected(s),a=run(s);expect(a.next.bonds).toStrictEqual(expected);expect(a.next.bonds).toHaveLength(10);for(const n of a.next.npcs)expect(a.next.bonds.filter(b=>b.a===n.character.id||b.b===n.character.id)).toHaveLength(1);const reversed=structuredClone(s);reversed.npcs.reverse();reversed.profiles.reverse();expect(JSON.stringify(run(reversed).next.bonds)).toBe(JSON.stringify(a.next.bonds));
});
it('never adds a sixth bond and de duplicates overlapping meeting groups',()=>{ // B006
  const s=fixture(7);s.bonds=s.npcs.slice(1,6).map((_,i)=>pair(s,0,i+1));s.npcs.forEach((_,i)=>intent(s,i,'hobby','reading'));const expected=shuffleExpected(s),r=run(s);expect(r.next.bonds.filter(b=>b.a===s.npcs[0].character.id||b.b===s.npcs[0].character.id)).toHaveLength(5);expect(r.next.bonds.filter(b=>b.since===s.city.world.week+1)).toStrictEqual(expected);expect(new Set(r.next.bonds.map(b=>b.a+'|'+b.b)).size).toBe(r.next.bonds.length);for(const n of r.next.npcs){const edges=r.next.bonds.filter(b=>b.a===n.character.id||b.b===n.character.id);expect(edges.length<=5).toBe(true);expect(edges.filter(b=>b.since===r.next.city.world.week).length<=1).toBe(true);}
});
it('drifts existing closeness by met shared hobby and absence',()=>{ // B007
  for(const [met,shared,want] of [[true,false,12],[true,true,13],[false,true,9],[false,false,9]] as const){const s=fixture();if(!shared)disjoint(s);if(!met)home(s,1);s.bonds=[pair(s)];const r=run(s);expect(r.next.bonds).toStrictEqual([{...s.bonds[0],closeness:want}]);expect(r.events).toStrictEqual([]);}
});
it('uses both jealousy fifty and affection sixty for rivalry',()=>{ // B008
  for(const [jealousy,affection,want] of [[49,60,4],[50,59,4],[50,60,7]] as const)for(const low of [false,true]){const s=fixture();disjoint(s);s.bonds=[pair(s,0,1,10,5)];for(const n of s.npcs){n.character.emotions.jealousy=50;n.character.relationshipToPlayer.affection=60;}if(low){s.npcs[0].character.emotions.jealousy=jealousy;s.npcs[0].character.relationshipToPlayer.affection=affection;}else for(const n of s.npcs){n.character.emotions.jealousy=jealousy;n.character.relationshipToPlayer.affection=affection;}expect(run(s).next.bonds).toStrictEqual([{...s.bonds[0],closeness:12,rivalry:want}]);}
});
it('uses Mind gap thirty nine and forty for rivalry',()=>{ // B009
  for(const [mind,want] of [[49,4],[50,6]]){const s=fixture();disjoint(s);s.npcs[0].life.mind=10;s.npcs[1].life.mind=mind;s.bonds=[pair(s,0,1,10,5)];const expected=[{...s.bonds[0],closeness:12,rivalry:want}];expect(run(s).next.bonds).toStrictEqual(expected);s.npcs.reverse();s.profiles.reverse();expect(run(s).next.bonds).toStrictEqual(expected);}
});
it('adds simultaneous rivalry causes and otherwise decays once',()=>{ // B010
  for(const [old,active,want] of [[5,true,8],[5,false,4],[0,false,0],[99,true,100]] as const){const s=fixture();disjoint(s);s.bonds=[pair(s,0,1,10,old)];if(active){s.npcs[0].life.mind=10;for(const n of s.npcs){n.character.emotions.jealousy=50;n.character.relationshipToPlayer.affection=60;}}expect(run(s).next.bonds).toStrictEqual([{...s.bonds[0],closeness:12,rivalry:want}]);}
});
it('removes only zero closeness zero rivalry edges after drift',()=>{ // B011
  for(const [rivalry,want] of [[1,[]],[2,[{closeness:0,rivalry:1}]]] as const){const s=fixture();home(s,1);s.bonds=[pair(s,0,1,1,rivalry)];const r=run(s);expect(r.next.bonds).toStrictEqual(want.length?[{...s.bonds[0],closeness:0,rivalry:1}]:[]);expect(r.events).toStrictEqual([]);}
});
it('starts lovers at post drift closeness eighty but not seventy nine',()=>{ // B012
  for(const [old,lovers] of [[77,false],[78,true]] as const){let s=fixture();const seed=seedFor(s,true);s=fixture(2,seed);disjoint(s);s.bonds=[pair(s,0,1,old)];s.npcs.forEach(n=>{n.interaction.weeksNeglected=3;});const r=run(s);expect(r.next.bonds).toStrictEqual([{...s.bonds[0],closeness:old+2,lovers}]);expect(r.events).toStrictEqual(lovers?[{a:s.bonds[0].a,b:s.bonds[0].b,kind:'lovers'}]:[]);}
});
it('requires neglect three on both endpoints for lovers',()=>{ // B013
  const seed=seedFor(fixture(),true);for(const [a,b,want] of [[2,3,false],[3,2,false],[3,3,true]] as const){const s=fixture(2,seed);disjoint(s);s.bonds=[pair(s,0,1,78)];s.npcs[0].interaction.weeksNeglected=a;s.npcs[1].interaction.weeksNeglected=b;const r=run(s);expect(r.next.bonds).toStrictEqual([{...s.bonds[0],closeness:80,lovers:want}]);expect(r.next.npcs.map(n=>[n.arc,n.secret])).toStrictEqual(s.npcs.map(n=>[n.arc,n.secret]));}
});
it('uses the exact ten percent lovers salt and skips ineligible draws',()=>{ // B014
  const fn=api<BondStep>(simulation,'runBondStep','simulation');for(const success of [false,true]){const seed=seedFor(fixture(),success),s=fixture(2,seed);disjoint(s);s.bonds=[pair(s,0,1,78)];s.npcs.forEach(n=>{n.interaction.weeksNeglected=3;});const next=stage(s),random=vi.spyOn(Math,'random');vi.mocked(core.npcLifeRandom).mockClear();try{const events=fn(next,{week:next.city.world.week,seed});expect(next.bonds).toStrictEqual([{...s.bonds[0],closeness:80,lovers:success}]);expect(events).toStrictEqual(success?[{a:s.bonds[0].a,b:s.bonds[0].b,kind:'lovers'}]:[]);expect(vi.mocked(core.npcLifeRandom).mock.calls.filter(([,salt])=>salt.startsWith('lovers:'))).toStrictEqual([[seed,`lovers:${next.city.world.week}:${s.bonds[0].a}:${s.bonds[0].b}`]]);expect(random).not.toHaveBeenCalled();}finally{random.mockRestore();}expect(JSON.stringify(run(imported(s)).next.bonds)).toBe(JSON.stringify(next.bonds));const ineligible=structuredClone(s);ineligible.npcs[0].interaction.weeksNeglected=2;vi.mocked(core.npcLifeRandom).mockClear();expect(run(ineligible).next.bonds[0].lovers).toBe(false);expect(vi.mocked(core.npcLifeRandom).mock.calls.filter(([,salt])=>salt.startsWith('lovers:'))).toStrictEqual([]);}
});
it('preserves one lover per NPC when several close candidates qualify',()=>{ // B015
  const s=fixture(4);s.npcs.forEach(n=>{n.interaction.weeksNeglected=3;});s.bonds=[pair(s,0,1,90,0,true),pair(s,0,2,90),pair(s,1,3,90)];const r=run(s);expect(r.next.bonds.filter(b=>b.lovers)).toStrictEqual([{...s.bonds[0],closeness:93}]);expect(core.isNpcBondList(r.next.bonds,r.next.npcs)).toBe(true);for(const n of r.next.npcs)expect(r.next.bonds.filter(b=>b.lovers&&(b.a===n.character.id||b.b===n.character.id)).length<=1).toBe(true);
});
it('ends lovers below sixty and preserves the edge at sixty',()=>{ // B016
  for(const [old,lovers] of [[60,false],[61,true]] as const){const s=fixture();home(s,1);s.bonds=[pair(s,0,1,old,0,true)];const r=run(s);expect(r.next.bonds).toStrictEqual([{...s.bonds[0],closeness:old-1,lovers}]);expect(r.events).toStrictEqual(lovers?[]:[{a:s.bonds[0].a,b:s.bonds[0].b,kind:'loversEnded'}]);}
});
it('pulls Mind only at post drift closeness sixty',()=>{ // B017
  for(const [old,want] of [[57,[49,51]],[58,[50,50]]] as const){const s=fixture();disjoint(s);s.bonds=[pair(s,0,1,old)];s.npcs[0].life.mind=49;s.npcs[1].life.mind=51;const r=run(s);expect(r.next.npcs.map(n=>n.life.mind)).toStrictEqual(want);expect(r.next.bonds).toStrictEqual([{...s.bonds[0],closeness:old+2}]);expect(r.events).toStrictEqual(old===58?[{a:s.bonds[0].a,b:s.bonds[0].b,kind:'closeFriend'}]:[]);}
});
it('aggregates Mind pulls from the start values rather than updated neighbours',()=>{ // B018
  const s=fixture(3);s.npcs.forEach((n,i)=>{n.life.mind=[40,41,41][i];});s.bonds=[pair(s,0,1,58),pair(s,1,2,58)];const r=run(s);expect(r.next.npcs.map(n=>n.life.mind)).toStrictEqual([41,40,41]);const reversed=structuredClone(s);reversed.bonds.reverse();const b=run(reversed);expect(b.next.npcs.map(n=>n.life.mind)).toStrictEqual([41,40,41]);expect(b.events).toStrictEqual(r.events);
  for(const [center,neighbour,want] of [[1,0,[0,1,1]],[99,100,[100,99,99]]] as const){const a=fixture(3);a.npcs.forEach((n,i)=>{n.life.mind=i===0?center:neighbour;});a.bonds=[pair(a,0,1,60),pair(a,0,2,60)];expect(run(a).next.npcs.map(n=>n.life.mind)).toStrictEqual(want);}
});
it('uses last weeks same home friendship and rivalry in work Stress',()=>{ // B019
  for(const [closeness,rivalry,want] of [[60,0,12],[59,0,14],[0,59,14],[0,60,15],[60,60,13]]){const s=fixture();(s.npcs[0].postTileId='field-1', Reflect.set(s.npcs[0], 'postLead', s.npcs[0].postTileId !== null), s.npcs[0].postTileId);s.npcs[0].life.stress=10;s.bonds=[pair(s,0,1,closeness,rivalry)];const input=imported(s),before=bytes(input),r=(runNpcLifeWeek as unknown as Life)(input.npcs,{week:s.city.world.week+1,authority:0,bonds:input.bonds});const expected=structuredClone(input.npcs[0].life);expected.stress=want;expect(r.npcs[0].life).toStrictEqual(expected);expect(bytes(input)).toBe(before);}
  const s=fixture();s.npcs[0].life.stress=10;s.bonds=[pair(s,0,1,60,60)];const rest=(runNpcLifeWeek as unknown as Life)(s.npcs,{week:s.city.world.week+1,authority:0,bonds:s.bonds});expect(rest.npcs[0].life.stress).toBe(5);(s.npcs[0].postTileId='field-1', Reflect.set(s.npcs[0], 'postLead', s.npcs[0].postTileId !== null), s.npcs[0].postTileId);home(s,1);expect((runNpcLifeWeek as unknown as Life)(s.npcs,{week:s.city.world.week+1,authority:0,bonds:s.bonds}).npcs[0].life.stress).toBe(14);
});
it('rounds work Stress only after Authority lazy and home terms',()=>{ // B020
  for(const [strength,friend,rival,authority,affection,want] of [[100,true,false,0,0,13],[100,false,false,0,0,16],[50,true,false,0,0,12],[0,true,false,70,70,11],[0,true,true,70,70,12]] as const){const s=fixture(3);(s.npcs[0].postTileId='field-1', Reflect.set(s.npcs[0], 'postLead', s.npcs[0].postTileId !== null), s.npcs[0].postTileId);s.npcs[0].life.stress=10;s.npcs[0].character.relationshipToPlayer.affection=affection;s.npcs[0].household.will.flaw={id:'lazy',strength};if(friend||rival)s.bonds=[pair(s,0,1,friend?60:0,rival?60:0),pair(s,0,2,friend?60:0,rival?60:0)];const input=imported(s),r=(runNpcLifeWeek as unknown as Life)(input.npcs,{week:s.city.world.week+1,authority,bonds:input.bonds});expect(r.npcs[0].life.stress).toBe(want);}
});
it('applies a newly crossed friendship to the following weeks work only',()=>{ // B021
  let s=fixture();(s.npcs[0].postTileId='field-1', Reflect.set(s.npcs[0], 'postLead', s.npcs[0].postTileId !== null), s.npcs[0].postTileId);s.npcs[0].life.stress=40;s.bonds=[pair(s,0,1,59)];const first=end(imported(s));expect(first.next.npcs[0].life.stress).toBe(40);expect(first.next.bonds).toStrictEqual([{...s.bonds[0],closeness:62}]);s=ok(first.next,'NEXT_WEEK').next;const second=end(s);expect([first.next.npcs[0].life.stress,second.next.npcs[0].life.stress]).toStrictEqual([40,38]);expect(second.next.bonds).toStrictEqual([{...s.bonds[0],closeness:65}]);
});
it('adds rival jealousy before cap halving and trait scaling',()=>{ // B022
  for(const [rivalry,count,self,strength,want] of [[60,1,false,0,24],[59,1,false,0,22],[60,1,true,0,22],[60,1,false,100,28],[60,5,false,0,30],[60,0,false,0,15]] as const){const s=fixture();s.bonds=[pair(s,0,1,10,rivalry)];s.npcs[0].character.relationshipToPlayer.affection=60;s.npcs[0].character.emotions.jealousy=20;s.npcs[0].household.will.flaw={id:'jealous',strength};for(let seq=0;seq<count;seq++)s.player.actions.entries.push({seq,action:'talk',npcId:s.npcs[1].character.id,outcome:'done'});if(self)s.player.actions.entries.push({seq:s.player.actions.entries.length,action:'talk',npcId:s.npcs[0].character.id,outcome:'done'});const r=interaction(s);expect(r.session.npcs[0].character.emotions.jealousy).toBe(want);expect(r.session.bonds[0].rivalry).toBe(Math.max(0,rivalry-1));}
});
it('uses old rivalry for jealousy before crossing the next band',()=>{ // B023
  const s=fixture();s.bonds=[pair(s,0,1,10,59)];s.npcs.forEach(n=>{n.character.relationshipToPlayer.affection=60;});s.npcs[0].character.emotions.jealousy=50;s.npcs[1].character.emotions.jealousy=55;s.player.actions.entries=[{seq:0,action:'talk',npcId:s.npcs[1].character.id,outcome:'done'}];const first=interaction(s);expect(first.session.bonds[0].rivalry).toBe(61);expect(first.session.npcs.map(n=>n.character.emotions.jealousy)).toStrictEqual([52,50]);expect(first.report).toStrictEqual({actions:[{npcId:s.npcs[1].character.id,action:'talk',outcome:'done'}],requests:[],expired:[],bonds:[{a:s.bonds[0].a,b:s.bonds[0].b,kind:'rival'}]});const next=structuredClone(first.session);next.city.phase='planning';next.player.actions.entries=[{seq:0,action:'talk',npcId:s.npcs[1].character.id,outcome:'done'}];expect(interaction(next).session.npcs[0].character.emotions.jealousy).toBe(56);
});
it('drops only incident bonds idempotently without modifying another NPC record',()=>{ // B024
  const drop=api<Drop>(simulation,'dropNpcBonds','simulation'),s=fixture(3);s.bonds=[pair(s,0,1,80,0,true),pair(s,0,2,40),pair(s,1,2,10)];const input=imported(s),before=bytes(input),next=structuredClone(input),npcs=JSON.stringify(next.npcs);drop(next,next.npcs[0].character.id);expect(next.bonds).toStrictEqual([s.bonds[2]]);expect(JSON.stringify(next.npcs)).toBe(npcs);const once=JSON.stringify(next);drop(next,next.npcs[0].character.id);expect(JSON.stringify(next)).toBe(once);expect(bytes(input)).toBe(before);
});
function slave(s:S){const used=new Set(s.npcs.slice(1).map(n=>n.character.name));let salt=0,g=core.generateNpc(s.city.world.worldMetadata.worldSeed,1,'slave-market',0,salt);while(used.has(g.npc.character.name))g=core.generateNpc(s.city.world.worldMetadata.worldSeed,1,'slave-market',0,++salt);neutral(g.npc);s.npcs[0]=g.npc;s.profiles[0]=g.profile;return s;}
it('sells an imported slave with a lover and leaves a valid next save',()=>{ // B025
  let s=slave(fixture(3));s=ok(s,'BUILD',{tileId:'slum-1',typeId:'slave-market'}).next;s.bonds=[pair(s,0,1,80,0,true),pair(s,1,2,10)];const input=imported(s),before=bytes(input),id=input.npcs[0].character.id,control=structuredClone(input);control.bonds=control.bonds.filter(b=>b.a!==id&&b.b!==id);const expected=ok(control,'SELL_NPC',{npcId:id}),actual=command(input,'SELL_NPC',{npcId:id});expect(actual.success).toBe(true);expect(actual).toStrictEqual(expected);if(!actual.success)throw Error(actual.error.message);expect(actual.next.bonds).toStrictEqual([s.bonds[1]]);expect(actual.next.bonds.some(b=>b.lovers)).toBe(false);expect(stock(actual.next).gold).toBe(stock(input).gold+core.npcSellMilli(input.npcs[0]));expect(imported(actual.next)).toStrictEqual(actual.next);expect(bytes(input)).toBe(before);
});
it('releases bonded NPCs through both public release paths',()=>{ // B026
  for(const status of ['servant','slave','lifelong'] as const){let s=fixture(3);if(status==='slave')s=slave(s);if(status==='lifelong'){s.npcs[0].household.status='lifelong';s.npcs[0].household.contract=null;}s.bonds=[pair(s,0,1,80,0,true),pair(s,1,2)];const input=imported(s),before=bytes(input),id=s.npcs[0].character.id,control=structuredClone(input);control.bonds=[s.bonds[1]];const expected=ok(control,'RELEASE_NPC',{npcId:id}),actual=command(input,'RELEASE_NPC',{npcId:id});expect(actual.success).toBe(true);expect(actual).toStrictEqual(expected);if(actual.success)expect(imported(actual.next)).toStrictEqual(actual.next);expect(bytes(input)).toBe(before);}
  const s=fixture();s.npcs[0].household.notice='renewal';s.npcs[0].household.contract!.weeksLeft=0;s.bonds=[pair(s,0,1,80,0,true)];const input=imported(s),control=structuredClone(input);control.bonds=[];expect(command(input,'ANSWER_NOTICE',{npcId:s.npcs[0].character.id,choice:'release'})).toStrictEqual(ok(control,'ANSWER_NOTICE',{npcId:s.npcs[0].character.id,choice:'release'}));
});
it('drops bonds on each term refusal before the surviving intent step',()=>{ // B027
  for(const cause of ['unpaidWeeks','stressHits','forcedThisTerm'] as const){const s=fixture(3),n=s.npcs[0];n.household.contract!.weeksLeft=1;if(cause==='forcedThisTerm')n.interaction.forcedThisTerm=2;else n.household.contract![cause]=3;s.bonds=[pair(s,0,1,80,60,true),pair(s,1,2)];s.npcs[1].character.relationshipToPlayer.affection=60;s.npcs[1].character.emotions.jealousy=20;s.player.actions.entries=[{seq:0,action:'talk',npcId:n.character.id,outcome:'done'}];const input=imported(s),before=bytes(input),r=command(input,'END_WEEK',{expectedWeek:s.city.world.week});expect(r.success).toBe(true);if(!r.success)throw Error(r.error.message);expect(r.next.npcs.map(npc=>npc.character.id)).toStrictEqual(s.npcs.slice(1).map(npc=>npc.character.id));expect(r.next.bonds).toStrictEqual([{...s.bonds[1],closeness:13}]);expect(r.next.npcs[0].character.emotions.jealousy).toBe(22);expect(r.report!.household!.left).toStrictEqual([n.character.name]);expect(r.report!.interactions).toStrictEqual({actions:[{npcId:n.character.id,action:'talk',outcome:'done'}],requests:[],expired:[]});expect(imported(ok(r.next,'NEXT_WEEK').next).bonds).toStrictEqual(r.next.bonds);expect(bytes(input)).toBe(before);
    const control=fixture();control.npcs[0].household.contract!.weeksLeft=1;if(cause==='forcedThisTerm')control.npcs[0].interaction.forcedThisTerm=1;else control.npcs[0].household.contract![cause]=2;expect(end(imported(control)).next.npcs[0].household.notice).toBe('renewal');}
});
it('drops a servants lover edge when an unanswered renewal removes her',()=>{ // B028
  const s=fixture();s.npcs[0].household.notice='renewal';s.npcs[0].household.contract!.weeksLeft=0;s.bonds=[pair(s,0,1,80,0,true)];const input=imported(s),before=bytes(input),r=command(input,'END_WEEK',{expectedWeek:s.city.world.week});expect(r.success).toBe(true);if(!r.success)throw Error(r.error.message);expect(r.next.npcs.map(n=>n.character.id)).toStrictEqual([s.npcs[1].character.id]);expect(r.next.profiles.map(p=>p.id)).toStrictEqual([s.profiles[1].id]);expect(r.next.bonds).toStrictEqual([]);expect(r.report!.household!.left).toStrictEqual([s.npcs[0].character.name]);expect(imported(ok(r.next,'NEXT_WEEK').next).bonds).toStrictEqual([]);expect(bytes(input)).toBe(before);
});
it('drops a sacrificing Wifes bonds before stored home effects',()=>{ // B029
  const read=deserializeCharacterLifeSave(readFileSync(new URL('../../../persistence/src/__tests__/fixtures/society-v15/life-crime-death.json',import.meta.url),'utf8'));expect(read.success,'Existing fatal Wife fixture imports').toBe(true);if(!read.success)throw Error(read.error.message);const s=read.state;stock(s).gold=1000000;const names=new Set(s.npcs.map(n=>n.character.name));
  for(let i=0;i<3;i++){let salt=0,g=core.acquisitionNpc(s.city.world.worldMetadata.worldSeed,1,'guild',i,salt);while(names.has(g.npc.character.name))g=core.acquisitionNpc(s.city.world.worldMetadata.worldSeed,1,'guild',i,++salt);names.add(g.npc.character.name);g.npc.character.id=g.profile.id=i===0?'adopted-retainer':'adopted-survivor-'+i;neutral(g.npc);s.npcs.push(g.npc);s.profiles.push(g.profile);}
  Object.assign(s.npcs[0].household,{home:'estate-1',room:'room-1',role:'wife'});s.player.character.health=53;s.bonds=[pair(s,0,1,80,0,true),pair(s,1,2)];const input=imported(s),before=bytes(input),r=command(input,'END_WEEK',{expectedWeek:s.city.world.week});expect(r.success).toBe(true);if(!r.success)throw Error(r.error.message);expect(r.report!.crimeEvent!.event).toStrictEqual({kind:'assassination',severity:'severe',outcome:'saved'});expect(r.report!.crimeEvent!.wifeSaved).toStrictEqual({id:s.npcs[0].character.id,name:s.npcs[0].character.name});expect([r.report!.crimeEvent!.lordHealthLoss,r.report!.items.regen,r.next.player.character.health]).toStrictEqual([0,0,73]);expect(r.next.npcs.map(n=>n.character.id)).toStrictEqual(s.npcs.slice(1).map(n=>n.character.id));expect(r.next.bonds).toStrictEqual([{...s.bonds[1],closeness:13}]);expect(imported(ok(r.next,'NEXT_WEEK').next).bonds).toStrictEqual(r.next.bonds);expect(bytes(input)).toBe(before);
});
it('keeps refused departure commands byte identical including bonds',()=>{ // B030 control
  const s=fixture();s.bonds=[pair(s,0,1,80,0,true)];const input=imported(s),before=bytes(input),id=s.npcs[0].character.id;
  for(const type of ['SELL_NPC','RELEASE_NPC'])expect(command(input,type,{npcId:id,expectedRevision:-1})).toStrictEqual({success:false,error:{code:'STALE_COMMAND',message:'The plan changed. Refresh the action before retrying.'}});
  expect(command(input,'SELL_NPC',{npcId:id})).toStrictEqual({success:false,error:{code:'NO_BUILDING',message:'An enabled acquisition building is required.'}});expect(bytes(input)).toBe(before);
  const p=structuredClone(input);p.player.actions.entries=[{seq:0,action:'date',npcId:id,outcome:'refused'}];p.player.actions.pending={seq:0,action:'date',npcId:id,part:null};const valid=imported(p),prior=bytes(valid);expect(command(valid,'RELEASE_NPC',{npcId:id})).toStrictEqual({success:false,error:{code:'REFUSAL_OPEN',message:'Answer the pending refusal first.'}});expect(bytes(valid)).toBe(prior);expect([stock(input).gold,input.city.society!.items,input.npcs,input.bonds]).toStrictEqual([stock(s).gold,s.city.society!.items,s.npcs,s.bonds]);
});
function planning(s:S){const next=structuredClone(s);next.city.phase='planning';next.player.actions=core.createPlayerActionLog(next.city.world.week,false);return next;}
it('reports each newly crossed bond threshold exactly once and freezes all optional rows',()=>{ // B031
  for(const [closeness,rivalry,jealous,kind] of [[39,0,false,'friend'],[59,0,false,'closeFriend'],[10,59,true,'rival']] as const){const s=fixture();disjoint(s);s.bonds=[pair(s,0,1,closeness,rivalry)];if(jealous)s.npcs.forEach(n=>{n.character.emotions.jealousy=50;n.character.relationshipToPlayer.affection=60;});const r=run(s);expect(r.events).toStrictEqual([{a:s.bonds[0].a,b:s.bonds[0].b,kind}]);expect(run(planning(r.next)).events).toStrictEqual([]);}
  const combined=fixture();disjoint(combined);combined.bonds=[pair(combined,0,1,39,59)];combined.npcs.forEach(n=>{n.character.emotions.jealousy=50;n.character.relationshipToPlayer.affection=60;});expect(run(combined).events).toStrictEqual([{a:combined.bonds[0].a,b:combined.bonds[0].b,kind:'friend'},{a:combined.bonds[0].a,b:combined.bonds[0].b,kind:'rival'}]);
  const s=fixture();disjoint(s);s.bonds=[pair(s,0,1,39)];const r=interaction(s),want={actions:[],requests:[],expired:[],bonds:[{a:s.bonds[0].a,b:s.bonds[0].b,kind:'friend'}]};expect(r.report).toStrictEqual(want);expect([r.report,r.report!.actions,r.report!.requests,r.report!.expired,r.report!.bonds,...r.report!.bonds!].map(Object.isFrozen)).toStrictEqual([true,true,true,true,true,true]);expect(Object.keys(r.report!)).toStrictEqual(['actions','requests','expired','bonds']);
});
it('omits empty new report fields and rejects malformed imported bonds atomically',async()=>{ // B032 control
  const empty=town();expect(Object.hasOwn(end(empty).report!,'interactions')).toBe(false);let s=fixture(1);s=ok(s,'BUILD_ROOM',{typeId:'training-yard'}).next;s=ok(s,'SET_TRAINING',{npcId:'player',skill:'management'}).next;expect(Object.hasOwn(end(imported(s)).report!,'interactions')).toBe(false);
  const talked=fixture(1),id=talked.npcs[0].character.id,result=end(ok(imported(talked),'NPC_ACTION',{npcId:id,action:'talk'}).next);expect(result.report!.interactions).toStrictEqual({actions:[{npcId:id,action:'talk',outcome:'done'}],requests:[],expired:[]});
  const good=fixture(7),save=bytes(imported(good)),store=createMemoryGameStore();await store.replaceSlot('valid',sessionToRecords('valid',good));const rows=JSON.stringify(await store.read('valid'));
  for(const kind of ['orphan','sixth','duplicate']){const bad=JSON.parse(save) as {state:S};bad.state.bonds=kind==='sixth'?bad.state.npcs.slice(1).map((_,i)=>pair(bad.state,0,i+1)):kind==='duplicate'?[pair(bad.state),pair(bad.state)]:[{...pair(bad.state),b:'sold-npc'}];const before=JSON.stringify(bad);expect(deserializeCharacterLifeSave(before)).toStrictEqual(invalid);expect(JSON.stringify(bad)).toBe(before);expect(bytes(good)).toBe(save);expect(JSON.stringify(await store.read('valid'))).toBe(rows);}
});
it('repeats complete weekly intent and bond reports after codec reload and roster reordering',()=>{ // B033
  api<BondStep>(simulation,'runBondStep','simulation');
  function replay(reload:boolean,reverse:boolean){let s=fixture(4),ids=s.npcs.map(n=>n.character.id);if(reverse){s.npcs.reverse();s.profiles.reverse();}const reports:string[]=[];for(let week=0;week<3;week++){if(week===0){s.npcs.find(n=>n.character.id===ids[0])!.household.notice='request';s=ok(imported(s),'ANSWER_NOTICE',{npcId:ids[0],choice:'decline'}).next;}if(week===1)s=ok(s,'MOVE_NPC_HOME',{npcId:ids[1],homeTileId:'estate-1',roomId:'room-3'}).next;s=ok(s,'NPC_ACTION',{npcId:ids[0],action:'talk'}).next;if(reload)s=imported(s);const r=end(s);expect(r.next.npcs.every(n=>n.intent!==null)).toBe(true);if(week===0)expect(r.next.bonds.length).toBe(2);reports.push(JSON.stringify(r.report));s=ok(r.next,'NEXT_WEEK').next;if(reload)s=imported(s);}return {bytes:bytes(s),reports,npcs:s.npcs.map(n=>({id:n.character.id,intent:n.intent})).sort((a,b)=>a.id.localeCompare(b.id)),bonds:s.bonds};}
  const a=replay(false,false),b=replay(true,false);expect(b).toStrictEqual(a);const c=replay(true,true);expect(c.npcs).toStrictEqual(a.npcs);expect(c.bonds).toStrictEqual(a.bonds);expect(c.reports).toStrictEqual(a.reports);
});
it('recovers once when later Mansion relief reaches the resume boundary',()=>{ // B034
  for(const [stress,want,working] of [[95,80,true],[96,81,false]] as const){let s=fixture(1);s=ok(s,'BUILD_ROOM',{typeId:'bedroom'}).next;const room=s.city.society!.mansion.rooms.at(-1)!;room.level=3;s=ok(s,'MOVE_NPC_HOME',{npcId:s.npcs[0].character.id,homeTileId:'estate-1',roomId:room.id}).next;Object.assign(s.npcs[0].life,{stress,working:false});const input=imported(s),before=bytes(input),r=end(input),n=r.next.npcs[0];expect(n.life.stress).toBe(want);expect(n.life.working).toBe(working);expect(r.report!.mansion!.upkeepPaid).toBe(true);expect(n.life.history).toStrictEqual(working?{counters:{recovered:1},recent:[{week:r.next.city.world.week,kind:'recovered'}]}:{counters:{},recent:[]});expect(r.report!.npcLife).toStrictEqual(working?{exhausted:[],recovered:[n.character.id],birthdays:[]}:undefined);if(working){expect(Object.isFrozen(r.report!.npcLife)).toBe(true);expect(Object.isFrozen(r.report!.npcLife!.recovered)).toBe(true);}expect(bytes(input)).toBe(before);}
});

it('AstraR1 shared needs keep End Week identical to the codec round trip', () => {
  const input = fixture();
  input.npcs[1].character.needs = input.npcs[0].character.needs;
  expect(core.isLiveCharacterLifeSessionState(input)).toBe(true);
  const snapshot = structuredClone(input), before = bytes(input), reloaded = imported(input);
  expect(input.npcs[0].character.needs).toBe(input.npcs[1].character.needs);
  expect(reloaded.npcs[0].character.needs).not.toBe(reloaded.npcs[1].character.needs);
  const live = end(input), restored = end(reloaded);
  expect(live.next.npcs.map(n => [n.character.needs.intimacy, n.character.needs.recognition]))
    .toStrictEqual([[90, 90], [90, 90]]);
  expect(live.next.npcs.map(n => n.intent!.id)).toStrictEqual(['hobby', 'hobby']);
  expect(live).toStrictEqual(restored);
  expect(live.next.npcs[0].character.needs).not.toBe(live.next.npcs[1].character.needs);
  expect(input).toStrictEqual(snapshot);
  expect(bytes(input)).toBe(before);
});

it('AstraR1 shared emotions keep End Week and expiry identical to the codec round trip', () => {
  for (const expires of [false, true]) {
    const input = fixture();
    Object.assign(input.npcs[0].character.emotions, { joy: 20, sadness: 20 });
    input.npcs[1].character.emotions = input.npcs[0].character.emotions;
    if (expires) input.npcs[0].household.notice = 'request';
    expect(core.isLiveCharacterLifeSessionState(input)).toBe(true);
    const snapshot = structuredClone(input), before = bytes(input), reloaded = imported(input);
    expect(input.npcs[0].character.emotions).toBe(input.npcs[1].character.emotions);
    expect(reloaded.npcs[0].character.emotions).not.toBe(reloaded.npcs[1].character.emotions);
    const live = end(input), restored = end(reloaded);
    expect(live.next.npcs.map(n => n.character.emotions.sadness)).toStrictEqual(expires ? [25, 15] : [15, 15]);
    expect(live.next.npcs.map(n => n.character.emotions.joy)).toStrictEqual([20, 20]);
    expect(live).toStrictEqual(restored);
    expect(live.next.npcs[0].character.emotions).not.toBe(live.next.npcs[1].character.emotions);
    expect(input).toStrictEqual(snapshot);
    expect(bytes(input)).toBe(before);
  }
});

it('AstraR1 declining a request owns only the answered NPC drive records', () => {
  const input = fixture(), target = input.npcs[0];
  target.household.notice = 'request';
  target.character.relationshipToPlayer.affection = 50;
  target.character.emotions.sadness = 20;
  input.npcs[1].character.emotions = target.character.emotions;
  input.npcs[1].character.needs = target.character.needs;
  expect(core.isLiveCharacterLifeSessionState(input)).toBe(true);
  const snapshot = structuredClone(input), before = bytes(input), reloaded = imported(input);
  const live = ok(input, 'ANSWER_NOTICE', { npcId: target.character.id, choice: 'decline' });
  const restored = ok(reloaded, 'ANSWER_NOTICE', { npcId: target.character.id, choice: 'decline' });
  expect(live.next.npcs[1].character.emotions.sadness).toBe(20);
  expect(live.next.npcs.map(n => n.character.emotions.sadness)).toStrictEqual([30, 20]);
  expect(live).toStrictEqual(restored);
  expect(live.next.npcs[0].character.emotions).not.toBe(live.next.npcs[1].character.emotions);
  expect(live.next.npcs[0].character.needs).not.toBe(live.next.npcs[1].character.needs);
  expect(input).toStrictEqual(snapshot);
  expect(bytes(input)).toBe(before);
});

it('AstraR1 exhaustion and recovery ids are ordinal without reordering the roster', () => {
  const input = fixture();
  for (const [index, npc] of input.npcs.entries()) {
    (npc.postTileId = index === 0 ? 'field-1' : 'plain-1', Reflect.set(npc, 'postLead', npc.postTileId !== null), npc.postTileId);
    npc.life.stress = 95;
  }
  input.city.society!.order.authority = 0;
  input.bonds = [pair(input, 0, 1, 10, 60)];
  const ordered = imported(input), reversed = imported(input);
  reversed.npcs.reverse(); reversed.profiles.reverse();
  const ids = ordered.npcs.map(n => n.character.id).sort();
  const a = end(ordered), b = end(reversed);
  expect(a.report!.npcLife).toStrictEqual({ exhausted: ids, recovered: [], birthdays: [] });
  expect(b.report!.npcLife!.exhausted).toStrictEqual(ids);
  expect(b.report!.npcLife).toStrictEqual(a.report!.npcLife);
  const perId = (s: S) => [...s.npcs].sort((x, y) => x.character.id < y.character.id ? -1 : x.character.id > y.character.id ? 1 : 0);
  expect(perId(b.next)).toStrictEqual(perId(a.next));
  expect(a.next.npcs.map(n => n.character.id)).toStrictEqual(ids);
  expect(b.next.npcs.map(n => n.character.id)).toStrictEqual([...ids].reverse());
  for (const state of [ordered, reversed]) for (const npc of state.npcs) {
    (npc.postTileId = null, Reflect.set(npc, 'postLead', npc.postTileId !== null), npc.postTileId); npc.life.stress = 85; npc.life.working = false;
  }
  const recovered = end(ordered), recoveredReversed = end(reversed);
  expect(recovered.report!.npcLife).toStrictEqual({ exhausted: [], recovered: ids, birthdays: [] });
  expect(recoveredReversed.report!.npcLife).toStrictEqual(recovered.report!.npcLife);
  expect(perId(recoveredReversed.next)).toStrictEqual(perId(recovered.next));
  expect(recoveredReversed.next.npcs.map(n => n.character.id)).toStrictEqual([...ids].reverse());
  expect([a.report!.npcLife, a.report!.npcLife!.exhausted, recoveredReversed.report!.npcLife!.recovered].map(Object.isFrozen))
    .toStrictEqual([true, true, true]);
});

it('AstraR2 declining a request owns the answered NPC interaction record', () => {
  const input = fixture(), target = input.npcs[0];
  target.household.notice = 'request';
  input.npcs[1].interaction = target.interaction;
  expect(core.isLiveCharacterLifeSessionState(input)).toBe(true);
  const snapshot = structuredClone(input), before = bytes(input);
  const reloaded = JSON.parse(JSON.stringify(input)) as S;
  expect(imported(input)).toStrictEqual(reloaded);
  expect(input.npcs[0].interaction).toBe(input.npcs[1].interaction);
  const fields = { npcId: target.character.id, choice: 'decline' };
  const live = ok(input, 'ANSWER_NOTICE', fields), restored = ok(reloaded, 'ANSWER_NOTICE', fields);
  expect(live.next.npcs.map(n => n.interaction.lastRefusedWeek)).toStrictEqual([input.city.world.week, null]);
  expect(live).toStrictEqual(restored);
  expect(live.next.npcs[0].interaction).not.toBe(live.next.npcs[1].interaction);
  expect(input).toStrictEqual(snapshot);
  expect(bytes(input)).toBe(before);
});

it('AstraR2 declining a request owns the answered NPC relationship record', () => {
  const input = fixture(), target = input.npcs[0];
  target.household.notice = 'request';
  target.character.relationshipToPlayer.affection = 50;
  input.npcs[1].character.relationshipToPlayer = target.character.relationshipToPlayer;
  expect(core.isLiveCharacterLifeSessionState(input)).toBe(true);
  const snapshot = structuredClone(input), before = bytes(input);
  const reloaded = JSON.parse(JSON.stringify(input)) as S;
  expect(imported(input)).toStrictEqual(reloaded);
  expect(input.npcs[0].character.relationshipToPlayer).toBe(input.npcs[1].character.relationshipToPlayer);
  const fields = { npcId: target.character.id, choice: 'decline' };
  const live = ok(input, 'ANSWER_NOTICE', fields), restored = ok(reloaded, 'ANSWER_NOTICE', fields);
  expect(live.next.npcs.map(n => n.character.relationshipToPlayer.affection)).toStrictEqual([47, 50]);
  expect(live).toStrictEqual(restored);
  expect(live.next.npcs[0].character.relationshipToPlayer).not.toBe(live.next.npcs[1].character.relationshipToPlayer);
  expect(input).toStrictEqual(snapshot);
  expect(bytes(input)).toBe(before);
});

it('AstraR2 accepting a request owns the answered NPC needs record', () => {
  const input = fixture(), target = input.npcs[0];
  target.household.notice = 'request';
  target.character.needs.intimacy = 40;
  input.npcs[1].character.needs = target.character.needs;
  expect(core.isLiveCharacterLifeSessionState(input)).toBe(true);
  const snapshot = structuredClone(input), before = bytes(input);
  const reloaded = JSON.parse(JSON.stringify(input)) as S;
  expect(imported(input)).toStrictEqual(reloaded);
  expect(input.npcs[0].character.needs).toBe(input.npcs[1].character.needs);
  const fields = { npcId: target.character.id, choice: 'accept', part: 'hand' };
  const live = ok(input, 'ANSWER_NOTICE', fields), restored = ok(reloaded, 'ANSWER_NOTICE', fields);
  expect(live.next.npcs.map(n => n.character.needs.intimacy)).toStrictEqual([100, 40]);
  expect(live).toStrictEqual(restored);
  expect(live.next.npcs[0].character.needs).not.toBe(live.next.npcs[1].character.needs);
  expect(input).toStrictEqual(snapshot);
  expect(bytes(input)).toBe(before);
});

it('AstraR2 End Week owns each NPC interaction before neglect and intents', () => {
  const input = fixture();
  input.npcs[1].interaction = input.npcs[0].interaction;
  expect(input.player.actions.entries).toStrictEqual([]);
  expect(input.npcs.map(n => n.interaction.weeksNeglected)).toStrictEqual([0, 0]);
  expect(core.isLiveCharacterLifeSessionState(input)).toBe(true);
  const snapshot = structuredClone(input), before = bytes(input);
  const reloaded = JSON.parse(JSON.stringify(input)) as S;
  expect(imported(input)).toStrictEqual(reloaded);
  expect(input.npcs[0].interaction).toBe(input.npcs[1].interaction);
  const live = end(input), restored = end(reloaded);
  expect(live.next.npcs.map(n => n.interaction.weeksNeglected)).toStrictEqual([1, 1]);
  expect(live).toStrictEqual(restored);
  expect(live.next.npcs[0].interaction).not.toBe(live.next.npcs[1].interaction);
  expect(input).toStrictEqual(snapshot);
  expect(bytes(input)).toBe(before);
});

it('D2_Y10 Light parity keeping neglect0 is not completed attention and cannot clear strayed', () => {
  const s = fixture(1), n = s.npcs[0]; n.ntr.strayed = true; n.condition = core.freshCondition();
  s.player.road = { light: 3, dark: 0, trait: { road: 'light', tier: 3 } };
  expect(s.city.world.week + 1).toBe(3); expect(core.isLiveCharacterLifeSessionState(s)).toBe(true);
  const r = interaction(s); expect(r.session.npcs[0].interaction.weeksNeglected).toBe(0);
  expect(r.session.npcs[0].ntr.strayed).toBe(true);
});
