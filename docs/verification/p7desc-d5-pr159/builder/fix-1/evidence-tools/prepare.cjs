'use strict';
const fs=require('node:fs'),cp=require('node:child_process'),assert=require('node:assert/strict');
const w='C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b',root='C:/Users/ADMIN/.t3/local-drafts/p7desc-d5/fix1',source='16e1560ee7bc3c450396199455ffff6be7597b87',base='bce10e6dbb77e3893feb7c399ecb62361588b2f3';
const git=(...a)=>cp.execFileSync('git',a,{cwd:w,encoding:'utf8',windowsHide:true,maxBuffer:8*1024*1024});
assert.equal(git('status','--porcelain=v1','--untracked-files=all'),'');assert.equal(git('rev-parse','HEAD').trim(),base);assert.equal(git('branch','--show-current').trim(),'feat/p7desc-d5');
assert.equal(git('ls-remote','origin','refs/heads/feat/p7desc-d5').split(/\s/)[0],base);assert(!fs.existsSync(root),'New delivery folder required');fs.mkdirSync(root);
const patches={};for(const kind of ['tests','product']){const s=git('show',source+':docs/codex-handoff/carry-over/p7desc-d5-local/d5-fix1-'+kind+'.patch');patches[kind]=s;fs.writeFileSync('C:/Users/ADMIN/.t3/local-drafts/p7desc-d5-fix1-'+kind+'.patch',s,'utf8');}
const allowlist=[...new Set(Object.values(patches).flatMap(s=>[...s.matchAll(/^diff --git a\/(.*?) b\/(.*)$/gm)].map(m=>{assert.equal(m[1],m[2]);return m[2];})))].sort();assert.equal(allowlist.length,7);
fs.writeFileSync('C:/Users/ADMIN/.t3/local-drafts/p7desc-d5-fix1-config.json',JSON.stringify({worktree:w,delivery:root+'/runner',base,branch:'feat/p7desc-d5',allowlist},null,2));
fs.writeFileSync('C:/Users/ADMIN/.t3/local-drafts/p7desc-d5-fix1-commit.txt','fix(ui): body map preview, worn clothes and marked skin texts\n','utf8');
fs.writeFileSync(root+'/START.json',JSON.stringify({head:base,tree:git('rev-parse','HEAD^{tree}').trim(),remote:base,mailbox:source,plan:'c838e6736ee5d46cd1d70576ebc202c4eeb5db50',paths:allowlist,utc:new Date().toISOString()},null,2));
console.log('Pinned clean D5 head and remote; seven Fix-1 paths; new delivery folder and runner config. Same worktree and branch reused.');
