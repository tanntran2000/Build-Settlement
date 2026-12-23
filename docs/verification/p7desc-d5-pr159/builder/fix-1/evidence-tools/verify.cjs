'use strict';
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict');
const local='C:/Users/ADMIN/.t3/local-drafts',root=local+'/p7desc-d5/fix1',w='C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b',t=JSON.parse(fs.readFileSync(root+'/runner/tested-head.json','utf8'));
const git=(...args)=>cp.execFileSync('git',args,{cwd:w,encoding:'utf8',windowsHide:true,maxBuffer:16*1024*1024});
assert.equal(git('rev-parse','HEAD').trim(),t.head);assert.equal(t.tree,'7e6b294bd633d5d71adf9edc7d974d0ebefd22d1');assert.equal(git('rev-parse','HEAD^{tree}').trim(),t.tree);assert.equal(git('status','--porcelain=v1'),'');assert.equal(git('rev-parse','HEAD^').trim(),t.base);assert.equal(git('rev-list','--count','89fe94f86ff8a074f2e4f21164c1aca559af3141..HEAD').trim(),'2');assert.equal(git('ls-remote','origin','refs/heads/feat/p7desc-d5').split(/\s/)[0],t.head);
for(const [name,tree] of [['RED.patch','bf9d291edecd45e64fa0fc172931c3162a44a7b4'],['FINAL.patch',t.tree]]){
 const env={...process.env,GIT_INDEX_FILE:local+'/p7desc-d5-fix1-verify-'+name+'.index'},alt=(...args)=>cp.execFileSync('git',args,{cwd:w,env,encoding:'utf8',windowsHide:true});alt('read-tree',t.base);alt('apply','--cached',root+'/'+name);assert.equal(alt('write-tree').trim(),tree);
}
const walk=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]),files=walk(root);
for(const file of files){const bytes=fs.readFileSync(file);assert(bytes.length<5000000,file);assert(!/trace\.zip$/i.test(file));if(!file.endsWith('.png'))assert(!/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/.test(bytes.toString('utf8')),file);}
const report=fs.readFileSync(root+'/REPORT.md','utf8');assert(report.includes('→'));assert(report.includes('Gates 1–7'));assert(!report.includes('\ufffd'));
const check=cp.spawnSync('C:/Program Files/Git/usr/bin/sha256sum.exe',['-c','SHA256SUMS.txt'],{cwd:root,encoding:'utf8',windowsHide:true,maxBuffer:8*1024*1024});assert(!check.error);assert.equal(check.status,0,check.stdout+'\n'+check.stderr);
const result={head:t.head,tree:t.tree,packet:root,files:files.length,bytes:files.reduce((sum,file)=>sum+fs.statSync(file).size,0),maxFileBytes:Math.max(...files.map(file=>fs.statSync(file).size)),patchTreesVerified:true,sha256sumExit:0,addressFindings:0,traceArchives:0,featureBranchCommits:2,fixtureRepairs:0,evidenceScriptRepairs:0,utc:new Date().toISOString()};
fs.writeFileSync(local+'/p7desc-d5-fix1-validation.json',JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));
