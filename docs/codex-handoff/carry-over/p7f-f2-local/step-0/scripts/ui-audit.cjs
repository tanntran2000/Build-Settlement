const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require(path.join(process.cwd(),'node_modules/@playwright/test'));
const engine=require('./f2-engine.cjs'),{workingTown}=require('./towns.cjs');
async function measure(page,selector){return page.locator(selector).evaluate(root=>{
  const rgb=s=>s.match(/[\d.]+/g).map(Number),over=(fg,bg)=>fg.slice(0,3).map((v,i)=>v*(fg[3]??1)+bg[i]*(1-(fg[3]??1)));
  const colors=el=>{const ancestors=[];for(let p=el.parentElement;p;p=p.parentElement)ancestors.unshift(p);let adjacent=[255,255,255];for(const p of ancestors)adjacent=over(rgb(getComputedStyle(p).backgroundColor),adjacent);const css=getComputedStyle(el),opacity=Number(css.opacity),bg=over(rgb(css.backgroundColor),adjacent);const composite=color=>over([...over(rgb(color),bg),opacity],adjacent);return{fg:composite(css.color),bg:over([...bg,opacity],adjacent),adjacent,border:composite(css.borderTopColor)};};
  const texts=[],controls=[],walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),viewport=innerWidth;
  for(let n=walker.nextNode();n;n=walker.nextNode()){const el=n.parentElement;if(!n.textContent.trim()||!el.getClientRects().length||el.closest('option,script,style'))continue;const range=document.createRange();range.selectNodeContents(n);for(const r of range.getClientRects())if(r.width&&r.height)texts.push({text:n.textContent.trim().slice(0,60),left:r.left,right:r.right,inactive:!!el.closest(':disabled,[aria-disabled="true"]'),...colors(el)});}
  for(const el of root.querySelectorAll('button,input,select')){if(!el.getClientRects().length)continue;const r=el.getBoundingClientRect();controls.push({text:el.textContent.trim().slice(0,40),width:r.width,height:r.height,...colors(el)});}
  return{viewport,documentWidth:document.documentElement.scrollWidth,texts,controls};
});}
const lum=a=>a.reduce((n,c,i)=>{const s=c/255;return n+(s<=.04045?s/12.92:((s+.055)/1.055)**2.4)*[.2126,.7152,.0722][i];},0);
const contrast=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
(async()=>{
 const browser=await chromium.launch({headless:true}),page=await browser.newPage(),rows=['viewport,panel,minActiveTextContrast,minInactiveTextContrast,minControlBoundary,textRects,controls,documentWidth'];
 try{
  const s=workingTown(100,true);for(const id of ['service-1','service-2','service-3'])s.city.society.garrison[id]={soldiers:0,recruits:[2,2,2,2]};
  const save=engine.persistence.serializeCharacterLifeSave(s);assert(save.success);
  await page.goto('http://localhost:4173/');await page.getByLabel('Import checkpoint',{exact:true}).setInputFiles({name:'life.json',mimeType:'application/json',buffer:Buffer.from(save.text)});await page.getByTestId('life-shell').waitFor();
  const samples=[];
  for(const width of [1280,375]){
    await page.setViewportSize({width,height:900});await page.locator('#life-nav-city').click();await page.getByTestId('trial-tile-service-1').click();
    for(const label of ['Building team','Barracks training']){const summary=page.locator('summary').filter({hasText:new RegExp('^'+label+'$')});if(!await summary.evaluate(n=>n.parentElement.open))await summary.click();await page.getByRole('region',{name:label,exact:true}).waitFor();const m=await measure(page,`section[aria-label="${label}"]`);samples.push({label,m});}
  }
  for(const {label,m} of samples){let active=Infinity,inactive=Infinity,boundary=Infinity;for(const t of m.texts){const c=contrast(t.fg,t.bg);if(t.inactive)inactive=Math.min(inactive,c);else active=Math.min(active,c);assert(c>=(t.inactive?3:4.5),`${label} text ${t.text} contrast ${c}`);assert(t.left>=-1&&t.right<=m.viewport+1,`${label}: clipped text`);}for(const c of m.controls){const b=Math.max(contrast(c.border,c.adjacent),contrast(c.bg,c.adjacent));boundary=Math.min(boundary,b);assert(b>=3,`${label}: control boundary ${b}`);assert(c.width>=24&&c.height>=24);}assert(m.documentWidth<=m.viewport);rows.push([m.viewport,label,active,inactive,boundary,m.texts.length,m.controls.length,m.documentWidth].join(','));}
  fs.writeFileSync(path.join(__dirname,'contrast.txt'),rows.join('\n')+'\nExit: 0\n');console.log(rows.join('\n'));
 }finally{await browser.close();}
})().catch(e=>{console.error(e.message);process.exitCode=1;});
