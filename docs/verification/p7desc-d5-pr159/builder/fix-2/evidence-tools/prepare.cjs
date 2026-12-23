'use strict';
const fs=require('node:fs'),cp=require('node:child_process'),assert=require('node:assert/strict');
const w='C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b',root='C:/Users/ADMIN/.t3/local-drafts/p7desc-d5/fix2',base='dc11363fbbfd994d4691e1bed2bd714276c48a5b',source='702db34abd03b067c8fd8b99168fed5b5a6af524';
const git=(...a)=>cp.execFileSync('git',a,{cwd:w,encoding:'utf8',windowsHide:true,maxBuffer:8*1024*1024});
assert.equal(git('status','--porcelain=v1','--untracked-files=all'),'');assert.equal(git('rev-parse','HEAD').trim(),base);assert.equal(git('branch','--show-current').trim(),'feat/p7desc-d5');assert.equal(git('ls-remote','origin','refs/heads/feat/p7desc-d5').split(/\s/)[0],base);assert(!fs.existsSync(root),'New delivery folder required');fs.mkdirSync(root);
const patches={};for(const kind of ['tests','product']){const text=git('show',source+':docs/codex-handoff/carry-over/p7desc-d5-local/d5-fix2-'+kind+'.patch');patches[kind]=text;fs.writeFileSync('C:/Users/ADMIN/.t3/local-drafts/p7desc-d5-fix2-'+kind+'.patch',text,'utf8');}
const allowlist=[...new Set(Object.values(patches).flatMap(s=>[...s.matchAll(/^diff --git a\/(.*?) b\/(.*)$/gm)].map(m=>{assert.equal(m[1],m[2]);return m[2];})))].sort();assert.equal(allowlist.length,3);
fs.writeFileSync('C:/Users/ADMIN/.t3/local-drafts/p7desc-d5-fix2-config.json',JSON.stringify({worktree:w,delivery:root+'/runner',base,branch:'feat/p7desc-d5',allowlist},null,2));
fs.writeFileSync('C:/Users/ADMIN/.t3/local-drafts/p7desc-d5-fix2-commit.txt','fix(ui): close the body card with Escape from anywhere on the page\n','utf8');
fs.writeFileSync(root+'/START.json',JSON.stringify({head:base,tree:git('rev-parse','HEAD^{tree}').trim(),remote:base,mailbox:source,paths:allowlist,utc:new Date().toISOString()},null,2));console.log('Pinned clean Fix-1 head and remote; three allowed paths; new Fix-2 folder and runner config. Same worktree and branch.');
