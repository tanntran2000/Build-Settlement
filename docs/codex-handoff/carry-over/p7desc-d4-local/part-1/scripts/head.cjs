'use strict';
const fs=require('node:fs'),cp=require('node:child_process'),assert=require('node:assert/strict');
const root='C:/Users/ADMIN/.t3/local-drafts/p7desc-d4/r2',mode=process.argv[2],t=JSON.parse(fs.readFileSync(root+'/runner/tested-head.json','utf8'));
const git=(...a)=>cp.execFileSync('git',a,{encoding:'utf8',windowsHide:true}).trim();
assert.equal(git('rev-parse','HEAD'),t.head);assert.equal(git('rev-parse','HEAD^{tree}'),t.tree);assert.equal(t.tree,'673a6444a08356176082abdb60d4d208529118a3');assert.equal(git('status','--porcelain=v1'),'');assert.equal(git('branch','--show-current'),'feat/p7desc-d4');assert.equal(git('rev-list','--count',t.base+'..HEAD'),'1');
const labels=['r2-gate1-diff','r2-gate2-lint','r2-gate3-typecheck','r2-gate4-architecture','r2-gate5-architecture-tests','r2-gate6-unit','r2-gate7-build'];
for(const label of labels){const s=fs.readFileSync(root+'/runner/'+label+'.txt','utf8');assert(s.startsWith('HEAD: '+t.head+'\n'));assert(s.includes('Phase completed: '+label+'\n'));assert.deepEqual([...s.matchAll(/^Exit code: (.*)$/gm)].map(m=>m[1]),['0']);}
const result={...t,remoteRef:'refs/heads/feat/p7desc-d4',clean:true,commits:1,gates:labels.map(label=>({label,exit:0})),utc:new Date().toISOString()};
if(mode==='after'){result.remoteHead=git('ls-remote','--heads','origin',result.remoteRef).split(/\s+/)[0];assert.equal(result.remoteHead,t.head);}
fs.writeFileSync(root+'/'+(mode==='after'?'REMOTE-PUSHED.json':'PUSH-PRECONDITIONS.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));
