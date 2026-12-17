import {test,expect,type Page} from '@playwright/test';
import {act,boot,encoded,fundedLife,notice,put,week} from './society-command.helpers.ts';
import {expectReport,exportLife,go,reportRegion} from './character-life-navigation.helpers.ts';
import {executeCharacterLifeCommand} from '../../packages/simulation/src/character-life-command.ts';
async function delayReads(page:Page){await page.evaluate(()=>{const original=File.prototype.text;(window as unknown as {releaseReads:(()=>void)[]}).releaseReads=[];File.prototype.text=async function(){const text=await original.call(this);await new Promise<void>(resolve=>(window as unknown as {releaseReads:(()=>void)[]}).releaseReads.push(resolve));return text;};});}
const pending=(page:Page,n:number)=>page.waitForFunction(n=>(window as unknown as {releaseReads:unknown[]}).releaseReads.length===n,n);
const release=(page:Page,n:number)=>page.evaluate(n=>(window as unknown as {releaseReads:(()=>void)[]}).releaseReads[n](),n);
test('exports a real file, restores a multiweek plan and resumes the same economics',async({page})=>{
 let s=await boot(page,fundedLife());
 for(const [tileId,typeId,workers] of [['forest-1','logging',2],['ore-1','mine',1],['plain-2','workshop',1],['spec-2','town-market',0]] as const){s=await act(page,s,'BUILD',{tileId,typeId});if(workers)s=await act(page,s,'SET_WORKERS',{tileId,workers});}
 s=await week(page,s);s=await act(page,s,'UPGRADE',{tileId:'spec-2'});s=await week(page,s);s=await act(page,s,'REPLACE',{tileId:'spec-2',typeId:'counting-house'});s=await act(page,s,'SET_ENABLED',{tileId:'forest-1',enabled:false});
 const text=await encoded(page),saved=JSON.parse(text);expect({format:saved.format,schemaVersion:saved.schemaVersion,cityRulesetId:saved.cityRulesetId,phase:saved.state.city.phase,week:saved.state.city.world.week}).toEqual({format:'haven.character-life-session.save',schemaVersion:1,cityRulesetId:'tile-society-18',phase:'planning',week:3});
 const resolved=executeCharacterLifeCommand(s,{type:'END_WEEK',expectedRevision:s.city.revision,expectedWeek:3});if(!resolved.success||!resolved.report)throw Error();await page.getByTestId('life-end-week').click();await expectReport(page,resolved.report);await go(page,'session');await expect(page.getByRole('button',{name:'Export checkpoint',exact:true})).toBeDisabled();await expect(page.getByLabel('Import checkpoint',{exact:true})).toBeDisabled();await go(page,'reports');await page.getByRole('button',{name:'Plan next week',exact:true}).click();await put(page,text);await expect(notice(page)).toContainText('Checkpoint imported');await expect(page.getByTestId('trial-tile-forest-1')).toContainText('Paused');await expect(page.getByTestId('trial-tile-spec-2')).toContainText('Counting House');
 await page.getByTestId('life-end-week').click();await expectReport(page,resolved.report);await page.reload();await expect(page.getByRole('button',{name:'New Game',exact:true})).toBeVisible();await put(page,text);const restored=await exportLife(page);expect({...restored,city:{...restored.city,revision:s.city.revision}}).toEqual(s);
});
test('invalid, incompatible, report and oversized files preserve the plan',async({page})=>{
 await boot(page);const valid=JSON.parse(await encoded(page));const bad=structuredClone(valid);bad.state.city.world.settlements.settlement_haven_01.inventory.gold=-1;const report=structuredClone(valid);report.state.city.phase='report';
 for(const text of ['{','{}',JSON.stringify({...valid,cityRulesetId:'future'}),JSON.stringify(bad),JSON.stringify(report),' '.repeat(1024*1024+1)]){await put(page,text);await expect(page.getByRole('alert')).toBeVisible();expect(await exportLife(page)).toEqual(valid.state);await expect(page.getByTestId('life-end-week')).toHaveAttribute('aria-disabled','false');}
});
test('a delayed import cannot overwrite gameplay that advanced while reading',async({page})=>{
 let s=await boot(page);const text=await encoded(page);await delayReads(page);await put(page,text);await pending(page,1);s=await act(page,s,'BUILD',{tileId:'forest-1',typeId:'logging'});await release(page,0);await expect(page.getByRole('alert')).toContainText('plan changed');expect(await exportLife(page)).toEqual(s);
});
test('the latest selected import wins even when an older read completes last',async({page})=>{
 await boot(page);const a=JSON.parse(await encoded(page)),b=structuredClone(a);a.state.city.world.settlements.settlement_haven_01.inventory.gold=41000;b.state.city.world.settlements.settlement_haven_01.inventory.gold=52000;
 await delayReads(page);await put(page,JSON.stringify(a));await pending(page,1);await put(page,JSON.stringify(b));await pending(page,2);await release(page,1);await expect(notice(page)).toContainText('Checkpoint imported');const restored=await exportLife(page);expect({...restored,city:{...restored.city,revision:b.state.city.revision}}).toEqual(b.state);const feedback=await notice(page).textContent();await release(page,0);await expect(notice(page)).toHaveText(feedback!);expect(await exportLife(page)).toEqual(restored);
});
test('a file read failure is recoverable and never changes the game',async({page})=>{
 const s=await boot(page);const text=await encoded(page);await page.evaluate(()=>{File.prototype.text=()=>Promise.reject(Error('raw/private/error'));});await put(page,text);await expect(page.getByRole('alert')).toContainText('Could not read');expect(await exportLife(page)).toEqual(s);await expect(page.getByText('raw/private/error',{exact:false})).toHaveCount(0);await page.reload();await put(page,text);expect(await exportLife(page)).toEqual(s);
});
test('the previous report is UI-only and survives cancel or invalid import until a valid load clears it',async({page})=>{
 let s=await boot(page);const initial=await encoded(page);s=await week(page,s);await go(page,'reports');const report=await reportRegion(page).textContent();await expect(reportRegion(page).getByRole('heading',{name:'Week 1 · Year 1 report',exact:true})).toBeVisible();await expect(page.getByRole('button',{name:'Plan next week',exact:true})).toHaveAttribute('aria-disabled','true');await go(page,'session');await page.getByLabel('Import checkpoint',{exact:true}).setInputFiles([]);await put(page,'{bad');await expect(page.getByRole('alert')).toBeVisible();await go(page,'reports');expect(await reportRegion(page).textContent()).toBe(report);const saved=JSON.parse(await encoded(page));expect(saved.state.city.phase).toBe('planning');expect(saved.state.city.world.week).toBe(2);expect(saved.state.city).not.toHaveProperty('report');expect(saved.state).toEqual(s);await put(page,initial);await go(page,'reports');await expect(reportRegion(page).getByText('No resolved week yet',{exact:true})).toBeVisible();await expect(reportRegion(page).getByRole('table')).toHaveCount(0);await go(page,'city');await expect(page.locator('aside')).toContainText('Week 1 · Year 1 · Planning');
 const restored=await exportLife(page);
 const resolved=executeCharacterLifeCommand(restored,{type:'END_WEEK',expectedRevision:restored.city.revision,expectedWeek:restored.city.world.week});
 if(!resolved.success||!resolved.report)throw Error('Restored checkpoint report oracle failed');
 await page.getByTestId('life-end-week').click();await expect(page.locator('aside')).toContainText('Week 2 · Year 1 · Report');
 await expectReport(page,resolved.report);
});
