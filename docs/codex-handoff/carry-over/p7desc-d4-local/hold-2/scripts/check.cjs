'use strict';
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict'),{createHash}=require('node:crypto');
const root='C:/Users/ADMIN/.t3/local-drafts/p7desc-d4/r1',cfg=JSON.parse(fs.readFileSync('C:/Users/ADMIN/.t3/local-drafts/p7desc-d4-r1-config.json','utf8')),mode=process.argv[2];
const git=(...a)=>cp.execFileSync('git',a,{encoding:'utf8',windowsHide:true});
assert.equal(git('branch','--show-current').trim(),cfg.branch);
assert.equal(git('rev-parse','origin/main').trim(),cfg.base);
const hash=createHash('sha256').update(fs.readFileSync('packages/simulation/src/__tests__/npc-care-command.test.ts')).digest('hex');
assert.equal(hash,'7fea3232c85cb740d1bb46c7f496cc9a14188a7ecc7935ef0060902a2fd7b89d');
if(mode==='tests'||mode==='product'){
 const index=root+'-'+mode+'.index';assert(!fs.existsSync(index));fs.copyFileSync(git('rev-parse','--git-path','index').trim(),index);
 const env={...process.env,GIT_INDEX_FILE:index};cp.execFileSync('git',['add','-A','--',...cfg.allowlist.filter(p=>fs.existsSync(p))],{env,windowsHide:true});
 const tree=cp.execFileSync('git',['write-tree'],{env,encoding:'utf8',windowsHide:true}).trim();
 assert.equal(tree,mode==='tests'?'b6c066b57cb6ae7cfc6a73c76f3d7679cc1e270b':'52c03765c37b0dbc04021e54dbbbe5e39135a663');
 fs.writeFileSync(root+'/'+(mode==='tests'?'RED.patch':'FINAL.patch'),cp.execFileSync('git',['diff','--binary',cfg.base,tree],{windowsHide:true}));
 fs.writeFileSync(root+'/'+mode.toUpperCase()+'-TREE.json',JSON.stringify({head:git('rev-parse','HEAD').trim(),tree,base:cfg.base,careTestSha256:hash},null,2));
 console.log(mode+' tree '+tree+'; accepted care test SHA256 verified.');
}else if(mode==='red'){
 const r=JSON.parse(fs.readFileSync(root+'/ADDITIONAL-RED-results.json','utf8'));
 const failures=r.testResults.flatMap(t=>t.assertionResults.filter(a=>a.status==='failed'));
 assert.equal(failures.length,3);assert.equal(r.numPassedTests,0);
 assert(failures.every(a=>/^D4_S0[67]/.test(a.fullName)&&a.failureMessages.every(m=>m.startsWith('Error: SURGERY: UNSUPPORTED_ACTION:'))));
 fs.writeFileSync(root+'/ADDITIONAL-RED-SUMMARY.json',JSON.stringify({failed:3,passed:0,failures:failures.map(a=>a.fullName),reason:'SURGERY: UNSUPPORTED_ACTION'},null,2));
 console.log('3 accepted additions RED on SURGERY: UNSUPPORTED_ACTION; zero passed; no timeout.');
}else if(mode==='green'){
 const r=JSON.parse(fs.readFileSync(root+'/GREEN-results.json','utf8'));assert.equal(r.numTotalTests,5356);assert.equal(r.numPassedTests,5356);assert.equal(r.numFailedTests,0);assert.equal(r.testResults.length,228);
 fs.writeFileSync(root+'/GREEN-SUMMARY.json',JSON.stringify({passed:r.numPassedTests,failed:r.numFailedTests,total:r.numTotalTests,files:r.testResults.length,head:git('rev-parse','HEAD').trim()},null,2));
 console.log('GREEN 5356/5356 in 228 files, no failed test.');
}else throw Error('Unknown check '+mode);
