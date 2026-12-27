const path=require('node:path'),{spawnSync}=require('node:child_process'),root=process.argv[2],out=__dirname;
for(const mode of ['timing','timing-city']){
 const result=spawnSync(process.execPath,[path.join(out,'run.cjs'),root,mode,'node',path.join(out,'measurements.cjs'),mode],{cwd:root,shell:false,encoding:'utf8',maxBuffer:16*1024*1024});
 process.stdout.write(result.stdout);process.stderr.write(result.stderr);if(result.status!==0)process.exit(result.status??1);
}
