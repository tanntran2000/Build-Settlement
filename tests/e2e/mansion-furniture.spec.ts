import {expect,test,type Page,type Locator} from '@playwright/test';
import {exportLife,go,importLife,keyActivate,makeLifeWithNpcs,tabTo} from './character-life-navigation.helpers.ts';

async function fromPrevious(page:Page,previous:Locator,target:Locator){
  await tabTo(page,previous);await expect(previous).toBeFocused();
  if(await previous.getAttribute('aria-expanded')==='false')await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');await expect(target).toBeFocused();
}
async function chooseFirstOption(page:Page){
  await page.keyboard.press('Enter');
  await page.keyboard.press('Home');await page.keyboard.press('ArrowDown');await page.keyboard.press('Enter');
}
for(const width of [1280,1600]){
  test('furnishes and trains with real Tab paths at '+width,async({page},testInfo)=>{
    await page.setViewportSize({width,height:900});
    const s=makeLifeWithNpcs(42);s.player.purse.moneyMilli=30000;
    Object.assign(s.city.world.settlements[s.city.world.activeSettlementId!].inventory,{gold:1000000,wood:1000000,iron:1000000});
    s.city.tiles.find(t=>t.id==='estate-1')!.building!.level=2;
    s.city.society!.mansion.rooms.push({id:'room-3',typeId:'training-yard',level:1,furniture:[]});
    s.city.society!.mansion.nextRoomSeq=4;
    await page.goto('/');await importLife(page,s);await go(page,'city');await page.getByTestId('trial-tile-estate-1').click();
    const rooms=page.getByRole('region',{name:'Mansion rooms',exact:true});
    const suite=rooms.getByRole('article').filter({has:page.getByRole('heading',{name:'Master Suite · Level 1',exact:true})});
    const furnish=suite.getByRole('button',{name:'Furnish Master Suite',exact:true});
    await expect(furnish).toHaveCount(1);
    await fromPrevious(page,suite.getByRole('button',{name:'Upgrade Master Suite',exact:true}),furnish);
    await page.keyboard.press('Enter');
    const panel=suite.getByRole('region',{name:'Furnish Master Suite',exact:true});
    await expect(panel.getByRole('list',{name:'Furniture catalog',exact:true}).getByRole('listitem')).toHaveCount(16);
    const shelf=panel.getByRole('button',{name:'Buy Bookshelf',exact:true});
    await tabTo(page,shelf);await page.keyboard.press('Enter');
    expect((await exportLife(page)).city.society!.mansion.rooms[0].furniture).toEqual(['bookshelf']);
    await go(page,'city');await page.getByTestId('trial-tile-estate-1').click();
    const placed=panel.getByRole('group',{name:'Placed Bookshelf',exact:true});
    const destination=placed.getByRole('combobox',{name:'Move Bookshelf to',exact:true});
    await fromPrevious(page,furnish,destination);
    await chooseFirstOption(page);
    await page.keyboard.press('Tab');await expect(placed.getByRole('button',{name:'Move Bookshelf',exact:true})).toBeFocused();
    await page.keyboard.press('Enter');
    const moved=await exportLife(page);expect(moved.city.society!.mansion.rooms[1].furniture).toEqual(['bookshelf']);
    await go(page,'city');await page.getByTestId('trial-tile-estate-1').click();
    const throne=rooms.getByRole('article').filter({has:page.getByRole('heading',{name:'Throne Room · Level 1',exact:true})});
    await keyActivate(page,throne.getByRole('button',{name:'Furnish Throne Room',exact:true}));
    const sold=throne.getByRole('button',{name:'Sell Bookshelf',exact:true});
    await tabTo(page,sold);await page.keyboard.press('Enter');
    expect((await exportLife(page)).player.purse.moneyMilli).toBe(29000);
    await go(page,'city');await page.getByTestId('trial-tile-estate-1').click();
    const yard=rooms.getByRole('article').filter({has:page.getByRole('heading',{name:'Training Yard · Level 1',exact:true})});
    const skill=yard.getByRole('combobox',{name:'Training skill for Player',exact:true});
    const predecessor=yard.getByRole('button',{name:'Furnish Training Yard',exact:true});
    await fromPrevious(page,predecessor,skill);
    await chooseFirstOption(page);
    await page.keyboard.press('Tab');const set=yard.getByRole('button',{name:'Set training for Player',exact:true});await expect(set).toBeFocused();await page.keyboard.press('Enter');
    expect((await exportLife(page)).player.needs.trainingSkill).toBe('management');
    await go(page,'session');await page.getByRole('button',{name:'Save locally',exact:true}).click();
    await page.reload();await page.getByRole('button',{name:'Continue',exact:true}).click();
    expect((await exportLife(page)).player.needs.trainingSkill).toBe('management');
    await go(page,'city');await page.getByTestId('trial-tile-estate-1').click();
    await keyActivate(page,rooms.getByRole('button',{name:'Furnish Master Suite',exact:true}));
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    await page.screenshot({path:testInfo.outputPath('mansion-furniture-'+width+'.png'),fullPage:true});
  });
}
