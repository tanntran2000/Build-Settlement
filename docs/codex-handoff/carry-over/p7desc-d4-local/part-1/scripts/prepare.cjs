'use strict';
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict'),{createHash}=require('node:crypto');
const parent='C:/Users/ADMIN/.t3/local-drafts/p7desc-d4',root=parent+'/r2',archive=parent+'-hold-2',cfgPath=parent+'-r2-config.json',cfg=JSON.parse(fs.readFileSync(cfgPath,'utf8'));
const git=(...a)=>cp.execFileSync('git',a,{windowsHide:true});
assert.equal(git('rev-parse','origin/main').toString().trim(),cfg.base);assert.equal(git('rev-parse','HEAD').toString().trim(),cfg.base);assert.equal(git('branch','--show-current').toString().trim(),cfg.branch);
git('merge-base','--is-ancestor','319dfb91','origin/docs/codex-handoff');
assert(!fs.existsSync(archive));fs.cpSync(parent+'/r1',archive,{recursive:true,errorOnExist:true,force:false});
for(const line of fs.readFileSync(archive+'/SHA256SUMS.txt','utf8').split('\n').filter(Boolean)){const [hash,rel]=line.split('  ');assert.equal(createHash('sha256').update(fs.readFileSync(path.join(archive,rel))).digest('hex'),hash,rel);}
fs.renameSync(parent+'/r1/runner/HOLD.txt',parent+'/r1/runner/HOLD-2-line-endings-answered.txt');
cfg.allowlist=JSON.parse(fs.readFileSync(parent+'-config.json','utf8')).allowlist;fs.writeFileSync(cfgPath,JSON.stringify(cfg,null,2));
for(const [ref,name] of [['319dfb91','release-r2.md'],['6e37e57d','release-r1.md']])fs.writeFileSync(root+'/'+name,git('show',ref+':docs/codex-handoff/carry-over/briefs/p7desc-d4-'+(name==='release-r2.md'?'r2':'r1')+'-tuf.md'));
for(const name of ['d4-tests.patch','d4-product.patch','end-week-timing.mjs','brief.md','plan.md','spec.md'])fs.copyFileSync(parent+'/'+name,root+'/'+name);
fs.copyFileSync(parent+'/r1/COVERAGE.md',root+'/COVERAGE.md');
fs.writeFileSync(root+'/SOURCE.json',JSON.stringify({base:cfg.base,release:'319dfb91',mailbox:git('rev-parse','origin/docs/codex-handoff').toString().trim(),hold1Archive:parent+'-hold-1',hold2Archive:archive,hold2ManifestVerified:true,worktree:cfg.worktree,addTestsAlreadyApplied:true,utc:new Date().toISOString()},null,2));
console.log('r2 release/base/branch verified. hold-2 preserved byte-exact with read-back; stop file renamed as released. No source bytes rewritten; add-tests not rerun.');
