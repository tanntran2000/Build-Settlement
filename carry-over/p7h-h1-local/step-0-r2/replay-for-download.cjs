const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const root=process.argv[2],out=__dirname,info=JSON.parse(fs.readFileSync(path.join(out,'inventory.json'),'utf8'));
function git(args){const r=spawnSync('git',args,{cwd:root,shell:false,encoding:'utf8',maxBuffer:32*1024*1024});assert.equal(r.status,0,r.stderr);return r.stdout.trim();}
assert.equal(git(['rev-parse','HEAD']),info.base);assert.equal(git(['status','--porcelain']),'');
git(['apply','--check',path.join(out,'trial.patch')]);git(['apply',path.join(out,'trial.patch')]);
console.log('Replayed the captured patch on the same base for a fresh regression-download measurement; no source changes.');
