import { expect, it } from 'vitest';
import { createCharacterLifeSession, DEFAULT_PLAYER_DRAFT, NPC_POSTS, CRAFT_TRIAL, buildingWorkerCap, societyPopulation, type CharacterLifeSessionState } from '@haven/core';
import { NPC_TEST_KEYS, withNpcs } from '@haven/core/testing/npcs';
import { postChoices, postTeamView } from '../posts-view.js';
import { forecastWorkshopOperation, postSummary } from '../society-view.js';
import { workshopForecast } from '../items-view.js';
import { executeCharacterLifeCommand } from '@haven/simulation';
function town(): CharacterLifeSessionState {
  const r=createCharacterLifeSession(42,{...DEFAULT_PLAYER_DRAFT,currentName:'Keeper'});
  if(!r.success)throw Error(r.error.message);
  const s=withNpcs(r.value,NPC_TEST_KEYS);
  s.city.tiles.find(t=>t.id==='field-1')!.building={typeId:'mine',level:2,workers:0,enabled:true};
  for(const [i,n] of s.npcs.entries()) {
    n.postTileId='field-1';n.postLead=i===0;
    for(const skill of Object.keys(n.character.skills) as (keyof typeof n.character.skills)[])n.character.skills[skill]=[100,80,60][i];
  }
  return s;
}
const expected:Record<string,number>={farm:14,processor:14,'sheep-pasture':14,'herb-garden':14,logging:14,mine:14,quarry:14,workshop:14,weaver:14,smithy:3,'town-market':14,'town-hall':7,'watch-house':7,'military-barracks':7,hospital:3,'drug-store':3};
it('names the actual lead and adds a helping count only when helpers exist on either map',()=>{
  const s=town();s.npcs[0].postLead=false;s.npcs[2].postLead=true;
  expect(postSummary(s.npcs,'field-1')).toBe(`${s.npcs[2].character.name} · 2 helping`);
  expect(postSummary([s.npcs[2]],'field-1')).toBe(s.npcs[2].character.name);
  expect(postSummary(s.npcs,'forest-1')).toBe('');
});
it.each(Object.keys(NPC_POSTS.skills))('shows the shared weekly sum for %s',typeId=>{
  const s=town(),b=s.city.tiles.find(t=>t.id==='field-1')!.building!;b.typeId=typeId;
  // A Smithy and a Hospital work only with their workers, a Hospital also with Herbs.
  if(typeId==='smithy'||typeId==='hospital')b.workers=buildingWorkerCap(typeId,b.level);s.city.society!.stocksMilli.herbs=9000000;
  const view=postTeamView(s,'field-1');expect(view.total).toBe(expected[typeId]);
  expect(view.members.map(m=>m.part)).toEqual(typeId==='smithy'||typeId==='hospital'||typeId==='drug-store'?[2,1,0.5]:['watch-house','military-barracks','town-hall'].includes(typeId)?[5,1.5,0.5]:[10,3,1]);
});
it('shows free places, role and marginal output; puts full buildings last with their reason',()=>{
  const s=town();s.npcs[2].postTileId=null;s.npcs[2].postLead=false;
  s.city.tiles.find(t=>t.id==='service-1')!.building={typeId:'watch-house',level:1,workers:0,enabled:true};
  s.npcs[1].postTileId='service-1';s.npcs[1].postLead=true;
  const rows=postChoices(s,s.npcs[2].character.id),mine=rows.find(r=>r.tileId==='field-1')!;
  expect(mine).toMatchObject({free:2,places:3,role:'helps',addition:1,reason:''});
  expect(mine.label).toContain('Mine (field-1) · 2 of 3 places free · helps · output +1 %');
  expect(rows.at(-1)).toMatchObject({tileId:'service-1',free:0,reason:'Every place there is taken.'});
});
it('names the absent lead, keeps helpers at half and names the working restriction',()=>{
  const s=town();s.npcs[0].interaction.orderedRest=true;
  const view=postTeamView(s,'field-1');
  expect(view.total).toBe(4);expect(view.members[0]).toMatchObject({working:false,part:0,reason:'Resting by order.'});
  expect(view.leadWarning).toBe(`${s.npcs[0].character.name} leads but does not work this week. Her helpers stay at half.`);
});
it('names friends and the excluded rival with a zero part',()=>{
  const s=town(),[a,b]=s.npcs.map(n=>n.character.id);
  s.bonds.push({a,b,closeness:60,rivalry:60,lovers:false,since:1});
  const view=postTeamView(s,'field-1');
  expect(view.total).toBe(11);expect(view.members[1].part).toBe(0);
  expect(view.relations).toContain(`${s.npcs[0].character.name} and ${s.npcs[1].character.name} are rivals. ${s.npcs[1].character.name} adds nothing while they share this post.`);
  expect(view.relations).toContain(`${s.npcs[0].character.name} and ${s.npcs[1].character.name} are close friends. The work wears them down half as fast.`);
});
it('previews posting without mutating the session and blocks Make lead before a refusal is answered',()=>{
  const s=town(),before=JSON.stringify(s);postChoices(s,s.npcs[2].character.id);expect(JSON.stringify(s)).toBe(before);
  s.city.phase='report';expect(postTeamView(s,'field-1').members[1].makeLeadReason).toBe('Plan next week to change the lead.');
});
it('names the excluded higher-id helper when two rivals both have zero natural parts',()=>{
  const s=town();s.npcs[1].character.skills.technical=50;s.npcs[2].character.skills.technical=49;
  s.bonds.push({a:s.npcs[1].character.id,b:s.npcs[2].character.id,closeness:0,rivalry:60,lovers:false,since:1});
  expect(postTeamView(s,'field-1').relations).toContain(`${s.npcs[1].character.name} and ${s.npcs[2].character.name} are rivals. ${s.npcs[2].character.name} adds nothing while they share this post.`);
});
it('keeps a paused post assignable with a free place, warns before assignment and forecasts zero current-week output',()=>{
  const s=town();s.npcs[2].postTileId=null;s.npcs[2].postLead=false;s.city.tiles.find(t=>t.id==='field-1')!.building!.enabled=false;
  const choice=postChoices(s,s.npcs[2].character.id).find(r=>r.tileId==='field-1')!;
  expect(choice.reason).toBe('');expect(choice.addition).toBe(0);expect(choice.label).toContain('This building is paused.');
});

