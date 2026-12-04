import assert from 'node:assert/strict';
import { readFileSync, existsSync, writeFileSync } from 'node:fs';
import { createRequire, registerHooks } from 'node:module';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const root='C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01';
const ts=createRequire(resolve(root,'package.json'))('typescript');
registerHooks({
 resolve(specifier,context,next){
  if(specifier.startsWith('.')&&specifier.endsWith('.js')&&context.parentURL?.endsWith('.ts')){
   const candidate=new URL(specifier.slice(0,-3)+'.ts',context.parentURL);
   if(existsSync(candidate))return next(candidate.href,context);
  }
  return next(specifier,context);
 },
 load(url,context,next){
  if(url.startsWith('file:')&&url.endsWith('.ts'))return {format:'module',source:ts.transpileModule(readFileSync(new URL(url),'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext},fileName:url}).outputText,shortCircuit:true};
  return next(url,context);
 }
});
const load=p=>import(pathToFileURL(resolve(root,p)).href);
const core=await load('packages/core/src/index.ts');
const {withNpcs,NPC_TEST_KEYS}=await load('packages/core/src/__tests__/helpers/npcs.ts');
const {executeCharacterLifeCommand}=await load('packages/simulation/src/character-life-command.ts');
const made=core.createCharacterLifeSession(0,{...structuredClone(core.DEFAULT_PLAYER_DRAFT),currentName:'Ana'});
assert(made.success);
const state=withNpcs(made.value,NPC_TEST_KEYS);
assert.equal(state.npcs.length,3);
const original=globalThis.structuredClone;
let count=0,result;
try{
 globalThis.structuredClone=(...args)=>{count++;return original(...args);};
 result=executeCharacterLifeCommand(state,{type:'END_WEEK',expectedRevision:state.city.revision,expectedWeek:state.city.world.week});
}finally{globalThis.structuredClone=original;}
assert.equal(result.success,true,JSON.stringify(result));
const record={utc:new Date().toISOString(),role:'Functional clone-count observation only; no perf timing',npcCount:state.npcs.length,postTask1CloneCount:count,expectedTask2CloneCount:count-state.npcs.length};
writeFileSync(process.argv[2],JSON.stringify(record,null,2)+'\n','utf8');
console.log(JSON.stringify(record));
