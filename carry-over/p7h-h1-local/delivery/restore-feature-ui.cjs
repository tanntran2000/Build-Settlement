const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const root=process.argv[2],out=__dirname,prior=JSON.parse(fs.readFileSync(path.join(out,'download-trial.json'),'utf8'));
for(const args of [[path.join(out,'run.cjs'),root,'restore-feature-ui','npm','run','build','--workspace=@haven/ui'],[path.join(out,'download.cjs'),root,'trial']]){
 const r=spawnSync(process.execPath,args,{cwd:root,shell:false,encoding:'utf8',maxBuffer:16*1024*1024});process.stdout.write(r.stdout);process.stderr.write(r.stderr);assert.equal(r.status,0);
}
assert.deepEqual(JSON.parse(fs.readFileSync(path.join(out,'download-trial.json'),'utf8')),prior);
console.log('Feature production output restored with the same measured asset hashes.');
