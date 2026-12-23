'use strict';
const fs=require('node:fs'),cp=require('node:child_process'),assert=require('node:assert/strict');
const w='C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b',root='C:/Users/ADMIN/.t3/local-drafts/p7desc-d5',source='410a564f8f82f227f2d95b01e58978d50c1baa79',base='89fe94f86ff8a074f2e4f21164c1aca559af3141';
function git(...a){return cp.execFileSync('git',a,{cwd:w,encoding:'utf8',windowsHide:true,maxBuffer:8*1024*1024});}
assert.equal(git('status','--porcelain=v1','--untracked-files=all'),'');
assert.equal(git('rev-parse','origin/main').trim(),base);
assert.equal(git('ls-remote','origin','refs/heads/main').split(/\s/)[0],base);
assert(!fs.existsSync(root),'Fresh empty task delivery directory required');fs.mkdirSync(root);
const patches={};
for(const kind of ['tests','product']){
  const s=git('show',source+':docs/codex-handoff/carry-over/p7desc-d5-local/d5-'+kind+'.patch');patches[kind]=s;
  fs.writeFileSync('C:/Users/ADMIN/.t3/local-drafts/p7desc-d5-'+kind+'.patch',s,'utf8');
}
const allowlist=[...new Set(Object.values(patches).flatMap(s=>[...s.matchAll(/^diff --git a\/(.*?) b\/(.*)$/gm)].map(m=>{assert.equal(m[1],m[2]);return m[2];})))].sort();
const cfg={worktree:w,delivery:root+'/runner',base,branch:'feat/p7desc-d5',allowlist};
fs.writeFileSync('C:/Users/ADMIN/.t3/local-drafts/p7desc-d5-config.json',JSON.stringify(cfg,null,2));
fs.writeFileSync('C:/Users/ADMIN/.t3/local-drafts/p7desc-d5-commit.txt','feat(ui): body map, descriptions, badges and shop card\n','utf8');
console.log(git('switch','-c',cfg.branch,'origin/main'));
console.log('Fresh task folder, new runner config, '+allowlist.length+' allowed paths. Base '+base);
