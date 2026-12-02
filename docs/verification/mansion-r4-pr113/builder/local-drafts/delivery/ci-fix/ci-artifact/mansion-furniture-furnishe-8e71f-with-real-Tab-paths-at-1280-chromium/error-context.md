# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: mansion-furniture.spec.ts >> furnishes and trains with real Tab paths at 1280
- Location: tests/e2e/mansion-furniture.spec.ts:14:3

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: locator.click: Test timeout of 60000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Continue', exact: true })
    - locator resolved to <button disabled tabindex="-1" class="ledger-plaque svelte-17c114l">Continue</button>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not enabled
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not enabled
    - retrying click action
      - waiting 100ms
    111 × waiting for element to be visible, enabled and stable
        - element is not enabled
      - retrying click action
        - waiting 500ms

```

# Page snapshot

```yaml
- main [ref=f1e3]:
  - generic [ref=f1e4]:
    - heading "HAVEN" [level=1] [ref=f1e5]
    - paragraph [ref=f1e6]: Sovereign Frontier
    - region "Start" [ref=f1e7]:
      - button "Continue" [disabled] [ref=f1e8]
      - paragraph [ref=f1e9]: No local checkpoint
      - button "New Game" [active] [ref=f1e10]
      - button "Load checkpoint" [ref=f1e11]
      - button "Options" [ref=f1e12]
      - button "Quit" [ref=f1e13]
  - paragraph [ref=f1e14]: v0.1.0 Alpha
