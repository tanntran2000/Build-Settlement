// Read-only pinned Git inspection. No product imports or execution.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
const root=path.dirname(fileURLToPath(import.meta.url));
const repo='C:/Users/ADMIN/Desktop/Thông tin/Build-Settlement';
const base='2d9baa377966e9c58cd86803076b909b25f4686d';
const design='db1086da6a9446aff92db232d40a4dd134e49d1f';
function git(...args){const r=spawnSync('git',args,{cwd:repo,maxBuffer:40_000_000});if(r.status!==0&&r.status!==1)throw Error(r.stderr.toString());return r.stdout;}
function put(p,data){const b=Buffer.from(data);if(b.length>=5_000_000)throw Error(p);const t=path.join(root,p);fs.mkdirSync(path.dirname(t),{recursive:true});fs.writeFileSync(t,b);}
const [mode,p,start,end]=process.argv.slice(2);
if(mode==='read'){
 const lines=git('show',base+':'+p).toString('utf8').replace(/^\uFEFF/,'').split('\n');
 for(let i=Number(start||1)-1;i<Math.min(Number(end||lines.length),lines.length);i++)console.log(`${i+1}: ${lines[i]}`);
}
if(mode==='scan'){
 const patterns={version:'tile-society-18|V17_RULESET|upgradeV17|rulesetId|cityRulesetId',shape:'WorldNpc|emptyNtr|Object.keys.*npc|Object.keys.*ntr|lastTier|bodyFromCounters|NPC_TEST_KEYS|ntr:|body:',pins:'toMatchSnapshot|toMatchInlineSnapshot|sha256|createHash|digest\\(|hash|checkpoint|golden|appearance|skinTone|hair\\.color|build:',generator:'generateNpc|marketNpcName|npcLifeRandom'};
 for(const [label,pattern]of Object.entries(patterns)){const b=git('grep','-n','-I','-E',pattern,base,'--','packages','tests/e2e','scripts');const lines=b.toString().trimEnd().split('\n');const compact=lines.map(s=>s.length>1000?s.slice(0,s.indexOf(':',41)+1)+' [long JSON line omitted; use pinned blob; '+Buffer.byteLength(s)+' search bytes]':s).join('\n');put('evidence/search-'+label+'.txt',compact);console.log(label,b.length,lines.length,Buffer.byteLength(compact));}
 const paths=git('ls-tree','-r','--name-only',base,'--','packages','tests/e2e','scripts').toString().trim().split('\n');
 const relevant=paths.filter(p=>/(upgrade-v1[4-7]|session-records|character-life-save|world-session-save|npc-generator|npc-ntr|ntr\/(invariants|rules)|testing\/npcs|replay|catalog-golden|p7e-e2-main-baseline|fixtures\/society-v18|guard-bot|guardbot)/.test(p));
 const inventory=relevant.map(p=>{const raw=git('show',base+':'+p);return{path:p,blob:git('rev-parse',base+':'+p).toString().trim(),bytes:raw.length,lines:raw.toString().split('\n').length};});
 put('evidence/inventory.json',JSON.stringify(inventory,null,2));
 for(const p of ['AGENTS.md','docs/superpowers/plans/2026-12-22-p7desc-body-outfits.md','docs/superpowers/specs/2026-12-22-p7desc-body-outfits-design.md'])put('evidence/binding/'+path.basename(p),git('show',(p==='AGENTS.md'?base:design)+':'+p));
 console.log('inventory',inventory.length);
}
