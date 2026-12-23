'use strict';
const fs=require('node:fs'),cp=require('node:child_process'),assert=require('node:assert/strict');
const root='C:/Users/ADMIN/.t3/local-drafts/p7desc-d5/fix1',cfg=JSON.parse(fs.readFileSync('C:/Users/ADMIN/.t3/local-drafts/p7desc-d5-fix1-config.json','utf8')),expected='7e6b294bd633d5d71adf9edc7d974d0ebefd22d1';
const git=(...a)=>cp.execFileSync('git',a,{cwd:cfg.worktree,encoding:'utf8',windowsHide:true,maxBuffer:16*1024*1024});
const log=label=>fs.readFileSync(root+'/runner/'+label+'.txt','utf8').replace(/\x1b\[[0-?]*[ -/]*[@-~]/g,'');
const write=(name,value)=>fs.writeFileSync(root+'/'+name,JSON.stringify(value,null,2));
const mode=process.argv[2];
if(mode==='red'){
 const s=log('red-descriptions');assert(s.includes('Phase completed: red-descriptions'));assert(s.includes('Exit code: 1'));assert(/Tests\s+4 failed\s*\|\s*8 passed\s*\(12\)/.test(s));
 for(const id of ['D5_T03','D5_T05','D5_T07','D5_T12'])assert(s.includes(id));assert(!/Test timed out|TimeoutError/.test(s));
 const tree=git('write-tree').trim();assert.equal(tree,'bf9d291edecd45e64fa0fc172931c3162a44a7b4');
 fs.writeFileSync(root+'/RED.patch',git('diff','--binary',cfg.base,tree));write('RED-SUMMARY.json',{head:cfg.base,tree,total:12,failed:4,passed:8,exit:1,utc:new Date().toISOString()});
 console.log('RED exact: 4 expected failures, 8 passes, 12 total; tests Git tree '+tree+'. No browser RED repeat, no build.');
}else if(mode==='product'){
 const tree=git('write-tree').trim();assert.equal(tree,expected);git('diff','--check',cfg.base,tree);fs.writeFileSync(root+'/FINAL.patch',git('diff','--binary',cfg.base,tree));
 write('PRODUCT-TREE.json',{tree,expected,productDifferences:0,testDifferences:0,utc:new Date().toISOString()});console.log('Both supplied patches match expected Git tree '+tree+' exactly.');
}else if(mode==='green'){
 const s=log('green-descriptions');assert(s.includes('Phase completed: green-descriptions'));assert(s.includes('Exit code: 0'));assert(/Tests\s+12 passed\s*\(12\)/.test(s));
 write('GREEN-SUMMARY.json',{tree:git('write-tree').trim(),passed:12,total:12,exit:0,utc:new Date().toISOString()});console.log('GREEN: 12/12 descriptions, exit 0.');
}else if(mode==='precommit'){
 assert.equal(git('rev-parse','HEAD').trim(),cfg.base);assert.equal(git('write-tree').trim(),expected);assert.equal(git('diff','--name-only'),'');git('diff','--check',cfg.base,expected);
 const paths=git('diff','--name-only',cfg.base,expected).trim().split('\n');assert.equal(paths.length,7);assert(paths.every(p=>cfg.allowlist.includes(p)));
 const added=git('diff',cfg.base,expected).split('\n').filter(s=>s.startsWith('+')&&!s.startsWith('+++')).join('\n');assert(!/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|\bgh[pousr]_[A-Za-z0-9]{30,}|\bsk-[A-Za-z0-9]{30,}/.test(added));
 const msg=fs.readFileSync('C:/Users/ADMIN/.t3/local-drafts/p7desc-d5-fix1-commit.txt');assert.equal(msg.toString('utf8'),'fix(ui): body map preview, worn clothes and marked skin texts\n');assert(!msg.includes(13));assert(!(msg[0]===239&&msg[1]===187&&msg[2]===191));
 assert.equal(JSON.parse(fs.readFileSync(root+'/GREEN-SUMMARY.json','utf8')).passed,12);
 write('PRECOMMIT.json',{base:cfg.base,tree:expected,paths:paths.length,diffCheck:0,secretSignatures:0,fixtureRepairs:0,evidenceScriptRepairs:0,utc:new Date().toISOString()});console.log('Seven allowed paths; Git tree exact; diff check 0; secret signatures 0; message UTF-8 LF no BOM.');
}else if(mode==='prepush'){
 const t=JSON.parse(fs.readFileSync(root+'/runner/tested-head.json','utf8')),s=log('gates');assert.equal(git('rev-parse','HEAD').trim(),t.head);assert.equal(t.tree,expected);assert.equal(git('status','--porcelain=v1'),'');
 assert.equal(git('rev-parse','HEAD^').trim(),cfg.base);assert.equal(git('rev-list','--count','89fe94f86ff8a074f2e4f21164c1aca559af3141..HEAD').trim(),'2');
 assert(s.startsWith('HEAD: '+t.head+'\n'));assert(s.includes('Phase completed: gates'));assert.deepEqual([...s.matchAll(/^Exit code: (.*)$/gm)].map(m=>m[1]),Array(7).fill('0'));assert(/Tests\s+5388 passed\s*\(5388\)/.test(s));
 write('UNIT-SUMMARY.json',{head:t.head,tree:t.tree,passed:5388,total:5388,files:230,exit:0,gates:7,utc:new Date().toISOString()});console.log('Committed head '+t.head+': seven gates exit 0; unit 5388/5388; second commit; ready to push.');
}else throw Error('Unknown mode');