```

# Test source

```ts
  1   | import {expect,test,type Page,type Locator} from '@playwright/test';
  2   | import {exportLife,go,importLife,keyActivate,makeLifeWithNpcs,tabTo} from './character-life-navigation.helpers.ts';
  3   | 
  4   | async function fromPrevious(page:Page,previous:Locator,target:Locator){
  5   |   await tabTo(page,previous);await expect(previous).toBeFocused();
  6   |   if(await previous.getAttribute('aria-expanded')==='false')await page.keyboard.press('Enter');
  7   |   await page.keyboard.press('Tab');await expect(target).toBeFocused();
  8   | }
  9   | async function chooseFirstOption(page:Page){
  10  |   await page.keyboard.press('Enter');
  11  |   await page.keyboard.press('Home');await page.keyboard.press('ArrowDown');await page.keyboard.press('Enter');
  12  | }
  13  | for(const width of [1280,1600]){
  14  |   test('furnishes and trains with real Tab paths at '+width,async({page},testInfo)=>{
  15  |     await page.setViewportSize({width,height:900});
  16  |     const s=makeLifeWithNpcs(42);s.player.purse.moneyMilli=30000;
  17  |     Object.assign(s.city.world.settlements[s.city.world.activeSettlementId!].inventory,{gold:1000000,wood:1000000,iron:1000000});
  18  |     s.city.tiles.find(t=>t.id==='estate-1')!.building!.level=2;
  19  |     s.city.society!.mansion.rooms.push({id:'room-3',typeId:'training-yard',level:1,furniture:[]});
  20  |     s.city.society!.mansion.nextRoomSeq=4;
  21  |     await page.goto('/');await importLife(page,s);await go(page,'city');await page.getByTestId('trial-tile-estate-1').click();
  22  |     const rooms=page.getByRole('region',{name:'Mansion rooms',exact:true});
  23  |     const suite=rooms.getByRole('article').filter({has:page.getByRole('heading',{name:'Master Suite · Level 1',exact:true})});
  24  |     const furnish=suite.getByRole('button',{name:'Furnish Master Suite',exact:true});
  25  |     await expect(furnish).toHaveCount(1);
  26  |     await fromPrevious(page,suite.getByRole('button',{name:'Upgrade Master Suite',exact:true}),furnish);
  27  |     await page.keyboard.press('Enter');
  28  |     const panel=suite.getByRole('region',{name:'Furnish Master Suite',exact:true});
  29  |     await expect(panel.getByRole('list',{name:'Furniture catalog',exact:true}).getByRole('listitem')).toHaveCount(16);
  30  |     const shelf=panel.getByRole('button',{name:'Buy Bookshelf',exact:true});
  31  |     await tabTo(page,shelf);await page.keyboard.press('Enter');
  32  |     expect((await exportLife(page)).city.society!.mansion.rooms[0].furniture).toEqual(['bookshelf']);
  33  |     await go(page,'city');await page.getByTestId('trial-tile-estate-1').click();
  34  |     const placed=panel.getByRole('group',{name:'Placed Bookshelf',exact:true});
  35  |     const destination=placed.getByRole('combobox',{name:'Move Bookshelf to',exact:true});
  36  |     await fromPrevious(page,furnish,destination);
  37  |     await chooseFirstOption(page);
  38  |     await page.keyboard.press('Tab');await expect(placed.getByRole('button',{name:'Move Bookshelf',exact:true})).toBeFocused();
  39  |     await page.keyboard.press('Enter');
  40  |     const moved=await exportLife(page);expect(moved.city.society!.mansion.rooms[1].furniture).toEqual(['bookshelf']);
  41  |     await go(page,'city');await page.getByTestId('trial-tile-estate-1').click();
  42  |     const throne=rooms.getByRole('article').filter({has:page.getByRole('heading',{name:'Throne Room · Level 1',exact:true})});
  43  |     await keyActivate(page,throne.getByRole('button',{name:'Furnish Throne Room',exact:true}));
  44  |     const sold=throne.getByRole('button',{name:'Sell Bookshelf',exact:true});
  45  |     await tabTo(page,sold);await page.keyboard.press('Enter');
  46  |     expect((await exportLife(page)).player.purse.moneyMilli).toBe(29000);
  47  |     await go(page,'city');await page.getByTestId('trial-tile-estate-1').click();
  48  |     const yard=rooms.getByRole('article').filter({has:page.getByRole('heading',{name:'Training Yard · Level 1',exact:true})});
  49  |     const skill=yard.getByRole('combobox',{name:'Training skill for Player',exact:true});
  50  |     const predecessor=yard.getByRole('button',{name:'Furnish Training Yard',exact:true});
  51  |     await fromPrevious(page,predecessor,skill);
  52  |     await chooseFirstOption(page);
  53  |     await page.keyboard.press('Tab');const set=yard.getByRole('button',{name:'Set training for Player',exact:true});await expect(set).toBeFocused();await page.keyboard.press('Enter');
  54  |     expect((await exportLife(page)).player.needs.trainingSkill).toBe('management');
  55  |     await go(page,'session');await page.getByRole('button',{name:'Save locally',exact:true}).click();
> 56  |     await page.reload();await page.getByRole('button',{name:'Continue',exact:true}).click();
      |                                                                                     ^ Error: locator.click: Test timeout of 60000ms exceeded.
  57  |     expect((await exportLife(page)).player.needs.trainingSkill).toBe('management');
  58  |     await go(page,'city');await page.getByTestId('trial-tile-estate-1').click();
  59  |     await keyActivate(page,rooms.getByRole('button',{name:'Furnish Master Suite',exact:true}));
  60  |     expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  61  |     await page.screenshot({path:testInfo.outputPath('mansion-furniture-'+width+'.png'),fullPage:true});
  62  |   });
  63  | }
  64  | 
  65  | for(const width of [1280,1600]){
  66  |   test('F5 clears training with real preceding-control keys at '+width,async({page})=>{
  67  |     await page.setViewportSize({width,height:900});const s=makeLifeWithNpcs(42);
  68  |     s.city.tiles.find(t=>t.id==='estate-1')!.building!.level=2;
  69  |     s.city.society!.mansion.rooms.push({id:'room-3',typeId:'training-yard',level:1,furniture:[]});s.city.society!.mansion.nextRoomSeq=4;
  70  |     s.player.needs.trainingSkill='management';
  71  |     await page.goto('/');await importLife(page,s);await go(page,'city');await page.getByTestId('trial-tile-estate-1').click();
  72  |     const yard=page.getByRole('article').filter({has:page.getByRole('heading',{name:'Training Yard · Level 1',exact:true})});
  73  |     const select=yard.getByRole('combobox',{name:'Training skill for Player',exact:true});
  74  |     await fromPrevious(page,yard.getByRole('button',{name:'Furnish Training Yard',exact:true}),select);
  75  |     await page.keyboard.press('Enter');await page.keyboard.press('Home');await page.keyboard.press('Enter');
  76  |     await page.keyboard.press('Tab');await expect(yard.getByRole('button',{name:'Set training for Player',exact:true})).toBeFocused();await page.keyboard.press('Enter');
  77  |     const actual=await exportLife(page);expect(actual).toEqual({...s,city:{...s.city,revision:s.city.revision+1},player:{...s.player,needs:{...s.player.needs,trainingSkill:null}}});
  78  |   });
  79  |   test('F5 renders three extra beds and two ordinary slots at '+width,async({page})=>{
  80  |     await page.setViewportSize({width,height:900});const s=makeLifeWithNpcs(42);
  81  |     s.city.society!.mansion.rooms.push({id:'room-3',typeId:'bedroom',level:1,furniture:['single-bed','single-bed','single-bed','bookshelf','armchair']});s.city.society!.mansion.nextRoomSeq=4;
  82  |     await page.goto('/');await importLife(page,s);await go(page,'city');await page.getByTestId('trial-tile-estate-1').click();
  83  |     const room=page.getByRole('article').filter({has:page.getByRole('heading',{name:'Bedrooms · Level 1',exact:true})});
  84  |     await expect(room.getByText('Beds used: 0 / 4',{exact:true})).toHaveCount(1);
  85  |     await expect(room.getByText('Furniture slots: 2 / 2',{exact:true})).toHaveCount(1);
  86  |     await fromPrevious(page,room.getByRole('button',{name:'Upgrade Bedrooms',exact:true}),room.getByRole('button',{name:'Furnish Bedrooms',exact:true}));await page.keyboard.press('Enter');
  87  |     const panel=room.getByRole('region',{name:'Furnish Bedrooms',exact:true});
  88  |     await expect(panel.getByText('Furniture slots: 2 / 2. Single Beds use no slot.',{exact:true})).toHaveCount(1);
  89  |     await expect(panel.getByRole('group',{name:'Placed Single Bed',exact:true})).toHaveCount(3);
  90  |     const buy=panel.getByRole('button',{name:'Buy Single Bed',exact:true});await expect(buy).toBeDisabled();await expect(buy).toHaveAccessibleDescription('That piece has reached its room limit.');
  91  |     expect(await exportLife(page)).toEqual(s);
  92  |   });
  93  |   test('F5 held Money Buy boundary and its accessible reason at '+width,async({page})=>{
  94  |     await page.setViewportSize({width,height:900});
  95  |     for(const money of [4999,5000]){
  96  |       const s=makeLifeWithNpcs(42);s.player.purse.moneyMilli=money;s.player.purse.robbery={id:'home-robbery-w1',week:1,excessMilli:3000};
  97  |       await page.goto('/');await importLife(page,s);await go(page,'city');await page.getByTestId('trial-tile-estate-1').click();
  98  |       const room=page.getByRole('article').filter({has:page.getByRole('heading',{name:'Master Suite · Level 1',exact:true})});
  99  |       await fromPrevious(page,room.getByRole('button',{name:'Upgrade Master Suite',exact:true}),room.getByRole('button',{name:'Furnish Master Suite',exact:true}));await page.keyboard.press('Enter');
  100 |       const panel=room.getByRole('region',{name:'Furnish Master Suite',exact:true}),buy=panel.getByRole('button',{name:'Buy Bookshelf',exact:true});
  101 |       if(money===4999){await expect(buy).toBeDisabled();await expect(buy).toHaveAccessibleDescription('Not enough Money. Held for robbery: 3 Money.');expect(await exportLife(page)).toEqual(s);}
  102 |       else{await expect(buy).toBeEnabled();await fromPrevious(page,room.getByRole('button',{name:'Furnish Master Suite',exact:true}),buy);await page.keyboard.press('Enter');
  103 |         expect(await exportLife(page)).toEqual({...s,city:{...s.city,revision:s.city.revision+1,society:{...s.city.society!,mansion:{...s.city.society!.mansion,rooms:s.city.society!.mansion.rooms.map(r=>r.id==='room-1'?{...r,furniture:['bookshelf']}:r)}}},player:{...s.player,purse:{...s.player.purse,moneyMilli:3000}}});}
  104 |     }
  105 |   });
  106 |   test('F10 following piece never inherits a moved piece destination at '+width,async({page})=>{
  107 |     await page.setViewportSize({width,height:900});const s=makeLifeWithNpcs(42);s.city.society!.mansion.rooms[0].furniture=['bookshelf','armchair'];
  108 |     await page.goto('/');await importLife(page,s);await go(page,'city');await page.getByTestId('trial-tile-estate-1').click();
  109 |     const room=page.getByRole('article').filter({has:page.getByRole('heading',{name:'Master Suite · Level 1',exact:true})}),furnish=room.getByRole('button',{name:'Furnish Master Suite',exact:true});
  110 |     await fromPrevious(page,room.getByRole('button',{name:'Upgrade Master Suite',exact:true}),furnish);await page.keyboard.press('Enter');
  111 |     const shelf=room.getByRole('group',{name:'Placed Bookshelf',exact:true}),select=shelf.getByRole('combobox');
  112 |     await fromPrevious(page,furnish,select);await chooseFirstOption(page);await page.keyboard.press('Tab');await expect(shelf.getByRole('button',{name:'Move Bookshelf',exact:true})).toBeFocused();await page.keyboard.press('Enter');
  113 |     const chair=room.getByRole('group',{name:'Placed Armchair',exact:true});await expect(chair.getByRole('combobox')).toHaveValue('');await expect(chair.getByRole('button',{name:'Move Armchair',exact:true})).toBeDisabled();
  114 |     const actual=await exportLife(page);expect(actual).toEqual({...s,city:{...s.city,revision:s.city.revision+1,society:{...s.city.society!,mansion:{...s.city.society!.mansion,rooms:s.city.society!.mansion.rooms.map(r=>r.id==='room-1'?{...r,furniture:['armchair']}:r.id==='room-2'?{...r,furniture:['bookshelf']}:r)}}}});
  115 |   });
  116 | }
  117 | 
```