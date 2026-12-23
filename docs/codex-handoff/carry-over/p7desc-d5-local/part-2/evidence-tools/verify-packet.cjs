'use strict';
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict');
const root='C:/Users/ADMIN/.t3/local-drafts/p7desc-d5',w='C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b',packet=process.argv[2];assert(['part-1','part-2','hold-1'].includes(packet));
const t=JSON.parse(fs.readFileSync(root+'/runner/tested-head.json','utf8')),red=JSON.parse(fs.readFileSync(root+'/RED-SUMMARY.json','utf8'));
const git=(...args)=>cp.execFileSync('git',args,{cwd:w,encoding:'utf8',windowsHide:true,maxBuffer:16*1024*1024});
assert.equal(git('rev-parse','HEAD').trim(),t.head);assert.equal(git('rev-parse','HEAD^{tree}').trim(),t.tree);assert.equal(git('status','--porcelain=v1'),'');
assert.equal(git('rev-list','--count',t.base+'..HEAD').trim(),'1');
const out=root+'/'+packet,walk=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);
const files=walk(out);
for(const file of files){const bytes=fs.readFileSync(file);assert(bytes.length<5000000,file);assert(!/trace\.zip$/i.test(file));if(!file.endsWith('.png'))assert(!/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/.test(bytes.toString('utf8')),file);}
for(const [name,tree] of [['RED.patch',red.tree],['FINAL.patch',t.tree]]){
  const env={...process.env,GIT_INDEX_FILE:root+'/verify-'+packet+'-'+name+'.index'};
  const alt=(...args)=>cp.execFileSync('git',args,{cwd:w,env,encoding:'utf8',windowsHide:true});
  alt('read-tree',t.base);alt('apply','--cached',out+'/'+name);assert.equal(alt('write-tree').trim(),tree);
}
const report=fs.readFileSync(out+'/REPORT.md','utf8');assert(report.includes('D5.1–D5.3'));assert(report.includes('→'));assert(!report.includes('\ufffd'));
const check=cp.spawnSync('C:/Program Files/Git/usr/bin/sha256sum.exe',['-c','SHA256SUMS.txt'],{cwd:out,encoding:'utf8',windowsHide:true});assert(!check.error);assert.equal(check.status,0,check.stdout+'\n'+check.stderr);
console.log(JSON.stringify({head:t.head,tree:t.tree,packet:out,files:files.length,bytes:files.reduce((sum,p)=>sum+fs.statSync(p).size,0),maxFileBytes:Math.max(...files.map(p=>fs.statSync(p).size)),redPatchTree:red.tree,finalPatchTree:t.tree,sha256sumExit:check.status,addressFindings:0,traceArchives:0,utf8Readback:true,utc:new Date().toISOString()},null,2));
