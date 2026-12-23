'use strict';
const fs=require('node:fs'),cp=require('node:child_process'),assert=require('node:assert/strict');
const root='C:/Users/ADMIN/.t3/local-drafts/p7desc-d5',cfg=JSON.parse(fs.readFileSync('C:/Users/ADMIN/.t3/local-drafts/p7desc-d5-config.json','utf8'));
const git=(...a)=>cp.execFileSync('git',a,{cwd:cfg.worktree,encoding:'utf8',windowsHide:true,maxBuffer:16*1024*1024});
const clean=s=>s.replace(/\x1b\[[0-?]*[ -/]*[@-~]/g,'');
const log=label=>clean(fs.readFileSync(root+'/runner/'+label+'.txt','utf8'));
const write=(file,value)=>fs.writeFileSync(root+'/'+file,JSON.stringify(value,null,2));
const mode=process.argv[2];
if(mode==='red'){
  const s=log('red-unit');assert(s.includes('Phase completed: red-unit'));assert(s.includes('Exit code: 1'));
  assert(/Test Files\s+6 failed\s*\|\s*224 passed\s*\(230\)/.test(s));
  assert(/Tests\s+3 failed\s*\|\s*5363 passed\s*\(5366\)/.test(s));
  for(const name of ['npc-descriptions.test.ts','npc-body-map-view.test.ts','acquisition-view.test.ts','D5_C01','D5_V01','D5_L01'])assert(s.includes(name),name);
  assert(!/Test timed out|TimeoutError|timed out in/.test(s));
  assert.equal(git('write-tree').trim(),'1b6960da1dcdc5eaab8617a6c592704c3e5d1782');
  const env={...process.env,GIT_INDEX_FILE:root+'/red-tree.index'};
  const alt=(...a)=>cp.execFileSync('git',a,{cwd:cfg.worktree,encoding:'utf8',windowsHide:true,env,maxBuffer:16*1024*1024});
  alt('read-tree','1b6960da1dcdc5eaab8617a6c592704c3e5d1782');
  alt('add','--','packages/ui/src/__tests__/npc-descriptions.test.ts','tests/e2e/npc-body.spec.ts');
  const tree=alt('write-tree').trim();
  fs.writeFileSync(root+'/RED.patch',git('diff','--binary',cfg.base,tree));
  write('RED-SUMMARY.json',{base:cfg.base,head:git('rev-parse','HEAD').trim(),tree,suppliedTestsTree:'1b6960da1dcdc5eaab8617a6c592704c3e5d1782',filesFailed:6,filesPassed:224,testsFailed:3,testsPassed:5363,total:5366,exit:1,unitAdditions:2,browserAdditions:2,utc:new Date().toISOString()});
  console.log('RED verified: six expected failing files; 3 failed, 5363 passed, 5366 collected. Tests-only tree '+tree+'. No build.');
}else if(mode==='product-tree'){
  assert.equal(git('write-tree').trim(),'a3aa9b3ea596e2326c53c5200f983046981561cf');
  git('add','--','packages/ui/src/__tests__/npc-descriptions.test.ts','tests/e2e/npc-body.spec.ts');
  const tree=git('write-tree').trim();git('diff','--check',cfg.base,tree);
  fs.writeFileSync(root+'/FINAL.patch',git('diff','--binary',cfg.base,tree));
  write('PRODUCT-TREE.json',{base:cfg.base,tree,suppliedTree:'a3aa9b3ea596e2326c53c5200f983046981561cf',differences:['D5_T10: every part and level variant is filled, stable, and at most two sentences','D5_T11: every scent and outfit state is filled and rendering preserves its source','D5_E10 at 1280 and 1600: every new button focus ring, contrast and clipping'],productDifferences:0,utc:new Date().toISOString()});
  console.log('Supplied product/test Git tree matches a3aa9b3e exactly before the recorded test additions. Final Git tree '+tree);
}else if(mode==='green'){
  const s=log('green-unit');assert(s.includes('Phase completed: green-unit'));assert(s.includes('Exit code: 0'));
  assert(/Test Files\s+230 passed\s*\(230\)/.test(s));assert(/Tests\s+5387 passed\s*\(5387\)/.test(s));
  write('GREEN-SUMMARY.json',{passed:5387,total:5387,files:230,exit:0,tree:git('write-tree').trim(),utc:new Date().toISOString()});
  console.log('GREEN verified: 5387/5387 unit tests, 230 files, exit 0.');
}else if(mode==='precommit'){
  const product=JSON.parse(fs.readFileSync(root+'/PRODUCT-TREE.json','utf8'));
  assert.equal(git('rev-parse','HEAD').trim(),cfg.base);assert.equal(git('rev-parse','origin/main').trim(),cfg.base);assert.equal(git('write-tree').trim(),product.tree);
  assert.equal(git('diff','--name-only'),'');git('diff','--check',cfg.base,product.tree);
  const paths=git('diff','--name-only',cfg.base,product.tree).trim().split('\n');assert.equal(paths.length,33);assert(paths.every(p=>cfg.allowlist.includes(p)));
  const added=git('diff',cfg.base,product.tree).split('\n').filter(s=>s.startsWith('+')&&!s.startsWith('+++')).join('\n');
  assert(!/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|\bgh[pousr]_[A-Za-z0-9]{30,}|\bsk-[A-Za-z0-9]{30,}/.test(added));
  const m=fs.readFileSync('C:/Users/ADMIN/.t3/local-drafts/p7desc-d5-commit.txt');assert.equal(m.toString('utf8'),'feat(ui): body map, descriptions, badges and shop card\n');assert(!m.includes(13));assert(!(m[0]===239&&m[1]===187&&m[2]===191));
  assert.equal(JSON.parse(fs.readFileSync(root+'/GREEN-SUMMARY.json','utf8')).total,5387);
  write('PRECOMMIT.json',{base:cfg.base,tree:product.tree,paths:paths.length,diffCheck:0,secretSignatures:0,fixtureRepairs:0,evidenceScriptRepairs:0,utc:new Date().toISOString()});
  console.log('Precommit: 33 allowed paths, diff check 0, secret signatures 0, UTF-8 LF no-BOM message verified.');
}else if(mode==='prepush'){
  const t=JSON.parse(fs.readFileSync(root+'/runner/tested-head.json','utf8')),s=log('gates');
  assert.equal(git('rev-parse','HEAD').trim(),t.head);assert.equal(git('rev-parse','HEAD^{tree}').trim(),t.tree);assert.equal(git('status','--porcelain=v1'),'');
  assert(s.startsWith('HEAD: '+t.head+'\n'));assert(s.includes('Phase completed: gates'));assert.deepEqual([...s.matchAll(/^Exit code: (.*)$/gm)].map(m=>m[1]),Array(7).fill('0'));
  assert(/Tests\s+5387 passed\s*\(5387\)/.test(s));
  console.log('Gates 1–7 exit 0 at committed head '+t.head+'; ready for immediate regular push.');
}else throw Error('Unknown mode');
