// File authoring only; all test/build execution uses haven-run.cjs.
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
const root='C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b';
const out='C:/Users/ADMIN/.t3/local-drafts/p7desc-d1/delivery-d1a';
const base='2d9baa377966e9c58cd86803076b909b25f4686d';
const git=(...args)=>{const r=spawnSync('git',args,{cwd:root});if(r.status!==0)throw Error(r.stderr.toString());return r.stdout;};
const sha=b=>createHash('sha256').update(b).digest('hex');
const test='packages/core/src/condition/__tests__/npc-condition-data.test.ts';
const testHash=sha(fs.readFileSync(path.join(root,test)));
const put=(p,s)=>{fs.mkdirSync(path.dirname(path.join(root,p)),{recursive:true});fs.writeFileSync(path.join(root,p),s.replace(/\r\n/g,'\n').trimEnd(),'utf8');};
const contracts=fs.readFileSync('C:/Users/ADMIN/.t3/local-drafts/p7desc-d1/CONTRACTS.md','utf8');
const blocks=[...contracts.matchAll(/```ts\n([\s\S]*?)\n```/g)].map(m=>m[1]);
put('packages/core/src/condition/types.ts',blocks[0].replace(/^\/\/[^\n]+\n/,''));
const catalog=blocks[1].split('// packages/core/src/data/validate.ts')[0].replace(/^\/\/[^\n]+\n/,'')
 .replace('export const NPC_CONDITION: NpcConditionCatalog;','export const NPC_CONDITION: NpcConditionCatalog = deepFreeze(validateNpcCondition(json));');
put('packages/core/src/condition/catalog.ts',"import json from '../data/npc-condition.json' with { type: 'json' };\nimport { deepFreeze, validateNpcCondition } from '../data/validate.js';\n"+catalog);
const plan=git('show','17de581ac55cd9c8e19a8b057707e716b14fb394:docs/superpowers/plans/2026-12-22-p7desc-body-outfits.md').toString();
const dataBlock=plan.slice(plan.indexOf('1. **Data**')).match(/```\n([\s\S]*?)\n\s*```/)[1];
put('packages/core/src/data/npc-condition.json',JSON.stringify(JSON.parse(dataBlock),null,2));
const additions=fs.readFileSync(path.join(out,'validator-addition.txt'),'utf8').trimEnd();
const changes=[];
for(const [p,imports,body]of [
 ['packages/core/src/data/validate.ts',"import type { NpcConditionCatalog } from '../condition/catalog.js';",additions],
 ['packages/core/src/index.ts','',"export * from './condition/types.js';\nexport * from './condition/catalog.js';\nexport { validateNpcCondition } from './data/validate.js';"],
]){
 const f=path.join(root,p),bytes=fs.readFileSync(f),original=git('show',base+':'+p);
 const source=bytes.toString('utf8'),eol=source.includes('\r\n')?'\r\n':'\n',bom=source.startsWith('\uFEFF')?'\uFEFF':'';
 const bare=source.slice(bom.length);
 if(sha(Buffer.from(bare.replace(/\r\n/g,'\n')))!==sha(Buffer.from(original.toString('utf8').replace(/^\uFEFF/,'').replace(/\r\n/g,'\n'))))throw Error('Unexpected baseline '+p);
 fs.writeFileSync(f,bom+(imports?imports+eol:'')+bare.trimEnd()+eol+eol+body.replace(/\r\n/g,'\n').replace(/\n/g,eol),'utf8');
 changes.push({path:p,beforeSha256:sha(bytes),afterSha256:sha(fs.readFileSync(f)),bom:!!bom,eol:eol==='\r\n'?'CRLF':'LF'});
}
if(testHash!==sha(fs.readFileSync(path.join(root,test))))throw Error('RED assertion file changed');
fs.writeFileSync(path.join(out,'source-format.json'),JSON.stringify({base,redTestSha256:testHash,existingFiles:changes},null,2));
console.log(JSON.stringify({writtenProductFiles:5,redTestSha256:testHash,assertionsUnchanged:true,formats:changes}));
