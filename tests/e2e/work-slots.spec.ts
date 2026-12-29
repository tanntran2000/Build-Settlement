import { expect, test, type Page } from '@playwright/test';
import { isCharacterLifeSessionState, societyPopulation } from '../../packages/core/src/index.ts';
import { makeLifeWithNpcs, importLife, exportLife, go, selectPerson, selectArea } from './character-life-navigation.helpers.ts';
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
async function start(page:Page,s=town()) {await page.goto('/');await importLife(page,s);return s;}
test('Work tab lists free places with the marginal part and full posts last',async({page})=>{
  const s=town();s.npcs[2].postTileId=null;s.npcs[2].postLead=false;
  await start(page,s);await selectPerson(page,s.npcs[2].character.id);await selectArea(page,'Work');
  const picker=page.locator(`#npc-slot-${s.npcs[2].character.id}`);
  await expect(picker.locator('option[value="forest-1"]')).toContainText('1 of 3 places free · helps · output +1 %');
  await expect(page.getByRole('region',{name:'Building team',exact:true})).toBeVisible();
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
  const lead=team.locator(`[data-post-member="${b}"]`).getByRole('button',{name:'Make lead',exact:true});
  await lead.focus();await page.keyboard.press('Enter');
  await expect(team.getByRole('heading',{name:'Building team',exact:true})).toBeFocused();
  const after=await exportLife(page);expect(after.npcs.find(n=>n.character.id===b)!.postLead).toBe(true);
  expect(after.npcs.filter(n=>n.postLead)).toHaveLength(1);
});