// Every line below must agree with what End Week then does.
function craftTown(typeId:'smithy'|'hospital'|'drug-store',workers:number|'full',herbs:number) {
  const s=town(),tile=s.city.tiles.find(t=>t.id===(typeId==='smithy'?'spec-1':typeId==='hospital'?'service-1':'slum-1'))!;
  s.city.world.settlements[s.city.world.activeSettlementId!].inventory.gold=10000000;s.city.society!.stocksMilli.herbs=herbs;
  tile.building={typeId,level:1,workers:workers==='full'?buildingWorkerCap(typeId,1):workers,enabled:true};s.npcs.forEach((n,i)=>{n.postTileId=i===0?tile.id:null;n.postLead=i===0;});
  return {s,tileId:tile.id};
}
it.each([
  ['smithy',0,0,0,'Idle this week: no workers.'],['smithy',1,0,2,'Working this week.'],
  ['hospital',0,9000000,0,'Idle this week: no workers.'],['hospital',1,9000000,0,'Idle this week: Hospital is not fully staffed.'],
  ['hospital','full',0,0,'Idle this week: not enough Herbs.'],['hospital','full',9000000,2,'Working this week.'],['drug-store',0,0,2,'Working this week.'],
] as const)('a %s with %s workers and %i Herbs gives +%i orders: %s',(typeId,workers,herbs,orders,reason)=>{
  const {s,tileId}=craftTown(typeId,workers,herbs),view=postTeamView(s,tileId),forecast=workshopForecast(s.city,s.npcs,tileId,s)!;
  expect(view.total).toBe(orders);expect(view.members[0].reason).toBe(reason);
  expect(forecast.capacity).toBe(orders?orders+(typeId==='drug-store'?CRAFT_TRIAL.drugStoreBase:s.city.tiles.find(t=>t.id===tileId)!.building!.workers):0);
  s.npcs[0].postTileId=null;s.npcs[0].postLead=false;
  const choice=postChoices(s,s.npcs[0].character.id).find(row=>row.tileId===tileId)!;
  expect(choice).toMatchObject({addition:orders,reason:''});expect(choice.label.endsWith(orders?`orders +${orders}`:reason)).toBe(true);
});
it('an enabled Market whose upkeep is not paid still lowers the prices, on both views as in End Week',()=>{
  const prices=(skill:number)=>{
    const s=town(),soc=s.city.society!;s.city.tiles.find(t=>t.id==='field-1')!.building=null;for(const t of s.city.tiles)if(t.building)t.building.workers=0;
    // One resident: the tax of this week does not cover the Market either.
    soc.classes.free=1;for(const key of ['makers','luminaries','merchants'] as const)soc.classes[key].common=0;
    const place=s.city.world.settlements[s.city.world.activeSettlementId!];place.inventory.gold=0;place.cohorts[0].count=societyPopulation(soc);
    s.npcs.forEach((n,i)=>{n.postTileId=i===0?'spec-1':null;n.postLead=i===0;});s.npcs[0].character.skills.negotiation=skill;
    expect(forecastWorkshopOperation(s.city,s)!.byTile['spec-1']).toEqual({operating:false,reason:'upkeep'});
    const view=postTeamView(s,'spec-1'),r=executeCharacterLifeCommand(s,{type:'END_WEEK',expectedRevision:s.city.revision,expectedWeek:s.city.world.week});
    if(!r.success)throw Error(r.error.message);
    const free=structuredClone(s);free.npcs[0].postTileId=null;free.npcs[0].postLead=false;
    return {view,choice:postChoices(free,free.npcs[0].character.id).find(row=>row.tileId==='spec-1')!,price:r.next.city.society!.items.market[0].priceMilli};
  };
  const none=prices(50),full=prices(100);
  expect(full.view.total).toBe(10);expect(full.view.members[0].reason).toBe('Working this week.');expect(full.choice.addition).toBe(10);
  expect(none.view.total).toBe(0);expect(full.price).toBe(Math.floor(none.price*90/100));
});
it('only the best Market counts for what she would add',()=>{
  const s=town();s.city.society!.wallRing=2;for(const id of ['spec-1','spec-2'])s.city.tiles.find(t=>t.id===id)!.building={typeId:'town-market',level:1,workers:0,enabled:true};
  s.npcs.forEach((n,i)=>{n.postTileId=i===0?'spec-1':null;n.postLead=i===0;});
  expect(postChoices(s,s.npcs[1].character.id).find(row=>row.tileId==='spec-2')).toMatchObject({role:'leads',addition:0});
  s.npcs[0].postTileId='spec-2';expect(postChoices(s,s.npcs[1].character.id).find(row=>row.tileId==='spec-2')).toMatchObject({role:'helps',addition:3});
});
