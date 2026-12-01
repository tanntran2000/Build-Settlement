import {registerHooks,createRequire} from 'node:module';
import {readFileSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {pathToFileURL,fileURLToPath} from 'node:url';
const root='C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/';const url=pathToFileURL(root).href;
const ts=createRequire(url+'package.json')('typescript');const ref=process.argv[2];
await import(url+'scripts/p7b-road-balance.ts');
const changed=new Set(execFileSync('git',['diff','--name-only','781cff8'],{cwd:root,encoding:'utf8'}).trim().split('\n'));
registerHooks({resolve(specifier,context,next){if(specifier==='@haven/core/testing/npcs')return {url:url+'packages/core/src/__tests__/helpers/npcs.ts',shortCircuit:true};return next(specifier,context);},load(id,context,next){if(!id.startsWith(url)||!id.endsWith('.ts'))return next(id,context);const path=decodeURIComponent(id.slice(url.length));const source=ref==='baseline'&&changed.has(path)?execFileSync('git',['show','781cff8:'+path],{cwd:root,encoding:'utf8'}):readFileSync(fileURLToPath(id),'utf8');return {format:'module',shortCircuit:true,source:ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText};}});
const core=await import(url+'packages/core/src/index.ts');const {town,populate,stock,succeeded}=await import(url+'packages/simulation/src/__tests__/acquisition-fixture.ts');
const persistence=await import(url+'packages/persistence/src/index.ts');const {mansionTrainingView}=await import(url+'packages/ui/src/mansion-view.ts');
const hash=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');const rows=[];
for(const seed of [42,2026])for(const difficulty of ['normal','easy']){
 let s=town(seed);populate(s,[...Array(10).fill('estate-1'),...Array(10).fill('estate-2')]);s.city.society.difficulty=difficulty;Object.assign(stock(s),{gold:1000000,wood:1000000,iron:1000000});
 const mansion=s.city.society.mansion;for(const typeId of ['training-yard','dungeon'])mansion.rooms.push({id:'room-'+mansion.nextRoomSeq++,typeId,level:3,furniture:[]});
 s.npcs[0].household.role='accountant';s.npcs[1].household.role='maid';s.npcs[2].household.role='fucktoy';s.npcs[3].household.training='medical';s.npcs[10].household.training='technical';s.player.needs.trainingSkill='negotiation';
 const saved=persistence.serializeCharacterLifeSave(s);if(!saved.success)throw Error(JSON.stringify(saved));const loaded=persistence.deserializeCharacterLifeSave(saved.text);if(!loaded.success)throw Error(JSON.stringify(loaded));s=loaded.state;
 for(const locked of [false,true])rows.push({seed,difficulty,kind:'picker',locked,sha256:hash(mansionTrainingView(s.city,s.npcs,s.player,locked))});
 for(let i=0;i<3;i++){const r=succeeded(s,'END_WEEK',{expectedWeek:s.city.world.week});rows.push({seed,difficulty,kind:'week',week:s.city.world.week,stateSha256:hash(r.next),reportSha256:hash(r.report)});s=succeeded(r.next,'NEXT_WEEK').next;}
}
for(const difficulty of ['normal','easy']){
 const saved=readFileSync(new URL('../perf/fixtures/'+difficulty+'-full-mansion-v15.json',import.meta.url),'utf8');
 const loaded=persistence.deserializeCharacterLifeSave(saved);if(!loaded.success)throw Error(JSON.stringify(loaded));
 const state=loaded.state;
 const amounts=state.npcs.map(n=>core.furnitureForNpc(core.compileFurniture(state.city.society.mansion.rooms),n));
 const encoded=JSON.stringify(amounts,(_,v)=>typeof v==='bigint'?v.toString()+'n':v);
 rows.push({kind:'direct-furniture',difficulty,sha256:hash(encoded)});
 const r=succeeded(state,'END_WEEK',{expectedWeek:state.city.world.week});
 rows.push({kind:'full-furnished-week',difficulty,stateSha256:hash(r.next),reportSha256:hash(r.report)});
}
writeFileSync(new URL('proof-'+ref+'.json',import.meta.url),JSON.stringify(rows,null,2)+'\n');console.log(ref,rows.length,hash(rows));
