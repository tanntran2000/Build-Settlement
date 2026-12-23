'use strict';
const fs=require('node:fs'),cp=require('node:child_process'),assert=require('node:assert/strict');
const root='C:/Users/ADMIN/.t3/local-drafts/p7desc-d4/r2',t=JSON.parse(fs.readFileSync(root+'/runner/tested-head.json','utf8'));
const git=(...a)=>cp.execFileSync('git',a,{encoding:'utf8',windowsHide:true}).trim();
assert.equal(git('rev-parse','HEAD'),t.head);assert.equal(git('rev-parse','HEAD^{tree}'),t.tree);assert.equal(git('status','--porcelain=v1'),'');
const r=cp.spawnSync('cmd.exe',['/d','/s','/c','npm run test:smoke -- --output=C:/Users/ADMIN/.t3/local-drafts/p7desc-d4-r2-smoke-artifacts'],{env:{...process.env,CI:'1'},encoding:'utf8',windowsHide:true,maxBuffer:256*1024*1024});
if(r.error)throw r.error;process.stdout.write(r.stdout||'');process.stderr.write(r.stderr||'');
if(r.status!==0)process.exit(r.status??1);
assert.equal(git('rev-parse','HEAD'),t.head);assert.equal(git('status','--porcelain=v1'),'');
