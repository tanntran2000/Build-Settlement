'use strict';
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict');
const root='C:/Users/ADMIN/.t3/local-drafts/p7desc-d4/r2',cfg=JSON.parse(fs.readFileSync('C:/Users/ADMIN/.t3/local-drafts/p7desc-d4-r2-config.json','utf8')),mode=process.argv[2];
const git=(...a)=>cp.execFileSync('git',a,{encoding:'utf8',windowsHide:true});
assert.equal(git('branch','--show-current').trim(),cfg.branch);assert.equal(git('rev-parse','origin/main').trim(),cfg.base);
if(mode==='tests'||mode==='product'){
 const index='C:/Users/ADMIN/.t3/local-drafts/p7desc-d4-r2-'+mode+'.index';assert(!fs.existsSync(index));fs.copyFileSync(git('rev-parse','--git-path','index').trim(),index);
 const env={...process.env,GIT_INDEX_FILE:index};cp.execFileSync('git',['add','-A','--',...cfg.allowlist.filter(p=>fs.existsSync(p))],{env,windowsHide:true});
 const tree=cp.execFileSync('git',['write-tree'],{env,encoding:'utf8',windowsHide:true}).trim();
 let suppliedTree=tree;
 if(mode==='tests')assert.equal(tree,'b6c066b57cb6ae7cfc6a73c76f3d7679cc1e270b');
 else {
  const file='packages/simulation/src/__tests__/npc-care-command.test.ts',blob=git('rev-parse','b6c066b57cb6ae7cfc6a73c76f3d7679cc1e270b:'+file).trim();
  cp.execFileSync('git',['update-index','--cacheinfo','100644,'+blob+','+file],{env,windowsHide:true});
  suppliedTree=cp.execFileSync('git',['write-tree'],{env,encoding:'utf8',windowsHide:true}).trim();assert.equal(suppliedTree,'52c03765c37b0dbc04021e54dbbbe5e39135a663');
  assert.equal(git('diff','--name-only',suppliedTree,tree).trim(),file);
  fs.writeFileSync(root+'/FIXTURE-REPAIR.patch',cp.execFileSync('git',['diff',suppliedTree,tree],{windowsHide:true}));
 }
 const actual=git('status','--porcelain=v1','-z','--untracked-files=all').split('\0').filter(Boolean).map(p=>p.slice(3));assert(actual.every(p=>cfg.allowlist.includes(p)),'All changes allowed');
 fs.writeFileSync(root+'/'+(mode==='tests'?'RED.patch':'FINAL.patch'),cp.execFileSync('git',['diff','--binary',cfg.base,tree],{windowsHide:true}));
 fs.writeFileSync(root+'/'+mode.toUpperCase()+'-TREE.json',JSON.stringify({head:git('rev-parse','HEAD').trim(),tree,suppliedTree,base:cfg.base,gitContentOnly:true,paths:actual,fixtureRepair:mode==='product'?1:0,utc:new Date().toISOString()},null,2));
 console.log(mode+' candidate Git tree '+tree+'; all '+actual.length+' changed paths allowed.');
}else if(mode==='red'){
 const r=JSON.parse(fs.readFileSync(root+'/ADDITIONAL-RED-results.json','utf8')),failed=r.testResults.flatMap(t=>t.assertionResults.filter(a=>a.status==='failed'));
 assert.equal(failed.length,3);assert.equal(r.numPassedTests,0);assert(failed.every(a=>/^D4_S0[67]/.test(a.fullName)&&a.failureMessages.every(m=>m.startsWith('Error: SURGERY: UNSUPPORTED_ACTION:'))));
 fs.writeFileSync(root+'/ADDITIONAL-RED-SUMMARY.json',JSON.stringify({failed:3,passed:0,failures:failed.map(a=>a.fullName),reason:'SURGERY: UNSUPPORTED_ACTION'},null,2));console.log('Short RED: D4_S06 twice and D4_S07 all fail on unknown SURGERY, as required.');
}else if(mode==='green'){
 const r=JSON.parse(fs.readFileSync(root+'/GREEN-results.json','utf8'));assert.equal(r.numTotalTests,5356);assert.equal(r.numPassedTests,5356);assert.equal(r.numFailedTests,0);assert.equal(r.testResults.length,228);
 fs.writeFileSync(root+'/GREEN-SUMMARY.json',JSON.stringify({passed:5356,failed:0,total:5356,files:228,head:git('rev-parse','HEAD').trim()},null,2));console.log('GREEN 5356/5356 in 228 files.');
}else throw Error('Unknown check '+mode);
