import { expect, test, type Page } from '@playwright/test';
import { isCharacterLifeSessionState, societyPopulation, generateNpc } from '../../packages/core/src/index.ts';
import { join } from 'node:path';
import { makeLifeWithNpcs, withOnePlaceLeft, importLife, exportLife, go, selectPerson, selectArea } from './character-life-navigation.helpers.ts';
function town() {
  const s=makeLifeWithNpcs(42),soc=s.city.society!;
  soc.wallRing=2;soc.classes.free=500;
  s.city.world.settlements[s.city.world.activeSettlementId!].cohorts[0].count=societyPopulation(soc);
  Object.assign(s.city.world.settlements[s.city.world.activeSettlementId!].inventory,{gold:10000000,food:10000000,wood:10000000,iron:10000000});
  s.city.tiles.find(t=>t.id==='forest-1')!.building={typeId:'logging',level:2,workers:2,enabled:true};
  s.city.tiles.find(t=>t.id==='service-1')!.building={typeId:'military-barracks',level:2,workers:8,enabled:true};
  for(const [i,n] of s.npcs.entries()) {n.postTileId='forest-1';n.postLead=i===0; n.character.skills.technical=[100,80,60][i];}
  expect(isCharacterLifeSessionState(s)).toBe(true);return s;
}
async function start(page:Page,s=town()) {await page.setViewportSize({width:1280,height:900});await page.goto('/');await importLife(page,s);return s;}
async function picture(page:Page,name:string,selector:string) {if(process.env.P7F_PICTURES)await page.locator(selector).screenshot({path:join(process.env.P7F_PICTURES,name+'.png')});}
function barrackTown(count=3) {
  const s=town();s.npcs[0].postTileId='service-1';s.npcs[0].character.skills.combat=70;s.npcs[1].postLead=true;
  s.city.society!.garrison['service-1']={soldiers:3,recruits:[1,1,1,0]};
  if(count===100){
    s.city.society!.wallRing=3;
    for(const id of ['estate-2','house-5'])s.city.tiles.find(t=>t.id===id)!.building={typeId:'retainers-hall',level:2,workers:0,enabled:true};
    for(let i=3;i<count;i++) {
      const {npc,profile}=generateNpc(42,1,'guild',i%4,i%8);npc.character.id=profile.id=`trial-${i}`;npc.character.name+=` ${i}`;
      npc.household.home=i<50?'estate-2':'house-5';s.npcs.push(npc);s.profiles.push(profile);
    }
  }
  expect(isCharacterLifeSessionState(s)).toBe(true);return s;
}
test('Work tab lists free places with the marginal part and full posts last',async({page})=>{
  const s=town();s.npcs[2].postTileId=null;s.npcs[2].postLead=false;
  await start(page,s);await selectPerson(page,s.npcs[2].character.id);await selectArea(page,'Work');
  const picker=page.locator(`#npc-slot-${s.npcs[2].character.id}`);
  await expect(picker.locator('option[value="forest-1"]')).toContainText('1 of 3 places free · helps · output +1 %');
  await expect(page.getByRole('region',{name:'Building team',exact:true})).toBeVisible();
  await picture(page,'01-work-free-1280','[aria-label="Building team"]');
});
test('the building team names rivals, changes the lead and retains keyboard focus',async({page})=>{
  const s=town(),[a,b]=s.npcs.map(n=>n.character.id);
  s.bonds.push({a,b,closeness:60,rivalry:60,lovers:false,since:1});
  await start(page,s);await go(page,'city');await page.getByTestId('trial-tile-forest-1').click();
  await expect(page.getByText('Building team',{exact:true}).first()).toBeVisible();
  await page.getByText('Building team',{exact:true}).first().click();
  const team=page.getByRole('region',{name:'Building team',exact:true});
  await expect(team).toContainText(`${s.npcs[0].character.name} and ${s.npcs[1].character.name} are rivals.`);
  await expect(team).toContainText('Team total: output +11 %');
  await expect(team.locator(`[data-post-member="${b}"]`).getByText('Half of what she would give as lead.',{exact:true})).toHaveCount(0);
  await expect(team.locator(`[data-post-member="${s.npcs[2].character.id}"]`).getByText('Half of what she would give as lead.',{exact:true})).toBeVisible();
  await picture(page,'02-team-rivals-1280','[aria-label="Building team"]');
  const lead=team.locator(`[data-post-member="${b}"]`).getByRole('button',{name:'Make lead',exact:true});
  await lead.focus();await page.keyboard.press('Enter');
  await expect(team.getByRole('heading',{name:'Building team',exact:true})).toBeFocused();
  const after=await exportLife(page);expect(after.npcs.find(n=>n.character.id===b)!.postLead).toBe(true);
  expect(after.npcs.filter(n=>n.postLead)).toHaveLength(1);
});
test('Barracks card previews training; close and replace ask once, cancel changes nothing and focus returns',async({page})=>{
  const s=await start(page,barrackTown());await go(page,'city');await page.getByTestId('trial-tile-service-1').click();
  const open=page.getByText('Barracks training',{exact:true}).first();await expect(open).toBeVisible();await open.click();
  const card=page.getByRole('region',{name:'Barracks training',exact:true});await expect(card).toContainText('Guards: 2');await expect(card).toContainText('Soldiers: 3');
  await picture(page,'03-barracks-training-1280','[aria-label="Barracks training"]');
  const pause=page.getByRole('region',{name:'Manage tile',exact:true}).getByRole('button',{name:'Pause',exact:true});
  await pause.click();const question=page.getByRole('dialog');await expect(question).toHaveAccessibleName('Pause the Barracks?');
  await expect(question).toContainText('Everyone goes home and the training is lost. Soldiers: 3. Recruits: 3.');
  await picture(page,'04-close-question-1280','dialog[open]');
  await question.getByRole('button',{name:'Cancel',exact:true}).click();await expect(pause).toBeFocused();
  expect(await exportLife(page)).toEqual(s);
  await go(page,'city');await page.locator('#trial-type').selectOption('hospital');
  const replace=page.getByRole('region',{name:'Manage tile',exact:true}).getByRole('button',{name:'Replace',exact:true});await replace.click();
  await expect(question).toHaveAccessibleName('Replace the Barracks?');await question.getByRole('button',{name:'Confirm',exact:true}).click();await expect(replace).toBeFocused();
  const after=await exportLife(page);expect(after.city.society!.garrison).toEqual({});expect(after.npcs[0].postTileId).toBeNull();
});
test('375 px keeps a three-NPC team and Barracks readable with 100 NPCs',async({page})=>{
  const s=barrackTown(100);s.npcs[2].postTileId='service-1';s.npcs[3].postTileId='service-1';s.npcs[3].postLead=false;
  await start(page,s);await page.setViewportSize({width:375,height:900});await go(page,'city');await page.getByTestId('trial-tile-service-1').click();
  const open=page.getByText('Building team',{exact:true}).first();await expect(open).toBeVisible();await open.click();
  const team=page.getByRole('region',{name:'Building team',exact:true});await expect(team.locator('[data-post-member]')).toHaveCount(3);
  await picture(page,'05-team-375','[aria-label="Building team"]');
  const training=page.getByText('Barracks training',{exact:true}).first();await expect(training).toBeVisible();await training.click();
  await expect(page.getByRole('region',{name:'Barracks training',exact:true})).toBeVisible();
  await picture(page,'06-barracks-375','[aria-label="Barracks training"]');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);
  console.log('P7F_LAYOUT',JSON.stringify(await page.evaluate(()=>({viewport:innerWidth,width:document.documentElement.scrollWidth,members:document.querySelectorAll('[data-post-member]').length}))));
});
test('the resolved Captain letter and details show volunteers and new soldiers',async({page})=>{
  await start(page,barrackTown());await go(page,'city');await page.getByTestId('life-end-week').click();
  await expect(page.getByText('2 volunteered at the Barracks.',{exact:true}).first()).toBeVisible();
  await expect(page.getByText('1 finished training and took the oath.',{exact:true}).first()).toBeVisible();
});
test('a stale full-post draft names its reason before the press and retains the refusal across Work tab remounts',async({page})=>{
  let s=town();for(const n of s.npcs){n.postTileId=null;n.postLead=false;}s.city.tiles.find(t=>t.id==='forest-1')!.building!.level=1;s=withOnePlaceLeft(s,'forest-1');
  await start(page,s);await selectPerson(page,s.npcs[0].character.id);await selectArea(page,'Work');await page.locator(`#npc-slot-${s.npcs[0].character.id}`).selectOption('forest-1');
  await selectPerson(page,s.npcs[1].character.id);await selectArea(page,'Work');await page.locator(`#npc-slot-${s.npcs[1].character.id}`).selectOption('forest-1');await page.getByRole('button',{name:'Assign',exact:true}).click();
  await selectPerson(page,s.npcs[0].character.id);const revision=await page.getByTestId('life-shell').getAttribute('data-revision');
  await expect(page.locator('[data-post-choice-reason]')).toHaveText('Every place there is taken.');await page.getByRole('button',{name:'Assign',exact:true}).click();
  await expect(page.locator('#life-assign-error')).toHaveText('Every place there is taken.');await expect(page.getByTestId('life-shell')).toHaveAttribute('data-revision',revision!);
  await selectArea(page,'Description');await selectArea(page,'Work');await expect(page.locator('#life-assign-error')).toHaveText('Every place there is taken.');
});
test('a draft for a post that is gone names its tile in the list and below it',async({page})=>{
  const s=town();for(const n of s.npcs){n.postTileId=null;n.postLead=false;}const id=s.npcs[0].character.id;
  await start(page,s);await selectPerson(page,id);await selectArea(page,'Work');await page.locator(`#npc-slot-${id}`).selectOption('service-1');
  await go(page,'city');await page.getByTestId('trial-tile-service-1').click();await page.locator('#trial-type').selectOption('tavern');
  await page.getByRole('region',{name:'Manage tile',exact:true}).getByRole('button',{name:'Replace',exact:true}).click();
  await selectPerson(page,id);await selectArea(page,'Work');
  await expect(page.locator(`#npc-slot-${id} option:checked`)).toHaveText('Unavailable — Tavern (service-1)');
  await expect(page.locator('[data-post-selected]')).toHaveText('Unavailable — Tavern (service-1)');
});
test('new cards load on opening and a failed card can be retried',async({page})=>{
  let requests=0,blocked=true;await page.route('**/assets/BarracksCard-*.js*',route=>{requests++;return blocked?route.abort():route.continue();});
  await start(page,barrackTown());expect(requests).toBe(0);await go(page,'city');await page.getByTestId('trial-tile-service-1').click();expect(requests).toBe(0);
  const open=page.getByText('Barracks training',{exact:true}).first();await expect(open).toBeVisible();await open.click();
  await expect(page.getByText('Could not load this panel.',{exact:true})).toBeVisible();const failedRequests=requests;blocked=false;await page.getByRole('button',{name:'Try again',exact:true}).click();
  await expect(page.getByRole('region',{name:'Barracks training',exact:true})).toBeVisible();expect(requests).toBe(failedRequests+1);
});
test('two Farms have distinct tiles, full rows name their tile and the chosen row is readable below the list',async({page})=>{
  const s=town();s.city.tiles.find(t=>t.id==='field-2')!.building={typeId:'farm',level:1,workers:0,enabled:true};s.city.society!.outside['field-2'].wild=false;
  s.npcs.forEach((n,i)=>{n.postTileId=i<2?'field-1':null;n.postLead=i===0;});s.npcs[2].character.skills.management=50;
  expect(isCharacterLifeSessionState(s)).toBe(true);await start(page,s);await page.setViewportSize({width:375,height:900});
  await selectPerson(page,s.npcs[2].character.id);await selectArea(page,'Work');const picker=page.locator(`#npc-slot-${s.npcs[2].character.id}`);
  await expect(picker.locator('option[value="field-1"]')).toHaveText('Farm (field-1) · Every place there is taken.');
  await picker.selectOption('field-2');await expect(picker.locator('option:checked')).toHaveText('Farm (field-2) · 2 of 2 places free · leads · output +0 %');
  await expect(page.locator('[data-post-selected]')).toHaveText('Farm (field-2) · 2 of 2 places free · leads · output +0 %');
});
test('a sole lead is named without a zero-helper suffix on both maps',async({page})=>{
  const s=barrackTown();s.npcs.forEach((n,i)=>{n.postTileId=i===0?'field-1':i===1?'service-1':null;n.postLead=i<2;});
  await start(page,s);await go(page,'city');
  await expect(page.getByTestId('trial-tile-field-1').getByText(s.npcs[0].character.name,{exact:true})).toBeVisible();
  await expect(page.getByTestId('trial-tile-service-1').getByText(s.npcs[1].character.name,{exact:true})).toBeVisible();
});
