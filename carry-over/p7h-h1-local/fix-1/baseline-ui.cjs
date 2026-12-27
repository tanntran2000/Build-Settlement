const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const root=process.argv[2],out=__dirname,meta=JSON.parse(fs.readFileSync(path.join(out,'head.json'),'utf8'));
function run(program,args){const r=spawnSync(program,args,{cwd:root,shell:false,encoding:'utf8',maxBuffer:32*1024*1024});assert.equal(r.status,0,r.stderr);return r.stdout;}
assert.equal(run('git',['rev-parse','HEAD']).trim(),meta.head);assert.equal(run('git',['status','--porcelain']).trim(),'');
run('git',['switch','--detach',meta.base]);
try {
 process.stdout.write(run(process.execPath,[path.join(out,'run.cjs'),root,'main-ui-build','npm','run','build','--workspace=@haven/ui']));
 process.stdout.write(run(process.execPath,[path.join(out,'download.cjs'),root,'main']));
} finally {run('git',['switch','feat/wander-rules']);}
assert.equal(run('git',['rev-parse','HEAD']).trim(),meta.head);assert.equal(run('git',['status','--porcelain']).trim(),'');
console.log('Returned to the unchanged pushed feature head, clean.');
