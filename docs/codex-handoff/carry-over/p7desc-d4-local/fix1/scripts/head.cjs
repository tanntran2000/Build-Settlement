'use strict';
const fs=require('node:fs'),cp=require('node:child_process'),assert=require('node:assert/strict');
const root='C:/Users/ADMIN/.t3/local-drafts/p7desc-d4/fix1',mode=process.argv[2],t=JSON.parse(fs.readFileSync(root+'/runner/tested-head.json','utf8'));
const git=(...a)=>cp.execFileSync('git',a,{encoding:'utf8',windowsHide:true}).trim();
assert.equal(git('rev-parse','HEAD'),t.head);assert.equal(git('rev-parse','HEAD^{tree}'),t.tree);assert.equal(t.tree,'9b4c46b38304236a1f3019ef24b2f31ea28650c5');assert.equal(git('rev-parse','HEAD^'),t.base);assert.equal(git('status','--porcelain=v1'),'');assert.equal(git('branch','--show-current'),'feat/p7desc-d4');assert.equal(git('rev-list','--count','238da0e74dd0e2854265969c37d5a853b8b60cd7..HEAD'),'2');
const labels=['fix1-gate1-diff','fix1-gate2-lint','fix1-gate3-typecheck','fix1-gate4-architecture','fix1-gate5-architecture-tests','fix1-gate6-unit','fix1-gate7-build'];
for(const label of labels){const s=fs.readFileSync(root+'/runner/'+label+'.txt','utf8');assert(s.startsWith('HEAD: '+t.head+'\n'));assert(s.includes('Phase completed: '+label+'\n'));assert.deepEqual([...s.matchAll(/^Exit code: (.*)$/gm)].map(m=>m[1]),['0']);}
const unit=JSON.parse(fs.readFileSync(root+'/UNIT-results.json','utf8'));assert.equal(unit.numTotalTests,5363);assert.equal(unit.numPassedTests,5363);assert.equal(unit.numFailedTests,0);assert.equal(unit.testResults.length,228);
const result={...t,pr:'https://github.com/tanntran2000/Build-Settlement/pull/158',remoteRef:'refs/heads/feat/p7desc-d4',clean:true,d4Commits:2,fix1Commits:1,unit:{passed:5363,total:5363,files:228},gates:labels.map(label=>({label,exit:0})),utc:new Date().toISOString()};
if(mode==='after'){result.remoteHead=git('ls-remote','--heads','origin',result.remoteRef).split(/\s+/)[0];assert.equal(result.remoteHead,t.head);}
fs.writeFileSync(root+'/'+(mode==='after'?'REMOTE-PUSHED.json':'PUSH-PRECONDITIONS.json'),JSON.stringify(result,null,2));
if(mode==='after')fs.appendFileSync(root+'/progress.md','\nTask D4 fix-1: committed '+t.head+' (parent '+t.base+'), seven gates exit 0, full unit 5363/5363 in 228 files; regular push remote confirmed. No amend, force or new PR.');
console.log(JSON.stringify(result,null,2));
