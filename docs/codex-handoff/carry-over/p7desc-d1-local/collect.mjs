// Artifact preparation only: pinned Git reads and JSON byte arithmetic.
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const dir=path.dirname(fileURLToPath(import.meta.url));
const repo='C:/Users/ADMIN/Desktop/Thông tin/Build-Settlement';
const base='2d9baa377966e9c58cd86803076b909b25f4686d',design='db1086da6a9446aff92db232d40a4dd134e49d1f';
function git(...args){const r=spawnSync('git',args,{cwd:repo,maxBuffer:40_000_000});if(r.status!==0)throw Error(r.stderr.toString());return r.stdout;}
function put(p,s){const b=Buffer.from(s);if(b.length>=5_000_000)throw Error(p);const t=path.join(dir,p);fs.mkdirSync(path.dirname(t),{recursive:true});fs.writeFileSync(t,b);}
const sha=b=>createHash('sha256').update(b).digest('hex');
const read=p=>git('show',base+':'+p).toString();
const files=git('ls-tree','-r','--name-only',base,'--','packages','tests/e2e','scripts').toString().trim().split('\n');
const fixtures=files.filter(p=>p.includes('/fixtures/society-v18/')).map(p=>{const b=git('show',base+':'+p),j=JSON.parse(b);return{path:p,line:1,blob:git('rev-parse',base+':'+p).toString().trim(),sha256:sha(b),bytes:b.length,ruleset:j.cityRulesetId??j.rulesetId,npcs:j.state.npcs?.length??null,bom:b.subarray(0,3).equals(Buffer.from([239,187,191])),crlf:b.includes(Buffer.from('\r\n')),finalLF:b.at(-1)===10};});
put('evidence/society-v18-manifest.json',JSON.stringify(fixtures,null,2));
for(const p of ['docs/verification/p7e-e1-pr141/builder/e1-astra-r1-save-size.txt','docs/verification/p7e-e1-pr141/README.md'])put('evidence/e1/'+path.basename(p),git('show',design+':'+p));
const parts=['hand','mouth','breast','vagina','ass'];
// Literal JSON arithmetic, not imports or calls to any product function.
const fresh={parts:Object.fromEntries(parts.map(p=>[p,{wear:0,worn:0,permanent:false,load:0,careWeek:null}])),marks:[],perfume:null,surgeryWeek:null,basics:{rags:true,bra:true,panties:true}};
const full=structuredClone(fresh);for(const p of parts)full.parts[p]={wear:100,worn:3,permanent:true,load:Number.MAX_SAFE_INTEGER,careWeek:40};
full.marks=Array.from({length:5},()=>({region:'armpit',kind:'scratch',untilWeek:44}));full.perfume={kind:'fresh',untilWeek:43};full.surgeryWeek=40;
const delta=c=>Buffer.byteLength(',"strayed":false')+Buffer.byteLength(',"condition":'+JSON.stringify(c));
const arithmetic={method:'Existing E1 log plus UTF-8 compact JSON field sizes only; no product execution.',baseBytes:531483,freshConditionBytes:Buffer.byteLength(JSON.stringify(fresh)),freshDeltaPerNpc:delta(fresh),fresh100Estimate:531483+100*delta(fresh),fullCondition:full,fullConditionBytes:Buffer.byteLength(JSON.stringify(full)),fullDeltaPerNpc:delta(full),full100Estimate:531483+100*delta(full),planCap:1048576,decisionThreshold:1000000};
put('evidence/size-calculation.json',JSON.stringify(arithmetic,null,2));
const frozenPaths=['packages/simulation/src/__tests__/fixtures/catalog-golden.json','packages/simulation/src/__tests__/fixtures/p7e-e2-main-baseline.json','packages/core/src/bonds/__tests__/fixtures/generator-v16.json','packages/core/src/ntr/__tests__/fixtures/generator-v17.json'];
const frozen=frozenPaths.map(p=>{const b=git('show',base+':'+p),j=JSON.parse(b),row={path:p,line:1,blob:git('rev-parse',base+':'+p).toString().trim(),sha256:sha(b),bytes:b.length};if(Array.isArray(j)){row.rows=j.length;if(p.includes('catalog-golden'))row.sessions=j.map(r=>{const e=JSON.parse(r.session);return{seed:r.seed,npcs:e.state.npcs.length,envelopeRuleset:e.cityRulesetId,stateRuleset:e.state.city.society.rulesetId};});}else{row.sourceCommit=j.sourceCommit;row.scenarios=j.scenarios.map(s=>({id:s.id,steps:s.steps.length,initialNpcs:JSON.parse(s.initial).npcs.length}));row.totalSteps=j.scenarios.reduce((n,s)=>n+s.steps.length,0);}return row;});
put('evidence/frozen-pins.json',JSON.stringify(frozen,null,2));
const relevant=files.filter(p=>/\.(ts|svelte|json)$/.test(p)&&!p.includes('/fixtures/')&&(/(npc|upgrade-v1[4-7]|session|catalog-data|society|craft-week|household-week|smithy-data|crisis-fixtures|law-fixture)/.test(p)||p.includes('guard-bot')));
const patterns=/tile-society-18|V17_RULESET|upgradeV17|society-v18|NPC_KEYS|Object.keys\((?:npc|made.npc|next.npcs|first|result.npcs)|lastTier: 'pure'|deleteProperty\(.+, '(?:ntr|body)'|delete npc\.(?:ntr|body)|\['intent', 'arc', 'secret', 'ntr', 'body'\]|const \{.*ntr.*body|generateNpc|generator-v1[67]|appearance|recoverV18NtrPlans/;
const proofs=[];for(const p of relevant){const lines=read(p).split('\n');const hits=[];lines.forEach((s,i)=>{if(patterns.test(s)&&s.length<1800)hits.push({line:i+1,text:s});});if(hits.length)proofs.push({path:p,blob:git('rev-parse',base+':'+p).toString().trim(),hits});}
put('evidence/source-pins.json',JSON.stringify(proofs,null,2));
put('evidence/source-pins.md','# Pinned current source\n\nBase: `'+base+'`. Exact source lines; no product code executed. Large historical JSON has a separate manifest.\n\n'+proofs.map(f=>'## '+f.path+'\n\nBlob `'+f.blob+'`.\n\n```text\n'+f.hits.map(h=>h.line+': '+h.text).join('\n')+'\n```').join('\n\n'));
const env={base,design,mainCheckout:repo,resolvedGitTopLevel:git('rev-parse','--show-toplevel').toString().trim(),checkoutHead:git('rev-parse','HEAD').toString().trim(),checkoutBranch:git('branch','--show-current').toString().trim(),checkoutStatus:git('status','--porcelain').toString(),worktrees:git('worktree','list','--porcelain').toString(),e4b:{path:'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b'}};
const s=spawnSync('git',['-C',env.e4b.path,'status','--porcelain'],{encoding:'utf8'});env.e4b.statusPorcelain=s.stdout;env.e4b.statusExit=s.status;env.e4b.head=spawnSync('git',['-C',env.e4b.path,'rev-parse','HEAD'],{encoding:'utf8'}).stdout.trim();env.e4b.ancestorExit=spawnSync('git',['merge-base','--is-ancestor',env.e4b.head,base],{cwd:repo}).status;
put('evidence/environment.json',JSON.stringify(env,null,2));
console.log(JSON.stringify({fixtures,arithmetic,environment:env},null,2));
