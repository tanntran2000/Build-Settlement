import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
const out=path.dirname(fileURLToPath(import.meta.url));
const base='73ec00aa3d04655fdc469fd3f9075d0fc82344fc';
function git(args){const r=spawnSync('git',args,{shell:false,encoding:'utf8',maxBuffer:16*1024*1024});if(r.status!==0)throw Error(r.stderr);return r.stdout;}
function project(value){
 if(typeof value==='string'&&value.startsWith('{')&&value.includes('tile-society-23')){
  try{return JSON.stringify(project(JSON.parse(value)));}catch{return value;}
 }
 if(!value||typeof value!=='object')return value;
 if(Array.isArray(value))return value.map(project);
 return Object.fromEntries(Object.entries(value).filter(([key])=>key!=='garrison'&&key!=='postLead').map(([key,v])=>[key,(key==='rulesetId'||key==='cityRulesetId')&&v==='tile-society-23'?'tile-society-22':project(v)]));
}
const directory='packages/persistence/src/__tests__/fixtures/society-v23';
const names=fs.readdirSync(directory).sort();assert.equal(names.length,10);
for(const name of names){
 const old=git(['show',`${base}:${directory.replace('v23','v22')}/${name}`]).trim();
 const now=JSON.parse(fs.readFileSync(path.join(directory,name),'utf8'));
 assert.equal(JSON.stringify(project(now)),old,name);
}
git(['diff','--exit-code',base+'...HEAD','--','packages/persistence/src/__tests__/fixtures/society-v22']);
const golden='packages/simulation/src/__tests__/fixtures/catalog-golden.json';
assert.deepEqual(project(JSON.parse(fs.readFileSync(golden,'utf8'))),JSON.parse(git(['show',base+':'+golden])));
const result={base,head:git(['rev-parse','HEAD']).trim(),fixtureCount:names.length,frozenV22Unchanged:true,goldenOnlyMetadata:true,projection:'Only postLead/garrison removed, ruleset 23 mapped to 22; embedded session strings included.'};
fs.writeFileSync(path.join(out,'schema-proof.txt'),JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify(result));
